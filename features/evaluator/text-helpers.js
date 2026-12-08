// ============================================================================
// EVALUATOR TOKENIZATION & VERB INFLECTION HELPERS
// ============================================================================

(function () {
  const { STOP_WORDS } = window.EvaluatorModules.lexicon;

  function tokenize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9'\s-]/g, " ")
      .split(/\s+/)
      .filter(Boolean);
  }

  const phraseRegexCache = new Map();

  function hasWholeWordOrPhrase(textLower, phrase) {
    const clean = String(phrase || "")
      .replace(/<[^>]*>?/gm, "")
      .replace(/\(.*?\)/g, "")
      .replace(/\.\.\./g, "")
      .trim()
      .toLowerCase();
    if (!clean || clean.length < 2) return false;
    let re = phraseRegexCache.get(clean);
    if (re === undefined) {
      const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      try {
        re = new RegExp(`\\b${escaped}\\b`, "i");
      } catch (e) {
        re = null;
      }
      phraseRegexCache.set(clean, re);
    }
    return re ? re.test(textLower) : false;
  }

  function collectQuestionKeywords(question) {
    const words = new Set();
    if (!question) return words;

    tokenize(question.prompt || "").forEach(w => {
      if (!STOP_WORDS.has(w) && w.length >= 3) words.add(w);
    });

    ["b1", "b2"].forEach(lvl => {
      const vocab = question.levels && question.levels[lvl] && question.levels[lvl].vocab;
      (vocab || []).forEach(v => {
        tokenize(v.word || "").forEach(w => {
          if (!STOP_WORDS.has(w) && w.length >= 3) words.add(w);
        });
      });
      const sample = question.levels && question.levels[lvl] && question.levels[lvl].modelAnswer;
      tokenize(String(sample || "").replace(/<[^>]*>?/gm, " ")).forEach(w => {
        if (!STOP_WORDS.has(w) && w.length >= 4) words.add(w);
      });
    });

    return words;
  }

  const VERB_ING_MAP = {
    travel: "traveling",
    traveling: "traveling",
    travelling: "travelling",
    go: "going",
    going: "going",
    visit: "visiting",
    visiting: "visiting",
    stay: "staying",
    staying: "staying",
    eat: "eating",
    eating: "eating",
    try: "trying",
    trying: "trying",
    take: "taking",
    taking: "taking",
    explore: "exploring",
    exploring: "exploring",
    pack: "packing",
    packing: "packing",
    swim: "swimming",
    swimming: "swimming",
    camp: "camping",
    camping: "camping",
    walk: "walking",
    walking: "walking",
    fly: "flying",
    flying: "flying",
    talk: "talking",
    talking: "talking",
    share: "sharing",
    sharing: "sharing",
    spend: "spending",
    spending: "spending",
    plan: "planning",
    planning: "planning",
    book: "booking",
    booking: "booking",
    wait: "waiting",
    waiting: "waiting",
    cook: "cooking",
    cooking: "cooking",
    shop: "shopping",
    shopping: "shopping",
    prepare: "preparing",
    preparing: "preparing",
    relax: "relaxing",
    relaxing: "relaxing",
    leave: "leaving",
    leaving: "leaving"
  };

  const ING_TO_BASE_MAP = {
    traveling: "travel",
    travelling: "travel",
    going: "go",
    visiting: "visit",
    staying: "stay",
    eating: "eat",
    trying: "try",
    taking: "take",
    exploring: "explore",
    packing: "pack",
    swimming: "swim",
    camping: "camp",
    walking: "walk",
    flying: "fly",
    talking: "talk",
    sharing: "share",
    spending: "spend",
    saving: "save",
    booking: "book",
    preparing: "prepare",
    affecting: "affect",
    studying: "study",
    relaxing: "relax"
  };

  function toIng(word) {
    const low = String(word || "").toLowerCase();
    return VERB_ING_MAP[low] || (low.endsWith("e") ? low.slice(0, -1) + "ing" : low + "ing");
  }

  function toThirdSg(verb) {
    const vLow = String(verb || "").toLowerCase();
    if (vLow === "have") return "has";
    if (vLow === "go") return "goes";
    if (vLow === "do") return "does";
    if (/(?:s|sh|ch|x|z|o)$/.test(vLow)) return vLow + "es";
    return vLow + "s";
  }

  window.EvaluatorModules = window.EvaluatorModules || {};
  window.EvaluatorModules.text = {
    tokenize,
    hasWholeWordOrPhrase,
    collectQuestionKeywords,
    VERB_ING_MAP,
    ING_TO_BASE_MAP,
    toIng,
    toThirdSg
  };
})();
