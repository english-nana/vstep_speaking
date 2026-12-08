// ============================================================================
// TEACHER PORTAL — STUDENT SIGNED AUDIO URLS & INFO MODAL LOADER
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const { CLOUD, tState } = TP;

  async function ensureSignedUrlsForStudent(studentId) {
    if (!studentId) return;
    const subs = tState.submissionsByStudentId[studentId] || [];
    const missingPaths = subs
      .filter(s => s && s.audioPath && !s.audioUrl)
      .map(s => s.audioPath);
    if (missingPaths.length === 0) return;

    tState.signingAudioStudentId = studentId;
    try {
      const urlMap = await CLOUD.getSignedAudioUrls(missingPaths);
      let updatedAny = false;
      subs.forEach(s => {
        if (s && s.audioPath && !s.audioUrl && urlMap[s.audioPath]) {
          s.audioUrl = urlMap[s.audioPath];
          updatedAny = true;
        }
      });
      if (updatedAny && tState.selectedStudentId === studentId) {
        TP.renderTeacherApp();
      }
    } finally {
      if (tState.signingAudioStudentId === studentId) {
        tState.signingAudioStudentId = "";
      }
    }
  }

  async function openStudentInfoModal(studentId) {
    const client = CLOUD.getClient();
    if (!studentId) return;
    tState.infoModalStudentId = studentId;
    if (tState.vocabCacheByStudentId[studentId] || !client) {
      TP.renderTeacherApp();
      return;
    }
    tState.loadingVocabStudentId = studentId;
    TP.renderTeacherApp();
    try {
      const { data, error } = await CLOUD.fetchAllRows(() =>
        client
          .from("student_vocab")
          .select("word, meaning, topic")
          .eq("user_id", studentId)
          .order("created_at", { ascending: false })
      );
      if (!error && Array.isArray(data)) {
        tState.vocabCacheByStudentId[studentId] = data.map(v => ({
          word: v.word || "",
          meaning: v.meaning || "",
          topic: v.topic || ""
        }));
      } else {
        tState.vocabCacheByStudentId[studentId] = [];
      }
    } catch (_e) {
      tState.vocabCacheByStudentId[studentId] = [];
    } finally {
      if (tState.loadingVocabStudentId === studentId) {
        tState.loadingVocabStudentId = "";
      }
      if (tState.infoModalStudentId === studentId) {
        TP.renderTeacherApp();
      }
    }
  }


  TP.ensureSignedUrlsForStudent = ensureSignedUrlsForStudent;
  TP.openStudentInfoModal = openStudentInfoModal;
})();
