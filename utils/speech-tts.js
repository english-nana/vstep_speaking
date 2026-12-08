// ============================================================================
// SHARED TEXT-TO-SPEECH UTILITY (WEB SPEECH API + GOOGLE TTS FALLBACK)
// ============================================================================

(function () {
  function stopSpeakingTts() {
    if (window.currentTtsAudio) {
      try {
        window.currentTtsAudio.pause();
      } catch (_e) {}
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_e) {}
    }
  }

  function speakEnglishText(rawText) {
    const cleanText = String(rawText || "")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]*>?/gm, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!cleanText) return;

    stopSpeakingTts();

    if ("speechSynthesis" in window) {
      try {
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = "en-US";
        utter.rate = 0.92;
        window.speechSynthesis.speak(utter);
        return;
      } catch (_e) {}
    }

    try {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(cleanText)}&tl=en-US&client=tw-ob`;
      const audio = new Audio(url);
      window.currentTtsAudio = audio;
      audio.play().catch(() => {});
    } catch (_e) {}
  }

  window.AppUtils = window.AppUtils || {};
  window.AppUtils.tts = {
    stopSpeakingTts,
    speakEnglishText
  };
})();
