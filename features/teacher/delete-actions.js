// ============================================================================
// TEACHER PORTAL — DELETE STUDENT ACCOUNT & RETRY SUBMISSION ACTIONS
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const { CLOUD, tState, isHiddenAdminAccount } = TP;

  async function deleteStudentAccount(studentId, studentName, studentEmail) {
    const client = CLOUD.getClient();
    if (!client || !studentId || tState.deletingUserId) return;
    if (studentId === tState.teacherUserId) {
      alert("Không thể tự xoá tài khoản đang đăng nhập.");
      return;
    }
    const label = studentName ? `${studentName} (${studentEmail || ""})` : studentEmail || studentId;
    if (
      !confirm(
        `Bạn có chắc muốn XOÁ VĨNH VIỄN tài khoản "${label}"?\n\nToàn bộ bài nộp, bản ghi âm và từ vựng của tài khoản này sẽ bị xoá khỏi hệ thống.`
      )
    ) {
      return;
    }

    tState.deletingUserId = studentId;
    TP.renderTeacherApp();

    try {
      const { data: attRows } = await CLOUD.fetchAllRows(() =>
        client
          .from("speaking_attempts")
          .select("id, audio_path")
          .eq("user_id", studentId)
          .order("id", { ascending: true })
      );
      const audioPaths = Array.isArray(attRows) ? attRows.map(r => r.audio_path).filter(Boolean) : [];
      if (audioPaths.length > 0) {
        await CLOUD.deleteRecordings(audioPaths);
      }

      const { error } = await client.rpc("teacher_delete_student", { target_user_id: studentId });
      if (error) {
        alert(
          "Không xoá được tài khoản: " +
            error.message +
            "\n\nLưu ý: Bạn cần chạy lại file supabase-setup.sql mới nhất trong Supabase SQL Editor để kích hoạt hàm teacher_delete_student."
        );
        return;
      }

      if (tState.selectedStudentId === studentId) {
        TP.revokeTeacherAudioBlobUrls();
        tState.selectedStudentId = "";
      }
      tState.infoModalStudentId = "";
      tState.students = tState.students.filter(st => st.id !== studentId);
      tState.submissions = tState.submissions.filter(s => s.studentId !== studentId);
      delete tState.vocabCacheByStudentId[studentId];
      TP.rebuildSubmissionsByStudentId();
    } catch (err) {
      alert("Lỗi khi xoá tài khoản: " + (err && err.message ? err.message : "Không xác định"));
    } finally {
      tState.deletingUserId = "";
      TP.renderTeacherApp();
    }
  }

  async function deleteSubmissionForRetry(attemptId) {
    const client = CLOUD.getClient();
    if (!client || !attemptId || tState.deletingAttemptId) return;
    const sub = tState.submissions.find(s => s.attemptId === attemptId);
    if (!sub) return;

    const qLabel = `${sub.topicTitle} · Câu ${sub.questionNum}`;
    if (
      !confirm(
        `Bạn có chắc muốn XOÁ bài nộp "${qLabel}" của học viên "${sub.studentName}" để bạn ấy làm lại?\n\nBản ghi âm và bài sửa của câu này sẽ bị gỡ bỏ.`
      )
    ) {
      return;
    }

    tState.deletingAttemptId = attemptId;
    TP.renderTeacherApp();

    try {
      const targetQuestionId = sub.qId || sub.questionId || "";
      const { data: attRows } = targetQuestionId
        ? await client
            .from("speaking_attempts")
            .select("id, audio_path")
            .eq("user_id", sub.studentId)
            .eq("question_id", targetQuestionId)
        : await client
            .from("speaking_attempts")
            .select("id, audio_path")
            .eq("id", attemptId);

      const audioPaths = Array.isArray(attRows) ? attRows.map(r => r.audio_path).filter(Boolean) : [];
      if (audioPaths.length > 0) {
        await CLOUD.deleteRecordings(audioPaths);
      }

      if (targetQuestionId) {
        await client
          .from("speaking_ai_reviews")
          .delete()
          .eq("user_id", sub.studentId)
          .eq("question_id", targetQuestionId);
      } else {
        await client
          .from("speaking_ai_reviews")
          .delete()
          .eq("attempt_id", attemptId);
      }

      const { data: deletedRows, error: delErr } = targetQuestionId
        ? await client
            .from("speaking_attempts")
            .delete()
            .eq("user_id", sub.studentId)
            .eq("question_id", targetQuestionId)
            .select("id")
        : await client
            .from("speaking_attempts")
            .delete()
            .eq("id", attemptId)
            .select("id");

      if (delErr) {
        alert("Không xoá được bài nộp: " + delErr.message);
        return;
      }

      if (!Array.isArray(deletedRows) || deletedRows.length === 0) {
        alert(
          "Supabase chưa xoá được dòng bài nộp (0 dòng bị xoá). Vui lòng kiểm tra policy DELETE trên bảng speaking_attempts trong supabase-setup.sql."
        );
        return;
      }

      tState.submissions = tState.submissions.filter(s =>
        targetQuestionId
          ? !(s.studentId === sub.studentId && (s.qId || s.questionId) === targetQuestionId)
          : s.attemptId !== attemptId
      );
      TP.rebuildSubmissionsByStudentId();
    } catch (err) {
      alert("Lỗi khi xoá bài nộp: " + (err && err.message ? err.message : "Không xác định"));
    } finally {
      tState.deletingAttemptId = "";
      TP.renderTeacherApp();
    }
  }


  TP.deleteStudentAccount = deleteStudentAccount;
  TP.deleteSubmissionForRetry = deleteSubmissionForRetry;
})();
