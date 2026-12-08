// ============================================================================
// STUDENT PORTAL — WORKSPACE SIDEBAR NAVIGATION COMPONENT
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    PART1_GROUPS,
    escapeHtml,
    session,
    state,
    getTopicsByPart,
    getCurrentTopic
  } = SA;

  function getTopicProgressState(topic) {
    const questions = (topic && topic.questions) || [];
    const total = questions.length;
    const done = questions.filter(q => {
      const qd = session.currentAccount && session.currentAccount.questionsData && session.currentAccount.questionsData[q.id];
      return qd && qd.submittedTakeId;
    }).length;
    let key = "todo";
    if (total > 0 && done === total) key = "done";
    else if (done > 0) key = "in_progress";
    return { key, done, total };
  }

  function buildPart1GroupedList(topicsList) {
    if (!Array.isArray(PART1_GROUPS) || PART1_GROUPS.length === 0) {
      return [];
    }
    const byId = {};
    (topicsList || []).forEach(t => {
      byId[t.id] = t;
    });
    const used = new Set();
    const groups = [];
    PART1_GROUPS.forEach(g => {
      const items = [];
      (g.topicIds || []).forEach(tid => {
        if (byId[tid]) {
          items.push(byId[tid]);
          used.add(tid);
        }
      });
      if (items.length > 0) {
        groups.push({ group: g, topics: items });
      }
    });
    const rest = (topicsList || []).filter(t => !used.has(t.id));
    if (rest.length > 0) {
      groups.push({
        group: {
          id: "other",
          code: "Khác",
          title: "Chủ đề khác",
          shortTitle: "Khác",
          description: "Các chủ đề bổ sung."
        },
        topics: rest
      });
    }
    return groups;
  }

  function renderSidebarPartCardHtml(partId, pillText, cardTitle, subdividerLabel, topicsList, isCollapsed, toggleBtnId) {
    const isActivePart =
      (state.view === "part-topics" && state.selectedPart === partId) ||
      (state.view === "practice" && (getCurrentTopic().part || "part1") === partId);

    const renderTopicBtn = t => {
      const prog = getTopicProgressState(t);
      const isDone = prog.key === "done";
      const isCurr = state.view === "practice" && state.currentTopicId === t.id;
      return `
        <button
          type="button"
          class="vs-sb-lesson-btn ${isDone ? "submitted" : ""} ${isCurr ? "active" : ""}"
          data-open-topic="${escapeHtml(t.id)}"
          title="${escapeHtml(t.number)}: ${escapeHtml(t.title)} (${escapeHtml(t.titleVi)})"
        >
          <span class="vs-sb-num">${escapeHtml(t.number)}</span>
          <span class="vs-sb-topic-text">${escapeHtml(t.title)}</span>
          ${
            isDone
              ? `<span class="vs-sb-mini-prog">✓</span>`
              : prog.done > 0
                ? `<span class="vs-sb-mini-prog">${prog.done}/${prog.total}</span>`
                : ""
          }
        </button>
      `;
    };

    const p1Grouped = partId === "part1" ? buildPart1GroupedList(topicsList) : [];
    const listInnerHtml =
      partId === "part1" && p1Grouped.length > 0
        ? p1Grouped
            .map(({ group, topics }) => {
              const isOpen = state.sbPart1OpenGroupId === group.id;
              const doneInGroup = topics.filter(t => getTopicProgressState(t).key === "done").length;
              const hasActiveTopic =
                state.view === "practice" && topics.some(t => t.id === state.currentTopicId);
              return `
                <div class="vs-sb-theme-group ${isOpen ? "is-open" : ""}">
                  <button
                    type="button"
                    class="vs-sb-theme-head ${hasActiveTopic ? "has-active" : ""}"
                    data-sb-p1-group="${escapeHtml(group.id)}"
                    aria-expanded="${isOpen ? "true" : "false"}"
                    title="${escapeHtml(group.code)}: ${escapeHtml(group.title)}"
                  >
                    <i class="fas fa-chevron-right vs-sb-theme-caret"></i>
                    <span class="vs-sb-theme-name">${escapeHtml(group.shortTitle || group.title)}</span>
                    <span class="vs-sb-theme-count">${doneInGroup > 0 ? `${doneInGroup}/${topics.length}` : topics.length}</span>
                  </button>
                  ${isOpen ? `<div class="vs-sb-theme-items">${topics.map(renderTopicBtn).join("")}</div>` : ""}
                </div>
              `;
            })
            .join("")
        : topicsList.map(renderTopicBtn).join("");

    return `
      <div class="vs-sb-card ${isCollapsed ? "collapsed" : ""}">
        <div class="vs-sb-card-head">
          <button
            type="button"
            class="ej-sb-item vs-sb-head-btn ${isActivePart ? "active" : ""}"
            data-open-part="${partId}"
            title="${escapeHtml(cardTitle)}"
          >
            <span class="vs-sb-task-pill">${escapeHtml(pillText)}</span>
            <span class="ej-sb-label">${escapeHtml(cardTitle)}</span>
          </button>
          <button
            type="button"
            class="vs-sb-acc-toggle"
            id="${escapeHtml(toggleBtnId)}"
            aria-expanded="${isCollapsed ? "false" : "true"}"
            title="Đóng / Mở danh sách ${escapeHtml(cardTitle)}"
          >
            <i class="fas fa-chevron-down"></i>
          </button>
        </div>

        <div class="vs-sb-card-list">
          <div class="vs-sb-subdivider">${escapeHtml(subdividerLabel)}</div>
          ${listInnerHtml}
        </div>
      </div>
    `;
  }

  function renderSidebarHtml(submittedTotal, totalQuestions, vocabCount) {
    const pct = totalQuestions > 0 ? Math.min(100, Math.round((submittedTotal / totalQuestions) * 100)) : 0;
    const part1Topics = getTopicsByPart("part1");
    const part2Topics = getTopicsByPart("part2");
    const part3Topics = getTopicsByPart("part3");

    return `
      <div class="ej-sidebar-backdrop" id="ej-sidebar-backdrop"></div>

      <aside class="ej-sidebar" id="ej-sidebar" aria-label="Điều hướng khóa học">
        <div class="ej-sidebar-header">
          <button type="button" class="ej-sb-logo-btn" data-sb-nav="home" title="Về trang Tổng quan 3 phần">
            <span class="ej-sb-logo-badge">
              <i class="fas fa-microphone-alt"></i>
            </span>
            <div class="ej-sb-logo-text">
              <span class="ej-sb-logo-main">VSTEP Speaking</span>
              <span class="ej-sb-logo-sub">VSTEP with Mr. Tung</span>
            </div>
          </button>
        </div>

        <nav class="ej-sidebar-nav">
          <div class="ej-sb-group">
            <button
              type="button"
              class="ej-sb-item ${state.view === "home" ? "active" : ""}"
              data-sb-nav="home"
              title="Tổng quan 3 phần thi (Part 1, Part 2, Part 3)"
            >
              <i class="fas fa-compass ej-sb-ico"></i>
              <span class="ej-sb-label">Tổng quan 3 phần</span>
            </button>

            <button
              type="button"
              class="ej-sb-item ${state.view === "my-submissions" ? "active" : ""}"
              data-sb-nav="my-submissions"
              title="Bài nói đã nộp & Bài sửa"
            >
              <i class="fas fa-history ej-sb-ico"></i>
              <span class="ej-sb-label">Bài nói đã nộp</span>
              ${submittedTotal > 0 ? `<span class="ej-sb-count">${submittedTotal}</span>` : ""}
            </button>

            <button
              type="button"
              class="ej-sb-item"
              data-open-vocab-bank="1"
              title="Kho từ vựng đã lưu của bạn"
            >
              <i class="fas fa-bookmark ej-sb-ico"></i>
              <span class="ej-sb-label">Kho từ vựng</span>
              <span class="ej-sb-count vocab-count-sync">${vocabCount}</span>
            </button>
          </div>

          ${renderSidebarPartCardHtml("part1", "P1", "Speaking Part 1", "PART 1 · GIAO TIẾP XÃ HỘI", part1Topics, state.sbPart1Collapsed, "btn-sb-p1-acc")}
          ${renderSidebarPartCardHtml("part2", "P2", "Speaking Part 2", "PART 2 · THẢO LUẬN GIẢI PHÁP", part2Topics, state.sbPart2Collapsed, "btn-sb-p2-acc")}
          ${renderSidebarPartCardHtml("part3", "P3", "Speaking Part 3", "PART 3 · PHÁT TRIỂN CHỦ ĐỀ", part3Topics, state.sbPart3Collapsed, "btn-sb-p3-acc")}
        </nav>

        <div class="vs-sb-footer">
          <div class="vs-sb-progress-card">
            <div class="vs-sb-progress-top">
              <span>Tiến độ nộp bài</span>
              <strong>${submittedTotal}/${totalQuestions}</strong>
            </div>
            <div class="vs-sb-progress-track">
              <div class="vs-sb-progress-fill" style="width:${pct}%;"></div>
            </div>
          </div>

          <button
            type="button"
            class="vs-sb-collapse-footer-btn"
            id="ej-sidebar-collapse-btn"
            title="Thu gọn / Mở rộng thanh điều hướng"
          >
            <i class="fas fa-angle-double-left"></i>
            <span class="ej-sb-label">Thu gọn menu</span>
          </button>
        </div>
      </aside>
    `;
  }

  SA.ui.getTopicProgressState = getTopicProgressState;
  SA.ui.buildPart1GroupedList = buildPart1GroupedList;
  SA.ui.renderSidebarHtml = renderSidebarHtml;
})();
