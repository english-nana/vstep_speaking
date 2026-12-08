// ============================================================================
// STUDENT PORTAL — AUTHENTICATION & PROFILE SETUP PAGE
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { CLOUD, escapeHtml, IS_LOCALHOST, session, state } = SA;

  function renderAuthView() {
    const isReg = state.authMode === "register";

    return `
      <div class="auth-wrapper">
        <div class="auth-card-box">
          <div style="margin-bottom:10px;">
            <span style="font-family:var(--font-mono);font-size:11.5px;font-weight:800;background:var(--accent-yellow);padding:3px 9px;border:1.5px solid #18181B;">
              VSTEP SPEAKING · TÀI KHOẢN HỌC VIÊN
            </span>
          </div>

          <h1 style="font-size:22px;font-weight:900;color:#18181B;margin-bottom:6px;">
            ${isReg ? "Tạo tài khoản học viên" : "Đăng nhập học tập"}
          </h1>
          <p style="font-size:13.5px;color:#52525B;line-height:1.5;margin-bottom:16px;">
            ${
              isReg
                ? "Đăng nhập nhanh bằng Google hoặc tạo tài khoản để lưu kho từ vựng, nộp bài ghi âm và nhận bài sửa chi tiết."
                : "Đăng nhập bằng tài khoản Google hoặc email của bạn để tiếp tục luyện nói và nhận bài sửa chi tiết."
            }
          </p>

          <button type="button" class="google-auth-btn" id="btn-google-login" ${state.authLoading ? "disabled" : ""}>
            ${CLOUD.renderGoogleIconSvg(19)}
            <span>${state.authLoading ? "Đang kết nối tới Google..." : "Tiếp tục với Google"}</span>
          </button>

          ${
            IS_LOCALHOST
              ? `
            <button
              type="button"
              id="btn-local-preview"
              style="width:100%;margin-top:10px;padding:10px 14px;border:2px dashed #18181B;background:#FFFBEB;color:#18181B;font-weight:800;font-size:13.5px;border-radius:8px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;"
            >
              <span>👁️ Xem trước nội dung bài học (Chỉ hiện trên Localhost)</span>
            </button>
          `
              : ""
          }

          <div class="auth-or-divider">
            <span>Hoặc dùng tài khoản Email</span>
          </div>

          <div class="auth-tabs-row">
            <button type="button" class="auth-tab ${!isReg ? "active" : ""}" id="btn-tab-login">Đăng nhập</button>
            <button type="button" class="auth-tab ${isReg ? "active" : ""}" id="btn-tab-register">Tạo tài khoản mới</button>
          </div>

          ${
            state.authError
              ? `<div style="padding:8px 12px;border:1.5px solid #DC2626;background:#FEF2F2;color:#B91C1C;font-size:12.5px;font-weight:700;margin-bottom:12px;">⚠️ ${escapeHtml(state.authError)}</div>`
              : ""
          }
          ${
            state.authInfo
              ? `<div style="padding:8px 12px;border:1.5px solid #16A34A;background:#F0FDF4;color:#166534;font-size:12.5px;font-weight:700;margin-bottom:12px;">✓ ${escapeHtml(state.authInfo)}</div>`
              : ""
          }

          <form id="auth-form" onsubmit="return false;">
            ${
              isReg
                ? `
              <div class="form-field">
                <label class="form-label" for="inp-auth-name">Họ và tên đầy đủ</label>
                <input type="text" id="inp-auth-name" class="form-input" placeholder="Ví dụ: Nguyễn Minh Tùng" value="${escapeHtml(state.authName || "")}" required />
              </div>

              <div class="form-field">
                <label class="form-label">Chọn lớp học của bạn *</label>
                <div class="class-select-grid">
                  ${CLOUD.CLASS_LIST.map(
                    cls => `
                    <button
                      type="button"
                      class="class-option-btn ${state.regSelectedClass === cls ? "active" : ""}"
                      data-reg-class="${cls}"
                    >Lớp ${cls}</button>
                  `
                  ).join("")}
                </div>
              </div>
            `
                : ""
            }

            <div class="form-field">
              <label class="form-label" for="inp-auth-email">Email</label>
              <input type="email" id="inp-auth-email" class="form-input" placeholder="Nhập email của bạn..." value="${escapeHtml(state.authEmail || "")}" required />
            </div>

            <div class="form-field">
              <label class="form-label" for="inp-auth-pass">Mật khẩu</label>
              <input type="password" id="inp-auth-pass" class="form-input" placeholder="Nhập mật khẩu..." required />
            </div>

            <button type="submit" class="form-submit-btn" ${state.authLoading ? "disabled" : ""}>
              ${isReg ? "Tạo tài khoản & Vào học →" : "Đăng nhập →"}
            </button>
          </form>
        </div>
      </div>
    `;
  }

  function renderProfileSetupView() {
    return `
      <div class="auth-wrapper">
        <div class="auth-card-box">
          <div style="margin-bottom:10px;">
            <span style="font-family:var(--font-mono);font-size:11.5px;font-weight:800;background:var(--accent-yellow);padding:3px 9px;border:1.5px solid #18181B;">
              THÔNG TIN HỌC VIÊN · BẮT BUỘC
            </span>
          </div>

          <h1 style="font-size:21px;font-weight:900;color:#18181B;margin-bottom:6px;">
            Hoàn tất thông tin học viên
          </h1>
          <p style="font-size:13.5px;color:#52525B;line-height:1.5;margin-bottom:16px;">
            Vui lòng nhập đầy đủ <strong>Họ và tên</strong> và chọn đúng <strong>Lớp</strong> của bạn để Giáo viên nhận diện và chấm bài ghi âm chính xác.
          </p>

          ${
            state.isTeacher
              ? `
            <div style="margin-bottom:14px;">
              <a href="./teacher.html" class="top-pill-btn teacher-nav-pill" style="width:100%;justify-content:center;height:38px;">
                👨‍🏫 Vào thẳng Trang Giáo viên →
              </a>
            </div>
          `
              : ""
          }

          ${
            state.profileFormError
              ? `<div style="padding:8px 12px;border:1.5px solid #DC2626;background:#FEF2F2;color:#B91C1C;font-size:12.5px;font-weight:700;margin-bottom:12px;">⚠️ ${escapeHtml(state.profileFormError)}</div>`
              : ""
          }

          <form id="profile-setup-form" onsubmit="return false;">
            <div class="form-field">
              <label class="form-label" for="inp-setup-fullname">Họ và tên đầy đủ *</label>
              <input
                type="text"
                id="inp-setup-fullname"
                class="form-input"
                placeholder="Ví dụ: Nguyễn Văn An"
                value="${escapeHtml(state.profileFormName)}"
                required
              />
            </div>

            <div class="form-field" style="margin-bottom:16px;">
              <label class="form-label">Chọn lớp của bạn *</label>
              <div class="class-select-grid">
                ${CLOUD.CLASS_LIST.map(
                  cls => `
                  <button
                    type="button"
                    class="class-option-btn ${state.profileFormClass === cls ? "active" : ""}"
                    data-setup-class="${cls}"
                  >Lớp ${cls}</button>
                `
                ).join("")}
              </div>
            </div>

            <button type="submit" class="form-submit-btn" ${state.profileSaving ? "disabled" : ""}>
              ${state.profileSaving ? "Đang lưu thông tin..." : "Lưu thông tin & Vào học →"}
            </button>

            <button
              type="button"
              id="btn-logout-account"
              style="width:100%;height:36px;margin-top:8px;border:none;background:transparent;color:#71717A;font-weight:600;font-size:12.5px;cursor:pointer;"
            >
              Đăng xuất tài khoản khác
            </button>
          </form>
        </div>
      </div>
    `;
  }

  SA.ui.renderAuthView = renderAuthView;
  SA.ui.renderProfileSetupView = renderProfileSetupView;
})();
