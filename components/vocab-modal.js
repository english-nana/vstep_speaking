// ============================================================================
// STUDENT PORTAL — PERSONAL VOCABULARY BANK MODAL COMPONENT
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { escapeHtml, session, state } = SA;

  function getFilteredVocabItems() {
    const allWords = (session.currentAccount && session.currentAccount.savedVocab) || [];
    const q = state.vocabSearchQuery.trim().toLowerCase();
    const filtered = q
      ? allWords.filter(
          v =>
            v.word.toLowerCase().includes(q) ||
            (v.meaning && v.meaning.toLowerCase().includes(q)) ||
            (v.topic && v.topic.toLowerCase().includes(q))
        )
      : allWords;
    return { allWords, filtered };
  }

  function renderVocabListInnerHtml(filtered) {
    if (filtered.length === 0) {
      return `<p style="font-size:14px;color:#71717A;padding:20px 0;">Chưa có từ vựng nào khớp. Hãy bấm nút <strong>+ Lưu vào kho từ</strong> ở bảng Từ vựng nên dùng khi học từng đề!</p>`;
    }
    return `
      <div class="vocab-table-wrap">
        <table class="vocab-table">
          <thead>
            <tr>
              <th>Từ / cụm từ (Bấm để nghe)</th>
              <th>Loại từ</th>
              <th>Nghĩa</th>
              <th>Ví dụ &amp; Chủ đề</th>
              <th style="width:50px;">Xóa</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(item => `
                <tr>
                  <td class="td-word">
                    <button
                      type="button"
                      class="vocab-word-click-btn"
                      data-speak-word="${escapeHtml(item.word)}"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                      <span>${escapeHtml(item.word)}</span>
                    </button>
                    ${
                      item.ipa
                        ? `<span class="vocab-ipa-line" data-speak-word="${escapeHtml(item.word)}">${escapeHtml(item.ipa)}</span>`
                        : ""
                    }
                  </td>
                  <td class="td-pos">${escapeHtml(item.pos || "")}</td>
                  <td class="td-meaning"><strong>${escapeHtml(item.meaning || "")}</strong></td>
                  <td class="td-example">
                    <div>${escapeHtml(item.example || "")}</div>
                    ${
                      item.topic
                        ? `<span style="display:inline-block;margin-top:4px;font-size:11px;padding:1px 6px;background:#F4F4F5;border-radius:4px;color:#52525B;">Đề: ${escapeHtml(item.topic)}</span>`
                        : ""
                    }
                  </td>
                  <td>
                    <button
                      type="button"
                      class="take-delete-btn"
                      data-remove-saved-vocab="${escapeHtml(item.word)}"
                    >Xóa</button>
                  </td>
                </tr>
              `)
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderModals() {
    if (!state.vocabModalOpen || !session.currentAccount) return "";

    const { allWords, filtered } = getFilteredVocabItems();

    return `
      <div class="modal-backdrop" id="vocab-modal-backdrop">
        <div class="modal-panel" onclick="event.stopPropagation()">
          <div class="modal-header" style="background:#FFFBEB;">
            <div>
              <h2 style="font-size:17px;font-weight:900;color:#18181B;">
                📚 Kho từ vựng của tôi (${allWords.length} từ)
              </h2>
              <p style="font-size:12.5px;color:#52525B;margin-top:2px;">
                Bấm vào bất kỳ từ vựng nào để nghe phát âm. Từ vựng được lưu riêng trong tài khoản của bạn qua từng chủ đề.
              </p>
            </div>
            <button type="button" class="close-modal-btn" id="btn-close-vocab-modal">✕</button>
          </div>

          <div class="modal-body">
            <form id="add-custom-vocab-form" onsubmit="return false;" style="background:#FAFAFA;border:1.5px solid #E4E4E7;border-radius:8px;padding:12px 14px;margin-bottom:16px;">
              <div style="font-size:12px;font-weight:800;color:#18181B;text-transform:uppercase;margin-bottom:8px;">
                + Tự thêm từ vựng mới vào kho của bạn
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
                <input type="text" id="custom-vocab-word" class="form-input" style="height:34px;font-size:13px;" placeholder="Từ / cụm từ (VD: itinerary)" required />
                <input type="text" id="custom-vocab-ipa" class="form-input" style="height:34px;font-size:13px;" placeholder="IPA (VD: /aɪˈtɪnəreri/)" />
                <input type="text" id="custom-vocab-pos" class="form-input" style="height:34px;font-size:13px;" placeholder="Loại từ (n., v., adj.)" />
                <input type="text" id="custom-vocab-meaning" class="form-input" style="height:34px;font-size:13px;" placeholder="Nghĩa tiếng Việt *" required />
              </div>
              <div style="display:flex;gap:8px;margin-top:8px;">
                <input type="text" id="custom-vocab-example" class="form-input" style="height:34px;font-size:13px;flex:1;" placeholder="Câu ví dụ (tùy chọn)..." />
                <button type="submit" class="top-pill-btn dark" style="height:34px;">+ Lưu từ mới</button>
              </div>
            </form>

            <div style="margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <input
                type="text"
                id="vocab-search-input"
                class="form-input"
                style="height:36px;max-width:340px;font-size:13px;"
                placeholder="Tìm từ vựng theo tiếng Anh, nghĩa hoặc chủ đề..."
                value="${escapeHtml(state.vocabSearchQuery)}"
              />
              <span id="vocab-search-count" style="font-size:12px;color:#71717A;font-weight:600;">Hiển thị ${filtered.length}/${allWords.length} từ</span>
            </div>

            <div id="vocab-modal-list-wrap">
              ${renderVocabListInnerHtml(filtered)}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  SA.ui.getFilteredVocabItems = getFilteredVocabItems;
  SA.ui.renderVocabListInnerHtml = renderVocabListInnerHtml;
  SA.ui.renderModals = renderModals;
})();
