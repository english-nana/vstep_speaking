// ============================================================================
// TEACHER PORTAL — RENDER LOOP, EVENT DELEGATION & BOOTSTRAP
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const { CLOUD, tState } = TP;
  const { speakEnglishText } = window.AppUtils.tts;
  const {
    verifyAndLoadCloudTeacher,
    ensureSignedUrlsForStudent,
    openStudentInfoModal,
    refreshCloudDashboardData,
    saveCloudGrade,
    triggerTeacherAiGrade,
    releaseAiReviewNow,
    flushPendingQueueNow,
    deleteStudentAccount,
    deleteSubmissionForRetry,
    revokeTeacherAudioBlobUrls,
    bindTeacherAudioPlayers
  } = TP;
  const {
    getFilteredStudents,
    getFilteredSubmissionsForStudent,
    getVisibleTopicsForPart,
    exportCsvReport
  } = TP.filters;
  const { renderCheckingAuthView, renderTeacherDashboard } = TP.ui;

  function renderTeacherApp() {
    const root = document.getElementById("teacher-app");
    if (!root) return;
    if (tState.authenticated) {
      root.innerHTML = renderTeacherDashboard();
    } else {
      root.innerHTML = renderCheckingAuthView();
    }
    bindTeacherEvents();
  }

  function bindTeacherEvents() {
    const btnToggleAcc = document.getElementById("btn-toggle-account-menu");
    if (btnToggleAcc) {
      btnToggleAcc.onclick = e => {
        e.stopPropagation();
        tState.accountMenuOpen = !tState.accountMenuOpen;
        renderTeacherApp();
      };
    }

    const btnLogout = document.getElementById("btn-teacher-logout");
    if (btnLogout) {
      btnLogout.onclick = async () => {
        tState.accountMenuOpen = false;
        revokeTeacherAudioBlobUrls();
        if (typeof CLOUD.clearSignedAudioUrlCache === "function") {
          CLOUD.clearSignedAudioUrlCache();
        }
        const client = CLOUD.getClient();
        if (client) {
          try {
            await client.auth.signOut();
          } catch (e) {}
        }
        window.location.replace("./index.html");
      };
    }

    const btnBrandReset = document.getElementById("btn-brand-reset-view");
    if (btnBrandReset) {
      btnBrandReset.onclick = () => {
        if (tState.selectedStudentId) revokeTeacherAudioBlobUrls();
        tState.selectedStudentId = "";
        renderTeacherApp();
      };
    }

    const btnBackStudents = document.getElementById("btn-back-to-students");
    if (btnBackStudents) {
      btnBackStudents.onclick = () => {
        if (tState.selectedStudentId) revokeTeacherAudioBlobUrls();
        tState.selectedStudentId = "";
        tState.filterStatus = "all";
        renderTeacherApp();
      };
    }

    const btnRefresh = document.getElementById("btn-refresh-data");
    if (btnRefresh) {
      btnRefresh.onclick = () => refreshCloudDashboardData();
    }

    const btnFlushQueue = document.getElementById("btn-flush-queue");
    if (btnFlushQueue) {
      btnFlushQueue.onclick = () => flushPendingQueueNow();
    }

    const btnExportCsv = document.getElementById("btn-export-csv");
    if (btnExportCsv) {
      btnExportCsv.onclick = () =>
        exportCsvReport(getFilteredSubmissionsForStudent(tState.selectedStudentId || ""));
    }

    const btnResetFilters = document.getElementById("btn-reset-filters");
    if (btnResetFilters) {
      btnResetFilters.onclick = () => {
        tState.filterClass = "all";
        tState.filterLevel = "all";
        tState.filterPart = "all";
        tState.filterTopic = "all";
        tState.filterStatus = "all";
        renderTeacherApp();
      };
    }

    document.querySelectorAll("[data-open-student-info]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const sid = btn.getAttribute("data-open-student-info") || "";
        openStudentInfoModal(sid);
      };
    });

    ["student-info-backdrop", "btn-close-student-info"].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.onclick = () => {
          tState.infoModalStudentId = "";
          renderTeacherApp();
        };
      }
    });

    document.querySelectorAll("[data-view-student-subs]").forEach(btn => {
      btn.onclick = () => {
        const sid = btn.getAttribute("data-view-student-subs") || "";
        if (tState.selectedStudentId && tState.selectedStudentId !== sid) {
          revokeTeacherAudioBlobUrls();
        }
        tState.selectedStudentId = sid;
        renderTeacherApp();
        window.scrollTo({ top: 0, behavior: "smooth" });
        ensureSignedUrlsForStudent(sid);
      };
    });

    document.querySelectorAll("[data-delete-student]").forEach(btn => {
      btn.onclick = () => {
        deleteStudentAccount(
          btn.getAttribute("data-delete-student"),
          btn.getAttribute("data-delete-student-name"),
          btn.getAttribute("data-delete-student-email")
        );
      };
    });

    const selFilterClass = document.getElementById("sel-filter-class");
    if (selFilterClass) {
      selFilterClass.onchange = e => {
        tState.filterClass = e.target.value;
        renderTeacherApp();
      };
    }

    const selFilterLevel = document.getElementById("sel-filter-level");
    if (selFilterLevel) {
      selFilterLevel.onchange = e => {
        tState.filterLevel = e.target.value;
        renderTeacherApp();
      };
    }

    const selFilterPart = document.getElementById("sel-filter-part");
    if (selFilterPart) {
      selFilterPart.onchange = e => {
        tState.filterPart = e.target.value;
        if (tState.filterTopic !== "all") {
          const stillValid = getVisibleTopicsForPart().some(t => t.id === tState.filterTopic);
          if (!stillValid) tState.filterTopic = "all";
        }
        renderTeacherApp();
      };
    }

    const selTopic = document.getElementById("sel-filter-topic");
    if (selTopic) {
      selTopic.onchange = e => {
        tState.filterTopic = e.target.value;
        renderTeacherApp();
      };
    }

    const selStatus = document.getElementById("sel-filter-status");
    if (selStatus) {
      selStatus.onchange = e => {
        tState.filterStatus = e.target.value;
        renderTeacherApp();
      };
    }

    document.querySelectorAll("[data-save-grade]").forEach(btn => {
      btn.onclick = async () => {
        const attId = btn.getAttribute("data-save-grade");
        const scoreInp = document.getElementById("inp-score-" + attId);
        const fbInp = document.getElementById("inp-fb-" + attId);
        await saveCloudGrade(
          attId,
          scoreInp ? scoreInp.value.trim() : "",
          fbInp ? fbInp.value.trim() : "",
          btn
        );
      };
    });

    document.querySelectorAll("[data-ai-grade]").forEach(btn => {
      btn.onclick = () => triggerTeacherAiGrade(btn.getAttribute("data-ai-grade"));
    });

    document.querySelectorAll("[data-release-now]").forEach(btn => {
      btn.onclick = () => releaseAiReviewNow(btn.getAttribute("data-release-now"));
    });

    document.querySelectorAll("[data-delete-submission]").forEach(btn => {
      btn.onclick = () => deleteSubmissionForRetry(btn.getAttribute("data-delete-submission"));
    });

    document.querySelectorAll("[data-speak-word]").forEach(el => {
      el.onclick = e => {
        e.stopPropagation();
        speakEnglishText(el.getAttribute("data-speak-word"));
      };
    });


    bindTeacherAudioPlayers();
  }

  TP.renderTeacherApp = renderTeacherApp;

  document.addEventListener("click", e => {
    const target = e.target && typeof e.target.closest === "function" ? e.target : null;
    if (tState.accountMenuOpen && (!target || !target.closest("#teacher-account-menu-wrap"))) {
      tState.accountMenuOpen = false;
      renderTeacherApp();
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && (tState.accountMenuOpen || tState.infoModalStudentId)) {
      tState.accountMenuOpen = false;
      tState.infoModalStudentId = "";
      renderTeacherApp();
    }
  });

  window.addEventListener("pagehide", revokeTeacherAudioBlobUrls);

  window.addEventListener("DOMContentLoaded", async () => {
    const client = CLOUD.getClient();
    if (!client) {
      window.location.replace("./index.html");
      return;
    }

    renderTeacherApp();
    const { data } = await client.auth.getSession();
    if (!data || !data.session || !data.session.user) {
      window.location.replace("./index.html");
      return;
    }
    await verifyAndLoadCloudTeacher(data.session.user);

    client.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_IN" && session && session.user && !tState.authenticated) {
        await verifyAndLoadCloudTeacher(session.user);
      } else if (event === "SIGNED_OUT") {
        window.location.replace("./index.html");
      }
    });
  });
})();
