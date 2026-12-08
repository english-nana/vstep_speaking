// ============================================================================
// STUDENT APP — EVENT BINDING DISPATCHER & SESSION BOOTSTRAP
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { CLOUD, IS_LOCALHOST, session, state, enterLocalPreviewMode } = SA;
  const { stopSpeakingTts } = window.AppUtils.tts;

  function bindEvents() {
    SA.events.bindAuthEvents();
    SA.events.bindNavigationEvents();
    SA.events.bindPracticeAndModalEvents();
  }

  SA.bindEvents = bindEvents;

  // Global document listeners registered once (outside renderApp)
  window.addEventListener("pagehide", () => {
    stopSpeakingTts();
    SA.forceCleanupActiveRecordingResources();
  });
  window.addEventListener("beforeunload", () => {
    stopSpeakingTts();
    SA.forceCleanupActiveRecordingResources();
  });

  document.addEventListener("click", e => {
    const target = e.target && typeof e.target.closest === "function" ? e.target : null;
    let changed = false;
    if (state.notifOpen && (!target || !target.closest("#topbar-notif-wrap"))) {
      state.notifOpen = false;
      changed = true;
    }
    if (state.accountMenuOpen && (!target || !target.closest("#topbar-account-menu-wrap"))) {
      state.accountMenuOpen = false;
      changed = true;
    }
    if (changed) SA.renderApp();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (state.notifOpen || state.accountMenuOpen || state.vocabModalOpen) {
        state.notifOpen = false;
        state.accountMenuOpen = false;
        state.vocabModalOpen = false;
        SA.renderApp();
      }
    }
  });

  window.addEventListener("focus", () => {
    if (session.currentAccount) {
      SA.refreshStudentReviews(false);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && session.currentAccount) {
      SA.refreshStudentReviews(false);
    }
  });

  window.addEventListener("DOMContentLoaded", async () => {
    if (IS_LOCALHOST && new URLSearchParams(window.location.search).get("preview") === "1") {
      enterLocalPreviewMode();
      return;
    }

    const client = CLOUD.getClient();
    if (!client) {
      state.authError = "Chưa cấu hình kết nối Supabase.";
      SA.renderApp();
      return;
    }

    SA.renderApp();
    const { data } = await client.auth.getSession();
    if (data && data.session && data.session.user) {
      await SA.loadCloudStudentData(data.session.user);
    }

    client.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_IN" && session && session.user) {
        if (!session.currentAccount || session.currentAccount.id !== session.user.id) {
          await SA.loadCloudStudentData(session.user);
        }
      } else if (event === "SIGNED_OUT") {
        SA.forceCleanupActiveRecordingResources();
        SA.clearAllNoteSaveTimers();
        SA.revokeAllLocalBlobUrls();
        if (typeof CLOUD.clearSignedAudioUrlCache === "function") {
          CLOUD.clearSignedAudioUrlCache();
        }
        SA.stopNotificationPolling();
        session.currentAccount = null;
        state.isTeacher = false;
        state.needsProfileSetup = false;
        state.reviewsByQuestionId = {};
        state.authEmail = "";
        state.authName = "";
        state.view = "auth";
        if (window.location.search) {
          try {
            window.history.replaceState({}, "", "./index.html");
          } catch (e) {}
        }
        SA.renderApp();
      }
    });
  });
})();
