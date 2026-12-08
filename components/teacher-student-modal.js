// ============================================================================
// TEACHER PORTAL — STUDENT INFO MODAL COMPONENT
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const { CLOUD, escapeHtml, tState } = TP;
  const { renderClassBadge } = TP.ui;

  function renderStudentInfoModal() {
    if (!tState.infoModalStudentId) return "";
    const st = tState.students.find(s => s.id === tState.infoModalStudentId);
    if (!st) return "";

    const cachedVocab = tState.vocabCacheByStudentId[st.id];
    const isLoadingVocab = tState.loadingVocabStudentId === st.id && !cachedVocab;
    const vocabItems = Array.isArray(cachedVocab) ? cachedVocab : [];
    const vocabCountText = isLoadingVocab
      ? "Đang tải..."
      : `<strong>${vocabItems.length}</strong> từ đã lưu`;

    return `
      <div class="modal-backdrop" id="student-info-backdrop">
        <div class="modal-panel student-info-modal-panel" onclick="event.stopPropagation()">
          <div class="modal-header" style="background:#FAF8F3;">
            <div>
              <h2 style="font-size:16.5px;font-weight:900;color:#18181B;">
                Thông tin học viên
              </h2>
            </div>
            <button type="button" class="close-modal-btn" id="btn-close-student-info">✕</button>
          </div>

          <div class="modal-body">
            <div class="student-info-list">
              <div class="student-info-row">
                <span class="student-info-label">Họ và tên</span>
                <span class="student-info-value">
                  <strong>${escapeHtml(st.name)}</strong>
                  ${st.className ? ` ${renderClassBadge(st.className)}` : ""}
                </span>
              </div>

              <div class="student-info-row">
                <span class="student-info-label">Địa chỉ Email</span>
                <span class="student-info-value" style="word-break:break-all;">${escapeHtml(st.email || "—")}</span>
              </div>

              <div class="student-info-row">
                <span class="student-info-label">Hoạt động gần nhất</span>
                <span class="student-info-value">${escapeHtml(st.lastActiveAt || "—")}</span>
              </div>

              <div class="student-info-row">
                <span class="student-info-label">Kho từ vựng</span>
                <span class="student-info-value">${vocabCountText}</span>
              </div>
            </div>

            ${
              vocabItems.length > 0
                ? `
                <details class="student-vocab-peek">
                  <summary>Xem danh sách từ vựng đã lưu (${vocabItems.length})</summary>
                  <div class="student-vocab-peek-list">
                    ${vocabItems
                      .slice(0, 40)
                      .map(
                        v => `
                        <div class="student-vocab-peek-item">
                          <strong>${escapeHtml(v.word)}</strong>
                          ${v.meaning ? `<span>— ${escapeHtml(v.meaning)}</span>` : ""}
                        </div>
                      `
                      )
                      .join("")}
                  </div>
                </details>
              `
                : ""
            }

            <div class="student-info-danger-box">
              <button
                type="button"
                class="btn-danger-outline"
                style="width:100%;justify-content:center;height:38px;"
                data-delete-student="${escapeHtml(st.id)}"
                data-delete-student-name="${escapeHtml(st.name)}"
                data-delete-student-email="${escapeHtml(st.email)}"
                ${tState.deletingUserId === st.id ? "disabled" : ""}
              >
                ${tState.deletingUserId === st.id ? "Đang xoá tài khoản..." : "🗑️ Xoá tài khoản học viên"}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }


  TP.ui = TP.ui || {};
  TP.ui.renderStudentInfoModal = renderStudentInfoModal;
})();
