// ============================================================================
// EVALUATOR MAIN ERROR DETECTOR & TRANSCRIPT REWRITER
// ============================================================================

(function () {
  const { applyGrammarAndSttRules, applySyntaxAndUsageRules } = window.EvaluatorModules;

  function detectMainErrors(transcript, question) {
    const raw = String(transcript || "").trim();
    const lower = raw.toLowerCase();
    const issues = [];
    const seenKeys = new Set();

    const promptText = (question && question.prompt) || "";
    const isPastPrompt = Boolean(
      question &&
        (question.id === "ads_q3" ||
          question.id === "achievement_q1" ||
          question.id === "achievement_q2" ||
          question.id === "achievement_q3" ||
          /\blast\s+trip|\blast\s+vacation|\blast\s+time|\blast\s+thing|\blast\s+party|\bhave\s+you\s+(?:ever\s+)?(?:had|bought|made|been|done|faced|changed)\b|\bhave\s+you\s+ever\b|\bmemorable\s+(?:trip|experience)|\bachievement|\bachieved\b|\bhelped\s+you\b|\bdid\s+you\b|\b(?:what|when)\s+was\s+the\b/i.test(promptText))
    );
    const hasPastCue =
      isPastPrompt ||
      /\b(yesterday|last\s+(?:year|summer|month|week|trip)|two\s+years?\s+ago|\d+\s+years?\s+ago|was|were|went|visited|stayed|had\s+a\s+great\s+time)\b/i.test(lower);

    function canonicalErrorType(key) {
      const k = String(key || "");
      if (k.startsWith("missing_article_")) return "missing_article";
      if (k.startsWith("a_plural_")) return "a_plural";
      if (k.startsWith("make_help_obj_")) return "make_help_obj";
      if (k.startsWith("modal_")) return "modal_verb_form";
      if (k.startsWith("prep_")) return "preposition";
      if (k.startsWith("stt_")) return k; // mỗi từ sai phát âm là 1 lỗi riêng, lặp cùng từ vẫn chỉ tính 1
      return k;
    }

    function addIssue(key, wrong, fix, reason, replaceTarget, rewriteText) {
      if (seenKeys.has(key) || issues.length >= 6) return;
      seenKeys.add(key);
      issues.push({
        key,
        errorType: canonicalErrorType(key),
        wrong,
        fix,
        reason,
        replaceTarget: replaceTarget || null,
        rewriteText: rewriteText || null
      });
    }

    const ctx = { raw, lower, question, promptText, addIssue, isPastPrompt, hasPastCue };
    applyGrammarAndSttRules(ctx);
    applySyntaxAndUsageRules(ctx);

    return issues;
  }

  function buildCorrectedTranscript(transcript, issues) {
    let rewritten = String(transcript || "").trim();
    if (!rewritten || !issues || issues.length === 0) return "";

    let didRewrite = false;
    const patches = issues
      .filter(err => err.replaceTarget && err.rewriteText)
      .slice()
      .sort((a, b) => b.replaceTarget.length - a.replaceTarget.length);

    patches.forEach(err => {
      const escaped = err.replaceTarget.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const startB = /^\w/.test(err.replaceTarget) ? "\\b" : "";
      const endB = /\w$/.test(err.replaceTarget) ? "\\b" : "";
      const re = new RegExp(`${startB}${escaped}${endB}`, "i");
      if (re.test(rewritten)) {
        rewritten = rewritten.replace(re, err.rewriteText);
        didRewrite = true;
      }
    });

    if (!didRewrite) return "";

    rewritten = rewritten
      .replace(/\s+/g, " ")
      .replace(/\s+([.,!?])/g, "$1")
      .replace(/,\s*\./g, ".")
      .replace(/\.{2,}/g, ".")
      .replace(/\bi\b/g, "I")
      .replace(/\.\s+([a-z])/g, (_, ch) => `. ${ch.toUpperCase()}`)
      .trim();

    if (rewritten.length > 0) {
      rewritten = rewritten.charAt(0).toUpperCase() + rewritten.slice(1);
      if (!/[.!?]$/.test(rewritten)) rewritten += ".";
    }
    return rewritten;
  }

  window.EvaluatorModules = window.EvaluatorModules || {};
  window.EvaluatorModules.errorDetector = {
    detectMainErrors,
    buildCorrectedTranscript
  };
})();
