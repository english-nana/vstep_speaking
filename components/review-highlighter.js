// ============================================================================
// AI REVIEW INLINE TRANSCRIPT HIGHLIGHTER & SPEAKER BUTTON COMPONENT
// ============================================================================

(function () {
  const { escapeHtml } = window.AppUtils.formatters;

  function getSpeakingCategoryBadgeClass(cat) {
    const lower = String(cat || "").toLowerCase();
    if (lower.includes("vietlish") || lower.includes("việt")) return "cat-vietlish";
    if (lower.includes("nâng cấp") || lower.includes("upgrade")) return "cat-upgrade";
    if (lower.includes("từ vựng") || lower.includes("tự nhiên") || lower.includes("vocab")) return "cat-vocab";
    return "cat-grammar";
  }

  function buildInlineHighlightedTranscript(originalText, corrections) {
    const text = String(originalText || "").trim();
    const list = Array.isArray(corrections) ? corrections : [];
    if (!text) {
      return `<span style="color:#71717A;font-style:italic;">(Không nhận diện được lời nói tiếng Anh rõ ràng trong file ghi âm)</span>`;
    }
    if (list.length === 0) return `“${escapeHtml(text)}”`;

    const normChar = s =>
      String(s || "")
        .replace(/[\u2018\u2019\u02BC`]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/[\u2013\u2014]/g, "-");

    const normText = normChar(text);
    const lowerNormText = normText.toLowerCase();
    const occupied = [];
    const matches = [];

    const overlaps = (start, end) => occupied.some(r => start < r.end && end > r.start);

    list.forEach((c, idx) => {
      const rawOrig = String(c.original || "")
        .trim()
        .replace(/^["“”'‘’]+|["“”'‘’]+$/g, "")
        .replace(/^\.{2,3}\s*|\s*\.{2,3}$/g, "")
        .replace(/\s+/g, " ")
        .trim();
      const needle = normChar(rawOrig);
      if (!needle) return;
      const num = c.id || idx + 1;
      let matchedPos = -1;
      let matchedLen = needle.length;
      const escapedNeedle = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+");
      const startWord = /^\w/.test(needle) ? "\\b" : "";
      const endWord = /\w$/.test(needle) ? "\\b" : "";

      if (startWord || endWord) {
        try {
          const wordRe = new RegExp(`${startWord}${escapedNeedle}${endWord}`, "gi");
          let wm;
          while ((wm = wordRe.exec(normText)) !== null) {
            const endPos = wm.index + wm[0].length;
            if (!overlaps(wm.index, endPos)) {
              matchedPos = wm.index;
              matchedLen = wm[0].length;
              break;
            }
          }
        } catch (_e) {}
      }

      if (matchedPos === -1) {
        let searchFrom = 0;
        while (searchFrom < normText.length) {
          let pos = normText.indexOf(needle, searchFrom);
          if (pos === -1) {
            pos = lowerNormText.indexOf(needle.toLowerCase(), searchFrom);
          }
          if (pos === -1) break;
          const endPos = pos + needle.length;
          if (!overlaps(pos, endPos)) {
            matchedPos = pos;
            matchedLen = needle.length;
            break;
          }
          searchFrom = pos + 1;
        }
      }

      if (matchedPos === -1) {
        const tokens = needle
          .split(/[^a-zA-Z0-9']+/)
          .map(t => t.trim())
          .filter(Boolean);
        if (tokens.length >= 2) {
          try {
            const tokenPattern = tokens
              .map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
              .join("[\\s,;:.!?\\-\"'()]+");
            const fuzzyRe = new RegExp(`\\b${tokenPattern}\\b`, "gi");
            let fm;
            while ((fm = fuzzyRe.exec(normText)) !== null) {
              const endPos = fm.index + fm[0].length;
              if (!overlaps(fm.index, endPos)) {
                matchedPos = fm.index;
                matchedLen = fm[0].length;
                break;
              }
            }
          } catch (_e) {}
        }
      }

      if (matchedPos !== -1) {
        const endPos = matchedPos + matchedLen;
        occupied.push({ start: matchedPos, end: endPos });
        matches.push({
          start: matchedPos,
          end: endPos,
          num,
          original: text.slice(matchedPos, endPos),
          corrected: String(c.corrected || ""),
          explanation: String(c.explanation_vi || "")
        });
      }
    });

    if (matches.length === 0) return `“${escapeHtml(text)}”`;
    matches.sort((a, b) => a.start - b.start);

    let out = "“";
    let cursor = 0;
    matches.forEach(m => {
      if (m.start > cursor) {
        out += escapeHtml(text.slice(cursor, m.start));
      }
      out += `<span class="ai-inline-fix" title="${escapeHtml(`#${m.num}: ${m.explanation}`)}"><del class="ai-del">${escapeHtml(m.original)}</del><ins class="ai-ins">${escapeHtml(m.corrected)}</ins><sup class="ai-sup">[${m.num}]</sup></span>`;
      cursor = m.end;
    });
    if (cursor < text.length) {
      out += escapeHtml(text.slice(cursor));
    }
    out += "”";
    return out;
  }

  function renderSpeakerMiniBtn(textToSpeak, label) {
    const clean = String(textToSpeak || "").trim();
    if (!clean) return "";
    return `
      <button
        type="button"
        class="ai-listen-inline-btn"
        data-speak-word="${escapeHtml(clean)}"
        title="Bấm để nghe phát âm mẫu"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
        <span>${escapeHtml(label || "Nghe")}</span>
      </button>
    `;
  }

  window.AppComponents = window.AppComponents || {};
  window.AppComponents.reviewHighlighter = {
    getSpeakingCategoryBadgeClass,
    buildInlineHighlightedTranscript,
    renderSpeakerMiniBtn
  };
})();
