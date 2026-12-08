// ============================================================================
// STUDENT PORTAL — 3-PART HOME HUB PAGE
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { RELEASE_HOURS, session, getTopicsByPart } = SA;

  function countSubmittedInPart(partId) {
    const list = getTopicsByPart(partId);
    let totalQ = 0;
    let doneQ = 0;
    list.forEach(t => {
      (t.questions || []).forEach(q => {
        totalQ++;
        const qd = session.currentAccount && session.currentAccount.questionsData && session.currentAccount.questionsData[q.id];
        if (qd && qd.submittedTakeId) doneQ++;
      });
    });
    return { topicsCount: list.length, totalQ, doneQ };
  }

  function renderHomeContent() {
    const p1 = countSubmittedInPart("part1");
    const p2 = countSubmittedInPart("part2");
    const p3 = countSubmittedInPart("part3");

    return `
      <main class="tej-page-container">
        <header class="tej-hero-header">
          <div class="tej-eyebrow">VSTEP SPEAKING · B1 &amp; B2 · VSTEP WITH MR. TUNG</div>
          <h1 class="tej-page-title">CHỌN PHẦN LUYỆN NÓI VSTEP SPEAKING</h1>
          <p class="tej-page-subtitle">
            Chọn 1 trong 3 phần thi bên dưới để vào danh sách chủ đề, luyện nói trong phòng chia đôi 50/50 có dàn ý B1/B2, ghi âm nhiều lần và nhận bài sửa chi tiết ở chuông thông báo 🔔 sau ${RELEASE_HOURS} tiếng.
          </p>
        </header>

        <div class="parts-hub-grid">
          <button type="button" class="skill-entry-card" data-open-part="part1">
            <div class="skill-card-top">
              <span class="skill-icon-box">P1</span>
              <span class="skill-status-pill ${p1.doneQ > 0 ? "has-progress" : ""}">
                ${p1.doneQ > 0 ? `Đã nộp ${p1.doneQ}/${p1.totalQ} câu` : `Sẵn sàng (${p1.topicsCount} Chủ đề)`}
              </span>
            </div>
            <div class="skill-card-kicker">SOCIAL INTERACTION · GIAO TIẾP XÃ HỘI</div>
            <h2 class="skill-card-title">Speaking Part 1</h2>
            <p class="skill-card-sub">
              Trả lời các câu hỏi giao tiếp ngắn về bản thân, sở thích và thói quen hằng ngày theo mạch A–R–E rõ ý và tự nhiên.
            </p>
            <ul class="skill-feature-list">
              <li><span class="skill-bullet">01</span><span><strong>Trả lời trực tiếp 2–3 câu</strong> — Answer + Reason → Example → Feeling.</span></li>
              <li><span class="skill-bullet">02</span><span><strong>Phát âm &amp; từ vựng B1/B2</strong> — kèm loa đọc mẫu và phiên âm IPA.</span></li>
              <li><span class="skill-bullet">03</span><span><strong>Thời lượng tối đa 0:45 / câu</strong> — ghi âm nhiều bản chọn bản tốt nhất.</span></li>
            </ul>
            <div class="skill-card-footer">
              <span class="skill-meta-note">${p1.topicsCount} Chủ đề | ${p1.totalQ} Câu hỏi</span>
              <span class="skill-cta-text">Vào học <i class="fas fa-arrow-right"></i></span>
            </div>
          </button>

          <button type="button" class="skill-entry-card" data-open-part="part2">
            <div class="skill-card-top">
              <span class="skill-icon-box">P2</span>
              <span class="skill-status-pill ${p2.doneQ > 0 ? "has-progress" : ""}">
                ${p2.doneQ > 0 ? `Đã nộp ${p2.doneQ}/${p2.totalQ} bài` : `Sẵn sàng (${p2.topicsCount} Dạng đề)`}
              </span>
            </div>
            <div class="skill-card-kicker">SOLUTION DISCUSSION · THẢO LUẬN GIẢI PHÁP</div>
            <h2 class="skill-card-title">Speaking Part 2</h2>
            <p class="skill-card-sub">
              Xử lý một tình huống thực tế với 3 lựa chọn (1 phút chuẩn bị, tối đa 3 phút nói): chọn 1 phương án, nêu 2 lý do và phản biện 2 lựa chọn còn lại.
            </p>
            <ul class="skill-feature-list">
              <li><span class="skill-bullet">01</span><span><strong>Khung General Outline 3 phần</strong> — mẫu câu linh hoạt dùng chung B1/B2.</span></li>
              <li><span class="skill-bullet">02</span><span><strong>Phân tích 2 lựa chọn dễ nói</strong> — kèm gợi ý lý do bỏ 2 phương án còn lại.</span></li>
              <li><span class="skill-bullet">03</span><span><strong>Click dịch từng câu đề bài</strong> — hiểu nhanh tình huống trước khi ghi âm 3:00.</span></li>
            </ul>
            <div class="skill-card-footer">
              <span class="skill-meta-note">${p2.topicsCount} Dạng đề | ${p2.totalQ} Tình huống</span>
              <span class="skill-cta-text">Vào học <i class="fas fa-arrow-right"></i></span>
            </div>
          </button>

          <button type="button" class="skill-entry-card" data-open-part="part3">
            <div class="skill-card-top">
              <span class="skill-icon-box">P3</span>
              <span class="skill-status-pill ${p3.doneQ > 0 ? "has-progress" : ""}">
                ${p3.doneQ > 0 ? `Đã nộp ${p3.doneQ}/${p3.totalQ} bài` : `Sẵn sàng (${p3.topicsCount} Chủ đề)`}
              </span>
            </div>
            <div class="skill-card-kicker">TOPIC DEVELOPMENT · PHÁT TRIỂN CHỦ ĐỀ</div>
            <h2 class="skill-card-title">Speaking Part 3</h2>
            <p class="skill-card-sub">
              Trình bày quan điểm về chủ đề xã hội theo sơ đồ 3 ý gợi ý kết hợp ý kiến cá nhân (1 phút chuẩn bị, tối đa 4 phút nói) theo khung Mở – Thân – Kết mạch lạc.
            </p>
            <ul class="skill-feature-list">
              <li><span class="skill-bullet">01</span><span><strong>Khung General Outline 3 phần</strong> — mẫu câu mở bài linh hoạt dùng chung B1/B2.</span></li>
              <li><span class="skill-bullet">02</span><span><strong>Sơ đồ tư duy 3 ý gợi ý</strong> — bấm xem nghĩa tiếng Việt &amp; bảng triển khai chi tiết.</span></li>
              <li><span class="skill-bullet">03</span><span><strong>Thời lượng tối đa 4:00 / bài</strong> — ghi âm nhiều bản chọn bản tốt nhất để nộp.</span></li>
            </ul>
            <div class="skill-card-footer">
              <span class="skill-meta-note">${p3.topicsCount} Chủ đề | ${p3.totalQ} Đề nói</span>
              <span class="skill-cta-text">Vào học <i class="fas fa-arrow-right"></i></span>
            </div>
          </button>
        </div>
      </main>
    `;
  }

  SA.ui.countSubmittedInPart = countSubmittedInPart;
  SA.ui.renderHomeContent = renderHomeContent;
})();
