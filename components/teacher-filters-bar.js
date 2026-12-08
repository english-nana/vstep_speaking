// ============================================================================
// TEACHER PORTAL — SHARED FILTER BAR, BADGES & ACCOUNT MENU COMPONENT
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const {
    CLOUD,
    escapeHtml,
    PARTS_CATALOG,
    LEVEL_FILTER_OPTIONS,
    tState,
    getTeacherDisplayName
  } = TP;
  const { getVisibleTopicsForPart, hasActiveFilters } = TP.filters;

  function renderClassBadge(className) {
    return className
      ? `<span class="class-badge-pill">${escapeHtml(className)}</span>`
      : `<span class="class-badge-pill unassigned">—</span>`;
  }

  function renderReadReviewBadge(metrics) {
    if (!metrics || (metrics.releasedCount === 0 && metrics.pendingCount === 0)) {
      return `<span class="review-read-pill neutral">Chưa có bài sửa</span>`;
    }
    if (metrics.releasedCount === 0 && metrics.pendingCount > 0) {
      return `<span class="review-read-pill waiting">⏳ Chờ trả (${metrics.pendingCount})</span>`;
    }
    if (metrics.seenCount === metrics.releasedCount) {
      return `<span class="review-read-pill read">✓ Đã đọc (${metrics.seenCount}/${metrics.releasedCount})</span>`;
    }
    if (metrics.seenCount === 0) {
      return `<span class="review-read-pill unread">● Chưa đọc (0/${metrics.releasedCount})</span>`;
    }
    return `<span class="review-read-pill partial">Đã đọc ${metrics.seenCount}/${metrics.releasedCount}</span>`;
  }

  function renderSharedFilterBar(countLabel, includeSubmissionStatus) {
    const visibleTopics = getVisibleTopicsForPart();
    const showReset = hasActiveFilters();

    return `
      <div class="teacher-filter-bar">
        <div class="teacher-filter-top">
          <div style="font-size:13.5px;font-weight:700;color:#18181B;">
            ${countLabel}
          </div>
          ${
            showReset
              ? `<button type="button" class="teacher-reset-filter-btn" id="btn-reset-filters">↺ Đặt lại bộ lọc</button>`
              : ""
          }
        </div>

        <div class="teacher-filter-controls">
          <select id="sel-filter-class" class="form-input teacher-filter-item" aria-label="Lọc theo lớp">
            <option value="all" ${tState.filterClass === "all" ? "selected" : ""}>Tất cả lớp</option>
            ${CLOUD.CLASS_LIST.map(
              cls => `<option value="${cls}" ${tState.filterClass === cls ? "selected" : ""}>${cls}</option>`
            ).join("")}
            <option value="unassigned" ${tState.filterClass === "unassigned" ? "selected" : ""}>Chưa chọn lớp</option>
          </select>

          <select id="sel-filter-level" class="form-input teacher-filter-item" aria-label="Lọc theo trình độ">
            ${LEVEL_FILTER_OPTIONS.map(
              opt => `<option value="${escapeHtml(opt.value)}" ${tState.filterLevel === opt.value ? "selected" : ""}>${escapeHtml(opt.label)}</option>`
            ).join("")}
          </select>

          <select id="sel-filter-part" class="form-input teacher-filter-item" aria-label="Lọc theo phần thi">
            <option value="all" ${tState.filterPart === "all" ? "selected" : ""}>Tất cả phần (Part 1–3)</option>
            ${PARTS_CATALOG.map(
              p => `<option value="${p.id}" ${tState.filterPart === p.id ? "selected" : ""}>${escapeHtml(p.label)}</option>`
            ).join("")}
          </select>

          <select id="sel-filter-topic" class="form-input teacher-filter-item" aria-label="Lọc theo chủ đề">
            <option value="all" ${tState.filterTopic === "all" ? "selected" : ""}>
              ${visibleTopics.length > 0 ? `Tất cả chủ đề (${visibleTopics.length})` : "Chưa có chủ đề ở phần này"}
            </option>
            ${visibleTopics
              .map(
                t => `
                <option value="${t.id}" ${tState.filterTopic === t.id ? "selected" : ""}>
                  Đề ${t.number}: ${escapeHtml(t.title)}
                </option>
              `
              )
              .join("")}
          </select>

          ${
            includeSubmissionStatus
              ? `
            <select id="sel-filter-status" class="form-input teacher-filter-item" aria-label="Lọc theo trạng thái">
              <option value="all" ${tState.filterStatus === "all" ? "selected" : ""}>Mọi trạng thái</option>
              <option value="unread_review" ${tState.filterStatus === "unread_review" ? "selected" : ""}>Bài sửa học viên chưa đọc</option>
              <option value="ungraded" ${tState.filterStatus === "ungraded" ? "selected" : ""}>Chưa có bài sửa / nhận xét</option>
              <option value="graded" ${tState.filterStatus === "graded" ? "selected" : ""}>Đã có bài sửa / nhận xét</option>
            </select>
          `
              : ""
          }
        </div>
      </div>
    `;
  }

  function renderAccountMenuHtml() {
    const displayName = getTeacherDisplayName(tState.teacherEmail);
    const initials = displayName === "admin" ? "AD" : CLOUD.getInitials(displayName);

    return `
      <div class="account-menu-wrap" id="teacher-account-menu-wrap">
        <button
          type="button"
          class="user-account-pill"
          id="btn-toggle-account-menu"
          aria-expanded="${tState.accountMenuOpen ? "true" : "false"}"
          title="Tài khoản quản trị"
        >
          <span class="user-initials">${escapeHtml(initials)}</span>
          <span>${escapeHtml(displayName)}</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </button>

        ${
          tState.accountMenuOpen
            ? `
            <div class="account-dropdown" id="teacher-account-dropdown">
              <div class="account-dropdown-meta">
                <div class="account-dropdown-role">${escapeHtml(displayName)}</div>
                <div class="account-dropdown-email">${escapeHtml(tState.teacherEmail || "")}</div>
              </div>
              <button type="button" class="account-logout-item" id="btn-teacher-logout">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                <span>Đăng xuất</span>
              </button>
            </div>
          `
            : ""
        }
      </div>
    `;
  }


  TP.ui = TP.ui || {};
  TP.ui.renderClassBadge = renderClassBadge;
  TP.ui.renderReadReviewBadge = renderReadReviewBadge;
  TP.ui.renderSharedFilterBar = renderSharedFilterBar;
  TP.ui.renderAccountMenuHtml = renderAccountMenuHtml;
})();
