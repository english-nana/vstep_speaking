// ============================================================================
// STUDENT PORTAL — 6-HOUR AI REVIEW NOTIFICATION BELL COMPONENT
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { CLOUD, escapeHtml, RELEASE_HOURS, session, state, QUESTION_META_BY_ID, getAllSubmittedItems } = SA;

  function renderNotificationBellHtml() {
    if (!session.currentAccount) return "";

    const submittedItems = getAllSubmittedItems();
    const releasedList = submittedItems
      .filter(it => it.releasedReview)
      .sort(
        (a, b) =>
          new Date(b.releasedReview.release_at || 0).getTime() -
          new Date(a.releasedReview.release_at || 0).getTime()
      );

    const pendingList = submittedItems
      .filter(
        it =>
          !it.releasedReview &&
          it.aiReleaseAt &&
          new Date(it.aiReleaseAt).getTime() > Date.now()
      )
      .sort(
        (a, b) =>
          new Date(a.aiReleaseAt || 0).getTime() -
          new Date(b.aiReleaseAt || 0).getTime()
      );

    const unreadCount = releasedList.filter(it => !it.releasedReview.student_seen_at).length;

    let dropdownContentHtml = "";
    if (releasedList.length === 0 && pendingList.length === 0) {
      dropdownContentHtml = `
        <div class="notif-empty-state">
          Chưa có bài sửa nào.<br />Khi bạn ghi âm và nộp bài Speaking, bài sửa chi tiết sẽ tự động được gửi về đây sau ${RELEASE_HOURS} tiếng.
        </div>
      `;
    } else {
      const releasedHtml = releasedList
        .map(it => {
          const rev = it.releasedReview;
          const rj = rev.review_json || {};
          const isUnread = !rev.student_seen_at;
          const fixCount =
            (Array.isArray(rj.pronunciation_fixes) ? rj.pronunciation_fixes.length : 0) +
            (Array.isArray(rj.language_corrections) ? rj.language_corrections.length : 0) +
            (Array.isArray(rj.idea_expansions) ? rj.idea_expansions.length : 0);
          const gradeInfo =
            typeof CLOUD.extractReviewGradeInfo === "function"
              ? CLOUD.extractReviewGradeInfo(rj)
              : { combinedText: CLOUD.formatCleanBandLabel(rj.estimated_band, rj.level_assessment, rj.internal_score) };
          const bandText = gradeInfo.combinedText ? ` · ${gradeInfo.combinedText}` : "";
          const title = `${it.qMeta.partLabel} · ${it.qMeta.topicNumber}: ${it.qMeta.topicTitle} · ${it.qMeta.part === "part2" ? "TH" : it.qMeta.part === "part3" ? "Đề" : "Câu"} ${it.qMeta.questionNum}`;
          return `
            <button
              type="button"
              class="notif-item-btn ${isUnread ? "unread" : ""}"
              data-open-notif-question="${escapeHtml(it.qId)}"
            >
              <div class="notif-item-top">
                <span class="notif-item-tag ${isUnread ? "new-dot" : ""}">
                  ${isUnread ? "Mới · Đã có bài sửa" : "✓ Đã trả bài sửa"}
                </span>
                <span class="notif-item-time">${escapeHtml(CLOUD.formatDateTime(rev.release_at))}</span>
              </div>
              <div class="notif-item-title">${escapeHtml(title)}</div>
              <div class="notif-item-sub">
                Level ${escapeHtml(rev.target_level || it.targetLevel)}${escapeHtml(bandText)} · ${fixCount} mục góp ý · Xem chi tiết →
              </div>
            </button>
          `;
        })
        .join("");

      const pendingHtml = pendingList
        .map(it => {
          const remain = CLOUD.formatRemainingTime(it.aiReleaseAt);
          const title = `${it.qMeta.partLabel} · ${it.qMeta.topicNumber}: ${it.qMeta.topicTitle} · ${it.qMeta.part === "part2" ? "TH" : it.qMeta.part === "part3" ? "Đề" : "Câu"} ${it.qMeta.questionNum}`;
          return `
            <button
              type="button"
              class="notif-item-btn"
              data-open-notif-question="${escapeHtml(it.qId)}"
            >
              <div class="notif-item-top">
                <span class="notif-item-tag" style="background:#FEF3C7;color:#92400E;">⏳ Đang chờ trả bài</span>
                <span class="notif-item-time">Còn ${escapeHtml(remain)}</span>
              </div>
              <div class="notif-item-title">${escapeHtml(title)}</div>
              <div class="notif-item-sub">Dự kiến trả lúc ${escapeHtml(CLOUD.formatDateTime(it.aiReleaseAt))}</div>
            </button>
          `;
        })
        .join("");

      dropdownContentHtml = releasedHtml + pendingHtml;
    }

    return `
      <div class="notif-menu-wrap" id="topbar-notif-wrap">
        <button
          type="button"
          class="notif-bell-btn ${unreadCount > 0 ? "has-unread" : ""}"
          id="topbar-notif-btn"
          title="Thông báo bài sửa"
          aria-expanded="${state.notifOpen ? "true" : "false"}"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          ${
            unreadCount > 0
              ? `<span class="notif-unread-badge">${unreadCount > 9 ? "9+" : unreadCount}</span>`
              : ""
          }
        </button>

        ${
          state.notifOpen
            ? `
            <div class="notif-dropdown" id="topbar-notif-dropdown">
              <div class="notif-dropdown-header">
                <span>Thông báo bài sửa</span>
                <span class="notif-header-sub">Trả sau ${RELEASE_HOURS} tiếng</span>
              </div>
              <div class="notif-dropdown-list">
                ${dropdownContentHtml}
              </div>
            </div>
          `
            : ""
        }
      </div>
    `;
  }

  SA.ui.renderNotificationBellHtml = renderNotificationBellHtml;
})();
