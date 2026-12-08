// ============================================================================
// STUDENT APP — LIVE WEB SPEECH RECOGNITION (STT) FOR RECORDINGS
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { CLOUD, session, state, updateTakeTranscriptInPlace } = SA;

  const rec = {
    mediaRecorder: null,
    activeMediaStream: null,
    activeMicMonitorStop: null,
    isStartingRecording: false,
    recordingSessionSeq: 0,
    activeSpeechSessionSeq: 0,
    finalizedSessionSeq: 0,
    recordingTimer: null,
    speechRecognizer: null,
    persistedTranscript: "",
    sessionFinalText: "",
    sessionInterimText: "",
    latestCreatedTake: null
  };

  function composeCurrentTranscript() {
    return [rec.persistedTranscript, rec.sessionFinalText, rec.sessionInterimText]
      .filter(Boolean)
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function initSpeechRecognitionForSession(sessionSeq) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      rec.speechRecognizer = null;
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = "en-US";
      rec.continuous = true;
      rec.interimResults = true;
      let recFatalError = false;
      let recRestartCount = 0;

      rec.onresult = event => {
        if (sessionSeq !== rec.activeSpeechSessionSeq) return;
        let sFinal = "";
        let sInterim = "";
        for (let i = 0; i < event.results.length; i++) {
          const piece = String((event.results[i][0] && event.results[i][0].transcript) || "").trim();
          if (!piece) continue;
          if (event.results[i].isFinal) {
            sFinal += (sFinal ? " " : "") + piece;
          } else {
            sInterim += (sInterim ? " " : "") + piece;
          }
        }
        rec.sessionFinalText = sFinal;
        rec.sessionInterimText = sInterim;
        const fullText = composeCurrentTranscript();
        state.liveTranscript = fullText;

        const liveEl = document.getElementById("live-transcript-preview");
        if (liveEl) {
          liveEl.textContent = fullText || "Đang lắng nghe giọng nói tiếng Anh của bạn...";
          liveEl.classList.toggle("placeholder", !fullText);
        }

        // If final words arrive right after clicking Stop, append them into the newly created take
        if (
          !state.isRecording &&
          rec.latestCreatedTake &&
          rec.latestCreatedTake._sessionSeq === sessionSeq &&
          !rec.latestCreatedTake._deleted &&
          !rec.latestCreatedTake._submittingOrSubmitted &&
          fullText.length > (rec.latestCreatedTake.transcript || "").length
        ) {
          rec.latestCreatedTake.transcript = fullText;
          updateTakeTranscriptInPlace(rec.latestCreatedTake);
          const client = CLOUD.getClient();
          if (client && session.currentAccount && !session.currentAccount.isLocalPreview) {
            client
              .from("speaking_attempts")
              .update({ transcript: fullText })
              .eq("id", rec.latestCreatedTake.id)
              .eq("user_id", session.currentAccount.id)
              .then(() => {})
              .catch(() => {});
          }
        }
      };

      rec.onerror = event => {
        if (sessionSeq !== rec.activeSpeechSessionSeq) return;
        const errCode = String((event && event.error) || "");
        if (errCode === "not-allowed" || errCode === "service-not-allowed" || errCode === "audio-capture") {
          recFatalError = true;
        }
      };
      rec.onend = () => {
        if (sessionSeq !== rec.activeSpeechSessionSeq) return;
        const uncommitted = [rec.sessionFinalText, rec.sessionInterimText].filter(Boolean).join(" ").trim();
        if (uncommitted) {
          rec.persistedTranscript = [rec.persistedTranscript, uncommitted].filter(Boolean).join(" ").trim();
        }
        rec.sessionFinalText = "";
        rec.sessionInterimText = "";
        state.liveTranscript = rec.persistedTranscript;

        if (
          !recFatalError &&
          sessionSeq === rec.activeSpeechSessionSeq &&
          state.isRecording &&
          rec.speechRecognizer === rec &&
          recRestartCount < 8
        ) {
          recRestartCount++;
          setTimeout(() => {
            if (
              !recFatalError &&
              sessionSeq === rec.activeSpeechSessionSeq &&
              state.isRecording &&
              rec.speechRecognizer === rec
            ) {
              try {
                rec.start();
              } catch (e) {}
            }
          }, 250);
        }
      };

      rec.speechRecognizer = rec;
      rec.start();
    } catch (e) {
      rec.speechRecognizer = null;
    }
  }

  SA.recRuntime = rec;
  SA.composeCurrentTranscript = composeCurrentTranscript;
  SA.initSpeechRecognitionForSession = initSpeechRecognitionForSession;
})();
