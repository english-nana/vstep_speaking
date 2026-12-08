// ============================================================================
// VSTEP SPEAKING EVALUATOR ORCHESTRATOR
// ============================================================================

(function () {
  const { roundQuarterStep: sharedRoundQuarter, scoreToRange, formatScoreRangeText } = window.AppUtils.score;
  const {
    TOPIC_DOMAIN_WORD_SET,
    COMPOUND_MARKERS,
    COMPLEX_MARKERS,
    RELATIVE_MARKERS,
    B2_DISCOURSE_MARKERS,
    GENERAL_HIGHER_LEXIS,
    BASIC_LONG_WORDS,
    B2_LEXIS_PHRASES
  } = window.EvaluatorModules.lexicon;
  const { tokenize, hasWholeWordOrPhrase, collectQuestionKeywords } = window.EvaluatorModules.text;
  const { detectMainErrors, buildCorrectedTranscript } = window.EvaluatorModules.errorDetector;
  const { scorePart1, scorePart2, scorePart3 } = window.EvaluatorModules;

  function roundQuarterStep(score) {
    const res = sharedRoundQuarter(Number(score) || 0);
    return res === null ? 0 : res;
  }

  function scoreToBandInfo(score) {
    const r = roundQuarterStep(score);
    if (r >= 9.0) return { levelLabel: "Đạt C1", shortLetter: "C1", badgeTone: "c1" };
    if (r >= 8.75) return { levelLabel: "Xấp xỉ C1", shortLetter: "~C1", badgeTone: "approx" };
    if (r >= 6.0) return { levelLabel: "Đạt B2", shortLetter: "B2", badgeTone: "b2" };
    if (r >= 5.75) return { levelLabel: "Xấp xỉ B2", shortLetter: "~B2", badgeTone: "approx" };
    if (r >= 4.0) return { levelLabel: "Đạt B1", shortLetter: "B1", badgeTone: "b1" };
    if (r >= 3.75) return { levelLabel: "Xấp xỉ B1", shortLetter: "~B1", badgeTone: "approx" };
    return { levelLabel: "Chưa đạt B1", shortLetter: "<B1", badgeTone: "below" };
  }

  function buildCriterionRanges(critScores) {
    if (!critScores) return null;
    const out = {};
    ["grammar", "vocabulary", "pronunciation", "fluency", "discourse_management"].forEach(k => {
      if (Number.isFinite(Number(critScores[k]))) {
        out[k] = scoreToRange(critScores[k]);
      }
    });
    return out;
  }

  function evaluate(question, takeObj) {
    const transcript = String((takeObj && takeObj.transcript) || "").trim();
    const durationSec = Math.max(0, Number((takeObj && takeObj.durationSec) || 0));
    const tokens = tokenize(transcript);
    const wordCount = tokens.length;

    if (!transcript || wordCount < 4) {
      return {
        hasTranscript: false,
        score: null,
        levelLabel: "Chưa đủ dữ liệu chấm tự động",
        badgeTone: "neutral",
        wordCount,
        durationSec,
        summary:
          "Trình duyệt chưa thu được lời nói tiếng Anh rõ ràng thành văn bản cho bản ghi âm này nên hệ thống chưa thể chấm điểm tự động. Giáo viên vẫn có thể nghe trực tiếp file ghi âm của bạn để chấm.",
        goodPoints: [],
        errors: [],
        tip: "Khi ghi âm trên Chrome/Edge, hãy bật quyền micro, nói rõ tiếng Anh gần micro hơn trong khoảng 20–35 giây."
      };
    }

    const lower = transcript.toLowerCase();
    const promptTokens = new Set(tokenize((question && question.prompt) || ""));
    const questionKeywords = collectQuestionKeywords(question);
    const matchedDomainCount = tokens.filter(w => TOPIC_DOMAIN_WORD_SET.has(w) || questionKeywords.has(w)).length;
    const uniqueDomainWords = Array.from(
      new Set(tokens.filter(w => TOPIC_DOMAIN_WORD_SET.has(w) || questionKeywords.has(w)))
    );

    const b1SampleHits = [];
    const b1VocabSet = new Set();
    if (question && question.levels && question.levels.b1 && question.levels.b1.vocab) {
      question.levels.b1.vocab.forEach(v => {
        const cleanW = String(v.word || "").replace(/<[^>]*>?/gm, "").trim();
        if (cleanW) b1VocabSet.add(cleanW.toLowerCase());
        if (hasWholeWordOrPhrase(lower, cleanW)) b1SampleHits.push(cleanW);
      });
    }

    const b2SampleHits = [];
    if (question && question.levels && question.levels.b2 && question.levels.b2.vocab) {
      question.levels.b2.vocab.forEach(v => {
        const cleanW = String(v.word || "").replace(/<[^>]*>?/gm, "").trim();
        // Chỉ tính là từ vựng B2 nếu không nằm trong danh sách từ vựng B1 của câu này
        if (!b1VocabSet.has(cleanW.toLowerCase()) && hasWholeWordOrPhrase(lower, cleanW)) {
          b2SampleHits.push(cleanW);
        }
      });
    }

    // Từ/cụm từ vựng mức B2 ngoài câu hỏi (loại trừ nhầm cụm cơ bản "go for a walk / walks" với idiom B2 "go for = chọn")
    const lowerForGoForIdiom = lower.replace(/\bgo\s+for\s+(?:a\s+)?walks?\b/g, "walk");
    const b2LexisHits = B2_LEXIS_PHRASES.filter(p => {
      if (promptTokens.has(p) || b1VocabSet.has(p)) return false;
      const targetText = p === "go for" || p === "usually go for" ? lowerForGoForIdiom : lower;
      return hasWholeWordOrPhrase(targetText, p);
    });
    const allB2Lexis = Array.from(new Set([...b2SampleHits, ...b2LexisHits]));

    const usedDiscourse = B2_DISCOURSE_MARKERS.filter(m => {
      if (m === "well") return /(?:^|[.!?]\s+)well\b/i.test(lower);
      const targetText = m === "i usually go for" ? lowerForGoForIdiom : lower;
      return hasWholeWordOrPhrase(targetText, m);
    });
    const usedComplex = COMPLEX_MARKERS.filter(m => hasWholeWordOrPhrase(lower, m));
    const usedRelative = RELATIVE_MARKERS.filter(m => hasWholeWordOrPhrase(lower, m));
    const usedCompound = COMPOUND_MARKERS.filter(m => hasWholeWordOrPhrase(lower, m));

    const errors = detectMainErrors(transcript, question);
    // Tính theo DẠNG LỖI (không tính tổng số lần lặp lại của cùng một dạng lỗi / cùng 1 từ sai phát âm)
    const distinctErrorTypes = Array.from(new Set(errors.map(e => e.errorType || e.key || e.wrong)));
    const errorTypeCount = distinctErrorTypes.length;
    const correctedSentence = buildCorrectedTranscript(transcript, errors);

    const isPart3 = Boolean(question && (question.part === "part3" || /^p3_/.test(question.id || "")));
    const isPart2 = !isPart3 && Boolean(question && (question.part === "part2" || /^p2_/.test(question.id || "")));
    const isOffTopic = matchedDomainCount === 0 && b1SampleHits.length === 0 && allB2Lexis.length === 0;

    // Đánh giá mở rộng cho cả bài nói tự do (unscripted B2/C1) dựa trên VSTEP Band Descriptor
    const generalHigherHits = GENERAL_HIGHER_LEXIS.filter(
      p => !promptTokens.has(p) && !b1VocabSet.has(p) && hasWholeWordOrPhrase(lower, p)
    );
    const uniqueTokens = Array.from(new Set(tokens));
    const sophisticatedWords = uniqueTokens.filter(
      w => w.length >= 7 && !BASIC_LONG_WORDS.has(w) && !promptTokens.has(w)
    );
    const sophCount = sophisticatedWords.length;
    const sentenceCount = Math.max(
      1,
      transcript
        .split(/[.!?]+/)
        .map(s => s.trim())
        .filter(Boolean).length
    );
    const hasAdvancedGrammar =
      /\b(would|could|might)\s+(?:be|have|help|allow|enable|make|prefer|choose|rather|say|love|enjoy)\b/i.test(lower) ||
      /\b(?:have|has|had|i've|we've|they've|he's|she's|haven't|hasn't|hadn't|i'd)\s+(?:(?:finally|always|already|never|really|gradually|ever|now)\s+)?(?:been|done|made|seen|tried|learned|learnt|worked|helped|changed|improved|visited|experienced|achieved|grown|become|gained|built|completed|graduated|paid|supported|faced|set|accomplished|had)\b/i.test(lower) ||
      /\b(?:is|are|was|were)\s+(?:related|used|designed|connected|based|linked|interested|impressed|endangered|held)\s*(?:to|for|in|on|with|by|at)?\b/i.test(lower) ||
      /\bsuch\s+an?\s+[a-z]+\s+[a-z]+\b|\bhave\s+a\s+habit\s+of\s+[a-z]+ing\b|\bby\s+[a-z]+ing\b|\bavoid\s+[a-z]+ing\b|\bit\s+(?:wasn't|was\s+not)\s+until\b|\baware\s+of\b|\bhave\s+my\s+[a-z]+\s+[a-z]+ed\b|\bwhat\s+i\s+(?:really\s+)?like(?:\s+most)?\s+about\b/i.test(lower) ||
      /\bnot\s+only\b|\bwhereas\b|\beven\s+though\b|\bdespite\b|\balthough\b|\brather\s+than\b/i.test(lower);

    const pronErrorCount = errors.filter(e =>
      ["stt_lie_like", "local_foot", "share_cause", "pack_close"].includes(e.key)
    ).length;
    const vocabErrorCount = errors.filter(e =>
      ["effect_vs_affect", "fewer_uncountable", "repetitive_can"].includes(e.key)
    ).length;
    const grammarErrorCount = Math.max(0, errorTypeCount - pronErrorCount);

    const roundHalf = v => Math.round(Math.max(0, Math.min(10, v)) * 2) / 2;

    const scoringCtx = {
      lower, wordCount, durationSec, promptTokens, matchedDomainCount, uniqueDomainWords,
      b1SampleHits, allB2Lexis, generalHigherHits, usedDiscourse, usedComplex, usedRelative, usedCompound,
      errors, errorTypeCount, correctedSentence, isOffTopic, sophCount, sentenceCount,
      hasAdvancedGrammar, pronErrorCount, vocabErrorCount, grammarErrorCount,
      roundHalf, roundQuarterStep, scoreToBandInfo, scoreToRange, formatScoreRangeText, buildCriterionRanges
    };

    if (isPart2) return scorePart2(scoringCtx);
    if (isPart3) return scorePart3(scoringCtx);
    return scorePart1(scoringCtx);
  }

  window.EvaluatorModules = window.EvaluatorModules || {};
  window.EvaluatorModules.core = {
    scoreToBandInfo,
    buildCriterionRanges,
    evaluate
  };
})();
