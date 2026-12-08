// ============================================================================
// STUDENT APP — AUTHENTICATION & PROFILE FORM EVENT HANDLERS
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { CLOUD, session, state } = SA;
  const { stopSpeakingTts } = window.AppUtils.tts;

  function bindAuthEvents() {
    const btnTabLogin = document.getElementById("btn-tab-login");
    if (btnTabLogin) {
      btnTabLogin.onclick = () => {
        const emailEl = document.getElementById("inp-auth-email");
        const nameEl = document.getElementById("inp-auth-name");
        if (emailEl) state.authEmail = emailEl.value;
        if (nameEl) state.authName = nameEl.value;
        state.authMode = "login";
        state.authError = "";
        SA.renderApp();
      };
    }

    const btnTabReg = document.getElementById("btn-tab-register");
    if (btnTabReg) {
      btnTabReg.onclick = () => {
        const emailEl = document.getElementById("inp-auth-email");
        const nameEl = document.getElementById("inp-auth-name");
        if (emailEl) state.authEmail = emailEl.value;
        if (nameEl) state.authName = nameEl.value;
        state.authMode = "register";
        state.authError = "";
        SA.renderApp();
      };
    }

    const btnGoogleLogin = document.getElementById("btn-google-login");
    if (btnGoogleLogin) {
      btnGoogleLogin.onclick = async () => {
        state.authError = "";
        state.authInfo = "";
        state.authLoading = true;
        SA.renderApp();
        const { error } = await CLOUD.signInWithGoogle();
        if (error) {
          state.authLoading = false;
          state.authError = "Không thể mở đăng nhập Google: " + (error.message || "Lỗi kết nối");
          SA.renderApp();
        }
      };
    }

    const btnLocalPreview = document.getElementById("btn-local-preview");
    if (btnLocalPreview) {
      btnLocalPreview.onclick = () => SA.enterLocalPreviewMode();
    }

    document.querySelectorAll("[data-reg-class]").forEach(btn => {
      btn.onclick = () => {
        state.regSelectedClass = btn.getAttribute("data-reg-class");
        document.querySelectorAll("[data-reg-class]").forEach(b => {
          b.classList.toggle("active", b === btn);
        });
      };
    });

    document.querySelectorAll("[data-setup-class]").forEach(btn => {
      btn.onclick = () => {
        state.profileFormClass = btn.getAttribute("data-setup-class");
        document.querySelectorAll("[data-setup-class]").forEach(b => {
          b.classList.toggle("active", b === btn);
        });
      };
    });

    const profileSetupForm = document.getElementById("profile-setup-form");
    if (profileSetupForm) {
      profileSetupForm.onsubmit = async e => {
        e.preventDefault();
        const client = CLOUD.getClient();
        if (!client || !session.currentAccount) return;

        const nameInp = document.getElementById("inp-setup-fullname");
        const cleanName = (nameInp ? nameInp.value : state.profileFormName).trim();
        const chosenClass = CLOUD.normalizeClassName(state.profileFormClass);

        state.profileFormName = cleanName;
        if (!cleanName) {
          state.profileFormError = "Vui lòng nhập đầy đủ họ và tên của bạn.";
          SA.renderApp();
          return;
        }
        if (!chosenClass) {
          state.profileFormError = "Vui lòng chọn lớp của bạn trong danh sách.";
          SA.renderApp();
          return;
        }

        const storedFullName = CLOUD.formatStoredFullName(cleanName, chosenClass);
        state.profileSaving = true;
        state.profileFormError = "";
        SA.renderApp();

        const { error: profErr } = await client.from("profiles").upsert(
          {
            id: session.currentAccount.id,
            email: session.currentAccount.email,
            full_name: storedFullName,
            last_active_at: new Date().toISOString()
          },
          { onConflict: "id" }
        );

        state.profileSaving = false;
        if (profErr) {
          state.profileFormError = "Không lưu được thông tin: " + profErr.message;
          SA.renderApp();
          return;
        }

        try {
          await client.auth.updateUser({
            data: { full_name: storedFullName, class_name: chosenClass }
          });
        } catch (err) {}

        session.currentAccount.name = cleanName;
        session.currentAccount.className = chosenClass;
        state.needsProfileSetup = false;
        if (state.view === "auth") state.view = "home";
        SA.renderApp();
      };
    }

    const authForm = document.getElementById("auth-form");
    if (authForm) {
      authForm.onsubmit = async e => {
        e.preventDefault();
        const client = CLOUD.getClient();
        if (!client) {
          state.authError = "Chưa cấu hình kết nối Supabase.";
          SA.renderApp();
          return;
        }
        const nameEl = document.getElementById("inp-auth-name");
        const emailEl = document.getElementById("inp-auth-email");
        const passEl = document.getElementById("inp-auth-pass");
        const name = (nameEl ? nameEl.value : "").trim();
        const email = (emailEl ? emailEl.value : "").trim().toLowerCase();
        const password = (passEl ? passEl.value : "").trim();
        const chosenClass = state.regSelectedClass || CLOUD.CLASS_LIST[0];
        state.authEmail = email;
        if (nameEl) state.authName = name;

        if (!email || !password) {
          state.authError = "Vui lòng nhập đầy đủ Email và Mật khẩu.";
          state.authInfo = "";
          SA.renderApp();
          return;
        }

        state.authLoading = true;
        state.authError = "";
        state.authInfo = "";
        SA.renderApp();

        if (state.authMode === "register") {
          if (!name) {
            state.authLoading = false;
            state.authError = "Vui lòng nhập đầy đủ họ và tên của bạn.";
            SA.renderApp();
            return;
          }
          if (password.length < 6) {
            state.authLoading = false;
            state.authError = "Mật khẩu cần tối thiểu 6 ký tự.";
            SA.renderApp();
            return;
          }
          const { data, error } = await client.auth.signUp({
            email: email,
            password: password,
            options: {
              data: {
                full_name: CLOUD.formatStoredFullName(name, chosenClass),
                class_name: chosenClass
              },
              emailRedirectTo: CLOUD.getRedirectUrl()
            }
          });
          state.authLoading = false;
          if (error) {
            state.authError = error.message || "Không thể tạo tài khoản. Vui lòng thử lại.";
            SA.renderApp();
            return;
          }
          if (data && data.session && data.user) {
            await SA.loadCloudStudentData(data.user);
          } else {
            state.authInfo =
              "Đăng ký thành công! Vui lòng mở hộp thư Email để xác nhận tài khoản, hoặc bấm 'Tiếp tục với Google' để vào học ngay.";
            state.authMode = "login";
            SA.renderApp();
          }
        } else {
          const { data, error } = await client.auth.signInWithPassword({ email, password });
          state.authLoading = false;
          if (error) {
            state.authError = "Email hoặc mật khẩu chưa đúng (hoặc tài khoản chưa xác nhận email).";
            SA.renderApp();
            return;
          }
          if (data && data.user) {
            await SA.loadCloudStudentData(data.user);
          }
        }
      };
    }

    const btnToggleAccMenu = document.getElementById("btn-toggle-account-menu");
    if (btnToggleAccMenu) {
      btnToggleAccMenu.onclick = e => {
        e.stopPropagation();
        state.accountMenuOpen = !state.accountMenuOpen;
        state.notifOpen = false;
        SA.renderApp();
      };
    }

    const btnLogout = document.getElementById("btn-logout-account");
    if (btnLogout) {
      btnLogout.onclick = async () => {
        const wasLocalPreview = Boolean(session.currentAccount && session.currentAccount.isLocalPreview);
        state.accountMenuOpen = false;
        stopSpeakingTts();
        SA.forceCleanupActiveRecordingResources();
        SA.clearAllNoteSaveTimers();
        SA.revokeAllLocalBlobUrls();
        if (typeof CLOUD.clearSignedAudioUrlCache === "function") {
          CLOUD.clearSignedAudioUrlCache();
        }
        SA.stopNotificationPolling();
        const client = CLOUD.getClient();
        if (client && !wasLocalPreview) {
          try {
            await client.auth.signOut();
          } catch (e) {}
        }
        session.currentAccount = null;
        state.isTeacher = false;
        state.needsProfileSetup = false;
        state.reviewsByQuestionId = {};
        state.notifOpen = false;
        state.view = "auth";
        state.authMode = "login";
        state.authError = "";
        state.authInfo = "";
        state.authEmail = "";
        state.authName = "";
        if (window.location.search) {
          try {
            window.history.replaceState({}, "", "./index.html");
          } catch (e) {}
        }
        SA.renderApp();
      };
    }
  }

  SA.events.bindAuthEvents = bindAuthEvents;
})();
