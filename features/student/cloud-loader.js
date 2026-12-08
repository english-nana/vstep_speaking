// ============================================================================
// STUDENT APP — CLOUD PROFILE LOADER, SIGNED URLS & IDEA NOTES SYNC
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const {
    CLOUD,
    ADMIN_EMAIL,
    RELEASE_HOURS,
    session,
    runtime,
    state,
    QUESTION_META_BY_ID,
    ensureQuestionData,
    clearAllNoteSaveTimers,
    revokeAllLocalBlobUrls,
    getQuestionData,
    getTopicIdForQuestion,
    isAnyAudioPlaying,
    getCurrentQuestion
  } = SA;

  async function ensureSignedUrlsForQuestion(qId) {
    if (!session.currentAccount || !qId) return;
    const qData = getQuestionData(qId);
    const attempts = qData.attempts || [];
    const missingPaths = attempts
      .filter(a => a && a.audioPath && !a.audioDataUrl)
      .map(a => a.audioPath);
    if (missingPaths.length === 0) return;

    const urlMap = await CLOUD.getSignedAudioUrls(missingPaths);
    if (!session.currentAccount) return;

    let updatedAny = false;
    attempts.forEach(a => {
      if (a && a.audioPath && !a.audioDataUrl && urlMap[a.audioPath]) {
        a.audioDataUrl = urlMap[a.audioPath];
        a._isLocalBlobUrl = false;
        updatedAny = true;
        const audioEl = document.querySelector(`audio[data-take-id="${a.id}"]`);
        if (audioEl && !audioEl.getAttribute("src")) {
          audioEl.src = a.audioDataUrl;
        }
      }
    });

    if (
      updatedAny &&
      state.view === "practice" &&
      getCurrentQuestion().id === qId &&
      !state.isRecording &&
      !isAnyAudioPlaying()
    ) {
      // Ensure DOM elements without src (e.g. if <audio> was omitted before) render cleanly
      const hasUnmountedAudio = attempts.some(
        a => a && a.audioDataUrl && !document.querySelector(`audio[data-take-id="${a.id}"]`)
      );
      if (hasUnmountedAudio) {
        SA.renderApp();
      }
    }
  }

  async function loadCloudStudentData(sessionUser) {
    const client = CLOUD.getClient();
    if (!client || !sessionUser) return;
    const uid = sessionUser.id;
    if (runtime.loadingUserId === uid && runtime.loadingUserPromise) {
      return runtime.loadingUserPromise;
    }

    runtime.loadingUserId = uid;
    runtime.loadingUserPromise = (async () => {
      const email = String(sessionUser.email || "").trim().toLowerCase();
      const isAdminEmail = email === ADMIN_EMAIL;
      const isStudentPreview = new URLSearchParams(window.location.search).get("view") === "student";

      // Tự động nhận diện tài khoản admin (mtung0208@gmail.com) và chuyển thẳng vào trang quản trị
      if (isAdminEmail && !isStudentPreview) {
        window.location.replace("./teacher.html");
        return;
      }

      const meta = sessionUser.user_metadata || {};
      const appMeta = sessionUser.app_metadata || {};
      const fallbackName =
        String(meta.full_name || meta.name || "").trim() ||
        email
          .split("@")[0]
          .replace(/[._-]+/g, " ")
          .replace(/\b\w/g, c => c.toUpperCase());
      const avatarUrl = meta.avatar_url || meta.picture || "";
      const provider = appMeta.provider || "email";

      SA.renderApp();

      const [profileRes, vocabRes, attemptsRes, notesRes, reviewsRes, teacherRes] = await Promise.all([
        client.from("profiles").select("*").eq("id", uid).maybeSingle(),
        CLOUD.fetchAllRows(() =>
          client
            .from("student_vocab")
            .select("*")
            .eq("user_id", uid)
            .order("created_at", { ascending: false })
            .order("id", { ascending: true })
        ),
        CLOUD.fetchAllRows(() =>
          client
            .from("speaking_attempts")
            .select("*")
            .eq("user_id", uid)
            .order("created_at", { ascending: true })
            .order("id", { ascending: true })
        ),
        client.from("question_notes").select("*").eq("user_id", uid),
        client.from("speaking_ai_reviews").select("*").eq("user_id", uid),
        isAdminEmail ? client.rpc("is_teacher") : Promise.resolve({ data: false, error: null })
      ]);

      state.isTeacher = isAdminEmail && Boolean(teacherRes && !teacherRes.error && teacherRes.data === true);

      const rawStoredName =
        profileRes && profileRes.data && profileRes.data.full_name
          ? profileRes.data.full_name
          : fallbackName;
      const parsed = CLOUD.parseFullNameAndClass(rawStoredName);
      const metaClass = CLOUD.normalizeClassName(meta.class_name);
      const resolvedClass = parsed.className || metaClass || "";
      const resolvedName = parsed.fullName || fallbackName;
      const storedFullName = CLOUD.formatStoredFullName(resolvedName, resolvedClass);

      try {
        runtime.lastActiveSyncMs = Date.now();
        const activeIso = new Date(runtime.lastActiveSyncMs).toISOString();
        if (profileRes && !profileRes.error) {
          if (
            profileRes.data &&
            profileRes.data.full_name === storedFullName &&
            (profileRes.data.avatar_url || "") === avatarUrl
          ) {
            await client.from("profiles").update({ last_active_at: activeIso }).eq("id", uid);
          } else {
            await client.from("profiles").upsert(
              {
                id: uid,
                email: email,
                full_name: storedFullName,
                avatar_url: avatarUrl,
                auth_provider: provider,
                last_active_at: activeIso
              },
              { onConflict: "id" }
            );
          }
        } else {
          await client.from("profiles").update({ last_active_at: activeIso }).eq("id", uid);
        }
      } catch (e) {}

      const savedVocab = Array.isArray(vocabRes.data)
        ? vocabRes.data.map(row => ({
            word: row.word,
            ipa: row.ipa || "",
            pos: row.pos || "",
            meaning: row.meaning || "",
            example: row.example || "",
            topic: row.topic || ""
          }))
        : [];

      const questionsData = {};

      const noteRows = Array.isArray(notesRes && notesRes.data) ? notesRes.data : [];
      noteRows.forEach(n => {
        if (n && n.question_id) {
          const qd = ensureQuestionData(questionsData, n.question_id);
          qd.ideaNote = n.idea_note || "";
        }
      });

      const attemptRows = Array.isArray(attemptsRes.data) ? attemptsRes.data : [];

      const submittedCandidateByQ = {};
      attemptRows.forEach(row => {
        const qd = ensureQuestionData(questionsData, row.question_id);
        qd.attempts.push({
          id: row.id,
          num: row.take_number || qd.attempts.length + 1,
          createdAt: CLOUD.formatDateTime(row.created_at),
          durationSec: row.duration_sec || 0,
          audioDataUrl: null,
          _isLocalBlobUrl: false,
          audioPath: row.audio_path || "",
          transcript: row.transcript || "",
          targetLevel: String(row.target_level || "B1").toUpperCase(),
          teacherFeedback: row.teacher_feedback || "",
          teacherScore: row.teacher_score || "",
          aiStatus: row.ai_status || "",
          aiReleaseAt: row.ai_release_at || ""
        });
        if (row.is_submitted || Boolean(row.submitted_at)) {
          const prevCand = submittedCandidateByQ[row.question_id];
          const currIsPrimary = Boolean(row.is_submitted);
          const prevIsPrimary = prevCand ? Boolean(prevCand.is_submitted) : false;
          const currTime = new Date(row.submitted_at || row.created_at || 0).getTime();
          const prevTime = prevCand ? new Date(prevCand.submitted_at || prevCand.created_at || 0).getTime() : -1;
          if (!prevCand || (currIsPrimary && !prevIsPrimary) || (currIsPrimary === prevIsPrimary && currTime >= prevTime)) {
            submittedCandidateByQ[row.question_id] = row;
          }
        }
      });

      Object.keys(submittedCandidateByQ).forEach(qId => {
        const row = submittedCandidateByQ[qId];
        const qd = questionsData[qId];
        if (!qd || !row) return;
        const subIso = row.submitted_at || row.created_at || "";
        qd.submittedTakeId = row.id;
        qd.submittedAt = CLOUD.formatDateTime(subIso);
        qd.submittedAtIso = subIso;
        qd.targetLevel = String(row.target_level || "B1").toUpperCase();
        qd.aiStatus = row.ai_status || "";
        qd.aiReleaseAt =
          row.ai_release_at ||
          (subIso ? new Date(new Date(subIso).getTime() + RELEASE_HOURS * 3600 * 1000).toISOString() : "");
        qd.selectedTakeId = row.id;
      });

      Object.values(questionsData).forEach(qd => {
        if (!qd.selectedTakeId && qd.attempts.length > 0) {
          qd.selectedTakeId = qd.attempts[qd.attempts.length - 1].id;
        }
      });

      const reviewsMap = {};
      const reviewRows = Array.isArray(reviewsRes && reviewsRes.data) ? reviewsRes.data : [];
      reviewRows.forEach(r => {
        if (r && r.question_id) {
          reviewsMap[r.question_id] = r;
        }
      });
      state.reviewsByQuestionId = reviewsMap;
      runtime.lastReviewsRefreshMs = Date.now();

      const displayUserName = isAdminEmail ? "admin" : resolvedName;

      session.currentAccount = {
        id: uid,
        name: displayUserName,
        className: resolvedClass,
        email: email,
        isAdmin: isAdminEmail,
        savedVocab: savedVocab,
        questionsData: questionsData
      };

      state.needsProfileSetup = !resolvedClass && !state.isTeacher && !isAdminEmail;
      state.profileFormName = resolvedName;
      state.profileFormClass = resolvedClass || CLOUD.CLASS_LIST[0];
      state.profileFormError = "";
      state.authError = "";
      state.authInfo = "";
      state.authLoading = false;
      state.authEmail = "";
      state.authName = "";
      if (state.view === "auth") state.view = "home";

      SA.startNotificationPolling();
      SA.renderApp();

      if (state.view === "practice") {
        ensureSignedUrlsForQuestion(getCurrentQuestion().id);
      }
    })();

    try {
      await runtime.loadingUserPromise;
    } finally {
      if (runtime.loadingUserId === uid) {
        runtime.loadingUserId = "";
        runtime.loadingUserPromise = null;
      }
    }
  }

  function saveIdeaNoteImmediate(qId, noteVal) {
    if (runtime.noteSaveTimers[qId]) {
      clearTimeout(runtime.noteSaveTimers[qId]);
      delete runtime.noteSaveTimers[qId];
    }
    const client = CLOUD.getClient();
    if (!client || !session.currentAccount || session.currentAccount.isLocalPreview) return;
    client
      .from("question_notes")
      .upsert(
        {
          user_id: session.currentAccount.id,
          question_id: qId,
          idea_note: String(noteVal || ""),
          updated_at: new Date().toISOString()
        },
        { onConflict: "user_id,question_id" }
      )
      .then(() => {})
      .catch(() => {});
  }

  function scheduleSaveIdeaNote(qId, noteVal) {
    if (runtime.noteSaveTimers[qId]) clearTimeout(runtime.noteSaveTimers[qId]);
    runtime.noteSaveTimers[qId] = setTimeout(() => {
      delete runtime.noteSaveTimers[qId];
      saveIdeaNoteImmediate(qId, noteVal);
    }, 650);
  }

  SA.ensureSignedUrlsForQuestion = ensureSignedUrlsForQuestion;
  SA.loadCloudStudentData = loadCloudStudentData;
  SA.saveIdeaNoteImmediate = saveIdeaNoteImmediate;
  SA.scheduleSaveIdeaNote = scheduleSaveIdeaNote;
})();
