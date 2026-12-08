// ============================================================================
// TEACHER PORTAL — GRADING, AI REVIEW TRIGGER, RELEASE & QUEUE ACTIONS
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const { CLOUD, tState, savingGradeIds } = TP;

  async function saveCloudGrade(attemptId, scoreVal, feedbackVal, triggerBtn) {
    const client = CLOUD.getClient();
    if (!client || !attemptId || savingGradeIds.has(attemptId)) return;
    savingGradeIds.add(attemptId);
    if (triggerBtn) {
      triggerBtn.disabled = true;
      triggerBtn.textContent = "Đang lưu...";
    }
    try {
      const { error } = await client
        .from("speaking_attempts")
        .update({
          teacher_score: scoreVal,
          teacher_feedback: feedbackVal
        })
        .eq("id", attemptId);
      if (!error) {
        const item = tState.submissions.find(s => s.attemptId === attemptId);
        if (item) {
          item.teacherScore = scoreVal;
          item.teacherFeedback = feedbackVal;
        }
        tState.savedToastId = attemptId;
        if (triggerBtn) {
          triggerBtn.disabled = false;
          triggerBtn.textContent = "✓ Đã lưu!";
        }
        setTimeout(() => {
          if (tState.savedToastId === attemptId) {
            tState.savedToastId = "";
            const btnEl = document.querySelector(`[data-save-grade="${attemptId}"]`);
            if (btnEl) btnEl.textContent = "Lưu nhận xét";
          }
        }, 2200);
      } else {
        if (triggerBtn) {
          triggerBtn.disabled = false;
          triggerBtn.textContent = "Lưu nhận xét";
        }
        alert("Lỗi lưu nhận xét: " + error.message);
      }
    } finally {
      savingGradeIds.delete(attemptId);
    }
  }

  async function triggerTeacherAiGrade(attemptId) {
    if (!attemptId || tState.gradingAttemptId) return;
    const client = CLOUD.getClient();
    const subObj = tState.submissions.find(s => s.attemptId === attemptId);
    tState.gradingAttemptId = attemptId;
    TP.renderTeacherApp();

    try {
      const res = await CLOUD.invokeGradeSpeaking(attemptId, {
        forceTeacher: true,
        releaseNow: false,
        promptText: subObj ? subObj.prompt : "",
        topicTitle: subObj ? subObj.topicTitle : "",
        targetLevel: subObj ? subObj.targetLevel : "B1"
      });
      if (!res.ok) {
        alert(
          "Không chạy được chấm bài: " +
            (res.error ||
              "Vui lòng kiểm tra đã deploy Edge Function grade-speaking và cài GEMINI_API_KEY chưa.")
        );
        return;
      }

      if (client && subObj) {
        const [attRes, revRes] = await Promise.all([
          client
            .from("speaking_attempts")
            .select("ai_status, ai_release_at, transcript")
            .eq("id", attemptId)
            .maybeSingle(),
          client
            .from("speaking_ai_reviews")
            .select("*")
            .eq("user_id", subObj.studentId)
            .eq("question_id", subObj.qId)
            .maybeSingle()
        ]);
        if (!attRes.error && attRes.data && !revRes.error && revRes.data) {
          subObj.aiStatus = attRes.data.ai_status || subObj.aiStatus;
          subObj.aiReleaseAt = attRes.data.ai_release_at || subObj.aiReleaseAt;
          subObj.aiReview = revRes.data;
          const rj = revRes.data.review_json || null;
          const newAiTranscript =
            rj && typeof rj.recognized_transcript === "string"
              ? rj.recognized_transcript.trim()
              : typeof res.recognized_transcript === "string"
                ? res.recognized_transcript.trim()
                : "";
          const newBrowserTranscript = String(attRes.data.transcript || subObj.browserTranscript || "").trim();
          const newSource =
            (rj && rj.transcript_source) || res.transcript_source || (newAiTranscript ? "audio" : "browser");
          const newFallbackReason = (rj && rj.audio_fallback_reason) || res.audio_fallback_reason || "";
          subObj.browserTranscript = newBrowserTranscript;
          subObj.aiTranscript = newAiTranscript;
          subObj.transcriptSource = newSource;
          subObj.audioFallbackReason = newFallbackReason;
          if (newSource !== "browser_fallback" && rj && typeof rj.recognized_transcript === "string") {
            subObj.transcript = newAiTranscript;
          } else if (newBrowserTranscript || newAiTranscript) {
            subObj.transcript = newBrowserTranscript || newAiTranscript;
          }
          const refreshedGrade =
            rj && typeof CLOUD.extractReviewGradeInfo === "function"
              ? CLOUD.extractReviewGradeInfo(rj)
              : { band: "", rangeText: "" };
          subObj.evaluatedBand = refreshedGrade.band;
          subObj.evaluatedScoreRange = refreshedGrade.rangeText;
          const relMs = revRes.data.release_at ? new Date(revRes.data.release_at).getTime() : 0;
          subObj.isReviewReleased = Boolean(revRes.data.status === "ready" && rj && relMs > 0 && relMs <= Date.now());
          subObj.isReviewSeen = subObj.isReviewReleased && Boolean(revRes.data.student_seen_at);
          return;
        }
      }
      await TP.refreshCloudDashboardData();
    } finally {
      tState.gradingAttemptId = "";
      TP.renderTeacherApp();
    }
  }

  async function releaseAiReviewNow(attemptId) {
    const client = CLOUD.getClient();
    if (!client || !attemptId || tState.releasingAttemptId) return;
    tState.releasingAttemptId = attemptId;
    TP.renderTeacherApp();

    try {
      const { error } = await client.rpc("teacher_release_speaking_review_now", {
        p_attempt_id: attemptId
      });
      if (error) {
        alert("Không trả bài sớm được: " + error.message);
        return;
      }
      const subObj = tState.submissions.find(s => s.attemptId === attemptId);
      if (subObj) {
        const nowIso = new Date().toISOString();
        subObj.aiReleaseAt = nowIso;
        subObj.aiStatus = "ready";
        if (subObj.aiReview) {
          subObj.aiReview.release_at = nowIso;
          subObj.aiReview.student_seen_at = null;
          subObj.aiReview.updated_at = nowIso;
        }
        subObj.isReviewReleased = Boolean(subObj.aiReview && subObj.aiReview.status === "ready" && subObj.aiReview.review_json);
        subObj.isReviewSeen = false;
      } else {
        await TP.refreshCloudDashboardData();
      }
    } finally {
      tState.releasingAttemptId = "";
      TP.renderTeacherApp();
    }
  }

  async function flushPendingQueueNow() {
    if (tState.flushingQueue) return;
    tState.flushingQueue = true;
    TP.renderTeacherApp();
    try {
      const res = await CLOUD.invokeProcessSpeakingQueue(10);
      if (!res.ok) {
        alert("Không chạy được hàng đợi chấm bài: " + (res.error || "Lỗi không xác định"));
        return;
      }
      await TP.refreshCloudDashboardData();
      const remainingNote =
        res.pending_total > res.processed
          ? ` (còn ${res.pending_total - res.processed} bài đang trong hàng đợi tiếp theo)`
          : "";
      alert(
        `Đã xử lý ${res.processed || 0} bài nói chờ: thành công ${res.succeeded || 0} bài, còn chờ thử lại ${res.failed || 0} bài${remainingNote}.`
      );
    } finally {
      tState.flushingQueue = false;
      TP.renderTeacherApp();
    }
  }


  TP.saveCloudGrade = saveCloudGrade;
  TP.triggerTeacherAiGrade = triggerTeacherAiGrade;
  TP.releaseAiReviewNow = releaseAiReviewNow;
  TP.flushPendingQueueNow = flushPendingQueueNow;
})();
