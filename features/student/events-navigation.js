// ============================================================================
// STUDENT APP — SIDEBAR, TOPBAR, NOTIFICATION & CATALOG EVENT HANDLERS
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { session, state } = SA;

  function bindNavigationEvents() {
    // Sidebar navigation & controls
    document.querySelectorAll("[data-sb-nav]").forEach(btn => {
      btn.onclick = () => {
        const target = btn.getAttribute("data-sb-nav");
        if (state.isRecording) SA.stopRecording(SA.getCurrentQuestion().id);
        else if (state.isPreparingMic) SA.forceCleanupActiveRecordingResources();
        state.view = target === "my-submissions" ? "my-submissions" : "home";
        state.prevDashboardView = state.view;
        SA.syncSidebarAccordionForPart("");
        state.mobileSidebarOpen = false;
        state.notifOpen = false;
        state.accountMenuOpen = false;
        SA.renderApp();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    const btnSbCollapse = document.getElementById("ej-sidebar-collapse-btn");
    if (btnSbCollapse) {
      btnSbCollapse.onclick = () => {
        state.sidebarCollapsed = !state.sidebarCollapsed;
        try {
          localStorage.setItem("speaking_sidebar_collapsed", state.sidebarCollapsed ? "1" : "0");
        } catch (e) {}
        SA.renderApp();
      };
    }

    const btnSbP1Acc = document.getElementById("btn-sb-p1-acc");
    if (btnSbP1Acc) {
      btnSbP1Acc.onclick = e => {
        e.stopPropagation();
        const willOpen = state.sbPart1Collapsed;
        state.sbPart1Collapsed = !willOpen;
        if (willOpen) {
          state.sbPart2Collapsed = true;
          state.sbPart3Collapsed = true;
        }
        SA.renderApp();
      };
    }

    const btnSbP2Acc = document.getElementById("btn-sb-p2-acc");
    if (btnSbP2Acc) {
      btnSbP2Acc.onclick = e => {
        e.stopPropagation();
        const willOpen = state.sbPart2Collapsed;
        state.sbPart2Collapsed = !willOpen;
        if (willOpen) {
          state.sbPart1Collapsed = true;
          state.sbPart3Collapsed = true;
        }
        SA.renderApp();
      };
    }

    const btnSbP3Acc = document.getElementById("btn-sb-p3-acc");
    if (btnSbP3Acc) {
      btnSbP3Acc.onclick = e => {
        e.stopPropagation();
        const willOpen = state.sbPart3Collapsed;
        state.sbPart3Collapsed = !willOpen;
        if (willOpen) {
          state.sbPart1Collapsed = true;
          state.sbPart2Collapsed = true;
        }
        SA.renderApp();
      };
    }

    document.querySelectorAll("[data-open-part]").forEach(btn => {
      btn.onclick = () => {
        const partId = btn.getAttribute("data-open-part") || "part1";
        if (state.isRecording) SA.stopRecording(SA.getCurrentQuestion().id);
        else if (state.isPreparingMic) SA.forceCleanupActiveRecordingResources();
        state.selectedPart = partId;
        state.hubStatusFilter = "all";
        state.view = "part-topics";
        state.prevDashboardView = "part-topics";
        SA.syncSidebarAccordionForPart(partId);
        state.mobileSidebarOpen = false;
        state.notifOpen = false;
        state.accountMenuOpen = false;
        SA.renderApp();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    document.querySelectorAll("[data-hub-filter]").forEach(btn => {
      btn.onclick = () => {
        state.hubStatusFilter = btn.getAttribute("data-hub-filter") || "all";
        SA.renderApp();
      };
    });

    document.querySelectorAll("[data-toggle-p1-group]").forEach(btn => {
      btn.onclick = () => {
        const gid = btn.getAttribute("data-toggle-p1-group");
        if (!gid) return;
        state.part1CollapsedGroups[gid] = !state.part1CollapsedGroups[gid];
        SA.renderApp();
      };
    });

    document.querySelectorAll("[data-sb-p1-group]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const gid = btn.getAttribute("data-sb-p1-group") || "";
        state.sbPart1OpenGroupId = state.sbPart1OpenGroupId === gid ? "" : gid;
        SA.renderApp();
      };
    });

    document.querySelectorAll("[data-hist-filter]").forEach(btn => {
      btn.onclick = () => {
        state.historyPartFilter = btn.getAttribute("data-hist-filter") || "all";
        SA.renderApp();
      };
    });

    const btnToggleP2Outline = document.getElementById("btn-toggle-p2-outline");
    if (btnToggleP2Outline) {
      btnToggleP2Outline.onclick = () => {
        state.p2OutlineOpen = !state.p2OutlineOpen;
        SA.renderApp();
      };
    }

    document.querySelectorAll("[data-toggle-p3-intro]").forEach(el => {
      el.onclick = () => {
        const idx = el.getAttribute("data-toggle-p3-intro");
        if (idx === null) return;
        const nextState = !state.revealedP3IntroItems[idx];
        state.revealedP3IntroItems[idx] = nextState;
        el.classList.toggle("revealed", nextState);
        const existingVi = el.querySelector(".p3-intro-vi");
        const viText = el.getAttribute("data-p3-intro-vi") || "";
        if (nextState) {
          if (!existingVi && viText) {
            el.appendChild(document.createTextNode(" "));
            const span = document.createElement("span");
            span.className = "p3-intro-vi";
            span.textContent = `— ${viText}`;
            el.appendChild(span);
          }
        } else if (existingVi) {
          if (existingVi.previousSibling && existingVi.previousSibling.nodeType === 3) {
            existingVi.previousSibling.remove();
          }
          existingVi.remove();
        }
      };
    });

    document.querySelectorAll("[data-p2-swap]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const key = btn.getAttribute("data-p2-swap");
        if (key === "situation") {
          state.p2SwapSituationIdx = (state.p2SwapSituationIdx + 1) % 3;
        } else if (key === "option2Verb") {
          state.p2SwapOption2Idx = (state.p2SwapOption2Idx + 1) % 2;
        } else if (key === "helpVerb") {
          state.p2SwapHelpIdx = (state.p2SwapHelpIdx + 1) % 2;
        }
        SA.renderApp();
      };
    });

    const btnMobileMenu = document.getElementById("ej-mobile-menu-btn");
    if (btnMobileMenu) {
      btnMobileMenu.onclick = () => {
        state.mobileSidebarOpen = !state.mobileSidebarOpen;
        SA.renderApp();
      };
    }

    const sbBackdrop = document.getElementById("ej-sidebar-backdrop");
    if (sbBackdrop) {
      sbBackdrop.onclick = () => {
        state.mobileSidebarOpen = false;
        SA.renderApp();
      };
    }

    // Notification Bell & Items
    const btnNotif = document.getElementById("topbar-notif-btn");
    if (btnNotif) {
      btnNotif.onclick = e => {
        e.stopPropagation();
        state.notifOpen = !state.notifOpen;
        state.accountMenuOpen = false;
        SA.renderApp();
        if (state.notifOpen) {
          SA.refreshStudentReviews(true);
        }
      };
    }

    document.querySelectorAll("[data-open-notif-question]").forEach(btn => {
      btn.onclick = () => {
        const qId = btn.getAttribute("data-open-notif-question");
        state.notifOpen = false;
        SA.openQuestionById(qId, true);
      };
    });

    document.querySelectorAll("[data-history-open-question]").forEach(btn => {
      btn.onclick = () => {
        const qId = btn.getAttribute("data-history-open-question");
        SA.openQuestionById(qId, true);
      };
    });

    // Personal Vocab Modal triggers (sidebar, filter row, bottom bar & account dropdown)
    const openVocabBankModal = () => {
      state.vocabModalOpen = true;
      state.accountMenuOpen = false;
      state.mobileSidebarOpen = false;
      state.notifOpen = false;
      SA.renderApp();
    };
    const btnVocabBank = document.getElementById("btn-open-vocab-bank");
    if (btnVocabBank) btnVocabBank.onclick = openVocabBankModal;
    document.querySelectorAll("[data-open-vocab-bank]").forEach(btn => {
      btn.onclick = openVocabBankModal;
    });

    document.querySelectorAll("[data-open-topic]").forEach(el => {
      el.onclick = e => {
        e.stopPropagation();
        const topicId = el.getAttribute("data-open-topic");
        const qIdxRaw = el.getAttribute("data-open-qidx");
        const qIdx = qIdxRaw !== null ? parseInt(qIdxRaw, 10) || 0 : 0;
        SA.openTopicAndQuestion(topicId, qIdx, false);
      };
    });

    const btnBackHome = document.getElementById("btn-back-home");
    if (btnBackHome) {
      btnBackHome.onclick = () => {
        if (state.isRecording) SA.stopRecording(SA.getCurrentQuestion().id);
        else if (state.isPreparingMic) SA.forceCleanupActiveRecordingResources();
        if (state.prevDashboardView === "my-submissions") {
          state.view = "my-submissions";
          SA.syncSidebarAccordionForPart("");
        } else {
          const curTopic = SA.getCurrentTopic();
          const curPart = (curTopic && curTopic.part) || "part1";
          state.selectedPart = curPart;
          state.view = "part-topics";
          SA.syncSidebarAccordionForPart(curPart);
        }
        SA.renderApp();
      };
    }
  }

  SA.events.bindNavigationEvents = bindNavigationEvents;
})();
