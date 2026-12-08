// ============================================================================
// STUDENT PORTAL — SUBMITTED TAKE AI & TEACHER FEEDBACK COMPONENT
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    CLOUD,
    escapeHtml,
    formatDuration,
    RELEASE_HOURS,
    session,
    state,
    isCorrectionOnlyStudent,
    getReleasedReview
  } = SA;

  function renderSubmittedTakeAiAndTeacherSection(qId, qData, att) {
    const blocks = [];

    if (att.teacherFeedback || att.teacherScore) {
      blocks.push(`
        <div style="margin-top:10px;padding:10px 13px;background:#F0FDF4;border:1.5px solid #86EFAC;border-radius:8px;font-size:13px;color:#14532D;">
          <div style="font-weight:800;margin-bottom:3px;">
            👨‍🏫 Nhận xét từ Giáo viên ${
              att.teacherScore
                ? `· <span style="background:#16A34A;color:#FFF;padding:1px 7px;border-radius:4px;font-size:11.5px;">${escapeHtml(att.teacherScore)}</span>`
                : ""
            }
          </div>
          ${att.teacherFeedback ? `<div>${escapeHtml(att.teacherFeedback)}</div>` : ""}
        </div>
      `);
    }

    const releasedReview = getReleasedReview(qId);
    const targetLevel = (releasedReview && releasedReview.target_level) || qData.targetLevel || att.targetLevel || "B1";

    if (releasedReview && typeof CLOUD.renderSpeakingReviewHtml === "function") {
      const relTime = CLOUD.formatDateTime(releasedReview.release_at);
      blocks.push(`
        <div class="speaking-ready-banner">
          <span style="font-weight:800;">
            ✅ Bài chấm &amp; sửa Speaking chi tiết đã sẵn sàng${relTime ? ` · Trả lúc ${escapeHtml(relTime)}` : ""}
          </span>
          <span style="font-family:var(--font-mono);font-size:11.5px;font-weight:700;">
            Thời lượng ${formatDuration(att.durationSec)} · Level ${escapeHtml(targetLevel)}
          </span>
        </div>
        ${CLOUD.renderSpeakingReviewHtml(att.transcript || "", releasedReview.review_json, {
          targetLevel,
          studentClass: session.currentAccount ? session.currentAccount.className : ""
        })}
      `);
    } else {
      const attHasAudio = Boolean(att && (att.audioPath || att.audioDataUrl));
      const attWordCount = String((att && att.transcript) || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
      const isMissingAudioSubmission =
        qData.aiStatus === "no_audio" ||
        (att && att.aiStatus === "no_audio") ||
        (!attHasAudio && attWordCount < 2);

      if (isMissingAudioSubmission) {
        blocks.push(`
          <div style="margin-top:10px;padding:10px 12px;border:1.5px solid #FCA5A5;background:#FEF2F2;color:#991B1B;border-radius:8px;font-size:12.5px;line-height:1.5;font-weight:600;">
            ⚠️ Bản nộp này chưa có tệp âm thanh (có thể do trình duyệt chưa được cấp quyền Micro lúc ghi âm) nên hệ thống chưa thể chấm bài. Bạn hãy mở bằng Chrome/Safari, cấp quyền Micro, ghi âm bản mới và bấm Nộp bài lại nhé!
          </div>
        `);
      } else {
        const subIso = qData.submittedAtIso || "";
        const releaseAt =
          qData.aiReleaseAt ||
          att.aiReleaseAt ||
          (subIso ? new Date(new Date(subIso).getTime() + RELEASE_HOURS * 3600 * 1000).toISOString() : "");
        const remainText = releaseAt ? CLOUD.formatRemainingTime(releaseAt) : "";
        const releaseFormatted = releaseAt ? CLOUD.formatDateTime(releaseAt) : "";

        if (releaseFormatted) {
          blocks.push(`
            <div class="writing-schedule-box">
              Đã nộp bài thành công. Dự kiến có kết quả bài sửa lúc ${escapeHtml(releaseFormatted)}${remainText ? ` (còn ${escapeHtml(remainText)})` : ""} và hệ thống sẽ báo qua chuông thông báo 🔔.
            </div>
          `);
        } else {
          blocks.push(`
            <div class="writing-schedule-box">
              Đã nộp bài thành công. Kết quả bài sửa đang được hoàn tất và sẽ báo qua chuông thông báo 🔔 ngay khi sẵn sàng.
            </div>
          `);
        }
      }
    }

    return blocks.join("");
  }

  SA.ui.renderSubmittedTakeAiAndTeacherSection = renderSubmittedTakeAiAndTeacherSection;
})();
