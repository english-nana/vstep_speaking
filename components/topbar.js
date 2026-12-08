// ============================================================================
// STUDENT PORTAL — WORKSPACE TOPBAR COMPONENT
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    escapeHtml,
    session,
    state,
    getInitials,
    getCurrentTopic,
    getCurrentQuestion
  } = SA;
  const { renderNotificationBellHtml } = SA.ui;

  function renderTopbarHtml(vocabCount) {
    const isFocusLesson = state.view === "practice";
    const topic = getCurrentTopic();
    const topicPart = topic && topic.part ? topic.part : "part1";
    const isPart2 = topicPart === "part2";
    const isPart3 = topicPart === "part3";
    const partTag = isPart2 ? "PART 2" : isPart3 ? "PART 3" : "PART 1";
    const backLabel =
      state.prevDashboardView === "my-submissions"
        ? "Bài nói đã nộp"
        : isPart2
          ? "Danh sách Part 2"
          : isPart3
            ? "Danh sách Part 3"
            : "Danh sách Part 1";

    return `
      <header class="dt-topbar">
        <div class="dt-topbar-inner">
          <div class="dt-topbar-left-group">
            ${
              !isFocusLesson
                ? `
              <button
                type="button"
                class="ej-mobile-menu-btn"
                id="ej-mobile-menu-btn"
                title="Mở thanh điều hướng"
                aria-label="Mở menu"
              >
                <i class="fas fa-bars"></i>
              </button>
            `
                : `
              <div class="ej-focus-nav-group">
                <button type="button" class="nb-back-btn" id="btn-back-home">
                  <i class="fas fa-arrow-left"></i>
                  <span>${escapeHtml(backLabel)}</span>
                </button>
                <button type="button" class="dt-topbar-brand" data-sb-nav="home" title="Về trang Tổng quan">
                  <span class="dt-brand-badge"><i class="fas fa-microphone-alt"></i></span>
                  <div class="dt-brand-meta">
                    <span class="dt-brand-tag">VSTEP SPEAKING · ${escapeHtml(partTag)}</span>
                    <span class="dt-brand-title">${escapeHtml(topic.title)}</span>
                  </div>
                </button>
                <span class="dt-topbar-divider" aria-hidden="true"></span>
                <span class="dt-topbar-context">${isPart2 ? "Tình huống" : isPart3 ? "Chủ đề" : "Câu"} ${state.currentQuestionIndex + 1} / ${topic.questions.length} · ${escapeHtml(topic.titleVi)}</span>
              </div>
            `
            }
          </div>

          <div class="dt-topbar-right-group">
            ${
              state.isTeacher
                ? `<a href="./teacher.html" class="top-pill-btn teacher-nav-pill">👨‍🏫 <span class="topbar-vocab-label-full">Quản lý &amp; Xem bài học viên</span></a>`
                : ""
            }

            ${renderNotificationBellHtml()}

            <div class="account-menu-wrap" id="topbar-account-menu-wrap">
              <button
                type="button"
                class="user-account-pill"
                id="btn-toggle-account-menu"
                aria-expanded="${state.accountMenuOpen ? "true" : "false"}"
                title="Tài khoản của bạn"
              >
                <span>${escapeHtml(session.currentAccount.name)}</span>
                <i class="fas fa-chevron-down account-pill-caret" aria-hidden="true"></i>
              </button>

              ${
                state.accountMenuOpen
                  ? `
                  <div class="account-dropdown" id="topbar-account-dropdown">
                    <div class="account-dropdown-meta">
                      <div class="account-dropdown-role">${escapeHtml(session.currentAccount.name)}${session.currentAccount.className && !session.currentAccount.isAdmin ? ` · ${escapeHtml(session.currentAccount.className)}` : ""}</div>
                      <div class="account-dropdown-email">${escapeHtml(session.currentAccount.email || "")}</div>
                    </div>
                    <button type="button" class="account-menu-item" id="btn-open-vocab-bank">
                      <i class="fas fa-bookmark" style="width:14px;text-align:center;"></i>
                      <span>Kho từ vựng của tôi</span>
                      <span class="account-menu-count vocab-count-sync">${vocabCount}</span>
                    </button>
                    <button type="button" class="account-logout-item" id="btn-logout-account">
                      <i class="fas fa-sign-out-alt" style="width:14px;text-align:center;"></i>
                      <span>Đăng xuất</span>
                    </button>
                  </div>
                `
                  : ""
              }
            </div>
          </div>
        </div>
      </header>
    `;
  }

  SA.ui.renderTopbarHtml = renderTopbarHtml;
})();
