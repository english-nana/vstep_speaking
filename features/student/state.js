// ============================================================================
// STUDENT APP — SHARED STATE, CATALOG INDEX & ACCESSOR HELPERS
// ============================================================================

(function () {
  const TOPICS = window.SPEAKING_TOPICS || [];
  const PART1_GROUPS = window.PART1_TOPIC_GROUPS || [];
  const CLOUD = window.SpeakingCloud;
  const escapeHtml = CLOUD.escapeHtml;
  const formatDuration = CLOUD.formatDuration;
  const RELEASE_HOURS = CLOUD.RELEASE_DELAY_HOURS || 6;
  const ADMIN_EMAIL = "mtung0208@gmail.com";
  const IS_LOCALHOST =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  const session = {
    currentAccount: null
  };

  const runtime = {
    lastActiveSyncMs: 0,
    lastReviewsRefreshMs: 0,
    loadingUserId: "",
    loadingUserPromise: null,
    noteSaveTimers: {},
    pendingDraftUploads: {}
  };

  function enterLocalPreviewMode() {
    if (!IS_LOCALHOST) return;
    session.currentAccount = {
      id: "local-preview",
      email: "preview@localhost",
      name: "Xem trước (Local)",
      className: "",
      isAdmin: false,
      isLocalPreview: true,
      savedVocab: [],
      questionsData: {}
    };
    state.isTeacher = false;
    state.needsProfileSetup = false;
    state.reviewsByQuestionId = {};
    state.view = "home";
    SA.renderApp();
  }

  let initialSidebarCollapsed = false;
  try {
    initialSidebarCollapsed = localStorage.getItem("speaking_sidebar_collapsed") === "1";
  } catch (e) {}

  const state = {
    view: "auth", // "auth" | "home" | "part-topics" | "my-submissions" | "practice"
    selectedPart: "part1", // "part1" | "part2" | "part3"
    prevDashboardView: "home",
    authMode: "login", // "login" | "register"
    authError: "",
    authInfo: "",
    authLoading: false,
    authEmail: "",
    authName: "",
    isTeacher: false,
    needsProfileSetup: false,
    profileFormName: "",
    profileFormClass: CLOUD.CLASS_LIST[0],
    profileFormError: "",
    profileSaving: false,
    regSelectedClass: CLOUD.CLASS_LIST[0],
    sidebarCollapsed: initialSidebarCollapsed,
    mobileSidebarOpen: false,
    sbPart1Collapsed: true,
    sbPart2Collapsed: true,
    sbPart3Collapsed: true,
    hubStatusFilter: "all", // "all" | "todo" | "in_progress" | "done"
    part1CollapsedGroups: {},
    sbPart1OpenGroupId: "",
    historyPartFilter: "all", // "all" | "part1" | "part2" | "part3"
    p2OutlineOpen: true,
    p2SwapSituationIdx: 0,
    p2SwapOption2Idx: 0,
    p2SwapHelpIdx: 0,
    revealedPromptSentences: {},
    revealedMindMapNodes: {},
    revealedP3IntroItems: {},
    notifOpen: false,
    accountMenuOpen: false,
    reviewsByQuestionId: {},
    currentTopicId: TOPICS[0] ? TOPICS[0].id : "topic-travelling",
    currentQuestionIndex: 0,
    selectedLevel: "b1", // "b1" | "b2"
    isPreparingMic: false,
    isRecording: false,
    isFinalizingRecording: false,
    recordingSeconds: 0,
    liveTranscript: "",
    isSubmitting: false,
    submitErrorMsg: "",
    vocabModalOpen: false,
    vocabSearchQuery: ""
  };

  // Build catalog and O(1) lookup maps for fast rendering & navigation
  const QUESTION_CATALOG = [];
  const QUESTION_META_BY_ID = {};
  const TOPIC_BY_ID = {};
  const TOPICS_BY_PART = { part1: [], part2: [], part3: [] };
  TOPICS.forEach(t => {
    const partId = t.part || "part1";
    const partLabel = partId === "part2" ? "Part 2" : partId === "part3" ? "Part 3" : "Part 1";
    TOPIC_BY_ID[t.id] = t;
    if (!TOPICS_BY_PART[partId]) TOPICS_BY_PART[partId] = [];
    TOPICS_BY_PART[partId].push(t);
    (t.questions || []).forEach((q, idx) => {
      const meta = {
        part: partId,
        partLabel,
        topicId: t.id,
        topicNumber: t.number,
        topicTitle: t.title,
        topicTitleVi: t.titleVi,
        questionId: q.id,
        questionIndex: idx,
        questionNum: q.num || idx + 1,
        situationTitle: q.situationTitle || "",
        prompt: q.prompt
      };
      QUESTION_CATALOG.push(meta);
      QUESTION_META_BY_ID[q.id] = meta;
    });
  });

  function getTopicsByPart(partId) {
    return TOPICS_BY_PART[partId] || [];
  }

  function getMaxRecordingSeconds(topicObj) {
    const partId = topicObj && topicObj.part ? topicObj.part : "part1";
    if (partId === "part2") return 180;
    if (partId === "part3") return 240;
    return 45;
  }

  function getTopicIdForQuestion(qId) {
    if (QUESTION_META_BY_ID[qId]) return QUESTION_META_BY_ID[qId].topicId;
    const found = TOPICS.find(t => (t.questions || []).some(q => q.id === qId));
    return found ? found.id : state.currentTopicId || "topic-travelling";
  }

  function ensureQuestionData(questionsData, qId) {
    if (!questionsData[qId]) {
      questionsData[qId] = {
        ideaNote: "",
        selectedTakeId: null,
        submittedTakeId: null,
        submittedAt: null,
        submittedAtIso: "",
        targetLevel: "B1",
        aiStatus: "",
        aiReleaseAt: "",
        attempts: []
      };
    }
    return questionsData[qId];
  }

  function clearAllNoteSaveTimers() {
    Object.keys(runtime.noteSaveTimers).forEach(k => {
      clearTimeout(runtime.noteSaveTimers[k]);
      delete runtime.noteSaveTimers[k];
    });
  }

  function revokeTakeBlobUrl(takeObj) {
    if (takeObj && takeObj._isLocalBlobUrl && takeObj.audioDataUrl) {
      try {
        URL.revokeObjectURL(takeObj.audioDataUrl);
      } catch (_e) {}
      takeObj.audioDataUrl = null;
      takeObj._isLocalBlobUrl = false;
    }
  }

  function revokeAllLocalBlobUrls() {
    if (!session.currentAccount || !session.currentAccount.questionsData) return;
    Object.values(session.currentAccount.questionsData).forEach(qd => {
      (qd && qd.attempts ? qd.attempts : []).forEach(att => revokeTakeBlobUrl(att));
    });
  }

  function isAnyAudioPlaying() {
    const players = document.querySelectorAll("audio");
    for (let i = 0; i < players.length; i++) {
      if (!players[i].paused && !players[i].ended) return true;
    }
    return false;
  }

  function touchLastActive(force) {
    const client = CLOUD.getClient();
    if (!client || !session.currentAccount || session.currentAccount.isLocalPreview) return;
    const nowMs = Date.now();
    if (!force && nowMs - runtime.lastActiveSyncMs < 120000) return;
    runtime.lastActiveSyncMs = nowMs;
    client
      .from("profiles")
      .update({ last_active_at: new Date(nowMs).toISOString() })
      .eq("id", session.currentAccount.id)
      .then(() => {})
      .catch(() => {});
  }

  function generateUniqueTakeId() {
    const uidPrefix = session.currentAccount && session.currentAccount.id ? String(session.currentAccount.id).slice(0, 8) : "u";
    let rand = "";
    try {
      if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        rand = crypto.randomUUID().slice(0, 8);
      }
    } catch (_e) {}
    if (!rand) {
      rand = Math.random().toString(36).slice(2, 10);
    }
    return `take_${uidPrefix}_${Date.now()}_${rand}`;
  }

  function updateTakeUploadBadgeInPlace(takeObj) {
    if (!takeObj || !takeObj.id) return;
    const badgeEl = document.querySelector(`[data-upload-badge="${takeObj.id}"]`);
    if (!badgeEl) return;
    if (takeObj.uploadStatus === "uploading") {
      badgeEl.innerHTML = `<span style="font-size:11px;font-weight:600;color:#92400E;background:#FFFBEB;border:1px solid #FDE68A;padding:2px 7px;border-radius:4px;">⏳ Đang lưu âm thanh...</span>`;
    } else if (takeObj.uploadStatus === "failed") {
      badgeEl.innerHTML = `<span style="font-size:11px;font-weight:600;color:#B91C1C;background:#FEF2F2;border:1px solid #FECACA;padding:2px 7px;border-radius:4px;">⚠️ Lưu âm thanh lỗi</span>`;
    } else {
      badgeEl.innerHTML = "";
    }
  }

  function updateTakeTranscriptInPlace(takeObj) {
    if (!takeObj || !takeObj.id) return;
    const pEl = document.querySelector(`[data-take-transcript="${takeObj.id}"]`);
    if (!pEl) return;
    if (takeObj.transcript) {
      pEl.classList.remove("placeholder");
      pEl.textContent = `“${takeObj.transcript}”`;
    }
  }

  function isCorrectionOnlyStudent() {
    return false;
  }

  function getInitials(name) {
    return CLOUD.getInitials ? CLOUD.getInitials(name) : "HV";
  }

  function getQuestionData(qId) {
    if (!session.currentAccount) {
      return {
        ideaNote: "",
        selectedTakeId: null,
        submittedTakeId: null,
        submittedAt: null,
        submittedAtIso: "",
        targetLevel: "B1",
        aiStatus: "",
        aiReleaseAt: "",
        attempts: []
      };
    }
    if (!session.currentAccount.questionsData) session.currentAccount.questionsData = {};
    return ensureQuestionData(session.currentAccount.questionsData, qId);
  }

  function getCurrentTopic() {
    return TOPIC_BY_ID[state.currentTopicId] || TOPICS[0];
  }

  function getCurrentQuestion() {
    const topic = getCurrentTopic();
    if (!topic || !Array.isArray(topic.questions) || topic.questions.length === 0) {
      return {
        id: "unknown",
        num: 1,
        prompt: "",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      };
    }
    const idx = Math.max(0, Math.min(topic.questions.length - 1, state.currentQuestionIndex));
    state.currentQuestionIndex = idx;
    return topic.questions[idx];
  }

  function getAllSubmittedItems() {
    if (!session.currentAccount || !session.currentAccount.questionsData) return [];
    const items = [];
    Object.keys(session.currentAccount.questionsData).forEach(qId => {
      const qd = session.currentAccount.questionsData[qId];
      if (!qd || !qd.submittedTakeId) return;
      const att = (qd.attempts || []).find(a => a.id === qd.submittedTakeId);
      const qMeta = QUESTION_META_BY_ID[qId] || {
        part: "part1",
        partLabel: "Part 1",
        topicId: getTopicIdForQuestion(qId),
        topicNumber: "",
        topicTitle: "VSTEP Speaking",
        topicTitleVi: "",
        questionId: qId,
        questionIndex: 0,
        questionNum: 1,
        situationTitle: "",
        prompt: qId
      };
      const subIso = qd.submittedAtIso || "";
      const relIso =
        qd.aiReleaseAt ||
        (subIso ? new Date(new Date(subIso).getTime() + RELEASE_HOURS * 3600 * 1000).toISOString() : "");
      items.push({
        qId,
        qMeta,
        qd,
        att: att || null,
        submittedAtFormatted: qd.submittedAt || (att ? att.createdAt : ""),
        submittedMs: subIso ? new Date(subIso).getTime() : 0,
        targetLevel: qd.targetLevel || (att && att.targetLevel) || "B1",
        aiReleaseAt: relIso,
        releasedReview: SA.getReleasedReview(qId)
      });
    });
    items.sort((a, b) => (b.submittedMs || 0) - (a.submittedMs || 0));
    return items;
  }

  const SA = {
    TOPICS,
    PART1_GROUPS,
    CLOUD,
    escapeHtml,
    formatDuration,
    RELEASE_HOURS,
    ADMIN_EMAIL,
    IS_LOCALHOST,
    session,
    runtime,
    state,
    QUESTION_CATALOG,
    QUESTION_META_BY_ID,
    TOPIC_BY_ID,
    TOPICS_BY_PART,
    enterLocalPreviewMode,
    getTopicsByPart,
    getMaxRecordingSeconds,
    getTopicIdForQuestion,
    ensureQuestionData,
    clearAllNoteSaveTimers,
    revokeTakeBlobUrl,
    revokeAllLocalBlobUrls,
    isAnyAudioPlaying,
    touchLastActive,
    generateUniqueTakeId,
    updateTakeUploadBadgeInPlace,
    updateTakeTranscriptInPlace,
    isCorrectionOnlyStudent,
    getInitials,
    getQuestionData,
    getCurrentTopic,
    getCurrentQuestion,
    getAllSubmittedItems,
    ui: {},
    events: {}
  };

  window.StudentApp = SA;
})();
