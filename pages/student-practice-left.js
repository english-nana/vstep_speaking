// ============================================================================
// STUDENT PORTAL — PRACTICE ROOM LEFT PANE (PROMPT, NOTES & MULTI-TAKE RECORDER)
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    escapeHtml,
    formatDuration,
    session,
    state
  } = SA;
  const { renderSubmittedTakeAiAndTeacherSection } = SA.ui;

  function renderPracticeLeftPane(pCtx) {
    const {
      topic, isPart2, isPart3, question, qId, qIdx, totalQ,
      maxRecSec, maxRecLabel, lvl, qData, attempts,
      selectedTakeId, submittedTakeId, selectedTakeObj, submittedTakeObj
    } = pCtx;
    const isAdminAccount = Boolean((session.currentAccount && session.currentAccount.isAdmin) || state.isTeacher);

    return `
        <!-- LEFT PANE: QUESTION + IDEA NOTES + MULTI-TAKE RECORDER & SUBMIT -->
        <section class="left-pane" aria-label="Câu hỏi và ghi âm">
          <div class="left-pane-inner">
            <div class="question-step-tag">
              ${
                isPart2
                  ? `SPEAKING PART 2 · SITUATION ${qIdx + 1} OF ${totalQ}`
                  : isPart3
                    ? `SPEAKING PART 3 · TOPIC ${qIdx + 1} OF ${totalQ}`
                    : `SPEAKING PART 1 · QUESTION ${qIdx + 1} OF ${totalQ}`
              }
            </div>

            <div class="question-topic-heading">${escapeHtml(topic.title)}</div>
            ${
              isPart2
                ? `<p class="examiner-instruction">Bấm vào từng câu trong đề bên dưới để bật/tắt bản dịch tiếng Việt hỗ trợ đọc hiểu nhanh.</p>`
                : isPart3
                  ? ""
                  : `<p class="examiner-instruction">The examiner will ask you some questions about yourself and this topic. Answer each question in two or three sentences.</p>`
            }

            <div class="question-prompt-card ${isPart2 ? "part2-prompt-card" : isPart3 ? "part3-prompt-card" : ""}">
              ${
                isPart2 && Array.isArray(question.promptSentences) && question.promptSentences.length > 0
                  ? `
                  <div class="question-prompt-text part2-prompt">
                    ${question.promptSentences
                      .map((sent, sIdx) => {
                        const sentKey = `${qId}__${sIdx}`;
                        const isRevealed = Boolean(state.revealedPromptSentences[sentKey]);
                        return `<span class="p2-prompt-sentence ${isRevealed ? "revealed" : ""}" data-toggle-prompt-sent="${escapeHtml(sentKey)}">${sent.enHtml}${
                          isRevealed ? ` <span class="p2-sent-vi">${escapeHtml(sent.vi)}</span>` : ""
                        }</span>`;
                      })
                      .join(" ")}
                  </div>
                `
                  : isPart3 && question.mindMap
                    ? (() => {
                        const mm = question.mindMap;
                        const stmtKey = `${qId}__stmt`;
                        const stmtRev = Boolean(state.revealedMindMapNodes[stmtKey]);
                        const centerKey = `${qId}__center`;
                        const centerRev = Boolean(state.revealedMindMapNodes[centerKey]);
                        const ideas = Array.isArray(mm.ideas) ? mm.ideas : [];
                        const followUps = Array.isArray(question.followUpQuestions) ? question.followUpQuestions : [];

                        const renderBranchNode = (idea, idx, posClass) => {
                          if (!idea) return "";
                          const nodeKey = `${qId}__idea_${idx}`;
                          const isRev = Boolean(state.revealedMindMapNodes[nodeKey]);
                          return `
                            <div class="p3-cross-slot ${posClass}">
                              <button
                                type="button"
                                class="p3-cross-node ${idea.isOwnIdea ? "is-own" : ""} ${isRev ? "revealed" : ""}"
                                data-toggle-mm-node="${escapeHtml(nodeKey)}"
                                data-mm-vi="${escapeHtml(idea.vi || "")}"
                                title="Bấm để bật/tắt nghĩa tiếng Việt"
                              >
                                <span class="p3-mm-node-en">${escapeHtml(idea.en)}</span>
                                ${isRev && idea.vi ? `<span class="p3-mm-vi">${escapeHtml(idea.vi)}</span>` : ""}
                              </button>
                            </div>
                          `;
                        };

                        return `
                          <div class="p3-topic-stmt-wrap">
                            <span
                              class="p3-topic-stmt-btn ${stmtRev ? "revealed" : ""}"
                              data-toggle-mm-node="${escapeHtml(stmtKey)}"
                              data-mm-vi="${escapeHtml(question.topicStatementVi || "")}"
                              title="Bấm để bật/tắt nghĩa tiếng Việt"
                            >${escapeHtml(question.topicStatement || question.prompt)}${
                              stmtRev && question.topicStatementVi
                                ? ` <span class="p3-intro-vi">— ${escapeHtml(question.topicStatementVi)}</span>`
                                : ""
                            }</span>
                          </div>

                          <div class="p3-cross-map">
                            ${renderBranchNode(ideas[0], 0, "is-top")}
                            ${renderBranchNode(ideas[1], 1, "is-left")}

                            <div class="p3-cross-slot is-center">
                              <button
                                type="button"
                                class="p3-cross-center ${centerRev ? "revealed" : ""}"
                                data-toggle-mm-node="${escapeHtml(centerKey)}"
                                data-mm-vi="${escapeHtml(mm.centerVi || "")}"
                                title="Bấm để bật/tắt nghĩa tiếng Việt"
                              >
                                <span class="p3-mm-center-en">${escapeHtml(mm.center || topic.title)}</span>
                                ${centerRev && mm.centerVi ? `<span class="p3-mm-vi">${escapeHtml(mm.centerVi)}</span>` : ""}
                              </button>
                            </div>

                            ${renderBranchNode(ideas[3], 3, "is-right")}
                            ${renderBranchNode(ideas[2], 2, "is-bottom")}
                          </div>

                          ${
                            followUps.length > 0
                              ? `
                            <div class="p3-followups-box">
                              <div class="p3-followups-title">Follow-up Questions:</div>
                              <ol class="p3-followups-list">
                                ${followUps
                                  .map((fq, fIdx) => {
                                    const fqKey = `${qId}__fq_${fIdx}`;
                                    const fqRev = Boolean(state.revealedMindMapNodes[fqKey]);
                                    return `
                                      <li
                                        class="p3-followup-item ${fqRev ? "revealed" : ""}"
                                        data-toggle-mm-node="${escapeHtml(fqKey)}"
                                        data-mm-vi="${escapeHtml(fq.vi || "")}"
                                        title="Bấm để bật/tắt nghĩa tiếng Việt"
                                      >
                                        <span class="p3-fq-num">${fIdx + 1}</span>
                                        <span class="p3-fq-text">
                                          <span class="p3-fq-en">${escapeHtml(fq.en)}</span>${
                                            fqRev && fq.vi ? ` <span class="p3-intro-vi">— ${escapeHtml(fq.vi)}</span>` : ""
                                          }
                                        </span>
                                      </li>
                                    `;
                                  })
                                  .join("")}
                              </ol>
                            </div>
                          `
                              : ""
                          }
                        `;
                      })()
                    : `<p class="question-prompt-text">${escapeHtml(question.prompt)}</p>`
              }
            </div>

            <div class="idea-notes-card ${isAdminAccount ? "is-admin-notes" : ""}">
              <div class="idea-notes-header">
                <label class="idea-notes-title" for="idea-note-input">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                  <span>Ghi chú ý tưởng / Từ khóa trước khi nói</span>
                </label>
              </div>
              <textarea
                id="idea-note-input"
                class="idea-notes-textarea ${isAdminAccount ? "is-admin-notes" : ""}"
                placeholder="Ghi nhanh các từ khóa hoặc ý tưởng của bạn trước khi bấm ghi âm..."
              >${escapeHtml(qData.ideaNote || "")}</textarea>
            </div>

            <div class="recorder-box-card">
              <div class="recorder-controls-row">
                <button
                  type="button"
                  class="record-btn ${state.isRecording ? "recording" : ""}"
                  id="btn-record-toggle"
                  ${state.isPreparingMic || state.isFinalizingRecording ? "disabled" : ""}
                >
                  ${
                    state.isPreparingMic
                      ? `
                    <span>⏳ Đang bật Micro...</span>
                  `
                      : state.isFinalizingRecording
                      ? `
                    <span>⏳ Đang lưu bản ghi...</span>
                  `
                      : state.isRecording
                      ? `
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>
                    <span>Dừng ghi âm</span>
                  `
                      : `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
                    <span>${
                      attempts.length > 0
                        ? `Ghi âm thêm lần mới (Lần #${attempts.length + 1})`
                        : "Bắt đầu ghi âm"
                    }</span>
                  `
                  }
                </button>

                ${
                  state.isRecording
                    ? `
                  <div class="rec-timer-badge">
                    <span class="rec-blink-dot"></span>
                    <span id="rec-timer-text">${formatDuration(state.recordingSeconds)} / ${maxRecLabel}</span>
                  </div>
                `
                    : ""
                }
              </div>

              <p class="recorder-helper-note">
                Nói tối đa ${maxRecLabel}; bấm Dừng khi trả lời xong. Bạn có thể ghi âm nhiều lần và chọn bản ưng ý nhất để bấm <strong>Nộp bài</strong>.
              </p>

              ${
                !state.isRecording && attempts.length === 0 && state.submitErrorMsg
                  ? `<div style="margin-top:10px;padding:10px 12px;border:1.5px solid #FCA5A5;background:#FEF2F2;color:#B91C1C;border-radius:8px;font-size:12.5px;line-height:1.5;font-weight:600;">⚠️ ${escapeHtml(state.submitErrorMsg)}</div>`
                  : ""
              }

              ${
                state.isRecording
                  ? `
                <div class="takes-list-section">
                  <div class="transcript-result-box">
                    <div class="transcript-box-header">
                      <span class="transcript-box-label">Đang nhận diện giọng nói (Transcript)...</span>
                    </div>
                    <p id="live-transcript-preview" class="transcript-text-content ${state.liveTranscript ? "" : "placeholder"}">${escapeHtml(state.liveTranscript || "Đang lắng nghe giọng nói tiếng Anh của bạn...")}</p>
                  </div>
                </div>
              `
                  : ""
              }

              ${
                !state.isRecording && attempts.length > 0
                  ? `
                <div class="takes-list-section">
                  <div class="takes-list-heading">
                    <span>Danh sách bản ghi âm của bạn (${attempts.length} lần ghi)</span>
                    <span style="font-size:11.5px;color:#52525B;font-weight:500;">Tích chọn 1 bản để nộp bài</span>
                  </div>

                  ${attempts
                    .map((att, idx) => {
                      const isSelected = att.id === selectedTakeId;
                      const isSubmitted = att.id === submittedTakeId;
                      return `
                        <div
                          class="take-item-card ${isSelected ? "selected-take" : ""} ${isSubmitted ? "submitted-take" : ""}"
                          data-take-card="${escapeHtml(att.id)}"
                          ${isSubmitted ? 'id="submitted-take-anchor"' : ""}
                        >
                          <div class="take-item-top">
                            <label class="take-select-label">
                              <input
                                type="radio"
                                name="select_take_${escapeHtml(qId)}"
                                value="${escapeHtml(att.id)}"
                                ${isSelected ? "checked" : ""}
                                data-select-take="${escapeHtml(att.id)}"
                              />
                              <span>Bản ghi âm #${idx + 1} (${formatDuration(att.durationSec)})</span>
                              <span class="take-meta-time">· ${escapeHtml(att.createdAt || "")}</span>
                            </label>

                            <div style="display:flex;align-items:center;gap:6px;">
                              <span data-upload-badge="${escapeHtml(att.id)}">${
                                att.uploadStatus === "uploading"
                                  ? `<span style="font-size:11px;font-weight:600;color:#92400E;background:#FFFBEB;border:1px solid #FDE68A;padding:2px 7px;border-radius:4px;">⏳ Đang lưu âm thanh...</span>`
                                  : att.uploadStatus === "failed"
                                    ? `<span style="font-size:11px;font-weight:600;color:#B91C1C;background:#FEF2F2;border:1px solid #FECACA;padding:2px 7px;border-radius:4px;">⚠️ Lưu âm thanh lỗi</span>`
                                    : ""
                              }</span>
                              ${isSubmitted ? `<span class="submitted-badge">✓ Bản đã nộp</span>` : ""}
                              <button
                                type="button"
                                class="take-delete-btn"
                                data-delete-take="${escapeHtml(att.id)}"
                                ${state.isSubmitting ? "disabled" : ""}
                                title="Xóa bản ghi âm này"
                              >Xóa</button>
                            </div>
                          </div>

                          ${
                            att.audioDataUrl
                              ? `<audio controls preload="metadata" src="${escapeHtml(att.audioDataUrl)}" data-take-id="${escapeHtml(att.id)}" data-audio-path="${escapeHtml(att.audioPath || "")}" class="student-audio-player"></audio>`
                              : !att.audioPath
                                ? `<div style="font-size:12px;color:#B91C1C;background:#FEF2F2;border:1px solid #FECACA;padding:7px 10px;border-radius:6px;margin-bottom:8px;font-weight:600;">⚠️ Bản ghi này không có tệp âm thanh — hãy ghi âm lại sau khi bật quyền Micro.</div>`
                                : `<audio controls preload="metadata" data-take-id="${escapeHtml(att.id)}" data-audio-path="${escapeHtml(att.audioPath || "")}" class="student-audio-player"></audio>`
                          }

                          <div class="transcript-result-box">
                            <div class="transcript-box-header">
                              <span class="transcript-box-label">Transcript câu trả lời (Bản #${idx + 1})</span>
                            </div>
                            ${
                              att.transcript
                                ? `<p class="transcript-text-content" data-take-transcript="${escapeHtml(att.id)}">“${escapeHtml(att.transcript)}”</p>`
                                : att.audioDataUrl || att.audioPath
                                  ? `<p class="transcript-text-content placeholder" data-take-transcript="${escapeHtml(att.id)}">Trình duyệt chưa tạo transcript trực tiếp — bản ghi âm của bạn vẫn được lưu đầy đủ khi nộp bài.</p>`
                                  : `<p class="transcript-text-content placeholder" data-take-transcript="${escapeHtml(att.id)}">Chưa thu được âm thanh hoặc transcript từ Micro.</p>`
                            }
                          </div>

                          ${isSubmitted ? renderSubmittedTakeAiAndTeacherSection(qId, qData, att) : ""}
                        </div>
                      `;
                    })
                    .join("")}

                  ${(() => {
                    const selectedTakeNum = selectedTakeObj
                      ? attempts.indexOf(selectedTakeObj) + 1
                      : 1;
                    const submittedTakeNum = submittedTakeObj
                      ? attempts.indexOf(submittedTakeObj) + 1
                      : 0;
                    const isCurrentTakeSubmitted = Boolean(
                      submittedTakeId && submittedTakeId === selectedTakeId
                    );
                    return `
                      <div class="submit-take-bar">
                        ${
                          state.submitErrorMsg
                            ? `<div style="font-size:12.5px;color:#B91C1C;font-weight:600;margin-right:auto;">⚠️ ${escapeHtml(state.submitErrorMsg)}</div>`
                            : ""
                        }

                        <button
                          type="button"
                          class="submit-take-btn ${isCurrentTakeSubmitted ? "is-submitted" : ""}"
                          id="btn-submit-selected-take"
                          ${isCurrentTakeSubmitted || state.isSubmitting ? "disabled" : ""}
                        >
                          ${
                            state.isSubmitting
                              ? `<span>⏳ Đang tải âm thanh &amp; nộp bài...</span>`
                              : isCurrentTakeSubmitted
                                ? `<span>✓ Đã nộp Bản ghi âm #${submittedTakeNum}</span>`
                                : `
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                              <span>Bấm để nộp bài (Bản ghi âm #${selectedTakeNum}) →</span>
                            `
                          }
                        </button>
                      </div>
                    `;
                  })()}
                </div>
              `
                  : ""
              }
            </div>

          </div>
        </section>

    `;
  }

  SA.ui.renderPracticeLeftPane = renderPracticeLeftPane;
})();
