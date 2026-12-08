// ============================================================================
// STUDENT PORTAL — SUBMITTED RECORDINGS & AI REVIEWS HISTORY PAGE
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    CLOUD,
    escapeHtml,
    formatDuration,
    RELEASE_HOURS,
    state,
    getAllSubmittedItems,
    isCorrectionOnlyStudent
  } = SA;

  function renderMySubmissionsContent() {
    const allSubmittedItems = getAllSubmittedItems();
    const part1Cnt = allSubmittedItems.filter(it => (it.qMeta.part || "part1") === "part1").length;
    const part2Cnt = allSubmittedItems.filter(it => it.qMeta.part === "part2").length;
    const part3Cnt = allSubmittedItems.filter(it => it.qMeta.part === "part3").length;
    const filterKey = state.historyPartFilter || "all";
    const submittedItems =
      filterKey === "all"
        ? allSubmittedItems
        : allSubmittedItems.filter(it => (it.qMeta.part || "part1") === filterKey);

    return `
      <main class="tej-page-container">
        <header class="tej-hero-header">
          <button type="button" class="tej-back-link" data-sb-nav="home">
            <i class="fas fa-arrow-left"></i> Tổng quan VSTEP Speaking
          </button>
          <div class="tej-eyebrow">VSTEP SPEAKING · SUBMISSION HISTORY</div>
          <h1 class="tej-page-title">LỊCH SỬ BÀI NÓI ĐÃ NỘP &amp; BÀI SỬA</h1>
          <p class="tej-page-subtitle">
            Theo dõi toàn bộ các câu trả lời ghi âm bạn đã nộp, thời gian trả bài sửa sau ${RELEASE_HOURS} tiếng và xem lại chi tiết nhận xét phát âm, ngữ điệu, ngữ pháp, cách diễn đạt &amp; mở rộng ý.
          </p>
        </header>

        <div class="tej-filter-row">
          <div class="tej-filter-pills" role="group" aria-label="Lọc lịch sử bài nộp theo phần thi">
            <button type="button" class="tej-filter-pill ${filterKey === "all" ? "active" : ""}" data-hist-filter="all">
              <span>Tất cả</span>
              <span class="tej-pill-count">${allSubmittedItems.length}</span>
            </button>
            <button type="button" class="tej-filter-pill ${filterKey === "part1" ? "active" : ""}" data-hist-filter="part1">
              <span>Speaking Part 1</span>
              <span class="tej-pill-count">${part1Cnt}</span>
            </button>
            <button type="button" class="tej-filter-pill ${filterKey === "part2" ? "active" : ""}" data-hist-filter="part2">
              <span>Speaking Part 2</span>
              <span class="tej-pill-count">${part2Cnt}</span>
            </button>
            <button type="button" class="tej-filter-pill ${filterKey === "part3" ? "active" : ""}" data-hist-filter="part3">
              <span>Speaking Part 3</span>
              <span class="tej-pill-count">${part3Cnt}</span>
            </button>
          </div>
        </div>

        <div class="tej-section-head">
          <div class="tej-section-head-main">
            <h2 class="tej-section-heading">BÀI NÓI ĐÃ NỘP (${submittedItems.length} CÂU)</h2>
            <span class="tej-section-count">Tự động đồng bộ Supabase Cloud</span>
          </div>
        </div>

        ${
          submittedItems.length === 0
            ? `
            <div class="ej-history-empty">
              <p style="font-size:15.5px;font-weight:700;color:#18181B;margin-bottom:6px;">
                ${allSubmittedItems.length === 0 ? "Bạn chưa nộp bản ghi âm nào." : "Chưa có bài nộp nào trong phần này."}
              </p>
              <p style="font-size:13.5px;margin-bottom:16px;">
                Hãy chọn một chủ đề ở mục <strong>Tổng quan 3 phần</strong> để luyện nói, ghi âm và nộp bài nhé!
              </p>
              <button type="button" class="nb-back-btn" data-sb-nav="home">
                <span>Chọn chủ đề luyện nói →</span>
              </button>
            </div>
          `
            : `
            <div class="ej-history-list">
              ${submittedItems
                .map(it => {
                  const rev = it.releasedReview;
                  const att = it.att;
                  const hasTeacherGrade = Boolean(
                    att && ((att.teacherScore && att.teacherScore.trim()) || (att.teacherFeedback && att.teacherFeedback.trim()))
                  );

                  let statusPillHtml = "";
                  if (rev) {
                    const isUnread = !rev.student_seen_at;
                    const rjHist = rev.review_json || {};
                    const gradeHist =
                      typeof CLOUD.extractReviewGradeInfo === "function"
                        ? CLOUD.extractReviewGradeInfo(rjHist)
                        : { combinedText: CLOUD.formatCleanBandLabel(rjHist.estimated_band, rjHist.level_assessment, rjHist.internal_score) };
                    const band = gradeHist.combinedText ? ` · ${gradeHist.combinedText}` : "";
                    statusPillHtml = isUnread
                      ? `<span class="tej-card-type-pill is-accent">Mới · Đã có bài sửa${escapeHtml(band)}</span>`
                      : `<span class="tej-status-pill is-done">✓ Đã có bài sửa${escapeHtml(band)}</span>`;
                  } else {
                    const remain = it.aiReleaseAt ? CLOUD.formatRemainingTime(it.aiReleaseAt) : "";
                    statusPillHtml = remain
                      ? `<span class="tej-card-type-pill is-accent">⏳ Trả bài sửa sau ${escapeHtml(remain)}</span>`
                      : `<span class="tej-card-type-pill">Đang hoàn tất bài sửa</span>`;
                  }

                  return `
                    <div class="ej-history-card">
                      <div class="ej-history-left">
                        <div class="ej-history-badges">
                          <span class="tej-card-type-pill">
                            ${escapeHtml(it.qMeta.partLabel || "Part 1")} · ${escapeHtml(it.qMeta.topicNumber)} · ${it.qMeta.part === "part2" ? "Tình huống" : it.qMeta.part === "part3" ? "Đề" : "Câu"} ${it.qMeta.questionNum}
                          </span>
                          <span class="tej-card-type-pill" style="background:#FFFFFF;">
                            Level ${escapeHtml(it.targetLevel)}${att ? ` · ${formatDuration(att.durationSec)}` : ""}
                          </span>
                          ${statusPillHtml}
                          ${
                            hasTeacherGrade
                              ? `<span class="tej-status-pill is-done">👨‍🏫 GV đã nhận xét${att.teacherScore ? ` (${escapeHtml(att.teacherScore)})` : ""}</span>`
                              : ""
                          }
                        </div>

                        <div class="ej-history-title">
                          ${escapeHtml(it.qMeta.topicTitle)} — ${escapeHtml(it.qMeta.topicTitleVi)}
                        </div>
                        <div class="ej-history-prompt">“${escapeHtml(it.qMeta.prompt)}”</div>
                        <div class="ej-history-meta">
                          Đã nộp lúc ${escapeHtml(it.submittedAtFormatted || "—")}
                        </div>
                      </div>

                      <button
                        type="button"
                        class="nb-back-btn"
                        data-history-open-question="${escapeHtml(it.qId)}"
                      >
                        <span>${rev ? "Xem bài sửa →" : "Mở câu hỏi →"}</span>
                      </button>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `
        }
      </main>
    `;
  }

  SA.ui.renderMySubmissionsContent = renderMySubmissionsContent;
})();
