// ============================================================================
// AI SPEAKING REVIEW PANEL COMPONENT (SHARED BY STUDENT & TEACHER PORTALS)
// ============================================================================

(function () {
  const { escapeHtml } = window.AppUtils.formatters;
  const {
    scoreToBandLabel,
    scoreToShortLetter,
    normalizeScoreRange,
    formatScoreRangeText,
    stripNumericScores,
    extractReviewGradeInfo,
    getBandToneClass
  } = window.AppUtils.score;
  const {
    getSpeakingCategoryBadgeClass,
    buildInlineHighlightedTranscript,
    renderSpeakerMiniBtn
  } = window.AppComponents.reviewHighlighter;

  function renderSpeakingReviewHtml(originalTranscript, reviewJson, meta) {
    if (!reviewJson || typeof reviewJson !== "object") return "";
    const info = meta || {};
    const isTeacherView = Boolean(info.isTeacherView);
    const targetLevel = String(info.targetLevel || "B1").toUpperCase();
    const transcriptSource = String(reviewJson.transcript_source || "").trim();
    const audioFallbackReason = String(reviewJson.audio_fallback_reason || "").trim();
    const spokenText = String(
      typeof reviewJson.recognized_transcript === "string"
        ? reviewJson.recognized_transcript
        : originalTranscript || ""
    ).trim();
    const pronFixes = Array.isArray(reviewJson.pronunciation_fixes) ? reviewJson.pronunciation_fixes : [];
    const corrections = Array.isArray(reviewJson.language_corrections)
      ? reviewJson.language_corrections
      : Array.isArray(reviewJson.corrections)
        ? reviewJson.corrections
        : [];
    const ideaExpansions = Array.isArray(reviewJson.idea_expansions)
      ? reviewJson.idea_expansions
      : Array.isArray(reviewJson.idea_additions)
        ? reviewJson.idea_additions
        : [];
    const criteria = reviewJson.criteria || {};
    const criterionRanges =
      reviewJson.criterion_ranges && typeof reviewJson.criterion_ranges === "object"
        ? reviewJson.criterion_ranges
        : null;
    const criterionScores =
      reviewJson.criterion_scores && typeof reviewJson.criterion_scores === "object"
        ? reviewJson.criterion_scores
        : null;
    const naturalVersion = String(reviewJson.natural_spoken_version || reviewJson.revised_version || "").trim();
    const gradeInfo = extractReviewGradeInfo(reviewJson);
    const cleanBand = gradeInfo.band;
    const scoreRangeText = gradeInfo.rangeText;
    const rawAssessClean = stripNumericScores(reviewJson.level_assessment);
    const cleanOverallComment = stripNumericScores(reviewJson.overall_comment);
    const cleanNextTip = stripNumericScores(reviewJson.next_level_tip);
    const showAssessNote =
      rawAssessClean &&
      rawAssessClean.toLowerCase() !== cleanBand.toLowerCase() &&
      rawAssessClean.length > cleanBand.length + 4;

    const rawSuggestedLevel = String(reviewJson.suggested_level || "").trim().toUpperCase();
    const suggestedLevelLabel =
      rawSuggestedLevel === "C1" || rawSuggestedLevel === "B2" || rawSuggestedLevel === "B1"
        ? rawSuggestedLevel
        : cleanBand.includes("C1")
          ? "C1"
          : cleanBand.includes("B2")
            ? "B2"
            : targetLevel;

    const hasFiveCriterionSchema = Boolean(
      criteria.vocabulary ||
        criteria.pronunciation ||
        criteria.fluency ||
        criteria.discourse_management
    );

    const criteriaItems = (
      hasFiveCriterionSchema
        ? [
            { key: "grammar", scoreKey: "grammar", label: "📐 Ngữ pháp (Grammar)" },
            { key: "vocabulary", scoreKey: "vocabulary", label: "💬 Từ vựng (Vocabulary)" },
            { key: "pronunciation", scoreKey: "pronunciation", label: "🎙️ Phát âm (Pronunciation)" },
            { key: "fluency", scoreKey: "fluency", label: "⚡ Độ trôi chảy (Fluency)" },
            {
              key: "discourse_management",
              scoreKey: "discourse_management",
              label: "🧭 Tổ chức & Phát triển ý (Discourse Management)"
            }
          ]
        : [
            { key: "pronunciation_intonation", scoreKey: "pronunciation", label: "🎙️ Phát âm & Ngữ điệu" },
            { key: "grammar", scoreKey: "grammar", label: "📐 Ngữ pháp & Chia thì" },
            { key: "vocabulary_vietlish", scoreKey: "vocabulary", label: "💬 Dùng từ tự nhiên & Lỗi Vietlish" },
            { key: "coherence_logic", scoreKey: "discourse_management", label: "🧭 Sắp xếp ý logic & Dễ theo dõi" }
          ]
    ).filter(item => criteria[item.key]);

    const bandToneCls = getBandToneClass(cleanBand);

    return `
      <div class="ai-review-panel">
        <div class="ai-review-summary">
          <div class="ai-review-badges">
            ${cleanBand ? `<span class="ai-band-badge ${bandToneCls}">Điểm chữ: ${escapeHtml(cleanBand)}</span>` : ""}
            ${scoreRangeText ? `<span class="ai-score-range-badge ${bandToneCls}">Khoảng điểm: ${escapeHtml(scoreRangeText)}</span>` : ""}
            ${
              !cleanBand && !scoreRangeText
                ? `<span class="ai-level-badge">${isTeacherView ? "Bài chấm cũ chưa có điểm — bấm Chấm lại để cập nhật" : "Đang cập nhật điểm chữ &amp; khoảng điểm"}</span>`
                : ""
            }
            <span class="ai-level-badge">Bài luyện: Level ${escapeHtml(targetLevel)}</span>
            ${showAssessNote ? `<span class="ai-assess-text">${escapeHtml(rawAssessClean)}</span>` : ""}
          </div>
          ${cleanOverallComment ? `<p class="ai-overall-comment">${escapeHtml(cleanOverallComment)}</p>` : ""}
          ${
            cleanNextTip
              ? `<div class="ai-next-step-tip"><strong>💡 Hướng nâng cấp tiếp theo:</strong> ${escapeHtml(cleanNextTip)}</div>`
              : ""
          }

          ${
            criteriaItems.length > 0
              ? `
              <div class="ai-criteria-grid">
                ${criteriaItems
                  .map(item => {
                    const critRange = normalizeScoreRange(
                      criterionRanges ? criterionRanges[item.scoreKey] : null,
                      criterionScores ? criterionScores[item.scoreKey] : null,
                      ""
                    );
                    const critMid = critRange ? (critRange.min + critRange.max) / 2 : null;
                    const critLetter = critMid !== null ? scoreToShortLetter(critMid) : "";
                    const critBand = critMid !== null ? scoreToBandLabel(critMid) : "";
                    const critRangeStr = formatScoreRangeText(critRange, true);
                    return `
                    <div class="ai-criteria-item">
                      <div class="ai-criteria-head">
                        <div class="ai-criteria-label">${escapeHtml(item.label)}</div>
                        ${
                          critRangeStr
                            ? `<span class="ai-criteria-score-tag ${getBandToneClass(critBand)}">${critLetter ? `${escapeHtml(critLetter)} · ` : ""}${escapeHtml(critRangeStr)}</span>`
                            : ""
                        }
                      </div>
                      <div class="ai-criteria-text">${escapeHtml(stripNumericScores(criteria[item.key]))}</div>
                    </div>
                  `;
                  })
                  .join("")}
              </div>
            `
              : ""
          }
        </div>

        <div class="ai-review-block">
          <div class="ai-block-title">1. Lời nói nhận diện từ bản ghi âm &amp; đánh dấu chỗ cần chỉnh</div>
          ${
            transcriptSource === "browser_fallback"
              ? `<div style="font-size:12px;color:#B45309;background:#FFFBEB;border:1px solid #FDE68A;border-radius:6px;padding:6px 10px;margin-bottom:8px;line-height:1.45;">⚠️ ${escapeHtml(audioFallbackReason || "Không đọc được file âm thanh gốc nên AI chấm tạm theo transcript trình duyệt.")}</div>`
              : ""
          }
          <div class="ai-inline-essay">${buildInlineHighlightedTranscript(spokenText, corrections)}</div>
        </div>

        <div class="ai-review-block">
          <div class="ai-block-title">2. Chỉnh phát âm &amp; trọng âm từ cụ thể (${pronFixes.length} từ)</div>
          ${
            pronFixes.length === 0
              ? `<p class="ai-clean-note">✓ Các từ trong bài nói của bạn đều nghe rõ chữ, không có từ nào phát âm sai gây khó hiểu.</p>`
              : `
              <div class="ai-pron-grid">
                ${pronFixes
                  .map(
                    p => `
                    <div class="ai-pron-card">
                      <div class="ai-pron-top">
                        <button
                          type="button"
                          class="vocab-word-click-btn"
                          data-speak-word="${escapeHtml(p.word)}"
                          title="Bấm để nghe phát âm chuẩn: ${escapeHtml(p.word)}"
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                          <span>${escapeHtml(p.word)}</span>
                        </button>
                        ${p.ipa ? `<span class="ai-pron-ipa">${escapeHtml(p.ipa)}</span>` : ""}
                      </div>
                      <p class="ai-pron-issue">${escapeHtml(p.issue_vi)}</p>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            `
          }
        </div>

        <div class="ai-review-block">
          <div class="ai-block-title">3. Góp ý Ngữ pháp, Dùng từ tự nhiên &amp; Nâng cấp diễn đạt (${corrections.length} mục)</div>
          ${
            corrections.length === 0
              ? `<p class="ai-clean-note">✓ Câu trả lời diễn đạt tự nhiên, rõ ý và chuẩn xác.</p>`
              : `
              <div class="ai-corr-table-wrap">
                <table class="ai-corr-table">
                  <thead>
                    <tr>
                      <th style="width:36px;">#</th>
                      <th style="width:36%;">Cách nói cũ → Tự nhiên hơn</th>
                      <th style="width:120px;">Nhóm lỗi</th>
                      <th>Giải thích &amp; Cách diễn đạt tự nhiên</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${corrections
                      .map((c, idx) => {
                        const num = c.id || idx + 1;
                        return `
                          <tr>
                            <td class="ai-col-num">${num}</td>
                            <td class="ai-col-diff">
                              <div class="ai-diff-orig">${escapeHtml(c.original)}</div>
                              <div class="ai-diff-fix-row">
                                <span class="ai-diff-fix">→ ${escapeHtml(c.corrected)}</span>
                                ${renderSpeakerMiniBtn(c.corrected, "Nghe")}
                              </div>
                            </td>
                            <td>
                              <span class="ai-cat-pill ${getSpeakingCategoryBadgeClass(c.category)}">${escapeHtml(c.category || "Ngữ pháp")}</span>
                            </td>
                            <td class="ai-col-why">${escapeHtml(c.explanation_vi || "")}</td>
                          </tr>
                        `;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
          }
        </div>

        ${
          ideaExpansions.length > 0
            ? `
            <div class="ai-review-block">
              <div class="ai-block-title">4. Gợi ý mở rộng &amp; phát triển ý sâu hơn</div>
              <div class="ai-ideas-list">
                ${ideaExpansions
                  .map(it => {
                    const enText = it.suggested_en || it.suggested_sentences_en || "";
                    return `
                      <div class="ai-idea-card">
                        <div class="ai-idea-head-row">
                          ${it.where_vi ? `<div class="ai-idea-where">${escapeHtml(it.where_vi)}</div>` : "<div></div>"}
                          ${enText ? renderSpeakerMiniBtn(enText, "Nghe câu gợi ý") : ""}
                        </div>
                        ${it.issue_vi ? `<p class="ai-idea-issue">${escapeHtml(it.issue_vi)}</p>` : ""}
                        ${enText ? `<div class="ai-idea-en">“${escapeHtml(enText)}”</div>` : ""}
                        ${it.meaning_vi ? `<div class="ai-idea-vi">${escapeHtml(it.meaning_vi)}</div>` : ""}
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          `
            : ""
        }

        ${
          naturalVersion
            ? `
            <details class="ai-revised-details" open>
              <summary class="ai-revised-summary">
                <span>✨ Phiên bản diễn đạt hoàn chỉnh, tự nhiên (giữ nguyên ý của bạn${suggestedLevelLabel ? ` · Gợi ý mức ${escapeHtml(suggestedLevelLabel)}` : ""})</span>
              </summary>
              <div class="ai-revised-body">
                <div style="margin-bottom:8px;">“${escapeHtml(naturalVersion)}”</div>
                <div>${renderSpeakerMiniBtn(naturalVersion, "Nghe mẫu cả câu trả lời để luyện ngữ điệu")}</div>
              </div>
            </details>
          `
            : ""
        }
      </div>
    `;
  }

  window.AppComponents = window.AppComponents || {};
  window.AppComponents.reviewPanel = {
    renderSpeakingReviewHtml
  };
})();
