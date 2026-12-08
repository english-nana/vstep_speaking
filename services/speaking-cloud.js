// ============================================================================
// SPEAKING CLOUD FACADE — EXPOSES window.SpeakingCloud FROM MODULAR SERVICES
// ============================================================================

(function () {
  const fmt = window.AppUtils.formatters;
  const score = window.AppUtils.score;
  const auth = window.AppServices.auth;
  const storage = window.AppServices.storage;
  const ai = window.AppServices.aiGrading;
  const reviewPanel = window.AppComponents.reviewPanel;

  const RELEASE_DELAY_HOURS = 6;

  window.SpeakingCloud = {
    CLASS_LIST: fmt.CLASS_LIST,
    RELEASE_DELAY_HOURS,
    getClient: auth.getClient,
    getRedirectUrl: auth.getRedirectUrl,
    signInWithGoogle: auth.signInWithGoogle,
    escapeHtml: fmt.escapeHtml,
    formatDuration: fmt.formatDuration,
    formatDateTime: fmt.formatDateTime,
    formatRemainingTime: fmt.formatRemainingTime,
    getInitials: fmt.getInitials,
    normalizeClassName: fmt.normalizeClassName,
    parseFullNameAndClass: fmt.parseFullNameAndClass,
    formatStoredFullName: fmt.formatStoredFullName,
    renderGoogleIconSvg: fmt.renderGoogleIconSvg,
    fetchAllRows: auth.fetchAllRows,
    uploadRecording: storage.uploadRecording,
    deleteRecording: storage.deleteRecording,
    deleteRecordings: storage.deleteRecordings,
    getSignedAudioUrls: storage.getSignedAudioUrls,
    invalidateSignedAudioUrl: storage.invalidateSignedAudioUrl,
    clearSignedAudioUrlCache: storage.clearSignedAudioUrlCache,
    invokeGradeSpeaking: ai.invokeGradeSpeaking,
    invokeProcessSpeakingQueue: ai.invokeProcessSpeakingQueue,
    isCorrectionOnlyClass: score.isCorrectionOnlyClass,
    scoreToBandLabel: score.scoreToBandLabel,
    scoreToShortLetter: score.scoreToShortLetter,
    scoreToRange: score.scoreToRange,
    normalizeScoreRange: score.normalizeScoreRange,
    formatScoreRangeText: score.formatScoreRangeText,
    extractReviewGradeInfo: score.extractReviewGradeInfo,
    formatCleanBandLabel: score.formatCleanBandLabel,
    getBandToneClass: score.getBandToneClass,
    renderSpeakingReviewHtml: reviewPanel.renderSpeakingReviewHtml
  };
})();
