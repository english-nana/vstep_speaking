// ============================================================================
// STUDENT PORTAL — SPEAKING PART 2 & PART 3 UNIVERSAL OUTLINE CARDS
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { escapeHtml, state } = SA;

  function renderPart2OutlineCardHtml() {
    const outline = window.SPEAKING_PART2_OUTLINE;
    if (!outline) return "";
    const swaps = outline.swapOptions || {
      situation: ["in this situation", "him", "her"],
      option2Verb: ["is a good option", "is worth considering"],
      helpVerb: ["help", "allow"]
    };
    const sitText = swaps.situation[state.p2SwapSituationIdx % swaps.situation.length];
    const opt2Text = swaps.option2Verb[state.p2SwapOption2Idx % swaps.option2Verb.length];
    const helpText = swaps.helpVerb[state.p2SwapHelpIdx % swaps.helpVerb.length];

    const slot = label => `<span class="p2-slot">[${escapeHtml(label)}]</span>`;
    const swapBtn = (key, text, titleText) =>
      `<button type="button" class="p2-swap-btn" data-p2-swap="${key}" title="${escapeHtml(titleText)}">${escapeHtml(text)} <span class="p2-swap-ico">↻</span></button>`;

    return `
      <section class="p2-outline-banner">
        <div class="p2-outline-head">
          <div class="p2-outline-head-left">
            <span class="tej-card-type-pill is-accent">NỀN TẢNG</span>
            <div>
              <h2 class="p2-outline-title">${escapeHtml(outline.title || "General Outline · Speaking Part 2")}</h2>
              <div class="p2-outline-sub">${escapeHtml(outline.subtitle || "Khung dàn ý 3 phần dùng chung cho cả Level B1 & Level B2")}</div>
            </div>
          </div>
          <button type="button" class="tej-filter-pill" id="btn-toggle-p2-outline">
            <span>${state.p2OutlineOpen ? "Thu gọn dàn ý" : "Mở khung dàn ý"}</span>
            <i class="fas fa-chevron-${state.p2OutlineOpen ? "up" : "down"}"></i>
          </button>
        </div>

        ${
          state.p2OutlineOpen
            ? `
            <div class="p2-outline-list">
              <div class="p2-outline-row">
                <div class="p2-outline-row-head">
                  <span class="p2-outline-step-label">1. Mở bài</span>
                  <span class="p2-outline-step-goal">— Dẫn nhập vào tình huống &amp; đưa ra lựa chọn</span>
                </div>
                <div class="p2-outline-row-template">
                  The situation here is that ${slot("thuật lại tình huống")}. If I were ${swapBtn("situation", sitText, "Bấm để đổi: in this situation / him / her")}, I think I would ${slot("làm gì đó")}. I believe it’s the best option because of the following reasons.
                </div>
              </div>

              <div class="p2-outline-row">
                <div class="p2-outline-row-head">
                  <span class="p2-outline-step-label">2. Thân bài</span>
                  <span class="p2-outline-step-goal">— Giải thích 2 lý do chọn &amp; giải thích tại sao không chọn 2 phương án còn lại</span>
                </div>
                <div class="p2-outline-row-template">
                  <div style="font-size:12.5px;color:#52525B;margin-bottom:8px;">
                    <strong>Lưu ý:</strong> Các cụm mở rộng (<em>This is because, For example, Because of this, In other words, Moreover, This can...</em>) chỉ là gợi ý để phân tích lý do, <strong>không bắt buộc dùng hết</strong>. Ở <strong>Level B1</strong>, mỗi lý do chỉ cần 1 câu luận điểm + 1–2 câu mở rộng thật ngắn gọn.
                  </div>
                  <div class="p2-outline-block">
                    <div><strong>First of all,</strong> ${slot("lý do 1")}.</div>
                    <ul class="p2-outline-sublist">
                      <li>This is because ${slot("giải thích tại sao")}.</li>
                      <li>For example, ${slot("đưa ra ví dụ thực tế")}.</li>
                      <li>Because of this, ${slot("nêu kết quả/lợi ích")}.</li>
                    </ul>
                  </div>

                  <div class="p2-outline-block">
                    <div><strong>Another reason is that</strong> ${slot("lý do 2")}.</div>
                    <ul class="p2-outline-sublist">
                      <li>In other words, ${slot("giải thích rõ hơn")}.</li>
                      <li>Moreover, ${slot("bổ sung một lợi ích hoặc ví dụ")}.</li>
                      <li>This can ${swapBtn("helpVerb", helpText, "Bấm để đổi: help / allow")} ${slot("ai đó")} to ${slot("lợi ích nhận được")}.</li>
                    </ul>
                  </div>

                  <div class="p2-outline-block p2-outline-counter">
                    <div><strong>Regarding the other two options,</strong> although ${slot("option 2")} ${swapBtn("option2Verb", opt2Text, "Bấm để đổi: is a good option / is worth considering")}, ${slot("lý do không chọn")}.</div>
                    <div style="margin-top:4px;"><strong>As for</strong> ${slot("option 3")}, I don’t think it’s a good idea because ${slot("lý do không chọn")}.</div>
                  </div>
                </div>
              </div>

              <div class="p2-outline-row">
                <div class="p2-outline-row-head">
                  <span class="p2-outline-step-label">3. Kết bài</span>
                  <span class="p2-outline-step-goal">— Khẳng định lại lựa chọn lần nữa</span>
                </div>
                <div class="p2-outline-row-template">
                  <strong>In conclusion,</strong> I believe ${slot("lựa chọn của tôi")} is the most suitable option in this situation.
                </div>
              </div>
            </div>
          `
            : ""
        }
      </section>
    `;
  }

  function renderPart3OutlineCardHtml() {
    const outline = window.SPEAKING_PART3_OUTLINE;
    if (!outline) return "";
    const slot = label => `<span class="p2-slot">[${escapeHtml(label)}]</span>`;
    const introOpeners = Array.isArray(outline.introOpeners) ? outline.introOpeners : [];

    return `
      <section class="p2-outline-banner">
        <div class="p2-outline-head">
          <div class="p2-outline-head-left">
            <span class="tej-card-type-pill is-accent">NỀN TẢNG</span>
            <div>
              <h2 class="p2-outline-title">${escapeHtml(outline.title || "General Outline · Speaking Part 3")}</h2>
              <div class="p2-outline-sub">${escapeHtml(outline.subtitle || "Khung dàn ý 3 phần dùng chung cho cả Level B1 & Level B2")}</div>
            </div>
          </div>
        </div>

        <div class="p2-outline-list">
          <div class="p2-outline-row">
            <div class="p2-outline-row-head">
              <span class="p2-outline-step-label">1. Mở bài</span>
              <span class="p2-outline-step-goal">— Giới thiệu chủ đề (bấm vào từng mẫu câu bên dưới để xem nghĩa tiếng Việt)</span>
            </div>
            <div class="p2-outline-row-template">
              <div><strong>Today, I’d like to talk about</strong> ${slot("____")}.</div>
              <ul class="p2-outline-sublist p3-outline-intro-list">
                ${introOpeners
                  .map((item, idx) => {
                    const isRev = Boolean(state.revealedP3IntroItems[idx]);
                    return `
                      <li>
                        <span
                          class="p3-intro-clickable ${isRev ? "revealed" : ""}"
                          data-toggle-p3-intro="${idx}"
                          data-p3-intro-vi="${escapeHtml(item.meaningVi || "")}"
                          title="Bấm để bật/tắt nghĩa tiếng Việt"
                        >${escapeHtml(item.prefix)} ${slot(item.slot)}${
                          item.altPrefix
                            ? ` ${escapeHtml(item.altPrefix)} ${slot(item.altSlot || "____")}`
                            : ""
                        }${isRev && item.meaningVi ? ` <span class="p3-intro-vi">— ${escapeHtml(item.meaningVi)}</span>` : ""}</span>
                      </li>
                    `;
                  })
                  .join("")}
              </ul>
            </div>
          </div>

          <div class="p2-outline-row">
            <div class="p2-outline-row-head">
              <span class="p2-outline-step-label">2. Thân bài</span>
              <span class="p2-outline-step-goal">— Triển khai lần lượt 3 ideas kết hợp khung phát triển chung</span>
            </div>
            <div class="p2-outline-row-template">
              <div class="p3-body-grid">
                <div class="p3-body-ideas-col">
                  <div class="p3-idea-pill">
                    <span class="p3-idea-idx">01</span>
                    <span><strong>Firstly,</strong> ${slot("giới thiệu idea 01")}.</span>
                  </div>
                  <div class="p3-idea-pill">
                    <span class="p3-idea-idx">02</span>
                    <span><strong>Secondly,</strong> ${slot("giới thiệu idea 02")}.</span>
                  </div>
                  <div class="p3-idea-pill">
                    <span class="p3-idea-idx">03</span>
                    <span><strong>Finally,</strong> ${slot("giới thiệu idea 03")}.</span>
                  </div>
                </div>

                <div class="p3-body-arrow" aria-hidden="true">
                  <i class="fas fa-arrow-right"></i>
                </div>

                <div class="p3-body-expand-col">
                  <div class="p3-body-col-label">Cách phát triển cho cả 3 ideas</div>
                  <ul class="p2-outline-sublist p3-expand-list">
                    <li>This is because ${slot("giải thích tại sao")}.</li>
                    <li>For example, ${slot("đưa ra ví dụ thực tế")}.</li>
                    <li>Because of this, ${slot("nêu kết quả/lợi ích")}.</li>
                    <li>In other words, ${slot("giải thích rõ hơn")}.</li>
                    <li>Moreover, ${slot("bổ sung một lợi ích hoặc ví dụ")}.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="p2-outline-row">
            <div class="p2-outline-row-head">
              <span class="p2-outline-step-label">3. Kết bài</span>
              <span class="p2-outline-step-goal">— Tóm tắt &amp; khẳng định lại chủ đề</span>
            </div>
            <div class="p2-outline-row-template">
              <strong>In conclusion, it’s true that</strong> ${slot("nói lại topic sentence")}.
            </div>
          </div>
        </div>
      </section>
    `;
  }

  SA.ui.renderPart2OutlineCardHtml = renderPart2OutlineCardHtml;
  SA.ui.renderPart3OutlineCardHtml = renderPart3OutlineCardHtml;
})();
