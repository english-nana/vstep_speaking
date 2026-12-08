// ============================================================================
// TEACHER PORTAL — SHARED STATE, CONSTANTS & METADATA HELPERS
// ============================================================================

(function () {
  const TOPICS = window.SPEAKING_TOPICS || [];
  const CLOUD = window.SpeakingCloud;
  const escapeHtml = CLOUD.escapeHtml;
  const formatDuration = CLOUD.formatDuration;
  const RELEASE_HOURS = CLOUD.RELEASE_DELAY_HOURS || 6;
  const ADMIN_EMAIL = "mtung0208@gmail.com";

  // Danh mục phần thi Speaking (Part 1, Part 2, Part 3 đã mở)
  const PARTS_CATALOG = [
    { id: "part1", label: "Part 1 · Social Interaction", shortLabel: "Part 1", ready: true },
    { id: "part2", label: "Part 2 · Solution Discussion", shortLabel: "Part 2", ready: true },
    { id: "part3", label: "Part 3 · Topic Development", shortLabel: "Part 3", ready: true }
  ];

  const LEVEL_FILTER_OPTIONS = [
    { value: "all", label: "Tất cả trình độ" },
    { value: "B1", label: "Mục tiêu B1" },
    { value: "B2", label: "Mục tiêu B2" }
  ];

  const tState = {
    loading: false,
    authenticated: false,
    unauthorizedEmail: "",
    teacherEmail: "",
    teacherUserId: "",
    accountMenuOpen: false,
    infoModalStudentId: "",
    selectedStudentId: "", // "" = danh sách học viên | "<uuid>" = xem bài làm của học viên đó
    deletingUserId: "",
    deletingAttemptId: "",
    gradingAttemptId: "",
    releasingAttemptId: "",
    flushingQueue: false,
    authError: "",
    dbError: "",
    aiTableNotice: "",
    students: [],
    submissions: [],
    submissionsByStudentId: {},
    vocabCacheByStudentId: {},
    loadingVocabStudentId: "",
    signingAudioStudentId: "",
    filterClass: "all", // "all" | "ONB204" | "CB221" | "unassigned"
    filterLevel: "all", // "all" | "B1" | "B2"
    filterPart: "all", // "all" | "part1" | "part2" | "part3"
    filterTopic: "all",
    filterStatus: "all", // "all" | "submitted" | "unread_review" | "ungraded" | "graded"
    savedToastId: ""
  };
  const savingGradeIds = new Set();
  const activeAudioBlobUrls = new Set();

  const runtime = {
    authVerifyInFlight: false,
    dashboardLoadSeq: 0
  };

  function isHiddenAdminAccount(email, rawName) {
    const lowerEmail = String(email || "").trim().toLowerCase();
    const lowerName = String(rawName || "").trim().toLowerCase();
    return (
      lowerEmail === "mtung0208@gmail.com" ||
      lowerEmail.startsWith("mtung0208@") ||
      lowerName === "mtung0208"
    );
  }

  function getTeacherDisplayName(email) {
    const lower = String(email || "").trim().toLowerCase();
    if (lower === "mtung0208@gmail.com" || lower.startsWith("mtung0208@")) {
      return "admin";
    }
    return email ? email.split("@")[0] : "admin";
  }

  function getTopicPartId(topicObj) {
    return (topicObj && topicObj.part) || "part1";
  }

  function getPartShortLabel(partId) {
    const found = PARTS_CATALOG.find(p => p.id === partId);
    return found ? found.shortLabel : "Part 1";
  }

  function buildQuestionMetaMap() {
    const map = {};
    TOPICS.forEach(t => {
      const partId = getTopicPartId(t);
      (t.questions || []).forEach(q => {
        map[q.id] = {
          partId,
          topicId: t.id,
          topicTitle: t.title,
          prompt: q.prompt,
          num: q.num,
          questionObj: q
        };
      });
    });
    return map;
  }

  window.TeacherPortal = {
    TOPICS,
    CLOUD,
    escapeHtml,
    formatDuration,
    RELEASE_HOURS,
    ADMIN_EMAIL,
    PARTS_CATALOG,
    LEVEL_FILTER_OPTIONS,
    tState,
    savingGradeIds,
    activeAudioBlobUrls,
    runtime,
    isHiddenAdminAccount,
    getTeacherDisplayName,
    getTopicPartId,
    getPartShortLabel,
    buildQuestionMetaMap
  };
})();
