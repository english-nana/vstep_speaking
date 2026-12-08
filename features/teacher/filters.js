// ============================================================================
// TEACHER PORTAL — MULTI-CRITERIA FILTERS, SCOPED METRICS & CSV EXPORT
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const { TOPICS, CLOUD, tState, getTopicPartId } = TP;

  function matchesClassFilter(clsName) {
    if (tState.filterClass === "all") return true;
    if (tState.filterClass === "unassigned") return !clsName;
    return clsName === tState.filterClass;
  }

  function matchesPartFilter(partId) {
    if (tState.filterPart === "all") return true;
    return (partId || "part1") === tState.filterPart;
  }

  function matchesTopicFilter(topicId) {
    if (tState.filterTopic === "all") return true;
    return topicId === tState.filterTopic;
  }

  function matchesLevelFilter(sub) {
    if (tState.filterLevel === "all") return true;
    return (sub.targetLevel || "B1").toUpperCase() === tState.filterLevel;
  }

  function hasAnyFeedbackOrReview(sub) {
    if (!sub) return false;
    const hasManual = Boolean(
      (sub.teacherFeedback && sub.teacherFeedback.trim()) ||
        (sub.teacherScore && sub.teacherScore.trim())
    );
    const hasReadyAi = Boolean(
      sub.aiReview && sub.aiReview.status === "ready" && sub.aiReview.review_json
    );
    return hasManual || hasReadyAi;
  }

  function getVisibleTopicsForPart() {
    if (tState.filterPart === "all") return TOPICS;
    return TOPICS.filter(t => getTopicPartId(t) === tState.filterPart);
  }

  function getQuestionsTotalForScope() {
    if (tState.filterTopic !== "all") {
      const found = TOPICS.find(t => t.id === tState.filterTopic);
      return found ? (found.questions || []).length : 0;
    }
    return getVisibleTopicsForPart().reduce((acc, t) => acc + (t.questions || []).length, 0);
  }

  function getStudentScopedMetrics(studentId) {
    const rawList = (tState.submissionsByStudentId && tState.submissionsByStudentId[studentId]) || [];
    const userSubs = rawList.filter(sub => {
      if (!matchesPartFilter(sub.partId)) return false;
      if (!matchesTopicFilter(sub.topicId)) return false;
      if (!matchesLevelFilter(sub)) return false;
      return true;
    });

    const submittedSubs = userSubs.filter(s => s.isOfficiallySubmitted);
    const releasedCount = submittedSubs.filter(s => s.isReviewReleased).length;
    const seenCount = submittedSubs.filter(s => s.isReviewSeen).length;
    const pendingCount = submittedSubs.filter(s => !s.isReviewReleased).length;

    return {
      matchedTotal: userSubs.length,
      submittedCount: submittedSubs.length,
      releasedCount,
      seenCount,
      pendingCount
    };
  }

  function getFilteredStudents() {
    const hasContentFilter =
      tState.filterLevel !== "all" ||
      tState.filterTopic !== "all" ||
      tState.filterPart !== "all";

    return tState.students
      .filter(st => matchesClassFilter(st.className))
      .map(st => ({
        ...st,
        metrics: getStudentScopedMetrics(st.id)
      }))
      .filter(st => (!hasContentFilter ? true : st.metrics.matchedTotal > 0));
  }

  function getFilteredSubmissionsForStudent(studentId) {
    const pool = studentId
      ? (tState.submissionsByStudentId && tState.submissionsByStudentId[studentId]) || []
      : tState.submissions;
    return pool.filter(sub => {
      if (!matchesClassFilter(sub.studentClass)) return false;
      if (!matchesPartFilter(sub.partId)) return false;
      if (!matchesTopicFilter(sub.topicId)) return false;
      if (!matchesLevelFilter(sub)) return false;
      if (tState.filterStatus === "submitted" && !sub.isOfficiallySubmitted) return false;
      if (tState.filterStatus === "unread_review" && (!sub.isReviewReleased || sub.isReviewSeen)) return false;
      if (tState.filterStatus === "ungraded" && hasAnyFeedbackOrReview(sub)) return false;
      if (tState.filterStatus === "graded" && !hasAnyFeedbackOrReview(sub)) return false;
      return true;
    });
  }

  function hasActiveFilters() {
    return (
      tState.filterClass !== "all" ||
      tState.filterLevel !== "all" ||
      tState.filterPart !== "all" ||
      tState.filterTopic !== "all" ||
      tState.filterStatus !== "all"
    );
  }

  // ======================================================================
  // EXPORT CSV (EXCEL-READY WITH UTF-8 BOM)
  // ======================================================================
  function exportCsvReport(rows) {
    const csvCell = v => {
      const s = String(v || "");
      const safe = /^[=+@]/.test(s.trimStart()) ? "'" + s : s;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const header = [
      "Học viên",
      "Lớp",
      "Email",
      "Phần thi",
      "Chủ đề",
      "Câu hỏi",
      "Mục tiêu Level",
      "Điểm chữ (AI)",
      "Khoảng điểm số (AI)",
      "Đã đọc bài sửa",
      "Trạng thái nộp",
      "Thời gian nộp",
      "Thời lượng (giây)",
      "Transcript bài nói",
      "Đánh giá của GV",
      "Nhận xét giáo viên"
    ];
    const lines = [header.map(csvCell).join(",")];
    rows.forEach(sub => {
      const readLabel = !sub.isOfficiallySubmitted
        ? "—"
        : sub.isReviewReleased
          ? sub.isReviewSeen
            ? "Đã đọc"
            : "Chưa đọc"
          : "Chờ trả bài";
      lines.push(
        [
          sub.studentName,
          sub.studentClass || "—",
          sub.studentEmail,
          sub.partLabel,
          sub.topicTitle,
          `Q${sub.questionNum}: ${sub.prompt}`,
          sub.targetLevel || "B1",
          sub.evaluatedBand || "",
          sub.evaluatedScoreRange || "",
          readLabel,
          sub.isOfficiallySubmitted ? "Đã nộp chính thức" : "Bản nháp",
          sub.submittedAt,
          sub.durationSec,
          sub.transcript,
          sub.teacherScore,
          sub.teacherFeedback
        ]
          .map(csvCell)
          .join(",")
      );
    });
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bao-cao-vstep-speaking-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }


  TP.filters = {
    matchesClassFilter,
    matchesPartFilter,
    matchesTopicFilter,
    matchesLevelFilter,
    hasAnyFeedbackOrReview,
    getVisibleTopicsForPart,
    getQuestionsTotalForScope,
    getStudentScopedMetrics,
    getFilteredStudents,
    getFilteredSubmissionsForStudent,
    hasActiveFilters,
    exportCsvReport
  };
})();
