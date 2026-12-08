// ============================================================================
// TEACHER PORTAL — AUTH VERIFICATION & DASHBOARD CLOUD DATA LOADER
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const {
    CLOUD,
    ADMIN_EMAIL,
    tState,
    runtime,
    isHiddenAdminAccount,
    getPartShortLabel,
    buildQuestionMetaMap
  } = TP;

  async function verifyAndLoadCloudTeacher(user) {
    const client = CLOUD.getClient();
    if (!client || !user) {
      window.location.replace("./index.html");
      return;
    }
    if (runtime.authVerifyInFlight) return;
    runtime.authVerifyInFlight = true;

    try {
      const userEmail = String(user.email || "").trim().toLowerCase();
      if (userEmail !== ADMIN_EMAIL) {
        window.location.replace("./index.html");
        return;
      }

      tState.loading = true;
      tState.authError = "";
      tState.unauthorizedEmail = "";
      TP.renderTeacherApp();

      const { data: isTeacherFlag, error: rpcError } = await client.rpc("is_teacher");
      if (rpcError || !isTeacherFlag) {
        window.location.replace("./index.html");
        return;
      }

      tState.authenticated = true;
      tState.teacherEmail = user.email || "";
      tState.teacherUserId = user.id || "";
      await refreshCloudDashboardData();
    } finally {
      runtime.authVerifyInFlight = false;
    }
  }


  function rebuildSubmissionsByStudentId() {
    const grouped = {};
    tState.submissions.forEach(s => {
      if (!grouped[s.studentId]) grouped[s.studentId] = [];
      grouped[s.studentId].push(s);
    });
    tState.submissionsByStudentId = grouped;
  }

  async function refreshCloudDashboardData() {
    const client = CLOUD.getClient();
    if (!client) return;

    const myLoadSeq = ++runtime.dashboardLoadSeq;
    TP.revokeTeacherAudioBlobUrls();
    tState.loading = true;
    tState.dbError = "";
    tState.aiTableNotice = "";
    tState.vocabCacheByStudentId = {};
    TP.renderTeacherApp();

    try {
      const [profilesRes, attemptsRes, reviewsRes] = await Promise.all([
        CLOUD.fetchAllRows(() =>
          client
            .from("profiles")
            .select("id, email, full_name, created_at, last_active_at")
            .order("last_active_at", { ascending: false })
            .order("id", { ascending: true })
        ),
        CLOUD.fetchAllRows(() =>
          client
            .from("speaking_attempts")
            .select("*")
            .or("is_submitted.eq.true,submitted_at.not.is.null")
            .order("submitted_at", { ascending: false, nullsFirst: false })
            .order("created_at", { ascending: false })
            .order("id", { ascending: true })
        ),
        CLOUD.fetchAllRows(() =>
          client
            .from("speaking_ai_reviews")
            .select("*")
            .order("updated_at", { ascending: false })
            .order("id", { ascending: true })
        )
      ]);

      if (myLoadSeq !== runtime.dashboardLoadSeq) return;

      const firstErr = profilesRes.error || attemptsRes.error;
      if (firstErr) {
        tState.dbError =
          "Không thể đọc dữ liệu từ Supabase (" +
          (firstErr.code ? firstErr.code + ": " : "") +
          firstErr.message +
          "). Vui lòng kiểm tra đã chạy đủ lệnh GRANT trong SQL Editor chưa.";
      }

      if (reviewsRes.error) {
        tState.aiTableNotice =
          "Chưa thấy bảng speaking_ai_reviews trên Supabase — hãy chạy file supabase-setup.sql mới nhất và deploy Edge Function grade-speaking để bật chấm tự động trả sau 6 tiếng.";
      }

      const rawProfiles = Array.isArray(profilesRes.data) ? profilesRes.data : [];
      const attemptRows = Array.isArray(attemptsRes.data) ? attemptsRes.data : [];
      const reviewRows = Array.isArray(reviewsRes.data) ? reviewsRes.data : [];

      // Phục hồi các bản ghi cũ đã có review nhưng trước đây bị ghi đè is_submitted = false & submitted_at = null
      const loadedAttemptIds = new Set(attemptRows.map(a => a.id));
      const orphanReviewAttemptIds = Array.from(
        new Set(reviewRows.map(r => r && r.attempt_id).filter(id => Boolean(id) && !loadedAttemptIds.has(id)))
      );
      for (let i = 0; i < orphanReviewAttemptIds.length; i += 100) {
        const chunkIds = orphanReviewAttemptIds.slice(i, i + 100);
        try {
          const { data: extraAtts } = await client
            .from("speaking_attempts")
            .select("*")
            .in("id", chunkIds);
          if (Array.isArray(extraAtts)) {
            extraAtts.forEach(a => {
              if (a && !loadedAttemptIds.has(a.id)) {
                loadedAttemptIds.add(a.id);
                attemptRows.push(a);
              }
            });
          }
        } catch (_e) {}
      }

      if (myLoadSeq !== runtime.dashboardLoadSeq) return;

      // Loại bỏ tài khoản admin (mtung0208) khỏi danh sách học viên & thống kê
      const hiddenAdminIds = new Set();
      rawProfiles.forEach(p => {
        if (isHiddenAdminAccount(p.email, p.full_name)) {
          hiddenAdminIds.add(p.id);
        }
      });
      const profiles = rawProfiles.filter(p => !hiddenAdminIds.has(p.id));

      const reviewByKey = {};
      const reviewByAttemptId = {};
      reviewRows.forEach(r => {
        if (r && r.id) reviewByKey[r.id] = r;
        if (r && r.attempt_id) reviewByAttemptId[r.attempt_id] = r;
      });

      const profileById = {};
      const parsedById = {};
      profiles.forEach(p => {
        profileById[p.id] = p;
        parsedById[p.id] = CLOUD.parseFullNameAndClass(p.full_name || "");
      });

      // Chỉ ghi nhận bài đã nộp chính thức (bỏ qua bản ghi nháp chưa nộp).
      const isOfficiallySubmittedRow = a =>
        Boolean(a && (a.is_submitted || a.submitted_at || reviewByAttemptId[a.id]));

      const studentAttemptRows = attemptRows.filter(
        a => isOfficiallySubmittedRow(a) && !hiddenAdminIds.has(a.user_id)
      );

      const grouped = {};
      studentAttemptRows.forEach(att => {
        const k = `${att.user_id}__${att.question_id}`;
        if (!grouped[k]) grouped[k] = [];
        grouped[k].push(att);
      });

      const qMetaMap = buildQuestionMetaMap();
      const nowMs = Date.now();
      const submissions = [];

      Object.keys(grouped).forEach(k => {
        const list = grouped[k];
        list.sort((a, b) => {
          const aSub = a.is_submitted ? 1 : 0;
          const bSub = b.is_submitted ? 1 : 0;
          if (aSub !== bSub) return bSub - aSub;
          const ta = new Date(a.submitted_at || a.created_at || 0).getTime();
          const tb = new Date(b.submitted_at || b.created_at || 0).getTime();
          return tb - ta;
        });
        const chosen = list[0];
        if (!chosen) return;
        const prof = profileById[chosen.user_id] || {
          id: chosen.user_id,
          full_name: "Học viên",
          email: ""
        };
        if (isHiddenAdminAccount(prof.email, prof.full_name)) return;

        const parsedProf = parsedById[chosen.user_id] || CLOUD.parseFullNameAndClass(prof.full_name || "");
        const qMeta = qMetaMap[chosen.question_id] || {
          partId: "part1",
          topicId: chosen.topic_id || "other",
          topicTitle: chosen.topic_title || chosen.topic_id || "Chủ đề",
          prompt: chosen.prompt_text || chosen.question_id,
          num: 1
        };

        const matchedReview = reviewByAttemptId[chosen.id] || reviewByKey[k] || null;
        const activeAiReview =
          matchedReview && (!matchedReview.attempt_id || matchedReview.attempt_id === chosen.id)
            ? matchedReview
            : null;

        const rj = activeAiReview && activeAiReview.review_json ? activeAiReview.review_json : null;
        const gradeInfo =
          rj && typeof CLOUD.extractReviewGradeInfo === "function"
            ? CLOUD.extractReviewGradeInfo(rj)
            : { band: "", rangeText: "", combinedText: "" };
        const evaluatedBand = gradeInfo.band;
        const evaluatedScoreRange = gradeInfo.rangeText;
        const hasReadyReview = Boolean(activeAiReview && activeAiReview.status === "ready" && rj);
        const relMs = activeAiReview && activeAiReview.release_at ? new Date(activeAiReview.release_at).getTime() : 0;
        const isReviewReleased = hasReadyReview && relMs > 0 && relMs <= nowMs;
        const isReviewSeen = isReviewReleased && Boolean(activeAiReview.student_seen_at);

        const aiTranscript =
          rj && typeof rj.recognized_transcript === "string" ? rj.recognized_transcript.trim() : "";
        const browserTranscript = String(chosen.transcript || "").trim();
        const transcriptSource =
          (rj && rj.transcript_source) || (hasReadyReview && typeof rj.recognized_transcript === "string" ? "audio" : "browser");
        const audioFallbackReason = (rj && rj.audio_fallback_reason) || "";
        const displayTranscript =
          hasReadyReview && transcriptSource !== "browser_fallback" && typeof rj.recognized_transcript === "string"
            ? aiTranscript
            : browserTranscript || aiTranscript;

        submissions.push({
          attemptId: chosen.id,
          reviewKey: k,
          studentId: chosen.user_id,
          studentName: parsedProf.fullName || prof.email || "Học viên",
          studentClass: parsedProf.className || "",
          studentEmail: prof.email || "",
          partId: qMeta.partId || "part1",
          partLabel: getPartShortLabel(qMeta.partId || "part1"),
          qId: chosen.question_id,
          topicId: qMeta.topicId,
          topicTitle: qMeta.topicTitle,
          questionNum: qMeta.num,
          prompt: qMeta.prompt,
          targetLevel: String(chosen.target_level || (activeAiReview && activeAiReview.target_level) || "B1").toUpperCase(),
          evaluatedBand,
          evaluatedScoreRange,
          isOfficiallySubmitted: true,
          isReviewReleased,
          isReviewSeen,
          submittedAt: CLOUD.formatDateTime(chosen.submitted_at || chosen.created_at),
          rawTime: new Date(chosen.submitted_at || chosen.created_at || 0).getTime(),
          durationSec: chosen.duration_sec || 0,
          takeNum: chosen.take_number || 1,
          totalAttemptsCount: list.length,
          audioPath: chosen.audio_path || "",
          audioUrl: "",
          transcript: displayTranscript,
          browserTranscript,
          aiTranscript,
          transcriptSource,
          audioFallbackReason,
          teacherFeedback: chosen.teacher_feedback || "",
          teacherScore: chosen.teacher_score || "",
          aiStatus: chosen.ai_status || "",
          aiReleaseAt: chosen.ai_release_at || "",
          aiReview: activeAiReview
        });
      });

      submissions.sort((a, b) => {
        if (a.isOfficiallySubmitted !== b.isOfficiallySubmitted) {
          return a.isOfficiallySubmitted ? -1 : 1;
        }
        return (b.rawTime || 0) - (a.rawTime || 0);
      });

      tState.students = profiles.map(p => {
        const parsedProf = parsedById[p.id] || CLOUD.parseFullNameAndClass(p.full_name || "");
        return {
          id: p.id,
          name: parsedProf.fullName || p.email,
          className: parsedProf.className || "",
          email: p.email,
          createdAt: CLOUD.formatDateTime(p.created_at),
          lastActiveAt: CLOUD.formatDateTime(p.last_active_at)
        };
      });

      tState.submissions = submissions;
      rebuildSubmissionsByStudentId();
      if (tState.selectedStudentId && !tState.students.some(s => s.id === tState.selectedStudentId)) {
        tState.selectedStudentId = "";
      }
      if (tState.infoModalStudentId && !tState.students.some(s => s.id === tState.infoModalStudentId)) {
        tState.infoModalStudentId = "";
      }
      tState.loading = false;
      TP.renderTeacherApp();

      if (tState.selectedStudentId) {
        await TP.ensureSignedUrlsForStudent(tState.selectedStudentId);
      }
    } finally {
      if (myLoadSeq === runtime.dashboardLoadSeq) {
        tState.loading = false;
      }
    }
  }


  TP.verifyAndLoadCloudTeacher = verifyAndLoadCloudTeacher;
  TP.rebuildSubmissionsByStudentId = rebuildSubmissionsByStudentId;
  TP.refreshCloudDashboardData = refreshCloudDashboardData;
})();
