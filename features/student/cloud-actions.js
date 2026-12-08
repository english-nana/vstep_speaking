// ============================================================================
// STUDENT APP — VOCAB & SPEAKING ATTEMPT CLOUD CRUD / SUBMISSION
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    CLOUD,
    RELEASE_HOURS,
    session,
    runtime,
    state,
    getTopicIdForQuestion,
    getQuestionData,
    touchLastActive,
    updateTakeUploadBadgeInPlace,
    revokeTakeBlobUrl,
    isAnyAudioPlaying,
    updateTakeTranscriptInPlace
  } = SA;

  async function cloudAddVocab(item) {
    const client = CLOUD.getClient();
    if (!client || !session.currentAccount || session.currentAccount.isLocalPreview) return;
    try {
      await client.from("student_vocab").upsert(
        {
          user_id: session.currentAccount.id,
          word: item.word,
          ipa: item.ipa || "",
          pos: item.pos || "",
          meaning: item.meaning || "",
          example: item.example || "",
          topic: item.topic || ""
        },
        { onConflict: "user_id,word_lower" }
      );
    } catch (e) {}
  }

  async function cloudRemoveVocab(word) {
    const client = CLOUD.getClient();
    if (!client || !session.currentAccount || session.currentAccount.isLocalPreview) return;
    try {
      await client
        .from("student_vocab")
        .delete()
        .eq("user_id", session.currentAccount.id)
        .eq("word_lower", String(word || "").trim().toLowerCase());
    } catch (e) {}
  }

  async function cloudCreateAttempt(qId, takeObj, audioBlob) {
    const client = CLOUD.getClient();
    if (!client || !session.currentAccount || session.currentAccount.isLocalPreview || !takeObj || takeObj._deleted) return;

    const ownerUserId = session.currentAccount.id;
    const runTask = (async () => {
      let audioPath = takeObj.audioPath || "";
      if (!audioPath && audioBlob && audioBlob.size > 0) {
        takeObj.uploadStatus = "uploading";
        updateTakeUploadBadgeInPlace(takeObj);
        const upRes = await CLOUD.uploadRecording(ownerUserId, qId, takeObj.id, audioBlob);
        if (takeObj._deleted) {
          if (upRes && upRes.path) {
            CLOUD.deleteRecording(upRes.path);
          }
          return;
        }
        if (upRes.error) {
          takeObj.uploadStatus = "failed";
          updateTakeUploadBadgeInPlace(takeObj);
          if (!takeObj._submittingOrSubmitted && !state.isRecording && !isAnyAudioPlaying()) {
            state.submitErrorMsg = "Chưa tải được file âm thanh: " + (upRes.error.message || "Lỗi quyền Storage");
            SA.renderApp();
          }
          return;
        }
        if (upRes.path) {
          audioPath = upRes.path;
          takeObj.audioPath = audioPath;
          takeObj.uploadStatus = "uploaded";
          takeObj.rawBlob = null;
          updateTakeUploadBadgeInPlace(takeObj);
        }
      } else if (audioPath) {
        takeObj.uploadStatus = "uploaded";
        takeObj.rawBlob = null;
        updateTakeUploadBadgeInPlace(takeObj);
      }

      // Nếu học viên đã xóa hoặc đã bấm "Nộp bài chính thức" trong lúc đang tải file nháp,
      // TUYỆT ĐỐI không ghi đè is_submitted = false lên bản ghi đã nộp!
      if (takeObj._deleted || takeObj._submittingOrSubmitted || !session.currentAccount || session.currentAccount.id !== ownerUserId) {
        return;
      }

      const { error } = await client.from("speaking_attempts").upsert(
        {
          id: takeObj.id,
          user_id: ownerUserId,
          topic_id: getTopicIdForQuestion(qId),
          question_id: qId,
          take_number: takeObj.num,
          duration_sec: takeObj.durationSec,
          transcript: takeObj.transcript || "",
          audio_path: audioPath,
          is_submitted: false
        },
        { onConflict: "id", ignoreDuplicates: true }
      );

      if (error) {
        if (!takeObj._submittingOrSubmitted && !takeObj._deleted && !state.isRecording && !isAnyAudioPlaying()) {
          state.submitErrorMsg = "Lỗi lưu bản ghi vào cơ sở dữ liệu: " + error.message;
          SA.renderApp();
        }
        return;
      }

      touchLastActive(false);
    })();

    runtime.pendingDraftUploads[takeObj.id] = runTask;
    try {
      await runTask;
    } finally {
      if (runtime.pendingDraftUploads[takeObj.id] === runTask) {
        delete runtime.pendingDraftUploads[takeObj.id];
      }
    }
  }

  async function cloudDeleteAttempt(takeObj) {
    const client = CLOUD.getClient();
    if (!client || !session.currentAccount || session.currentAccount.isLocalPreview || !takeObj) return;
    takeObj._deleted = true;
    revokeTakeBlobUrl(takeObj);
    takeObj.rawBlob = null;
    try {
      await client.from("speaking_attempts").delete().eq("id", takeObj.id).eq("user_id", session.currentAccount.id);
      if (takeObj.audioPath) {
        await CLOUD.deleteRecording(takeObj.audioPath);
      }
    } catch (e) {}
  }

  async function cloudSubmitAttempt(qId, takeObj, metaInfo) {
    if (session.currentAccount && session.currentAccount.isLocalPreview) {
      return { ok: false, error: "Đang ở chế độ xem trước nội dung (Local Preview) — không gửi dữ liệu lên máy chủ." };
    }
    const client = CLOUD.getClient();
    if (!client || !session.currentAccount || !takeObj) {
      return { ok: false, error: "Chưa kết nối tới hệ thống." };
    }

    // Đánh dấu ngay lập tức để ngăn tác vụ lưu nháp nền ghi đè is_submitted = false
    takeObj._submittingOrSubmitted = true;

    // Chờ tác vụ tải audio nền (nếu đang chạy) hoàn tất trước để tránh tải trùng và tránh race condition
    if (runtime.pendingDraftUploads[takeObj.id]) {
      try {
        await runtime.pendingDraftUploads[takeObj.id];
      } catch (e) {}
    }

    const info = metaInfo || {};
    const targetLevel = String(info.targetLevel || "B1").toUpperCase() === "B2" ? "B2" : "B1";
    const topicTitle = info.topicTitle || "";
    const promptText = info.promptText || "";

    if (!takeObj.audioPath && takeObj.rawBlob && takeObj.rawBlob.size > 0) {
      const upRes = await CLOUD.uploadRecording(session.currentAccount.id, qId, takeObj.id, takeObj.rawBlob);
      if (upRes.error) {
        takeObj._submittingOrSubmitted = false;
        return { ok: false, error: "Lỗi tải file âm thanh: " + (upRes.error.message || "Không xác định") };
      }
      if (upRes.path) {
        takeObj.audioPath = upRes.path;
        takeObj.uploadStatus = "uploaded";
        takeObj.rawBlob = null;
      }
    }

    const hasUploadedAudio = Boolean(takeObj.audioPath);
    const hasSpokenTranscript =
      String(takeObj.transcript || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean).length >= 2;
    if (!hasUploadedAudio && !hasSpokenTranscript) {
      takeObj._submittingOrSubmitted = false;
      return {
        ok: false,
        error:
          "Bản ghi này chưa có tệp âm thanh (có thể do trình duyệt chưa được cấp quyền Micro hoặc đang mở trong Zalo/Facebook). Hãy mở bằng Chrome/Safari, cấp quyền Micro rồi ghi âm bản mới để nộp nhé!"
      };
    }

    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const defaultReleaseIso = new Date(nowMs + RELEASE_HOURS * 3600 * 1000).toISOString();

    const basePayload = {
      id: takeObj.id,
      user_id: session.currentAccount.id,
      topic_id: getTopicIdForQuestion(qId),
      question_id: qId,
      take_number: takeObj.num,
      duration_sec: takeObj.durationSec,
      transcript: takeObj.transcript || "",
      audio_path: takeObj.audioPath || "",
      is_submitted: true,
      submitted_at: nowIso
    };

    const fullPayload = {
      ...basePayload,
      target_level: targetLevel,
      topic_title: topicTitle,
      prompt_text: promptText
    };

    let { error: upsertErr } = await client
      .from("speaking_attempts")
      .upsert(fullPayload, { onConflict: "id" });

    // Backward-compatible fallback if new columns have not been added yet
    if (upsertErr && /column|PGRST204/i.test(upsertErr.message || upsertErr.code || "")) {
      const fallbackRes = await client
        .from("speaking_attempts")
        .upsert(basePayload, { onConflict: "id" });
      upsertErr = fallbackRes.error;
    }

    if (upsertErr) {
      takeObj._submittingOrSubmitted = false;
      return { ok: false, error: upsertErr.message };
    }

    // Chỉ hạ is_submitted của các bản cũ SAU KHI bản mới đã lưu thành công
    try {
      await client
        .from("speaking_attempts")
        .update({ is_submitted: false, submitted_at: null })
        .eq("user_id", session.currentAccount.id)
        .eq("question_id", qId)
        .neq("id", takeObj.id);
    } catch (_resetErr) {}

    touchLastActive(true);

    // Clear previous review cache for this question while new 6-hour AI review is scheduled
    delete state.reviewsByQuestionId[qId];

    // Trigger AI grading Edge Function asynchronously with jitter to prevent thundering herd across 50 students
    if (typeof CLOUD.invokeGradeSpeaking === "function") {
      const jitterMs = 400 + Math.floor(Math.random() * 2400);
      const ownerId = session.currentAccount.id;
      const runGradeCall = canRetry => {
        if (!session.currentAccount || session.currentAccount.id !== ownerId || !session.currentAccount.questionsData) return;
        const qdCheck = session.currentAccount.questionsData[qId];
        if (qdCheck && qdCheck.submittedTakeId && qdCheck.submittedTakeId !== takeObj.id) return;

        CLOUD.invokeGradeSpeaking(takeObj.id, {
          promptText,
          topicTitle,
          targetLevel
        })
          .then(gradeRes => {
            if (!session.currentAccount || session.currentAccount.id !== ownerId || !session.currentAccount.questionsData) return;
            const qd = session.currentAccount.questionsData[qId];
            if (gradeRes && gradeRes.ok) {
              if (qd) {
                qd.aiStatus = gradeRes.status || "scheduled";
                if (gradeRes.release_at) qd.aiReleaseAt = gradeRes.release_at;
              }
              if (
                typeof gradeRes.recognized_transcript === "string" &&
                (gradeRes.transcript_source === "audio" ||
                  gradeRes.recognized_transcript.trim().length > (takeObj.transcript || "").trim().length) &&
                gradeRes.recognized_transcript.trim() !== (takeObj.transcript || "").trim()
              ) {
                takeObj.transcript = gradeRes.recognized_transcript.trim();
                updateTakeTranscriptInPlace(takeObj);
              }
              if (state.isTeacher) {
                SA.refreshStudentReviews(true);
              } else {
                const activeTag = document.activeElement ? document.activeElement.tagName : "";
                const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA";
                if (!state.isRecording && !state.isFinalizingRecording && !isTyping && !isAnyAudioPlaying()) {
                  SA.renderApp();
                }
              }
              return;
            }
            const status = Number((gradeRes && gradeRes.httpStatus) || 0);
            const isTransient = status === 0 || status === 429 || status >= 500;
            if (canRetry && isTransient && qd && qd.submittedTakeId === takeObj.id && !state.reviewsByQuestionId[qId]) {
              const retryDelay = 8000 + Math.floor(Math.random() * 7000);
              setTimeout(() => runGradeCall(false), retryDelay);
            }
          })
          .catch(() => {});
      };
      setTimeout(() => runGradeCall(true), jitterMs);
    }

    return {
      ok: true,
      submittedAtIso: nowIso,
      releaseAtIso: defaultReleaseIso,
      targetLevel
    };
  }

  SA.cloudAddVocab = cloudAddVocab;
  SA.cloudRemoveVocab = cloudRemoveVocab;
  SA.cloudCreateAttempt = cloudCreateAttempt;
  SA.cloudDeleteAttempt = cloudDeleteAttempt;
  SA.cloudSubmitAttempt = cloudSubmitAttempt;
})();
