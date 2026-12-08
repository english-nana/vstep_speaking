// ============================================================================
// STUDENT PORTAL — PART TOPICS CATALOG PAGE
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { TOPICS, escapeHtml, session, state, getTopicsByPart } = SA;
  const {
    getTopicProgressState,
    buildPart1GroupedList,
    renderPart2OutlineCardHtml,
    renderPart3OutlineCardHtml
  } = SA.ui;

  function renderPartTopicsContent() {
    const partId = state.selectedPart || "part1";
    const partTopics = getTopicsByPart(partId);
    const vocabCount = (session.currentAccount && session.currentAccount.savedVocab ? session.currentAccount.savedVocab.length : 0);

    const isPart2 = partId === "part2";
    const isPart3 = partId === "part3";
    const topicEntries = partTopics.map(topic => ({
      topic,
      prog: getTopicProgressState(topic)
    }));

    const totalAll = topicEntries.length;
    const doneAll = topicEntries.filter(e => e.prog.key === "done").length;
    const draftAll = topicEntries.filter(e => e.prog.key === "in_progress").length;
    const todoAll = topicEntries.filter(e => e.prog.key === "todo").length;

    const filterKey = state.hubStatusFilter || "all";
    const isPart1 = !isPart2 && !isPart3;
    const visibleEntries =
      filterKey === "all" ? topicEntries : topicEntries.filter(e => e.prog.key === filterKey);

    const p1AllGroups = isPart1 ? buildPart1GroupedList(partTopics) : [];
    const entryByTopicId = {};
    visibleEntries.forEach(e => {
      entryByTopicId[e.topic.id] = e;
    });
    const visibleP1Groups = isPart1
      ? p1AllGroups
          .map(({ group, topics }) => ({
            group,
            totalInGroup: topics.length,
            doneInGroup: topics.filter(t => getTopicProgressState(t).key === "done").length,
            entries: topics.map(t => entryByTopicId[t.id]).filter(Boolean)
          }))
          .filter(g => g.entries.length > 0)
      : [];

    const renderTopicCardHtml = ({ topic, prog }) => {
      let statusHtml = `<span class="tej-status-pill is-todo">Chưa làm</span>`;
      let ctaHtml = `<span>LÀM BÀI</span> <i class="fas fa-arrow-right"></i>`;
      if (prog.key === "done") {
        statusHtml = `<span class="tej-status-pill is-done">✓ ĐÃ LÀM</span>`;
        ctaHtml = `<i class="fas fa-redo-alt" style="font-size:11px;"></i> <span>LÀM LẠI</span> <i class="fas fa-arrow-right"></i>`;
      } else if (prog.key === "in_progress") {
        statusHtml = `<span class="tej-status-pill is-draft">ĐANG LÀM DỞ (${prog.done}/${prog.total})</span>`;
        ctaHtml = `<i class="fas fa-redo-alt" style="font-size:11px;"></i> <span>LÀM TIẾP</span> <i class="fas fa-arrow-right"></i>`;
      }

      return `
        <article class="tej-lesson-card" data-open-topic="${escapeHtml(topic.id)}">
          <div class="tej-card-top">
            <span class="tej-card-icon-box">${escapeHtml(topic.number)}</span>
            <span class="tej-card-type-pill">${
              isPart2
                ? `Part 2 · ${topic.questions.length} tình huống`
                : isPart3
                  ? `Part 3 · ${topic.questions.length} đề nói`
                  : topic.contentPending
                    ? `Part 1 · ${topic.questions.length} câu · Đang cập nhật bài mẫu`
                    : `Part 1 · ${topic.questions.length} câu`
            }</span>
          </div>

          <h3 class="tej-card-title">${escapeHtml(topic.title)}</h3>
          <p class="tej-card-desc">${escapeHtml(topic.titleVi)}</p>

          <ul class="tej-sp-q-preview">
            ${(isPart2 ? topic.questions.slice(0, 3) : topic.questions)
              .map((q, idx) => {
                const qd = session.currentAccount.questionsData && session.currentAccount.questionsData[q.id];
                const qDone = Boolean(qd && qd.submittedTakeId);
                const rawLabelText =
                  (isPart2 || isPart3) && (q.topicStatement || q.situationTitle)
                    ? q.topicStatement || q.situationTitle
                    : q.prompt;
                const labelText = isPart2
                  ? String(rawLabelText || "").replace(/\s*\([^)]*\)\s*$/, "").trim()
                  : rawLabelText;
                const prefixText = isPart2 ? `S${idx + 1}` : isPart3 ? `T${idx + 1}` : `Q${idx + 1}`;
                return `
                  <li
                    class="tej-sp-q-row ${qDone ? "is-done" : ""}"
                    data-open-topic="${escapeHtml(topic.id)}"
                    data-open-qidx="${idx}"
                  >
                    <span class="tej-sp-q-idx">${prefixText}</span>
                    <span class="tej-sp-q-text">${escapeHtml(labelText)}</span>
                    ${qDone ? `<span class="tej-sp-q-check">✓</span>` : ""}
                  </li>
                `;
              })
              .join("")}
          </ul>

          <div class="tej-card-footer">
            ${statusHtml}
            <span class="tej-card-cta">${ctaHtml}</span>
          </div>
        </article>
      `;
    };

    const metaBits = [
      isPart1 && p1AllGroups.length > 0
        ? `${visibleEntries.length} chủ đề · ${visibleP1Groups.length} nhóm`
        : `${visibleEntries.length} ${isPart2 ? "dạng đề" : "chủ đề"}`
    ];
    if (doneAll > 0) metaBits.push(`đã làm ${doneAll}`);
    if (draftAll > 0) metaBits.push(`đang làm ${draftAll}`);

    const eyebrowText = isPart2
      ? "LUYỆN THEO KỸ NĂNG · VSTEP SPEAKING PART 2"
      : isPart3
        ? "LUYỆN THEO KỸ NĂNG · VSTEP SPEAKING PART 3"
        : "LUYỆN THEO KỸ NĂNG · VSTEP SPEAKING PART 1";
    const headingText = isPart2
      ? "VSTEP SPEAKING PART 2"
      : isPart3
        ? "VSTEP SPEAKING PART 3"
        : "VSTEP SPEAKING PART 1";
    const descText = isPart2
      ? "Phần thi Thảo luận giải pháp (Solution Discussion) kéo dài 4 phút (1 phút chuẩn bị, tối đa 3 phút nói). Bạn sẽ nhận một tình huống thực tế với 3 lựa chọn, chọn 1 phương án phù hợp nhất, nêu 2 lý do chọn và giải thích vì sao không chọn 2 phương án còn lại."
      : isPart3
        ? "Phần thi Phát triển chủ đề (Topic Development) kéo dài 5 phút (1 phút chuẩn bị, tối đa 4 phút nói). Bạn sẽ trình bày một chủ đề dựa trên sơ đồ 3 ý gợi ý (và ý kiến riêng nếu muốn) theo khung Mở bài → Firstly / Secondly / Finally → Kết bài mạch lạc."
        : "Phần thi Tương tác xã hội (Social Interaction) kéo dài khoảng 3 phút, gồm 3–6 câu hỏi ngắn xoay quanh 2 chủ đề quen thuộc về bản thân, sở thích và đời sống hằng ngày. Bạn chỉ cần trả lời thẳng vào câu hỏi trong 2–3 câu rõ ý, tự nhiên.";
    const sectionHeading = isPart2
      ? "PART 2: SOLUTION DISCUSSION — 3 LỰA CHỌN"
      : isPart3
        ? "PART 3: TOPIC DEVELOPMENT — PHÁT TRIỂN CHỦ ĐỀ"
        : "PART 1: SOCIAL INTERACTION TOPICS";
    const sectionMotivation = isPart2
      ? "Không cần câu từ quá cầu kỳ — chỉ cần bám chắc khung 3 phần, bình tĩnh và tự tin trình bày lựa chọn của mình là ổn rồi!"
      : isPart3
        ? "Chỉ cần bám chắc khung Mở bài → Firstly / Secondly / Finally → Kết bài và bổ sung 1–2 câu giải thích, ví dụ gần gũi cho mỗi ý là bạn sẽ trình bày rất tự nhiên!"
        : "Không cần nói thật hoàn hảo ngay từ đầu — chỉ cần bình tĩnh, mở micro và tự tin diễn đạt suy nghĩ thật của mình bằng tiếng Anh là ổn rồi!";

    return `
      <main class="tej-page-container">
        <header class="tej-hero-header">
          <button type="button" class="tej-back-link" data-sb-nav="home">
            <i class="fas fa-arrow-left"></i> Tổng quan VSTEP Speaking
          </button>
          <div class="tej-eyebrow">${eyebrowText}</div>
          <h1 class="tej-page-title">${headingText}</h1>
          <p class="tej-page-subtitle">${descText}</p>
        </header>

        ${isPart2 ? renderPart2OutlineCardHtml() : isPart3 ? renderPart3OutlineCardHtml() : ""}

        <div class="tej-filter-row">
          <div class="tej-filter-pills" role="group" aria-label="Lọc chủ đề theo trạng thái">
            <button type="button" class="tej-filter-pill ${filterKey === "all" ? "active" : ""}" data-hub-filter="all">
              <span>Tất cả</span>
              <span class="tej-pill-count">${totalAll}</span>
            </button>
            <button type="button" class="tej-filter-pill ${filterKey === "todo" ? "active" : ""}" data-hub-filter="todo">
              <span>Chưa làm</span>
              <span class="tej-pill-count">${todoAll}</span>
            </button>
            <button type="button" class="tej-filter-pill ${filterKey === "in_progress" ? "active" : ""}" data-hub-filter="in_progress">
              <span>Đang làm</span>
              <span class="tej-pill-count">${draftAll}</span>
            </button>
            <button type="button" class="tej-filter-pill ${filterKey === "done" ? "active" : ""}" data-hub-filter="done">
              <span>Đã làm</span>
              <span class="tej-pill-count">${doneAll}</span>
            </button>
          </div>

          <button type="button" class="tej-vocab-btn" data-open-vocab-bank="1">
            <i class="fas fa-bookmark"></i>
            <span>Kho từ vựng của tôi</span>
            <span class="tej-vocab-count vocab-count-sync">${vocabCount}</span>
          </button>
        </div>

        <section>
          <div class="tej-section-head">
            <div class="tej-section-head-main">
              <div>
                <h2 class="tej-section-heading">${sectionHeading}</h2>
                <p class="tej-section-desc">${sectionMotivation}</p>
              </div>
              <span class="tej-section-count">${metaBits.join(" · ")}</span>
            </div>
          </div>

          ${
            visibleEntries.length === 0
              ? `
                <div class="tej-empty-state">
                  Không có chủ đề nào khớp bộ lọc hiện tại. Hãy chọn <strong>Tất cả</strong> để xem toàn bộ ${totalAll} ${isPart2 ? "dạng đề" : "chủ đề"}.
                </div>
              `
              : isPart1 && visibleP1Groups.length > 0
                ? `
                  <div class="p1-theme-groups-stack">
                    ${visibleP1Groups
                      .map(({ group, entries, totalInGroup, doneInGroup }) => {
                        const isCollapsed = Boolean(state.part1CollapsedGroups[group.id]);
                        return `
                          <div class="p1-theme-section ${isCollapsed ? "is-collapsed" : ""}">
                            <button
                              type="button"
                              class="p1-theme-header"
                              data-toggle-p1-group="${escapeHtml(group.id)}"
                              aria-expanded="${isCollapsed ? "false" : "true"}"
                            >
                              <div class="p1-theme-header-left">
                                <span class="p1-theme-code">${escapeHtml(group.code)}</span>
                                <div class="p1-theme-titles">
                                  <h3 class="p1-theme-title">${escapeHtml(group.title)}</h3>
                                  <p class="p1-theme-desc">${escapeHtml(group.description)}</p>
                                </div>
                              </div>
                              <div class="p1-theme-header-right">
                                <span class="p1-theme-meta">${entries.length} chủ đề${doneInGroup > 0 ? ` · ✓ ${doneInGroup}/${totalInGroup}` : ""}</span>
                                <span class="p1-theme-chevron"><i class="fas fa-chevron-down"></i></span>
                              </div>
                            </button>
                            ${
                              isCollapsed
                                ? ""
                                : `<div class="tej-cards-grid p1-theme-grid">${entries.map(renderTopicCardHtml).join("")}</div>`
                            }
                          </div>
                        `;
                      })
                      .join("")}
                  </div>
                `
                : `
                  <div class="tej-cards-grid">
                    ${visibleEntries.map(renderTopicCardHtml).join("")}
                  </div>
                `
          }
        </section>
      </main>
    `;
  }

  SA.ui.renderPartTopicsContent = renderPartTopicsContent;
})();
