// ============================================================================
// STUDENT APP — MULTI-TAKE AUDIO RECORDER & MICROPHONE MONITOR
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    TOPICS,
    CLOUD,
    session,
    state,
    formatDuration,
    getCurrentTopic,
    getMaxRecordingSeconds,
    getQuestionData,
    generateUniqueTakeId,
    recRuntime: rec,
    composeCurrentTranscript,
    initSpeechRecognitionForSession
  } = SA;
  const {
    pickSupportedAudioMimeType,
    formatMicErrorMessage,
    validateRecordedAudioBlob
  } = window.AppUtils.audio;
  const { stopSpeakingTts } = window.AppUtils.tts;

  function startMicLevelMonitor(stream) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const tracker = { peak: 0, sampled: false, stop: () => {} };
    if (!AudioCtx || !stream) return tracker;
    try {
      const ctx = new AudioCtx();
      if (ctx.state === "suspended" && typeof ctx.resume === "function") {
        ctx.resume().catch(() => {});
      }
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      const iv = setInterval(() => {
        try {
          if (ctx.state !== "running") return;
          analyser.getByteTimeDomainData(data);
          tracker.sampled = true;
          for (let i = 0; i < data.length; i++) {
            const amp = Math.abs(data[i] - 128) / 128;
            if (amp > tracker.peak) tracker.peak = amp;
          }
        } catch (_e) {}
      }, 150);
      let closed = false;
      tracker.stop = () => {
        if (closed) return;
        closed = true;
        clearInterval(iv);
        try {
          source.disconnect();
        } catch (_e) {}
        try {
          ctx.close().catch(() => {});
        } catch (_e) {}
      };
    } catch (_e) {}
    return tracker;
  }

  function forceCleanupActiveRecordingResources() {
    rec.recordingSessionSeq++;
    rec.activeSpeechSessionSeq++;
    rec.isStartingRecording = false;
    state.isPreparingMic = false;
    state.isRecording = false;
    state.isFinalizingRecording = false;
    if (rec.recordingTimer) {
      clearInterval(rec.recordingTimer);
      rec.recordingTimer = null;
    }
    if (rec.activeMicMonitorStop) {
      try {
        rec.activeMicMonitorStop();
      } catch (_e) {}
      rec.activeMicMonitorStop = null;
    }
    if (rec.speechRecognizer) {
      const rec = rec.speechRecognizer;
      rec.speechRecognizer = null;
      try {
        rec.stop();
      } catch (_e) {}
    }
    if (rec.mediaRecorder && rec.mediaRecorder.state !== "inactive") {
      try {
        rec.mediaRecorder.ondataavailable = null;
        rec.mediaRecorder.onstop = null;
        rec.mediaRecorder.stop();
      } catch (_e) {}
    }
    rec.mediaRecorder = null;
    if (rec.activeMediaStream) {
      try {
        rec.activeMediaStream.getTracks().forEach(t => t.stop());
      } catch (_e) {}
      rec.activeMediaStream = null;
    }
  }

  function createMediaRecorderWithBitrate(stream, chosenMime) {
    const candidates = chosenMime
      ? [
          { mimeType: chosenMime, audioBitsPerSecond: 32000 },
          { mimeType: chosenMime },
          {}
        ]
      : [{ audioBitsPerSecond: 32000 }, {}];
    let lastErr = null;
    for (let i = 0; i < candidates.length; i++) {
      try {
        return Object.keys(candidates[i]).length > 0
          ? new MediaRecorder(stream, candidates[i])
          : new MediaRecorder(stream);
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error("MediaRecorder unsupported");
  }

  function startRecording(qId) {
    stopSpeakingTts();
    if (state.isRecording) {
      stopRecording(qId);
      return;
    }
    if (rec.isStartingRecording || state.isFinalizingRecording) {
      return;
    }

    if (
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== "function" ||
      typeof MediaRecorder === "undefined"
    ) {
      state.submitErrorMsg =
        "Trình duyệt hiện tại không hỗ trợ ghi âm Micro (thường gặp khi mở link trong Zalo/Facebook). Hãy bấm mở bằng Chrome hoặc Safari để ghi âm nhé!";
      SA.renderApp();
      return;
    }

    // Chốt dừng sạch mọi phiên ghi âm còn sót trước khi mở Micro mới
    forceCleanupActiveRecordingResources();

    rec.isStartingRecording = true;
    state.isPreparingMic = true;
    const mySessionSeq = ++rec.recordingSessionSeq;
    const myUserId = session.currentAccount ? session.currentAccount.id : "";

    state.submitErrorMsg = "";
    state.liveTranscript = "";
    rec.persistedTranscript = "";
    rec.sessionFinalText = "";
    rec.sessionInterimText = "";
    rec.latestCreatedTake = null;
    SA.renderApp();

    const recTopic = TOPICS.find(t => (t.questions || []).some(q => q.id === qId)) || getCurrentTopic();
    const maxRecSec = getMaxRecordingSeconds(recTopic);

    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then(stream => {
        rec.isStartingRecording = false;
        state.isPreparingMic = false;
        // Nếu người dùng đã bấm dừng/chuyển câu hoặc đăng xuất trong lúc chờ cấp quyền Micro thì đóng ngay luồng này
        if (mySessionSeq !== rec.recordingSessionSeq || !session.currentAccount || session.currentAccount.id !== myUserId) {
          try {
            stream.getTracks().forEach(t => t.stop());
          } catch (e) {}
          SA.renderApp();
          return;
        }

        const localChunks = [];
        let recorder = null;
        let chosenMime = "";
        try {
          chosenMime = pickSupportedAudioMimeType();
          recorder = createMediaRecorderWithBitrate(stream, chosenMime);
        } catch (recErr) {
          stream.getTracks().forEach(t => t.stop());
          state.isRecording = false;
          state.submitErrorMsg = formatMicErrorMessage(recErr);
          SA.renderApp();
          return;
        }

        const micMonitor = startMicLevelMonitor(stream);
        rec.activeMicMonitorStop = micMonitor.stop;
        rec.activeMediaStream = stream;
        rec.mediaRecorder = recorder;
        state.isRecording = true;
        state.recordingSeconds = 0;

        if (rec.recordingTimer) clearInterval(rec.recordingTimer);
        rec.recordingTimer = setInterval(() => {
          state.recordingSeconds++;
          const timerEl = document.getElementById("rec-timer-text");
          if (timerEl) {
            timerEl.textContent = `${formatDuration(state.recordingSeconds)} / ${formatDuration(maxRecSec)}`;
          }
          if (state.recordingSeconds >= maxRecSec) {
            stopRecording(qId);
          }
        }, 1000);

        recorder.ondataavailable = e => {
          if (e.data && e.data.size > 0) localChunks.push(e.data);
        };
        recorder.onstop = async () => {
          const capturedSec = state.recordingSeconds;
          try {
            micMonitor.stop();
            if (rec.activeMicMonitorStop === micMonitor.stop) rec.activeMicMonitorStop = null;
            stream.getTracks().forEach(t => t.stop());
            if (rec.activeMediaStream === stream) rec.activeMediaStream = null;
            if (rec.mediaRecorder === recorder) rec.mediaRecorder = null;

            if (!session.currentAccount || session.currentAccount.id !== myUserId) {
              return;
            }

            const firstTypedChunk = localChunks.find(c => c && c.type);
            const rawMime =
              (recorder && recorder.mimeType) ||
              (firstTypedChunk && firstTypedChunk.type) ||
              chosenMime ||
              "audio/webm";
            const cleanMime = rawMime.split(";")[0].trim() || "audio/webm";
            const rawBlob = new Blob(localChunks, { type: cleanMime });

            // Chờ Web Speech API chốt câu cuối (nếu đang chạy trên máy tính)
            await new Promise(r => setTimeout(r, 350));

            if (!session.currentAccount || session.currentAccount.id !== myUserId) {
              return;
            }

            const recognizedSoFar = (composeCurrentTranscript() || state.liveTranscript || "").trim();
            const hasSpokenWords = recognizedSoFar.split(/\s+/).filter(Boolean).length >= 2;

            // Lớp bảo vệ 1: Phát hiện Micro bị tắt tiếng (im lặng 100%)
            if (capturedSec >= 2 && micMonitor.sampled && micMonitor.peak < 0.008 && !hasSpokenWords) {
              state.isFinalizingRecording = false;
              state.submitErrorMsg =
                "Micro đang bị im lặng (không thu được tiếng nói). Hãy kiểm tra xem Micro có đang bị tắt tiếng / tai nghe Bluetooth có bị mất mic không rồi ghi âm lại nhé!";
              SA.renderApp();
              return;
            }

            // Lớp bảo vệ 2: Tự kiểm tra cấu trúc file & khả năng phát lại trước khi lưu/tải lên Supabase
            const check = await validateRecordedAudioBlob(rawBlob);
            if (!session.currentAccount || session.currentAccount.id !== myUserId) {
              if (check && check.previewUrl) {
                try {
                  URL.revokeObjectURL(check.previewUrl);
                } catch (_e) {}
              }
              return;
            }
            if (!check.ok) {
              state.isFinalizingRecording = false;
              state.submitErrorMsg = check.reason;
              SA.renderApp();
              return;
            }

            state.isFinalizingRecording = false;
            finalizeNewTake(qId, check.previewUrl, check.blob, capturedSec, mySessionSeq);
          } finally {
            state.isFinalizingRecording = false;
          }
        };

        // Không truyền timeslice (250ms) vì Safari/iOS dễ tạo file MP4 phân mảnh bị lỗi không phát được trên Chrome
        recorder.start();

        // Trên điện thoại (iOS/Android), bật đồng thời SpeechRecognition dễ cướp quyền Micro của MediaRecorder
        // khiến file ghi âm bị 0:00 / hỏng; AI chấm bài vẫn tự nghe và phiên âm trực tiếp từ file audio.
        const ua = navigator.userAgent || "";
        const isMobileAudioDevice =
          /Android|iPhone|iPad|iPod/i.test(ua) ||
          (navigator.platform === "MacIntel" && (navigator.maxTouchPoints || 0) > 1);
        if (!isMobileAudioDevice) {
          rec.activeSpeechSessionSeq = mySessionSeq;
          initSpeechRecognitionForSession(mySessionSeq);
        }
        SA.renderApp();
      })
      .catch(err => {
        rec.isStartingRecording = false;
        state.isPreparingMic = false;
        if (rec.recordingTimer) {
          clearInterval(rec.recordingTimer);
          rec.recordingTimer = null;
        }
        state.isRecording = false;
        state.isFinalizingRecording = false;
        rec.mediaRecorder = null;
        state.submitErrorMsg = formatMicErrorMessage(err);
        SA.renderApp();
      });
  }

  function stopRecording(qId) {
    const capturedSec = state.recordingSeconds;
    const activeSeq = rec.recordingSessionSeq;
    rec.recordingSessionSeq++;
    rec.isStartingRecording = false;
    state.isPreparingMic = false;
    if (rec.recordingTimer) {
      clearInterval(rec.recordingTimer);
      rec.recordingTimer = null;
    }
    state.isRecording = false;

    if (rec.speechRecognizer) {
      const activeRec = rec.speechRecognizer;
      rec.speechRecognizer = null;
      try {
        activeRec.stop();
      } catch (e) {}
    }

    if (rec.mediaRecorder && rec.mediaRecorder.state !== "inactive") {
      try {
        state.isFinalizingRecording = true;
        SA.renderApp();
        rec.mediaRecorder.stop();
        return;
      } catch (e) {
        state.isFinalizingRecording = false;
      }
    }

    if (rec.activeMicMonitorStop) {
      try {
        rec.activeMicMonitorStop();
      } catch (e) {}
      rec.activeMicMonitorStop = null;
    }

    if (rec.activeMediaStream) {
      try {
        rec.activeMediaStream.getTracks().forEach(t => t.stop());
      } catch (e) {}
      rec.activeMediaStream = null;
    }

    const myUserId = session.currentAccount ? session.currentAccount.id : "";
    setTimeout(() => {
      if (!session.currentAccount || session.currentAccount.id !== myUserId) return;
      const recognizedText = (composeCurrentTranscript() || state.liveTranscript || "").trim();
      const wc = recognizedText.split(/\s+/).filter(Boolean).length;
      if (wc >= 2) {
        finalizeNewTake(qId, null, null, capturedSec, activeSeq);
      } else {
        SA.renderApp();
      }
    }, 350);
  }

  function finalizeNewTake(qId, audioUrl, rawBlob, capturedSec, sessionSeq) {
    if (!session.currentAccount) return;
    if (sessionSeq && sessionSeq === rec.finalizedSessionSeq) return;
    if (sessionSeq) rec.finalizedSessionSeq = sessionSeq;
    const dur = Math.max(1, Number(capturedSec != null ? capturedSec : state.recordingSeconds) || 1);
    const recognizedText = (composeCurrentTranscript() || state.liveTranscript || "").trim();
    const qData = getQuestionData(qId);
    const nextNum =
      Math.max(0, ...(qData.attempts || []).map(a => Number(a && a.num) || 0)) + 1;
    const takeId = generateUniqueTakeId();

    const newTake = {
      id: takeId,
      _sessionSeq: sessionSeq || 0,
      num: nextNum,
      createdAt: CLOUD.formatDateTime(new Date().toISOString()),
      durationSec: dur,
      audioDataUrl: audioUrl,
      _isLocalBlobUrl: Boolean(audioUrl),
      audioPath: "",
      rawBlob: rawBlob || null,
      transcript: recognizedText,
      targetLevel: state.selectedLevel.toUpperCase(),
      teacherFeedback: "",
      teacherScore: ""
    };

    rec.latestCreatedTake = newTake;
    qData.attempts.push(newTake);
    qData.selectedTakeId = takeId;

    SA.renderApp();
    SA.cloudCreateAttempt(qId, newTake, rawBlob || null);
  }

  SA.forceCleanupActiveRecordingResources = forceCleanupActiveRecordingResources;
  SA.startRecording = startRecording;
  SA.stopRecording = stopRecording;
  SA.finalizeNewTake = finalizeNewTake;
})();
