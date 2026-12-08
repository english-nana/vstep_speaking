// ============================================================================
// TEACHER PORTAL — DASHBOARD & STUDENTS TABLE PAGE
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const { CLOUD, escapeHtml, tState } = TP;
  const {
    getFilteredStudents,
    getStudentScopedMetrics,
    getQuestionsTotalForScope,
    hasActiveFilters,
    hasAnyFeedbackOrReview
  } = TP.filters;
  const {
    renderClassBadge,
    renderReadReviewBadge,
    renderSharedFilterBar,
    renderAccountMenuHtml,
    renderStudentSubmissionsSection,
    renderStudentInfoModal
  } = TP.ui;

  function renderCheckingAuthView() {
    return `
      <div class="auth-wrapper">
        <div class="auth-card-box" style="text-align:center;padding:28px 22px;">
          <div style="font-size:14px;font-weight:700;color:#52525B;">
            Đang xác thực tài khoản...
          </div>
        </div>
      </div>
    `;
  }

  // Chỉ hiện mã lớp gọn gàng (ONB204 / CB221), không kèm chữ "Lớp"

  function renderStudentsTableSection() {
    const filteredStudents = getFilteredStudents();
    const totalQuestionsInScope = getQuestionsTotalForScope();
    const filterBarHtml = renderSharedFilterBar(
      `Danh sách học viên · <strong>${filteredStudents.length}</strong> / ${tState.students.length}`,
      false
    );

    if (filteredStudents.length === 0) {
      return `
        ${filterBarHtml}
        <div style="padding:36px 20px;text-align:center;border:2px dashed #D4D4D8;background:#FFFFFF;color:#52525B;border-radius:10px;">
          <p style="font-size:15px;font-weight:700;margin-bottom:4px;">Chưa có học viên nào khớp bộ lọc hiện tại.</p>
        </div>
      `;
    }

    return `
      ${filterBarHtml}
      <div class="teacher-table-wrap">
        <table class="teacher-students-table">
          <thead>
            <tr>
              <th>Học viên</th>
              <th>Lớp</th>
              <th>Tiến độ nộp bài</th>
              <th>Đã đọc bài sửa</th>
              <th style="text-align:right;">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            ${filteredStudents
              .map(st => `
                <tr>
                  <td data-label="Học viên">
                    <div class="student-name-with-info">
                      <span class="student-name-text">${escapeHtml(st.name)}</span>
                      <button
                        type="button"
                        class="student-info-icon-btn"
                        data-open-student-info="${escapeHtml(st.id)}"
                        title="Xem thông tin chi tiết học viên"
                        aria-label="Thông tin học viên ${escapeHtml(st.name)}"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                          <circle cx="12" cy="12" r="10"/>
                          <line x1="12" y1="16" x2="12" y2="12"/>
                          <line x1="12" y1="8" x2="12.01" y2="8"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                  <td data-label="Lớp">${renderClassBadge(st.className)}</td>
                  <td data-label="Tiến độ nộp bài">
                    <strong>${st.metrics.submittedCount}</strong> / ${totalQuestionsInScope} câu
                  </td>
                  <td data-label="Đã đọc bài sửa">${renderReadReviewBadge(st.metrics)}</td>
                  <td data-label="Thao tác" class="td-actions-right">
                    <button
                      type="button"
                      class="top-pill-btn student-view-subs-btn"
                      data-view-student-subs="${escapeHtml(st.id)}"
                    >
                      <span>Xem bài làm (${st.metrics.matchedTotal}) →</span>
                    </button>
                  </td>
                </tr>
              `)
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }


  function renderTeacherDashboard() {
    const totalSubmitted = tState.submissions.filter(s => s.isOfficiallySubmitted).length;
    const totalUngraded = tState.submissions.filter(
      s => s.isOfficiallySubmitted && !hasAnyFeedbackOrReview(s)
    ).length;
    const pendingAiCount = tState.submissions.filter(s => {
      if (!s.isOfficiallySubmitted) return false;
      if (s.aiReview && (s.aiReview.status === "ready" || s.aiReview.status === "no_audio")) return false;
      if (s.aiStatus === "no_audio") return false;
      const wc = String(s.transcript || "").trim().split(/\s+/).filter(Boolean).length;
      if (!s.audioPath && !s.audioUrl && wc < 2) return false;
      return true;
    }).length;

    const selectedStudentObj = tState.selectedStudentId
      ? tState.students.find(s => s.id === tState.selectedStudentId)
      : null;

    return `
      <div class="home-shell">
        <header class="dt-topbar teacher-clean-topbar">
          <div class="dt-topbar-inner">
            <div class="dt-topbar-left-group">
              <button
                type="button"
                class="ej-sb-logo-btn"
                id="btn-brand-reset-view"
                title="Về danh sách học viên"
              >
                <span class="ej-sb-logo-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </span>
                <div class="ej-sb-logo-text">
                  <span class="ej-sb-logo-main">Quản lý Học viên</span>
                  <span class="ej-sb-logo-sub">VSTEP Speaking</span>
                </div>
              </button>
            </div>

            <div class="dt-topbar-right-group teacher-topbar-right">
              <a href="./index.html?view=student" class="top-pill-btn" style="text-decoration:none;" title="Xem giao diện luyện tập của học viên">
                <span>← <span class="topbar-vocab-label-full">Trang học</span></span>
              </a>

              ${
                pendingAiCount > 0 && !tState.aiTableNotice
                  ? `<button type="button" class="top-pill-btn yellow" id="btn-flush-queue" ${tState.flushingQueue ? "disabled" : ""}>
                      <span>${tState.flushingQueue ? "⏳..." : `🔄 Chấm chờ (${pendingAiCount})`}</span>
                    </button>`
                  : ""
              }

              <button type="button" class="top-pill-btn" id="btn-refresh-data" title="Làm mới dữ liệu">
                <span>${tState.loading ? "⏳" : "↻"} <span class="topbar-vocab-label-full">Làm mới</span></span>
              </button>

              <button type="button" class="top-pill-btn yellow" id="btn-export-csv" title="Xuất báo cáo Excel (.csv)">
                <span>📊 <span class="topbar-vocab-label-full">Xuất Excel</span></span>
              </button>

              ${renderAccountMenuHtml()}
            </div>
          </div>
        </header>

        <main class="home-container teacher-compact-container">
          ${
            tState.dbError
              ? `<div style="padding:12px 16px;border:2px solid #DC2626;background:#FEF2F2;color:#B91C1C;font-size:13.5px;font-weight:700;margin-bottom:16px;border-radius:8px;">⚠️ ${escapeHtml(tState.dbError)}</div>`
              : ""
          }
          ${
            tState.aiTableNotice
              ? `<div style="padding:12px 16px;border:2px solid #D97706;background:#FFFBEB;color:#92400E;font-size:13px;font-weight:600;margin-bottom:16px;border-radius:8px;">💡 ${escapeHtml(tState.aiTableNotice)}</div>`
              : ""
          }

          <div class="teacher-stats-grid teacher-stats-3col">
            <div class="teacher-stat-card">
              <div class="teacher-stat-label">Tổng số học viên</div>
              <div class="teacher-stat-value">${tState.students.length}</div>
            </div>
            <div class="teacher-stat-card">
              <div class="teacher-stat-label">Bài đã nộp chính thức</div>
              <div class="teacher-stat-value" style="color:#15803D;">${totalSubmitted}</div>
            </div>
            <div class="teacher-stat-card">
              <div class="teacher-stat-label">Bài chờ chấm / nhận xét</div>
              <div class="teacher-stat-value" style="color:#B45309;">${totalUngraded}</div>
            </div>
          </div>

          ${
            selectedStudentObj
              ? renderStudentSubmissionsSection(selectedStudentObj)
              : renderStudentsTableSection()
          }
        </main>
      </div>
      ${renderStudentInfoModal()}
    `;
  }


  TP.ui.renderCheckingAuthView = renderCheckingAuthView;
  TP.ui.renderStudentsTableSection = renderStudentsTableSection;
  TP.ui.renderTeacherDashboard = renderTeacherDashboard;
})();
