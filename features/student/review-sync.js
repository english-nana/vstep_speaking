// ============================================================================
// STUDENT APP — 6-HOUR AI REVIEW SYNC & NOTIFICATION POLLING
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    CLOUD,
    session,
    runtime,
    state,
    isAnyAudioPlaying,
    touchLastActive,
    revokeTakeBlobUrl,
    getAllSubmittedItems
  } = SA;

  let notifPollTimer = null;
  let reviewsRefreshInFlight = false;

  function updateNotificationBellBadgeInPlace() {
    const bellBtn = document.getElementById("topbar-notif-btn");
    if (!bellBtn || !session.currentAccount) return;
    const unreadCount = getAllSubmittedItems().filter(
      it => it.releasedReview && !it.releasedReview.student_seen_at
    ).length;
    bellBtn.classList.toggle("has-unread", unreadCount > 0);
    const existingBadge = bellBtn.querySelector(".notif-unread-badge");
    if (unreadCount > 0) {
      const text = unreadCount > 9 ? "9+" : String(unreadCount);
      if (existingBadge) {
        existingBadge.textContent = text;
      } else {
        const span = document.createElement("span");
        span.className = "notif-unread-badge";
        span.textContent = text;
        bellBtn.appendChild(span);
      }
    } else if (existingBadge) {
      existingBadge.remove();
    }
  }

  function getReleasedReview(qId) {
    const rev = (state.reviewsByQuestionId && state.reviewsByQuestionId[qId]) || null;
    if (!rev || rev.status !== "ready" || !rev.review_json) return null;
    const qData = session.currentAccount && session.currentAccount.questionsData ? session.currentAccount.questionsData[qId] : null;
    if (qData && qData.submittedTakeId && rev.attempt_id && rev.attempt_id !== qData.submittedTakeId) {
      return null;
    }
    const relMs = new Date(rev.release_at || 0).getTime();
    if (!isNaN(relMs) && relMs > Date.now() && !state.isTeacher) return null;
    return rev;
  }

  async function markReviewAsSeen(qId) {
    const rev = getReleasedReview(qId);
    if (!rev || rev.student_seen_at || (session.currentAccount && session.currentAccount.isLocalPreview)) return;
    const client = CLOUD.getClient();
    if (!client) return;
    rev.student_seen_at = new Date().toISOString();
    try {
      await client.rpc("mark_speaking_review_seen", { p_review_id: rev.id || qId });
    } catch (e) {}
  }

  async function refreshStudentReviews(force) {
    const client = CLOUD.getClient();
    if (!client || !session.currentAccount || session.currentAccount.isLocalPreview || reviewsRefreshInFlight || state.isRecording) return;
    if (!force && getAllSubmittedItems().length === 0) return;
    const now = Date.now();
    if (!force && now - runtime.lastReviewsRefreshMs < 30000) return;

    reviewsRefreshInFlight = true;
    try {
      const [revRes, subAttRes] = await Promise.all([
        client.from("speaking_ai_reviews").select("*").eq("user_id", session.currentAccount.id),
        client
          .from("speaking_attempts")
          .select("id, question_id, transcript, teacher_feedback, teacher_score, ai_status, ai_release_at, target_level")
          .eq("user_id", session.currentAccount.id)
          .eq("is_submitted", true)
      ]);
      runtime.lastReviewsRefreshMs = Date.now();

      let changed = false;

      if (Array.isArray(revRes.data)) {
        const nextMap = {};
        revRes.data.forEach(r => {
          if (r && r.question_id) nextMap[r.question_id] = r;
        });
        const oldKeys = Object.keys(state.reviewsByQuestionId || {}).sort();
        const newKeys = Object.keys(nextMap).sort();
        if (JSON.stringify(newKeys) !== JSON.stringify(oldKeys)) {
          changed = true;
        } else {
          newKeys.forEach(k => {
            const oldR = state.reviewsByQuestionId[k];
            const newR = nextMap[k];
            if (
              !oldR ||
              oldR.attempt_id !== newR.attempt_id ||
              oldR.status !== newR.status ||
              oldR.updated_at !== newR.updated_at ||
              oldR.release_at !== newR.release_at ||
              oldR.student_seen_at !== newR.student_seen_at
            ) {
              changed = true;
            }
          });
        }
        state.reviewsByQuestionId = nextMap;
      }

      if (!subAttRes.error && Array.isArray(subAttRes.data) && session.currentAccount.questionsData) {
        const activeSubByQ = {};
        subAttRes.data.forEach(row => {
          if (row && row.question_id) activeSubByQ[row.question_id] = row;
          const qd = session.currentAccount.questionsData[row.question_id];
          if (!qd) return;
          if (row.ai_release_at && qd.aiReleaseAt !== row.ai_release_at) {
            qd.aiReleaseAt = row.ai_release_at;
            changed = true;
          }
          if (row.ai_status && qd.aiStatus !== row.ai_status) {
            qd.aiStatus = row.ai_status;
            changed = true;
          }
          const attObj = (qd.attempts || []).find(a => a.id === row.id);
          if (attObj) {
            const serverTranscript = typeof row.transcript === "string" ? row.transcript.trim() : "";
            const isGradedStatus = row.ai_status === "scheduled" || row.ai_status === "ready";
            if (
              serverTranscript !== (attObj.transcript || "").trim() &&
              (isGradedStatus || serverTranscript.length > (attObj.transcript || "").trim().length)
            ) {
              attObj.transcript = serverTranscript;
              changed = true;
            }
            if (
              attObj.teacherFeedback !== (row.teacher_feedback || "") ||
              attObj.teacherScore !== (row.teacher_score || "")
            ) {
              attObj.teacherFeedback = row.teacher_feedback || "";
              attObj.teacherScore = row.teacher_score || "";
              changed = true;
            }
          }
        });

        // Phát hiện bài nộp đã bị giáo viên xóa để làm lại
        if (!state.isSubmitting) {
          Object.keys(session.currentAccount.questionsData).forEach(qId => {
            const qd = session.currentAccount.questionsData[qId];
            if (!qd || !qd.submittedTakeId) return;
            const serverSub = activeSubByQ[qId];
            if (!serverSub) {
              const oldSubId = qd.submittedTakeId;
              const removedAtt = (qd.attempts || []).find(a => a.id === oldSubId);
              if (removedAtt && removedAtt.uploadStatus === "uploading") return;
              if (removedAtt) {
                revokeTakeBlobUrl(removedAtt);
                qd.attempts = (qd.attempts || []).filter(a => a.id !== oldSubId);
              }
              qd.submittedTakeId = null;
              qd.submittedAt = null;
              qd.submittedAtIso = "";
              qd.aiStatus = "";
              qd.aiReleaseAt = "";
              if (qd.selectedTakeId === oldSubId) {
                qd.selectedTakeId = qd.attempts.length > 0 ? qd.attempts[qd.attempts.length - 1].id : null;
              }
              delete state.reviewsByQuestionId[qId];
              changed = true;
            }
          });
        }
      }

      const activeTag = document.activeElement ? document.activeElement.tagName : "";
      const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA";
      if ((changed || force) && !isTyping && !state.isRecording && !state.isFinalizingRecording && !isAnyAudioPlaying()) {
        SA.renderApp();
      } else if (changed) {
        updateNotificationBellBadgeInPlace();
      }
    } catch (e) {
    } finally {
      reviewsRefreshInFlight = false;
    }
  }

  function startNotificationPolling() {
    if (notifPollTimer) {
      clearTimeout(notifPollTimer);
      notifPollTimer = null;
    }
    const scheduleNext = () => {
      const hasWaiting = getAllSubmittedItems().some(it => !it.releasedReview);
      const baseMs = hasWaiting ? 60000 : 90000;
      const jitterRange = hasWaiting ? 20000 : 30000;
      const delayMs = baseMs + Math.floor(Math.random() * jitterRange);
      notifPollTimer = setTimeout(async () => {
        if (session.currentAccount && document.visibilityState === "visible") {
          await refreshStudentReviews(false);
        }
        if (session.currentAccount) {
          scheduleNext();
        }
      }, delayMs);
    };
    scheduleNext();
  }

  function stopNotificationPolling() {
    if (notifPollTimer) {
      clearTimeout(notifPollTimer);
      notifPollTimer = null;
    }
  }

  SA.updateNotificationBellBadgeInPlace = updateNotificationBellBadgeInPlace;
  SA.getReleasedReview = getReleasedReview;
  SA.markReviewAsSeen = markReviewAsSeen;
  SA.refreshStudentReviews = refreshStudentReviews;
  SA.startNotificationPolling = startNotificationPolling;
  SA.stopNotificationPolling = stopNotificationPolling;
})();
