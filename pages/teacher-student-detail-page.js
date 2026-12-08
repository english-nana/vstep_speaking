// ============================================================================
// TEACHER PORTAL — STUDENT SUBMISSIONS DETAIL VIEW
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const {
    CLOUD,
    escapeHtml,
    formatDuration,
    RELEASE_HOURS,
    tState,
    getPartShortLabel
  } = TP;
  const {
    getFilteredSubmissionsForStudent,
    getStudentScopedMetrics,
    hasActiveFilters
  } = TP.filters;
  const { renderClassBadge, renderReadReviewBadge, renderSharedFilterBar } = TP.ui;

  function renderStudentSubmissionsSection(studentObj) {
    const studentSubs = getFilteredSubmissionsForStudent(studentObj.id);

    return `
      <div class="student-drilldown-bar">
        <button type="button" class="nb-back-btn" id="btn-back-to-students">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          <span>Danh sách học viên</span>
        </button>

        <div class="student-drilldown-meta">
          <span style="font-size:15.5px;font-weight:800;color:#18181B;">${escapeHtml(studentObj.name)}</span>
          ${renderClassBadge(studentObj.className)}
          <button
            type="button"
            class="student-info-icon-btn"
            data-open-student-info="${escapeHtml(studentObj.id)}"
            title="Thông tin học viên"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
          </button>
        </div>
      </div>

      ${renderSharedFilterBar(
        `Bài làm của <strong>${escapeHtml(studentObj.name)}</strong> · <strong>${studentSubs.length}</strong> bài`,
        true
      )}

      ${
        studentSubs.length === 0
          ? `
          <div style="padding:36px 20px;text-align:center;border:2px dashed #D4D4D8;background:#FFFFFF;color:#52525B;border-radius:10px;">
            <p style="font-size:15px;font-weight:700;margin-bottom:4px;">Học viên chưa có bài ghi âm nào khớp bộ lọc.</p>
          </div>
        `
          : studentSubs
              .map(sub => {
                const rev = sub.aiReview;
                const isGrading = tState.gradingAttemptId === sub.attemptId;
                const isReleasing = tState.releasingAttemptId === sub.attemptId;
                const hasReadyReview = Boolean(rev && rev.status === "ready" && rev.review_json);
                const relMs = rev && rev.release_at ? new Date(rev.release_at).getTime() : 0;
                const isWaitingRelease = hasReadyReview && relMs > Date.now();
                const remain = isWaitingRelease ? CLOUD.formatRemainingTime(rev.release_at) : "";
                const rj = hasReadyReview ? rev.review_json : null;
                const totalFixCount = rj
                  ? (Array.isArray(rj.pronunciation_fixes) ? rj.pronunciation_fixes.length : 0) +
                    (Array.isArray(rj.language_corrections) ? rj.language_corrections.length : 0) +
                    (Array.isArray(rj.idea_expansions) ? rj.idea_expansions.length : 0)
                  : 0;

                const transcriptWordCount = String(sub.transcript || "")
                  .trim()
                  .split(/\s+/)
                  .filter(Boolean).length;
                const isNoAudioSubmission =
                  sub.aiStatus === "no_audio" ||
                  (rev && rev.status === "no_audio") ||
                  (!sub.audioPath && !sub.audioUrl && transcriptWordCount < 2);
                const scheduledReleaseMs = sub.aiReleaseAt
                  ? new Date(sub.aiReleaseAt).getTime()
                  : sub.rawTime
                    ? sub.rawTime + RELEASE_HOURS * 3600 * 1000
                    : 0;
                const isOverdueUngraded =
                  !hasReadyReview && !isNoAudioSubmission && scheduledReleaseMs > 0 && scheduledReleaseMs <= Date.now();

                let statusHtml = `<span style="font-size:12.5px;color:#52525B;">Chưa có bài sửa chi tiết.</span>`;
                if (hasReadyReview && isWaitingRelease) {
                  statusHtml = `<span style="font-size:12.5px;font-weight:700;color:#92400E;">⏳ Đã chấm xong · Hẹn trả lúc ${escapeHtml(CLOUD.formatDateTime(rev.release_at))} (còn ${escapeHtml(remain)})</span>`;
                } else if (hasReadyReview) {
                  statusHtml = `<span style="font-size:12.5px;font-weight:700;color:#166534;">✅ Đã trả bài sửa (${escapeHtml(CLOUD.formatDateTime(rev.release_at))}) · ${rev.student_seen_at ? "✓ Học viên đã đọc" : "● Học viên chưa đọc"}</span>`;
                } else if (isNoAudioSubmission) {
                  statusHtml = `<span style="font-size:12.5px;font-weight:700;color:#B91C1C;">⚠️ Không thể chấm tự động: bài nộp thiếu tệp âm thanh &amp; transcript (học viên chưa cấp quyền Micro hoặc mở bằng trình duyệt Zalo/Facebook). Nhắc học viên mở Chrome/Safari, bật Micro và nộp lại.</span>`;
                } else if (rev && rev.status === "error") {
                  const tries = rev.retry_count || 1;
                  const errDetail = rev.error_message ? ` — ${escapeHtml(String(rev.error_message).slice(0, 140))}` : "";
                  statusHtml = `<span style="font-size:12.5px;font-weight:700;color:#B45309;">🔄 Hệ thống đang chờ chấm lại (lần thử ${tries}/20)${errDetail}</span>`;
                } else if (isOverdueUngraded) {
                  statusHtml = `<span style="font-size:12.5px;font-weight:700;color:#B91C1C;">⚠️ Đã quá hạn ${RELEASE_HOURS} tiếng nhưng chưa được chấm tự động — bấm “Tạo bài sửa” để chấm ngay.</span>`;
                } else if (sub.aiStatus === "pending" || sub.aiStatus === "pending_retry" || sub.aiStatus === "grading") {
                  statusHtml = `<span style="font-size:12.5px;font-weight:700;color:#92400E;">⏳ Đang trong hàng đợi chấm tự động (trả sau ${RELEASE_HOURS} tiếng).</span>`;
                }

                const bandToneCls = CLOUD.getBandToneClass ? CLOUD.getBandToneClass(sub.evaluatedBand) : "band-achieved";
                return `
                  <div class="submission-review-card" style="border:2px solid #18181B;box-shadow:3px 3px 0px #18181B;">
                    <div class="submission-review-top">
                      <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
                        <span style="font-size:11.5px;font-weight:700;color:#1D4ED8;background:#EFF6FF;border:1px solid #BFDBFE;padding:2px 7px;border-radius:4px;">
                          ${escapeHtml(sub.partLabel)}
                        </span>
                        <span style="font-size:12px;font-weight:700;color:#92400E;background:#FEF3C7;padding:2px 8px;border-radius:4px;">
                          ${escapeHtml(sub.topicTitle)} · Câu ${sub.questionNum}
                        </span>
                        <span style="font-family:var(--font-mono);font-size:11.5px;font-weight:700;color:#27272A;background:#F4F4F5;padding:2px 8px;border-radius:4px;">
                          Level ${escapeHtml(sub.targetLevel)} · ${formatDuration(sub.durationSec)}
                        </span>
                        ${
                          sub.evaluatedBand
                            ? `<span class="ai-band-badge ${bandToneCls}">${escapeHtml(sub.evaluatedBand)}</span>`
                            : ""
                        }
                        ${
                          sub.evaluatedScoreRange
                            ? `<span class="ai-score-range-badge ${bandToneCls}">${escapeHtml(sub.evaluatedScoreRange)}</span>`
                            : ""
                        }
                      </div>

                      <div>
                        ${
                          sub.isOfficiallySubmitted
                            ? `<span class="submitted-badge">✓ Đã nộp (${escapeHtml(sub.submittedAt || "")})</span>`
                            : `<span style="font-size:11.5px;font-weight:600;color:#B45309;background:#FFFBEB;padding:2px 8px;border-radius:4px;">Bản nháp (${sub.totalAttemptsCount} lần ghi)</span>`
                        }
                      </div>
                    </div>

                    <div style="font-size:15px;font-weight:700;color:#18181B;margin-bottom:10px;">
                      Câu hỏi: “${escapeHtml(sub.prompt)}”
                    </div>

                    <div style="margin-bottom:10px;">
                      ${
                        sub.audioUrl
                          ? `<div class="teacher-audio-wrap">
                               <audio controls preload="metadata" src="${escapeHtml(sub.audioUrl)}" data-audio-url="${escapeHtml(sub.audioUrl)}" data-audio-path="${escapeHtml(sub.audioPath || "")}" data-expected-sec="${Number(sub.durationSec) || 0}" class="student-audio-player"></audio>
                               <div class="audio-diag-note" style="display:none;font-size:12px;color:#B45309;background:#FFFBEB;border:1px solid #FDE68A;border-radius:6px;padding:6px 10px;margin-top:4px;margin-bottom:6px;line-height:1.45;"></div>
                             </div>`
                          : sub.audioPath
                            ? tState.signingAudioStudentId === sub.studentId
                              ? `<div style="font-size:12.5px;color:#52525B;margin-bottom:6px;"><em>⏳ Đang tải tệp âm thanh...</em></div>`
                              : `<div style="font-size:12.5px;color:#B45309;margin-bottom:6px;"><em>(Có tệp âm thanh trên máy chủ nhưng chưa tải được link nghe — thử bấm Làm mới)</em></div>`
                            : `<div style="font-size:12.5px;color:#71717A;margin-bottom:6px;"><em>(Không có tệp âm thanh đính kèm — máy học viên chưa tải được file ghi âm lên hệ thống)</em></div>`
                      }
                      <div class="transcript-result-box">
                        <div class="transcript-box-header" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                          <span class="transcript-box-label">
                            ${
                              hasReadyReview && sub.transcriptSource === "browser_fallback"
                                ? `⚠️ Transcript trình duyệt (không đọc được audio · Bản #${sub.takeNum} · ${formatDuration(sub.durationSec)})`
                                : hasReadyReview && sub.transcriptSource !== "browser_fallback"
                                  ? `Transcript từ file ghi âm (AI nghe trực tiếp · Bản #${sub.takeNum} · ${formatDuration(sub.durationSec)})`
                                  : `Transcript sơ bộ từ trình duyệt (Bản #${sub.takeNum} · ${formatDuration(sub.durationSec)})`
                            }
                          </span>
                        </div>
                        ${
                          hasReadyReview && sub.transcriptSource === "browser_fallback" && sub.audioFallbackReason
                            ? `<div style="font-size:12px;color:#B45309;background:#FFFBEB;border:1px solid #FDE68A;border-radius:6px;padding:5px 8px;margin-bottom:6px;line-height:1.4;">${escapeHtml(sub.audioFallbackReason)}</div>`
                            : ""
                        }
                        <p class="transcript-text-content">${sub.transcript ? `“${escapeHtml(sub.transcript)}”` : "<em>(Không phát hiện lời nói tiếng Anh rõ ràng hoặc chưa có transcript)</em>"}</p>
                        ${
                          hasReadyReview &&
                          sub.transcriptSource !== "browser_fallback" &&
                          sub.browserTranscript &&
                          sub.browserTranscript.toLowerCase() !== String(sub.transcript || "").trim().toLowerCase()
                            ? `<div style="font-size:11.5px;color:#71717A;margin-top:6px;line-height:1.4;">Nhận diện sơ bộ lúc ghi trên trình duyệt (tham khảo): “${escapeHtml(sub.browserTranscript)}”</div>`
                            : ""
                        }
                      </div>
                    </div>

                    <div class="teacher-ai-bar">
                      <div>${statusHtml}</div>
                      <div class="teacher-ai-actions">
                        ${
                          isWaitingRelease
                            ? `<button type="button" class="top-pill-btn yellow" data-release-now="${escapeHtml(sub.attemptId)}" ${isReleasing ? "disabled" : ""}>
                                ${isReleasing ? "Đang trả..." : "⚡ Trả bài sửa ngay"}
                              </button>`
                            : ""
                        }
                        <button type="button" class="top-pill-btn" data-ai-grade="${escapeHtml(sub.attemptId)}" ${isGrading || isNoAudioSubmission ? "disabled" : ""} ${isNoAudioSubmission ? 'title="Bài nộp thiếu tệp âm thanh và transcript"' : ""}>
                          ${isGrading ? "⏳ Đang chấm..." : hasReadyReview ? "↻ Chấm lại" : "✨ Tạo bài sửa"}
                        </button>
                        <button
                          type="button"
                          class="top-pill-btn"
                          style="color:#B91C1C;border-color:#FCA5A5;background:#FEF2F2;"
                          data-delete-submission="${escapeHtml(sub.attemptId)}"
                          ${tState.deletingAttemptId === sub.attemptId ? "disabled" : ""}
                          title="Xoá bài nộp câu này để học viên làm lại"
                        >
                          ${tState.deletingAttemptId === sub.attemptId ? "Đang xoá..." : "🗑️ Xoá bài nộp"}
                        </button>
                      </div>
                    </div>

                    ${
                      hasReadyReview
                        ? `
                          <details class="teacher-ai-details">
                            <summary>
                              📝 Xem chi tiết bài sửa (${totalFixCount} mục góp ý · Level ${escapeHtml(rev.target_level || sub.targetLevel)}${sub.evaluatedBand ? ` · ${escapeHtml(sub.evaluatedBand)}` : ""}${sub.evaluatedScoreRange ? ` · ${escapeHtml(sub.evaluatedScoreRange)}` : ""})
                            </summary>
                            ${CLOUD.renderSpeakingReviewHtml(sub.transcript || "", rj, {
                              targetLevel: rev.target_level || sub.targetLevel,
                              isTeacherView: true,
                              studentClass: sub.studentClass
                            })}
                          </details>
                        `
                        : ""
                    }

                    <div class="grade-row">
                      <input
                        type="text"
                        class="form-input grade-score-input"
                        placeholder="Điểm chữ & khoảng điểm (VD: Đạt B2 · 6.5–7.0)"
                        value="${escapeHtml(sub.teacherScore)}"
                        id="inp-score-${escapeHtml(sub.attemptId)}"
                      />
                      <input
                        type="text"
                        class="form-input grade-fb-input"
                        placeholder="Nhận xét thêm của Giáo viên..."
                        value="${escapeHtml(sub.teacherFeedback)}"
                        id="inp-fb-${escapeHtml(sub.attemptId)}"
                      />
                      <button
                        type="button"
                        class="save-grade-btn"
                        data-save-grade="${escapeHtml(sub.attemptId)}"
                      >
                        ${tState.savedToastId === sub.attemptId ? "✓ Đã lưu!" : "Lưu nhận xét"}
                      </button>
                    </div>
                  </div>
                `;
              })
              .join("")
      }
    `;
  }


  TP.ui = TP.ui || {};
  TP.ui.renderStudentSubmissionsSection = renderStudentSubmissionsSection;
})();
