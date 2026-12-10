// ============================================================================
// STUDENT PORTAL — PRACTICE ROOM ASSEMBLY & WORKSPACE LAYOUT
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    formatDuration,
    session,
    state,
    QUESTION_CATALOG,
    getCurrentTopic,
    getCurrentQuestion,
    getMaxRecordingSeconds,
    getQuestionData,
    getAllSubmittedItems
  } = SA;
  const {
    renderAuthView,
    renderPracticeLeftPane,
    renderPracticeRightPane,
    renderSidebarHtml,
    renderTopbarHtml,
    renderHomeContent,
    renderPartTopicsContent,
    renderMySubmissionsContent,
    renderModals
  } = SA.ui;

  function renderPracticeContent() {
    const topic = getCurrentTopic();
    const isPart2 = (topic && topic.part) === "part2";
    const isPart3 = (topic && topic.part) === "part3";
    const question = getCurrentQuestion();
    const qId = question.id;
    const qIdx = state.currentQuestionIndex;
    const totalQ = topic.questions.length;
    const maxRecSec = getMaxRecordingSeconds(topic);
    const maxRecLabel = formatDuration(maxRecSec);
    const lvl = state.selectedLevel;
    const levelData = question.levels[lvl] || question.levels.b1;

    const qData = getQuestionData(qId);
    const attempts = qData.attempts || [];
    const selectedTakeId =
      qData.selectedTakeId || (attempts.length > 0 ? attempts[attempts.length - 1].id : null);
    const submittedTakeId = qData.submittedTakeId || null;
    const selectedTakeObj = attempts.find(a => a.id === selectedTakeId) || null;
    const submittedTakeObj = attempts.find(a => a.id === submittedTakeId) || null;

    const submittedInTopicCount = topic.questions.filter(q => {
      const qd = session.currentAccount.questionsData && session.currentAccount.questionsData[q.id];
      return qd && qd.submittedTakeId;
    }).length;


    const pCtx = {
      topic, isPart2, isPart3, question, qId, qIdx, totalQ,
      maxRecSec, maxRecLabel, lvl, levelData, qData, attempts,
      selectedTakeId, submittedTakeId, selectedTakeObj, submittedTakeObj,
      submittedInTopicCount
    };

    return `
      <main class="practice-workspace" style="flex:1;min-height:0;">
        ${renderPracticeLeftPane(pCtx)}
        ${renderPracticeRightPane(pCtx)}
      </main>

      <nav class="practice-bottom-nav" aria-label="Danh sách câu hỏi">
        <div class="bottom-q-pills">
          <span class="bottom-part-text">${isPart2 ? "Part 2" : isPart3 ? "Part 3" : "Part 1"}</span>
          ${topic.questions
            .map((qItem, idx) => {
              const isActive = idx === qIdx;
              const qd = session.currentAccount.questionsData && session.currentAccount.questionsData[qItem.id];
              const isSubmitted = !!(qd && qd.submittedTakeId);
              return `
                <button
                  type="button"
                  class="q-pill-btn ${isActive ? "active" : ""} ${isSubmitted ? "done" : ""}"
                  data-jump-q="${idx}"
                  title="${isPart2 ? "Tình huống" : isPart3 ? "Đề" : "Câu"} ${idx + 1}${isSubmitted ? " (Đã nộp bài)" : ""}"
                >${idx + 1}</button>
              `;
            })
            .join("")}
          <span class="bottom-q-counter">Đã nộp ${submittedInTopicCount}/${totalQ}</span>
        </div>

        <div class="bottom-nav-actions">
          <button
            type="button"
            class="nav-step-btn"
            id="btn-prev-q"
            ${qIdx === 0 ? "disabled" : ""}
          >
            <i class="fas fa-arrow-left"></i>
            <span>${isPart2 ? "Tình huống trước" : isPart3 ? "Đề trước" : "Câu trước"}</span>
          </button>
          <button
            type="button"
            class="nav-step-btn primary"
            id="btn-next-q"
          >
            <span>${
              qIdx < totalQ - 1
                ? isPart2
                  ? "Tình huống tiếp"
                  : isPart3
                    ? "Đề tiếp"
                    : "Câu tiếp"
                : isPart2
                  ? "Về danh sách Part 2"
                  : isPart3
                    ? "Về danh sách Part 3"
                    : "Về danh sách Part 1"
            }</span>
            <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </nav>
    `;
  }

  function renderWorkspaceLayout() {
    if (!session.currentAccount) return renderAuthView();

    const vocabCount = (session.currentAccount.savedVocab || []).length;
    const totalQuestions = QUESTION_CATALOG.length;
    const submittedTotal = getAllSubmittedItems().length;
    const isPractice = state.view === "practice";
    const isAdminAccount = Boolean(session.currentAccount.isAdmin || state.isTeacher);

    const layoutClasses = [
      "app-layout",
      state.sidebarCollapsed ? "sidebar-collapsed" : "",
      state.mobileSidebarOpen ? "mobile-sidebar-open" : "",
      isPractice ? "focus-lesson-mode split-tab-active" : "",
      isAdminAccount ? "is-admin-account" : ""
    ]
      .filter(Boolean)
      .join(" ");

    let bodyHtml = "";
    if (isPractice) {
      bodyHtml = renderPracticeContent();
    } else if (state.view === "my-submissions") {
      bodyHtml = renderMySubmissionsContent();
    } else if (state.view === "part-topics") {
      bodyHtml = renderPartTopicsContent();
    } else {
      bodyHtml = renderHomeContent();
    }

    return `
      <div class="${layoutClasses}" id="main-app-layout">
        ${renderSidebarHtml(submittedTotal, totalQuestions, vocabCount)}
        <div class="ej-main-shell">
          ${renderTopbarHtml(vocabCount)}
          ${bodyHtml}
        </div>
      </div>
    `;
  }

  SA.ui.renderPracticeContent = renderPracticeContent;
  SA.ui.renderWorkspaceLayout = renderWorkspaceLayout;
})();
