// ============================================================================
// STUDENT PORTAL — PRACTICE ROOM RIGHT PANE (GUIDE, MODEL ANSWER & VOCAB)
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { escapeHtml, session, state } = SA;

  function renderPracticeRightPane(pCtx) {
    const {
      topic, isPart2, isPart3, question, qId, qIdx, totalQ,
      lvl, levelData, submittedInTopicCount
    } = pCtx;

    return `
        <!-- RIGHT PANE: GỢI Ý DÀN BÀI (5 SECTIONS + CLICK-TO-HEAR VOCAB WITH IPA) -->
        <aside class="right-pane" aria-label="Gợi ý dàn bài">
          <div class="right-pane-inner">
            ${(() => {
              const hasAnalysis = Boolean(
                question.analysis &&
                  (question.analysis.questionType || question.analysis.tense || question.analysis.length)
              );
              const hasStrategy = Boolean(
                levelData &&
                  ((Array.isArray(levelData.vietnameseStory) && levelData.vietnameseStory.length > 0) ||
                    (Array.isArray(levelData.strategy) && levelData.strategy.length > 0))
              );
              const hasModel = Boolean(levelData && String(levelData.modelAnswer || "").trim());
              const activePitfalls =
                levelData && Array.isArray(levelData.pitfalls) && levelData.pitfalls.length > 0
                  ? levelData.pitfalls
                  : Array.isArray(question.pitfalls)
                    ? question.pitfalls
                    : [];
              const hasPitfalls = activePitfalls.length > 0;
              const hasVocab = Boolean(levelData && Array.isArray(levelData.vocab) && levelData.vocab.length > 0);
              const hasPart23Guide = Boolean(
                (isPart2 && ((levelData && levelData.optionGuide) || question.optionGuide)) ||
                (isPart3 && Array.isArray((levelData && levelData.ideaGuide) || question.ideaGuide) && ((levelData && levelData.ideaGuide) || question.ideaGuide).length > 0)
              );
              const hasLessonContent = hasAnalysis || hasStrategy || hasModel || hasPitfalls || hasVocab || hasPart23Guide;

              if (!hasLessonContent) {
                return `
                  <div class="guide-top-bar">
                    <div class="guide-title">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                      <span>Gợi ý dàn bài</span>
                    </div>
                  </div>
                  <section class="guide-section" style="margin-top:8px;">
                    <div class="guide-section-header">
                      <h2 class="guide-section-title">Nội dung bài học đang được cập nhật</h2>
                    </div>
                    <p style="margin:0;font-size:14px;line-height:1.65;color:#52525B;">
                      Phần gợi ý lập luận, bài nói mẫu (Level B1 &amp; B2), lỗi cần tránh và bảng từ vựng cho chủ đề <strong>${escapeHtml(topic.title)}</strong> đang được biên soạn và sẽ cập nhật sớm.
                    </p>
                    <p style="margin:10px 0 0;font-size:13.5px;line-height:1.6;color:#71717A;">
                      Trong lúc này, bạn vẫn có thể đọc câu hỏi ở khung bên trái, bấm <strong>Bắt đầu ghi âm</strong> để tự luyện phản xạ (2–3 câu theo mạch Trả lời → Lý do → Ví dụ) và nộp bài bình thường.
                    </p>
                  </section>
                `;
              }

              const activePart1Links =
                levelData && Array.isArray(levelData.part1Links) && levelData.part1Links.length > 0
                  ? levelData.part1Links
                  : Array.isArray(question.part1Links)
                    ? question.part1Links
                    : [];
              const formattedModelAnswer = String((levelData && levelData.modelAnswer) || "").replace(
                /<span\s+class="p1-reused"\s+data-p1-ref="([^"]+)"/g,
                '<sup class="p1-ref" aria-hidden="true">$1</sup><span class="p1-reused" data-p1-ref="$1"'
              );

              return `
            <div class="guide-top-bar">
              <div class="guide-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                <span>Gợi ý dàn bài</span>
              </div>

              <div class="level-switch-group" role="group" aria-label="Chọn Level B1 hoặc B2">
                <button type="button" class="level-switch-btn ${lvl === "b1" ? "active" : ""}" data-level="b1">Level B1</button>
                <button type="button" class="level-switch-btn ${lvl === "b2" ? "active" : ""}" data-level="b2">Level B2</button>
              </div>
            </div>

            ${
              (isPart2 || isPart3) && activePart1Links.length > 0
                ? `
            <div class="p2-part1-tags-box" aria-label="Chủ đề Speaking Part 1 liên quan">
              <div class="p2-part1-tags-label">
                <i class="fas fa-link" aria-hidden="true"></i>
                <span>Áp dụng từ vựng &amp; ý tưởng từ Speaking Part 1:</span>
              </div>
              <div class="p2-part1-tags-list">
                ${activePart1Links
                  .map(
                    link => `
                  <span
                    class="p2-part1-tag-pill"
                    title="${escapeHtml(link.note ? `Part 1 · ${link.number}. ${link.title}: ${link.note}` : `Part 1 · ${link.number}. ${link.title}`)}"
                  >
                    <span class="p2-part1-tag-num">${escapeHtml(link.number)}</span>
                    <span>${escapeHtml(link.title)}</span>
                  </span>
                `
                  )
                  .join("")}
              </div>
            </div>
            `
                : ""
            }

            ${
              isPart2 || isPart3
                ? `
            <section class="guide-section">
              <div class="guide-section-header">
                <h2 class="guide-section-title">${isPart3 ? "I. Phân tích đề & Triển khai 3 ý sơ đồ" : "I. Phân tích câu hỏi"}</h2>
              </div>
              ${
                (() => {
                  const activeOptionGuide = (levelData && levelData.optionGuide) || question.optionGuide;
                  const activeIdeaGuide = (levelData && levelData.ideaGuide) || question.ideaGuide;
                  if (isPart2 && activeOptionGuide) {
                    const optList = activeOptionGuide.easiestOptions || [];
                    const firstColLabel =
                      optList.length === 1 ? "Lựa chọn trong bài mẫu" : "2 lựa chọn dễ nói nhất";
                    return `
                  <div class="vocab-table-wrap">
                    <table class="vocab-table p2-option-table">
                      <thead>
                        <tr>
                          <th style="width:34%;">${firstColLabel}</th>
                          <th>Gợi ý lý do</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${optList
                          .map(
                            opt => `
                            <tr>
                              <td class="p2-opt-name"><strong>${escapeHtml(opt.option)}</strong></td>
                              <td>
                                <ul class="p2-opt-reasons-list">
                                  ${(opt.reasons || []).map(r => `<li>${escapeHtml(r)}</li>`).join("")}
                                </ul>
                              </td>
                            </tr>
                          `
                          )
                          .join("")}
                      </tbody>
                    </table>
                  </div>

                  <div class="p2-reject-box">
                    <div class="p2-reject-title">Gợi ý lý do không chọn 2 lựa chọn còn lại</div>
                    <ul class="guide-bullets" style="margin:0;">
                      ${(activeOptionGuide.rejectReasons || [])
                        .map(
                          item => `<li><strong>${escapeHtml(item.option)}:</strong> ${escapeHtml(item.whyNot)}</li>`
                        )
                        .join("")}
                    </ul>
                  </div>
                `;
                  }
                  if (isPart3 && Array.isArray(activeIdeaGuide) && activeIdeaGuide.length > 0) {
                    return `
                  <div class="vocab-table-wrap">
                    <table class="vocab-table p2-option-table p3-idea-table">
                      <thead>
                        <tr>
                          <th style="width:30%;text-align:center;">Ý trong sơ đồ</th>
                          <th>Gợi ý triển khai chi tiết</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${activeIdeaGuide
                          .map(
                            (row, rIdx) => `
                            <tr>
                              <td class="p3-idea-cell">
                                <div class="p3-idea-cell-label">${escapeHtml(row.label || `Idea ${rIdx + 1}`)}</div>
                                <div class="p3-idea-cell-name">${escapeHtml(row.idea)}</div>
                              </td>
                              <td>
                                <ul class="p2-opt-reasons-list">
                                  ${(row.points || []).map(p => `<li>${escapeHtml(p)}</li>`).join("")}
                                </ul>
                              </td>
                            </tr>
                          `
                          )
                          .join("")}
                      </tbody>
                    </table>
                  </div>
                `;
                  }
                  return `
                  <ul class="guide-bullets">
                    <li><strong>Loại câu hỏi:</strong> ${escapeHtml(question.analysis.questionType)}</li>
                    <li><strong>Thì &amp; Cấu trúc câu:</strong> ${escapeHtml(question.analysis.tense)}</li>
                    <li><strong>Độ dài:</strong> ${escapeHtml(question.analysis.length)}</li>
                  </ul>
                `;
                })()
              }
            </section>
              `
                : ""
            }

            ${
              !isPart2 && !isPart3
                ? `
                <section class="guide-section">
                  <div class="guide-section-header">
                    <h2 class="guide-section-title">I. Gợi ý lập luận</h2>
                    ${
                      Array.isArray(levelData.vietnameseStory) && levelData.vietnameseStory.length > 0
                        ? `<span style="font-size:11.5px;color:#71717A;">Câu chuyện của em là gì?</span>`
                        : ""
                    }
                  </div>
                  ${
                    Array.isArray(levelData.vietnameseStory) && levelData.vietnameseStory.length > 0
                      ? `
                        <p class="vi-story-paragraph">
                          ${levelData.vietnameseStory
                            .map(
                              seg =>
                                `${seg.tag ? `<span class="vi-story-tag">(${escapeHtml(seg.tag)})</span> ` : ""}${escapeHtml(seg.text)}`
                            )
                            .join(" ")}
                        </p>
                      `
                      : `
                        <ol class="guide-numbered">
                          ${levelData.strategy
                            .map(item => `<li><strong>${escapeHtml(item.label)}:</strong> ${escapeHtml(item.text)}</li>`)
                            .join("")}
                        </ol>
                      `
                  }
                </section>
              `
                : ""
            }

            <section class="guide-section">
              <div class="guide-section-header">
                <h2 class="guide-section-title">${isPart2 || isPart3 ? "II. Bài nói mẫu" : "II. Câu trả lời mẫu"}</h2>
                <button type="button" class="listen-sample-btn" id="btn-listen-sample">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
                  <span>${isPart2 || isPart3 ? "Nghe bài nói mẫu" : "Nghe câu trả lời mẫu"}</span>
                </button>
              </div>
              <blockquote class="sample-answer-blockquote ${isPart2 || isPart3 ? "part2-sample" : ""}">
                ${formattedModelAnswer}
              </blockquote>
            </section>

            ${
              isPart3 && Array.isArray(question.followUpQuestions) && question.followUpQuestions.length > 0
                ? `
              <section class="guide-section">
                <div class="guide-section-header">
                  <h2 class="guide-section-title">III. Gợi ý trả lời câu hỏi mở rộng (Follow-up)</h2>
                </div>
                <div class="p3-fq-guide-list">
                  ${question.followUpQuestions
                    .map((fq, fIdx) => {
                      const sampleAns = lvl === "b2" ? fq.b2Answer || fq.b1Answer : fq.b1Answer || fq.b2Answer;
                      return `
                        <div class="p3-fq-guide-card">
                          <div class="p3-fq-guide-head">
                            <div class="p3-fq-guide-q">
                              <span class="p3-fq-num">${fIdx + 1}</span>
                              <span>${escapeHtml(fq.en)}</span>
                            </div>
                            ${
                              sampleAns
                                ? `
                              <button type="button" class="listen-sample-btn p3-fq-listen-btn" data-speak-word="${escapeHtml(sampleAns)}" title="Nghe câu trả lời mẫu">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                                <span>Nghe</span>
                              </button>
                            `
                                : ""
                            }
                          </div>
                          ${sampleAns ? `<p class="p3-fq-guide-ans">${escapeHtml(sampleAns)}</p>` : ""}
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              </section>
            `
                : ""
            }

            <section class="guide-section is-amber-tips">
              <div class="guide-section-header">
                <h2 class="guide-section-title"><i class="fas fa-lightbulb" style="margin-right:6px;"></i>${isPart3 ? "IV. Lỗi cần tránh" : "III. Lỗi cần tránh"}</h2>
              </div>
              <ol class="guide-numbered">
                ${activePitfalls
                  .map(p => {
                    const safe = escapeHtml(p);
                    const formatted = safe.replace(/^(Phát âm|Ngữ pháp):/i, "<strong>$1:</strong>");
                    return `<li>${formatted}</li>`;
                  })
                  .join("")}
              </ol>
            </section>

            <section class="guide-section">
              <div class="guide-section-header">
                <h2 class="guide-section-title">${isPart3 ? "V. Từ vựng nên dùng" : "IV. Từ vựng nên dùng"}</h2>
                <span style="font-size:11.5px;color:#71717A;">Bấm vào từ để nghe phát âm · Bấm +Lưu từ vào kho</span>
              </div>
              <div class="vocab-table-wrap">
                <table class="vocab-table">
                  <thead>
                    <tr>
                      <th>Từ / cụm từ</th>
                      <th>Loại từ</th>
                      <th>Nghĩa</th>
                      <th>Ví dụ</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${(() => {
                      const savedSet = new Set(
                        (session.currentAccount.savedVocab || []).map(v => String(v.word || "").toLowerCase())
                      );
                      return levelData.vocab
                        .map(row => {
                          const isSaved = savedSet.has(String(row.word || "").toLowerCase());
                          return `
                          <tr>
                            <td class="td-word">
                              <button
                                type="button"
                                class="vocab-word-click-btn"
                                data-speak-word="${escapeHtml(row.word)}"
                                title="Bấm để nghe phát âm: ${escapeHtml(row.word)}"
                              >
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                                <span>${escapeHtml(row.word)}</span>
                              </button>
                              ${
                                row.ipa
                                  ? `<span class="vocab-ipa-line" data-speak-word="${escapeHtml(row.word)}" title="Bấm để nghe phát âm">${escapeHtml(row.ipa)}</span>`
                                  : ""
                              }
                              <button
                                type="button"
                                class="vocab-save-mini-btn ${isSaved ? "saved" : ""}"
                                data-toggle-save-vocab="${escapeHtml(row.word)}"
                                data-vocab-ipa="${escapeHtml(row.ipa || "")}"
                                data-vocab-pos="${escapeHtml(row.pos || "")}"
                                data-vocab-meaning="${escapeHtml(row.meaning || "")}"
                                data-vocab-example="${escapeHtml((row.example || "").replace(/<[^>]*>?/gm, ""))}"
                                data-vocab-topic="${escapeHtml(topic.title)}"
                              >
                                <span>${isSaved ? "✓ Đã lưu vào kho" : "+ Lưu vào kho từ"}</span>
                              </button>
                            </td>
                            <td class="td-pos">${escapeHtml(row.pos)}</td>
                            <td class="td-meaning">${escapeHtml(row.meaning)}</td>
                            <td class="td-example">${row.example}</td>
                          </tr>
                        `;
                        })
                        .join("");
                    })()}
                  </tbody>
                </table>
              </div>
            </section>
              `;
            })()}
          </div>
        </aside>
    `;
  }

  SA.ui.renderPracticeRightPane = renderPracticeRightPane;
})();
