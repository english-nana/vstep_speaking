// ============================================================================
// EVALUATOR FEEDBACK CARD RENDERER & window.SpeakingEvaluator FACADE
// ============================================================================

(function () {
  const { scoreToRange, formatScoreRangeText } = window.AppUtils.score;
  const { scoreToBandInfo, buildCriterionRanges, evaluate } = window.EvaluatorModules.core;

  function renderFeedbackCardHtml(res, escFn) {
    if (!res) return "";
    const esc = escFn || (s => String(s || ""));
    // Hiển thị đầy đủ cả điểm chữ và khoảng điểm số (không hiển thị điểm tuyệt đối đơn lẻ)
    const rangeText =
      res.scoreRangeText ||
      (res.scoreRange ? formatScoreRangeText(res.scoreRange, true) : res.score !== null && res.score !== undefined ? formatScoreRangeText(scoreToRange(res.score), true) : "");
    const scorePill =
      res.hasTranscript && res.levelLabel
        ? `
          <div class="ai-eval-score-group">
            <span class="ai-eval-score-pill tone-${esc(res.badgeTone)}">${esc(res.levelLabel)}</span>
            ${rangeText ? `<span class="ai-eval-range-pill tone-${esc(res.badgeTone)}">${esc(rangeText)}</span>` : ""}
          </div>
        `
        : `<span class="ai-eval-score-pill tone-neutral">${esc(res.levelLabel)}</span>`;

    if (!res.hasTranscript) {
      const fallbackItems = [];
      if (res.summary) fallbackItems.push(res.summary);
      if (res.tip) fallbackItems.push(res.tip);
      return `
        <div class="ai-eval-card">
          <div class="ai-eval-header">
            <div class="ai-eval-title-wrap">
              <span class="ai-eval-title">Nhận xét &amp; Sửa lỗi bài nói</span>
            </div>
            ${scorePill}
          </div>
          <ul class="ai-eval-list">
            ${fallbackItems.map(text => `<li>${esc(text)}</li>`).join("")}
          </ul>
        </div>
      `;
    }

    const critLabels = [
      { key: "grammar", label: "Ngữ pháp" },
      { key: "vocabulary", label: "Từ vựng" },
      { key: "pronunciation", label: "Phát âm" },
      { key: "fluency", label: "Trôi chảy" },
      { key: "discourse_management", label: "Tổ chức ý" }
    ];
    const critRanges = res.criterionRanges || buildCriterionRanges(res.criterionScores);
    const critStripHtml = critRanges
      ? `
        <div class="ai-eval-criteria-strip">
          ${critLabels
            .map(c => {
              const rg = critRanges[c.key];
              if (!rg) return "";
              const mid = (rg.min + rg.max) / 2;
              const info = scoreToBandInfo(mid);
              return `<span class="ai-eval-crit-chip tone-${esc(info.badgeTone)}"><strong>${esc(c.label)}:</strong> ${esc(info.shortLetter)} · ${esc(formatScoreRangeText(rg, false))}</span>`;
            })
            .join("")}
        </div>
      `
      : "";

    const errorsHtml =
      res.errors && res.errors.length > 0
        ? `
          <div class="ai-eval-errors-list">
            ${res.errors
              .map(
                err => `
              <div class="ai-eval-error-item">
                <div class="ai-eval-fix-line">
                  <span class="ai-err-wrong">“${esc(err.wrong)}”</span>
                  <span>→</span>
                  <span class="ai-err-fix">“${esc(err.fix)}”</span>
                </div>
                <div class="ai-err-reason">${esc(err.reason)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        `
        : "";

    const rewriteHtml = res.correctedSentence
      ? `
        <div class="ai-eval-rewrite">
          <div class="ai-eval-rewrite-label">Gợi ý diễn đạt lại đúng theo ý của bạn:</div>
          <div class="ai-eval-rewrite-text">“${esc(res.correctedSentence)}”</div>
        </div>
      `
      : "";

    const notesHtml =
      res.notes && res.notes.length > 0
        ? `
          <ul class="ai-eval-list">
            ${res.notes.map(text => `<li>${esc(text)}</li>`).join("")}
          </ul>
        `
        : "";

    return `
      <div class="ai-eval-card">
        <div class="ai-eval-header">
          <div class="ai-eval-title-wrap">
            <span class="ai-eval-title">Nhận xét &amp; Sửa lỗi bài nói</span>
          </div>
          ${scorePill}
        </div>
        ${critStripHtml}
        ${errorsHtml}
        ${rewriteHtml}
        ${notesHtml}
      </div>
    `;
  }

  window.SpeakingEvaluator = {
    evaluate,
    scoreToRange,
    formatScoreRangeText,
    renderFeedbackCardHtml
  };
})();
