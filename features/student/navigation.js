// ============================================================================
// STUDENT APP — MAIN RENDER ENTRY & TOPIC/QUESTION NAVIGATION
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    session,
    state,
    TOPIC_BY_ID,
    QUESTION_META_BY_ID,
    getCurrentTopic,
    getCurrentQuestion
  } = SA;
  const { stopSpeakingTts } = window.AppUtils.tts;
  const { renderAuthView, renderProfileSetupView, renderWorkspaceLayout, renderModals } = SA.ui;

  function renderApp() {
    const root = document.getElementById("app");
    if (!root) return;

    const leftPane = document.querySelector(".left-pane");
    const rightPane = document.querySelector(".right-pane");
    const sbNav = document.querySelector(".ej-sidebar-nav");
    const savedLeftScroll = leftPane ? leftPane.scrollTop : 0;
    const savedRightScroll = rightPane ? rightPane.scrollTop : 0;
    const savedSbScroll = sbNav ? sbNav.scrollTop : 0;

    let mainHtml = "";
    if (state.view === "auth" || !session.currentAccount) {
      mainHtml = renderAuthView();
    } else if (state.needsProfileSetup) {
      mainHtml = renderProfileSetupView();
    } else {
      mainHtml = renderWorkspaceLayout();
    }

    root.innerHTML = mainHtml + renderModals();

    const nextLeftPane = document.querySelector(".left-pane");
    const nextRightPane = document.querySelector(".right-pane");
    const nextSbNav = document.querySelector(".ej-sidebar-nav");
    if (nextLeftPane) nextLeftPane.scrollTop = savedLeftScroll;
    if (nextRightPane) nextRightPane.scrollTop = savedRightScroll;
    if (nextSbNav) nextSbNav.scrollTop = savedSbScroll;

    SA.bindEvents();
  }

  function syncSidebarAccordionForPart(activePart) {
    state.sbPart1Collapsed = activePart !== "part1";
    state.sbPart2Collapsed = activePart !== "part2";
    state.sbPart3Collapsed = activePart !== "part3";
  }

  function openTopicAndQuestion(topicId, qIdx, scrollToSubmitted) {
    stopSpeakingTts();
    if (state.isRecording) SA.stopRecording(getCurrentQuestion().id);
    else if (state.isPreparingMic) SA.forceCleanupActiveRecordingResources();
    if (state.view === "home" || state.view === "part-topics" || state.view === "my-submissions") {
      state.prevDashboardView = state.view;
    }
    const targetTopic = TOPIC_BY_ID[topicId];
    const targetPart = (targetTopic && targetTopic.part) || "part1";
    state.selectedPart = targetPart;
    syncSidebarAccordionForPart(targetPart);
    if (targetPart === "part1" && targetTopic && targetTopic.groupId) {
      state.sbPart1OpenGroupId = targetTopic.groupId;
    }
    state.currentTopicId = topicId;
    state.currentQuestionIndex = Math.max(0, qIdx || 0);
    state.submitErrorMsg = "";
    state.mobileSidebarOpen = false;
    state.notifOpen = false;
    state.accountMenuOpen = false;

    const qObj = getCurrentQuestion();
    if (qObj && session.currentAccount && session.currentAccount.questionsData && session.currentAccount.questionsData[qObj.id]) {
      const savedLvl = String(session.currentAccount.questionsData[qObj.id].targetLevel || "").toLowerCase();
      if (savedLvl === "b1" || savedLvl === "b2") {
        state.selectedLevel = savedLvl;
      }
    }

    state.view = "practice";
    if (qObj) {
      SA.markReviewAsSeen(qObj.id);
    }
    renderApp();
    if (qObj) {
      SA.ensureSignedUrlsForQuestion(qObj.id);
    }

    if (scrollToSubmitted) {
      setTimeout(() => {
        const anchor = document.getElementById("submitted-take-anchor");
        if (anchor) {
          anchor.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 90);
    } else {
      const lp = document.querySelector(".left-pane");
      const rp = document.querySelector(".right-pane");
      if (lp) lp.scrollTop = 0;
      if (rp) rp.scrollTop = 0;
    }
  }

  function openQuestionById(qId, scrollToSubmitted) {
    const meta = QUESTION_META_BY_ID[qId];
    if (!meta) return;
    openTopicAndQuestion(meta.topicId, meta.questionIndex, scrollToSubmitted);
  }

  function switchQuestion(newIndex) {
    const topic = getCurrentTopic();
    if (newIndex < 0 || newIndex >= topic.questions.length) return;
    stopSpeakingTts();
    if (state.isRecording) SA.stopRecording(getCurrentQuestion().id);
    else if (state.isPreparingMic) SA.forceCleanupActiveRecordingResources();
    state.currentQuestionIndex = newIndex;
    state.submitErrorMsg = "";
    const nextQ = getCurrentQuestion();
    if (nextQ) {
      SA.markReviewAsSeen(nextQ.id);
    }
    renderApp();
    if (nextQ) {
      SA.ensureSignedUrlsForQuestion(nextQ.id);
    }
    const lp = document.querySelector(".left-pane");
    const rp = document.querySelector(".right-pane");
    if (lp) lp.scrollTop = 0;
    if (rp) rp.scrollTop = 0;
  }

  SA.renderApp = renderApp;
  SA.syncSidebarAccordionForPart = syncSidebarAccordionForPart;
  SA.openTopicAndQuestion = openTopicAndQuestion;
  SA.openQuestionById = openQuestionById;
  SA.switchQuestion = switchQuestion;
})();
