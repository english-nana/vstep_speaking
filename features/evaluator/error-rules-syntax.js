// ============================================================================
// EVALUATOR ERROR RULES: SYNTAX, TO-BE, PREPOSITIONS, TENSE & REPETITION
// ============================================================================

(function () {
  const { VERB_ING_MAP, ING_TO_BASE_MAP, toIng, toThirdSg } = window.EvaluatorModules.text;

  function applySyntaxAndUsageRules(ctx) {
    const { raw, lower, question, promptText, addIssue, isPastPrompt, hasPastCue } = ctx;

    // 5. Lỗi tách câu / liên từ kép ("because...so", "although...but") / mệnh đề cụt và thiếu to be
    const althButMatch = raw.match(/\b(although|though|even\s+though)\b([^.,!?]{3,48}?)\bbut\s+(i|we|they|you|it|he|she|there|the|my|our|many|people|tourists|visitors)\b/i);
    if (althButMatch && !/\b(for\s+example|however)\b/i.test(althButMatch[2])) {
      const clauseMid = althButMatch[2].replace(/\s+$/, "");
      const fixedAlth = `${althButMatch[1]}${clauseMid}, ${althButMatch[3]}`;
      addIssue(
        "double_conj_although_but",
        althButMatch[0],
        fixedAlth,
        `Trong tiếng Anh không dùng cả "${althButMatch[1].toLowerCase()} ... but ..." trong cùng một câu; hãy bỏ "but".`,
        althButMatch[0],
        fixedAlth
      );
    }

    const becSoMatch = raw.match(/\b(because|since)\b([^.,!?]{3,48}?)\bso\s+(i|we|they|you|it|he|she|there|the|my|our|many|people|tourists|visitors)\b/i);
    if (becSoMatch && !/\b(for\s+example|however|then)\b/i.test(becSoMatch[2])) {
      const beforeBec = raw.slice(0, becSoMatch.index).trim().toLowerCase();
      if (!beforeBec || /(?:^|\.\s*|^(?:well|honestly|actually)\s*,?\s*|\bthink)$/.test(beforeBec)) {
        const clauseMid = becSoMatch[2].replace(/\s+$/, "");
        const fixedBecSo = `${becSoMatch[1]}${clauseMid}, ${becSoMatch[3]}`;
        addIssue(
          "double_conj_because_so",
          becSoMatch[0],
          fixedBecSo,
          `Không dùng cả "${becSoMatch[1].toLowerCase()} ... so ..." trong cùng một câu; chỉ giữ "${becSoMatch[1].toLowerCase()}" hoặc chỉ giữ "so".`,
          becSoMatch[0],
          fixedBecSo
        );
      }
    }

    const inTripMatch = raw.match(/\bin\s+the\s+(trip|vacation|holiday)\b/i);
    if (inTripMatch) {
      const fixedPrepTrip = `during the ${inTripMatch[1].toLowerCase()}`;
      addIssue("in_the_trip", inTripMatch[0], fixedPrepTrip, `Không dùng "in the ${inTripMatch[1].toLowerCase()}"; hãy dùng "during the ..." hoặc "on the ...".`, inTripMatch[0], fixedPrepTrip);
    }

    const fragmentMatch = raw.match(/\b((?:during|on)\s+the\s+(?:trip|vacation|holiday))\s+(we|I|you|they)\s+(talk|eat|visit|take|share|play|go|stay|relax)(\s+together)?\b/i);
    if (fragmentMatch && !hasPastCue) {
      const beforeFrag = raw.slice(0, fragmentMatch.index).trim().toLowerCase();
      const hasCoordBefore = /\b(and|or|so|but|because|when|while)$/.test(beforeFrag);
      const timePhrase = fragmentMatch[1].charAt(0).toUpperCase() + fragmentMatch[1].slice(1).toLowerCase();
      const subj = fragmentMatch[2] === "i" ? "I" : fragmentMatch[2].toLowerCase();
      const verb = fragmentMatch[3].toLowerCase();
      const tog = fragmentMatch[4] || "";
      const displayFix = `${timePhrase}, ${subj} can ${verb}${tog}`;
      const rewriteFrag = fragmentMatch.index > 0 && !hasCoordBefore ? `. ${displayFix}` : `${displayFix.charAt(0).toLowerCase() + displayFix.slice(1)}`;
      addIssue(
        "runon_fragment",
        fragmentMatch[0],
        displayFix,
        `Nên tách câu rõ ràng và thêm "can" để diễn tả hoạt động có thể làm (${displayFix}...).`,
        fragmentMatch[0],
        fragmentMatch.index > 0 && !hasCoordBefore ? `. ${displayFix}` : rewriteFrag
      );
    }

    const becNoSubjMatch = raw.match(/\bbecause\s+(?:(very|really|so|quite|too)\s+)?(fun|safe|good|nice|great|hot|cold|cool|warm|cheap|expensive|interesting|convenient|comfortable|beautiful|relaxing|important|necessary|amazing|boring|crowded|humid)\b/i);
    if (becNoSubjMatch) {
      const adv = becNoSubjMatch[1] ? becNoSubjMatch[1].toLowerCase() + " " : "";
      const adj = becNoSubjMatch[2].toLowerCase();
      const fixedBec = `because it is ${adv}${adj}`;
      addIssue(
        "because_missing_subj",
        becNoSubjMatch[0],
        fixedBec,
        'Sau "because" phải là một mệnh đề đầy đủ (S + V); thiếu chủ ngữ và to be ("it is").',
        becNoSubjMatch[0],
        fixedBec
      );
    }

    // 6. Lỗi thừa to be trước động từ thường ("I am like / I am feel / I am go")
    const extraBeMatch = raw.match(/\b(i\s+am|we\s+are|they\s+are|he\s+is|she\s+is|it\s+is)\s+(usually\s+|often\s+|always\s+)?(like|prefer|love|enjoy|want|need|go|travel|prepare|visit|stay|live|feel)\b/i);
    if (extraBeMatch) {
      const fixedSubj = extraBeMatch[1].replace(/\s+(am|is|are)$/i, "");
      const adv = extraBeMatch[2] ? extraBeMatch[2].trim() + " " : "";
      const fixedExtraBe = `${fixedSubj} ${adv}${extraBeMatch[3].toLowerCase()}`;
      addIssue(
        "extra_be",
        extraBeMatch[0],
        fixedExtraBe,
        'Không dùng "am/is/are" trước động từ thường ở thì Hiện tại đơn.',
        extraBeMatch[0],
        fixedExtraBe
      );
    }

    // 6b. Lỗi chia sai to be / trợ động từ ("I is", "the weather are", "it don't", "in my hometown have...")
    const wrongBeAgreement =
      raw.match(/\b(i)\s+(is|are)\b/i) ||
      raw.match(/\b(he|she|it|the\s+weather|my\s+hometown|my\s+city|my\s+country)\s+(are|am)\b/i) ||
      raw.match(/\b(we|they|you|tourists|visitors|friends)\s+(is|am)\b/i);
    if (wrongBeAgreement) {
      const beforeBe = raw.slice(Math.max(0, wrongBeAgreement.index - 20), wrongBeAgreement.index).toLowerCase();
      const subjLow = wrongBeAgreement[1].toLowerCase();
      const isPrepObject =
        /^(tourists|visitors|friends)$/.test(subjLow) &&
        /\b(?:with|of|for|to|about|around|between|among|like)\s+(?:my\s+|our\s+|your\s+|their\s+|the\s+|some\s+|many\s+|close\s+)?$/.test(beforeBe);
      if (!/\band\s+$/.test(beforeBe) && !isPrepObject) {
        const rightBe = subjLow === "i" ? "am" : /^(we|they|you|tourists|visitors|friends)$/.test(subjLow) ? "are" : "is";
        const subjDisplay = subjLow === "i" ? "I" : wrongBeAgreement[1];
        const fixedBeAgr = `${subjDisplay} ${rightBe}`;
        addIssue(
          "sv_be_agreement",
          wrongBeAgreement[0],
          fixedBeAgr,
          `Chủ ngữ "${subjDisplay}" phải đi với to be "${rightBe}" ("${fixedBeAgr}").`,
          wrongBeAgreement[0],
          fixedBeAgr
        );
      }
    }

    const wrongDoAgreement =
      raw.match(/\b(it|he|she|the\s+weather|my\s+hometown|my\s+city)\s+don't\b/i) ||
      raw.match(/\b(i|we|they|you|tourists|visitors|friends)\s+doesn't\b/i);
    if (wrongDoAgreement) {
      const subjLow = wrongDoAgreement[1].toLowerCase();
      const rightDo = /^(it|he|she|the\s+weather|my\s+hometown|my\s+city)$/.test(subjLow) ? "doesn't" : "don't";
      const subjDisplay = subjLow === "i" ? "I" : wrongDoAgreement[1];
      const fixedDoAgr = `${subjDisplay} ${rightDo}`;
      addIssue(
        "sv_do_agreement",
        wrongDoAgreement[0],
        fixedDoAgr,
        `Chủ ngữ "${subjDisplay}" phải dùng trợ động từ "${rightDo}" ("${fixedDoAgr}").`,
        wrongDoAgreement[0],
        fixedDoAgr
      );
    }

    const hometownHaveMatch =
      raw.match(/\b(in\s+(?:my\s+)?(?:hometown|city|country|area|region|vietnam))\s+(have|has)\s+(two|three|four|five|many|several|some|two\s+main)\b/i) ||
      raw.match(/(?:^|[.,!?]\s*)(have|has)\s+(two|three|four|five|two\s+main|four\s+main)\s+(seasons?)\b/i);
    if (hometownHaveMatch) {
      if (hometownHaveMatch.length >= 4 && /^in\s+/i.test(hometownHaveMatch[1])) {
        const fixedThereHT = `${hometownHaveMatch[1]}, there are ${hometownHaveMatch[3].toLowerCase()}`;
        addIssue(
          "hometown_have_there_are",
          hometownHaveMatch[0],
          fixedThereHT,
          `Khi nói "Ở nơi nào đó có...", dùng cấu trúc "there are ..." thay vì "in ... have/has".`,
          hometownHaveMatch[0],
          fixedThereHT
        );
      } else {
        const fixedThereBare = `there are ${hometownHaveMatch[2].toLowerCase()} ${hometownHaveMatch[3].toLowerCase()}`;
        addIssue(
          "bare_have_there_are",
          `${hometownHaveMatch[1]} ${hometownHaveMatch[2]} ${hometownHaveMatch[3]}`,
          fixedThereBare,
          `Mở đầu giới thiệu số mùa bằng "there are ${hometownHaveMatch[2].toLowerCase()} ..." thay vì "${hometownHaveMatch[1].toLowerCase()} ...".`,
          `${hometownHaveMatch[1]} ${hometownHaveMatch[2]} ${hometownHaveMatch[3]}`,
          fixedThereBare
        );
      }
    }

    // 7. Lỗi thiếu động từ to be trước tính từ ("it very fun" / "I very happy" / "the weather hot", ngoại trừ cụm "make/keep/find it very + adj")
    const missingBeRegex = /\b(i|it|this|that|they|we|the\s+weather|weather|my\s+hometown|my\s+city|my\s+country|summer|winter|spring|autumn|traveling|trip)\s+(very|really|so|quite|too)\s+(fun|safe|good|nice|great|hot|cold|cool|warm|cheap|expensive|interesting|convenient|comfortable|beautiful|relaxing|important|necessary|amazing|happy|tired|busy|humid)\b/gi;
    let bm;
    while ((bm = missingBeRegex.exec(raw)) !== null) {
      const beforeChunk = raw.slice(Math.max(0, bm.index - 18), bm.index).toLowerCase();
      if (/\b(make|makes|made|keep|keeps|kept|find|found|feel|feels|consider|call|look|looks|sound|sounds|seem|seems|get|gets|become|becomes)\s+$/.test(beforeChunk)) {
        continue;
      }
      const subj = bm[1].toLowerCase();
      const beWord = subj === "i" ? "am" : subj === "they" || subj === "we" ? "are" : "is";
      const subjOut = subj === "i" ? "I" : bm[1];
      const fixedMissingBe = `${subjOut} ${beWord} ${bm[2]} ${bm[3]}`;
      addIssue(
        "missing_be",
        bm[0],
        fixedMissingBe,
        `Thiếu động từ to be ("${beWord}") đứng trước tính từ "${bm[3]}".`,
        bm[0],
        fixedMissingBe
      );
      break;
    }

    const missingBeShortRegex = /\b(i|it|they|we|the\s+weather|my\s+hometown|my\s+city|my\s+country)\s+(fun|safe|good|nice|great|hot|cold|cool|warm|cheap|expensive|interesting|convenient|comfortable|beautiful|relaxing|amazing|boring|crowded|humid|happy|tired|busy)\b/gi;
    let bms;
    while ((bms = missingBeShortRegex.exec(raw)) !== null) {
      const beforeChunk = raw.slice(Math.max(0, bms.index - 18), bms.index).toLowerCase();
      if (/\b(make|makes|made|keep|keeps|kept|find|found|feel|feels|consider|call|sound|sounds|seem|seems|look|looks|get|gets)\s+$/.test(beforeChunk)) {
        continue;
      }
      const subj = bms[1].toLowerCase();
      const beWord = subj === "i" ? "am" : subj === "they" || subj === "we" ? "are" : "is";
      const subjOut = subj === "i" ? "I" : bms[1];
      const fixedShortBe = `${subjOut} ${beWord} ${bms[2]}`;
      addIssue(
        "missing_be_short_" + subj.replace(/\s+/g, "_"),
        bms[0],
        fixedShortBe,
        `Thiếu động từ to be ("${beWord}") trước tính từ "${bms[2]}".`,
        bms[0],
        fixedShortBe
      );
      break;
    }

    // 8. Lỗi giới từ, lượng từ và chọn từ sai ("visit to Da Lat", "go to a trip", "busy for", "in sunny days", "fewer rain", "effect")
    const visitToMatch = raw.match(/\b(visit|visiting|visited)\s+to\s+((?:my|our|the|a|an)\s+[a-z]+|(?:da\s+lat|da\s+nang|ha\s+noi|hanoi|ho\s+chi\s+minh\s+city|ho\s+chi\s+minh|saigon|nha\s+trang|phu\s+quoc|sapa|hue|vietnam|thailand|japan|korea|new\s+places|famous\s+places|night\s+markets|local\s+markets))\b/i);
    if (visitToMatch) {
      const beforeVisit = raw.slice(Math.max(0, visitToMatch.index - 10), visitToMatch.index).toLowerCase();
      if (!/\b(a|the|my|our|this|that)\s+$/.test(beforeVisit)) {
        const fixedVisit = `${visitToMatch[1]} ${visitToMatch[2]}`;
        addIssue(
          "visit_to_place",
          visitToMatch[0],
          fixedVisit,
          `Sau động từ "${visitToMatch[1].toLowerCase()}" không dùng giới từ "to" ("${fixedVisit}").`,
          visitToMatch[0],
          fixedVisit
        );
      }
    }

    const goToTripMatch = raw.match(/\b(go|going|went)\s+to\s+(a\s+)?(trips?)\b/i);
    if (goToTripMatch) {
      const nounTrip = goToTripMatch[3].toLowerCase();
      const art = goToTripMatch[2] || (nounTrip === "trip" ? "a " : "");
      const fixedGoTrip = `${goToTripMatch[1]} on ${art}${nounTrip}`;
      addIssue(
        "go_on_trip_prep",
        goToTripMatch[0],
        fixedGoTrip,
        `Phải dùng giới từ "on" với "trip" ("${fixedGoTrip}"), không dùng "to".`,
        goToTripMatch[0],
        fixedGoTrip
      );
    }

    const busyPrepMatch = raw.match(/\b(busy)\s+(for|in|about)\s+(school|my\s+studies|studies|work|my\s+work|exams|projects|homework)\b/i);
    if (busyPrepMatch) {
      const fixedBusy = `${busyPrepMatch[1]} with ${busyPrepMatch[3]}`;
      addIssue(
        "busy_prep",
        busyPrepMatch[0],
        fixedBusy,
        `Tính từ "busy" đi với giới từ "with" ("${fixedBusy}"), không dùng "${busyPrepMatch[2].toLowerCase()}".`,
        busyPrepMatch[0],
        fixedBusy
      );
    }

    const suitableWithMatch = raw.match(/\bsuitable\s+with\b/i);
    if (suitableWithMatch) {
      addIssue("suitable_prep", suitableWithMatch[0], "suitable for", 'Tính từ "suitable" phải đi với giới từ "for" ("suitable for...").', suitableWithMatch[0], "suitable for");
    }

    const inDayMatch = raw.match(/\bin\s+(sunny|rainy|hot|cold|cool|warm|busy|nice|good|bad|weekend)\s+(days?|mornings?|afternoons?|evenings?)\b/i);
    if (inDayMatch) {
      const fixedOnDay = `on ${inDayMatch[1]} ${inDayMatch[2]}`;
      addIssue(
        "in_adj_day",
        inDayMatch[0],
        fixedOnDay,
        `Trước "${inDayMatch[1]} ${inDayMatch[2]}" cần dùng giới từ "on" ("${fixedOnDay}"), không dùng "in".`,
        inDayMatch[0],
        fixedOnDay
      );
    }

    const inWeekendsMatch = raw.match(/\bin\s+(the\s+)?(weekends?)\b/i);
    if (inWeekendsMatch) {
      const fixedWeekend = `on ${inWeekendsMatch[1] || ""}${inWeekendsMatch[2].toLowerCase()}`;
      addIssue("in_weekend", inWeekendsMatch[0], fixedWeekend, `Với cuối tuần hãy dùng giới từ "on" ("${fixedWeekend}").`, inWeekendsMatch[0], fixedWeekend);
    }

    const onPartDayMatch = raw.match(/\bon\s+the\s+(morning|afternoon|evening)\b/i);
    if (onPartDayMatch) {
      const fixedPartDay = `in the ${onPartDayMatch[1].toLowerCase()}`;
      addIssue("on_the_part_day", onPartDayMatch[0], fixedPartDay, `Với buổi trong ngày hãy dùng cụm "in the ${onPartDayMatch[1].toLowerCase()}".`, onPartDayMatch[0], fixedPartDay);
    }

    const fewerUncountMatch = raw.match(/\bfewer\s+(rain|money|time|luggage|baggage|food|water|traffic|sunscreen|information)\b/i);
    if (fewerUncountMatch) {
      const fixedLess = `less ${fewerUncountMatch[1].toLowerCase()}`;
      addIssue(
        "fewer_uncountable",
        fewerUncountMatch[0],
        fixedLess,
        `Danh từ không đếm được "${fewerUncountMatch[1].toLowerCase()}" phải đi với "less", không dùng "fewer".`,
        fewerUncountMatch[0],
        fixedLess
      );
    }

    const effectVerbMatch = raw.match(/\b(the\s+weather|weather|it|this|that|rain|climate)\s+effect(s?)\b/i);
    if (effectVerbMatch) {
      const sfx = effectVerbMatch[2] || (/^(the\s+weather|weather|it|this|that|rain|climate)$/i.test(effectVerbMatch[1]) ? "s" : "");
      const fixedAffect = `${effectVerbMatch[1]} affect${sfx}`;
      addIssue(
        "effect_vs_affect",
        effectVerbMatch[0],
        fixedAffect,
        `"effect" là danh từ; khi cần động từ "ảnh hưởng đến" hãy dùng "affect" ("${fixedAffect}").`,
        effectVerbMatch[0],
        fixedAffect
      );
    }

    const prepErr = raw.match(/\b(go|going|went)\s+to\s+(travel|traveling|travelling|camping|swimming|shopping|sightseeing|home|abroad)\b/i);
    if (prepErr) {
      const fixedGo = `${prepErr[1]} ${prepErr[2].toLowerCase()}`;
      addIssue(
        "go_to_err",
        prepErr[0],
        fixedGo,
        `Không dùng giới từ "to" trong cụm "${fixedGo}".`,
        prepErr[0],
        fixedGo
      );
    }
    const byFootMatch = raw.match(/\bby\s+foot\b/i);
    if (byFootMatch) {
      addIssue("by_foot", byFootMatch[0], "on foot", 'Đi bộ phải dùng cụm cố định "on foot" (không dùng "by foot").', byFootMatch[0], "on foot");
    }
    const inBeachMatch = raw.match(/\bin\s+the\s+beach\b/i);
    if (inBeachMatch) {
      addIssue("in_beach", inBeachMatch[0], "on the beach / at the beach", 'Với bãi biển hãy dùng "on the beach" hoặc "at the beach".', inBeachMatch[0], "on the beach");
    }

    // 9. Lỗi many / several + danh từ đếm được số ít ("four season", "many friend")
    const manySingMatch = raw.match(/\b(many|several|two|three|four|five)\s+(friend|photo|picture|place|hotel|trip|season|thing|day|city|country|month)\b/i);
    if (manySingMatch) {
      const nounLow = manySingMatch[2].toLowerCase();
      const pluralNoun = nounLow === "city" ? "cities" : nounLow === "country" ? "countries" : nounLow + "s";
      const fixedMany = `${manySingMatch[1]} ${pluralNoun}`;
      addIssue(
        "many_singular",
        manySingMatch[0],
        fixedMany,
        `Sau "${manySingMatch[1].toLowerCase()}" cần chia danh từ ở dạng số nhiều ("${pluralNoun}").`,
        manySingMatch[0],
        fixedMany
      );
    }

    // 10. Bỏ qua lỗi quên thêm / phát âm thiếu đuôi -s, -es, -ed khi chia động từ theo quy tắc chấm văn nói

    // 11. Lỗi "because of + mệnh đề"
    const becClause = raw.match(/\bbecause\s+of\s+(i|we|they|it|you)\s+(can|like|love|have|want|need|is|are|am)\b/i);
    if (becClause) {
      const fixedBecClause = `because ${becClause[1]} ${becClause[2]}`;
      addIssue(
        "because_of_clause",
        becClause[0],
        fixedBecClause,
        '"because of" chỉ đi với danh từ/V-ing; trước một mệnh đề đầy đủ (S + V) dùng "because".',
        becClause[0],
        fixedBecClause
      );
    }

    // 12. Kiểm tra thì theo câu hỏi kế hoạch / dự định tương lai (trips_q2)
    const isFuturePrompt =
      question &&
      (question.id === "trips_q2" ||
        /would like|next trip|next month|plans/i.test(promptText));
    if (
      isFuturePrompt &&
      raw.split(/\s+/).length >= 12 &&
      !/\b(plan|plans|planning|going to|will|would like|would love|'d like|'d love|love to|want to|hope to|wish to|intend|thinking of|next)\b/i.test(lower)
    ) {
      addIssue(
        "future_tense_miss",
        "dùng toàn thì Hiện tại đơn",
        "I plan to... / I am going to... / I would like to...",
        "Câu hỏi hỏi về kế hoạch/dự định sắp tới — nên mở đầu bằng mẫu câu dự định tương lai để đúng yêu cầu đề."
      );
    }

    // 13. Lỗi lặp cấu trúc đơn quá nhiều trong bài nói ("we can" / "I can" >= 4 lần)
    const weCanCount = (lower.match(/\bwe can\b/g) || []).length;
    const iCanCount = (lower.match(/\bi can\b/g) || []).length;
    if (weCanCount >= 4 || iCanCount >= 4) {
      const repeated = weCanCount >= 4 ? "we can" : "I can";
      addIssue(
        "repetitive_can",
        `Lặp cụm "${repeated}" quá nhiều (${Math.max(weCanCount, iCanCount)} lần)`,
        'Thay bớt bằng "Also, ...", "Moreover, ...", hoặc ", which helps us..."',
        "Đa dạng hóa từ nối và cấu trúc câu giúp bài nói tự nhiên hơn và nâng điểm từ B1 lên B2."
      );
    }
  }

  window.EvaluatorModules = window.EvaluatorModules || {};
  window.EvaluatorModules.applySyntaxAndUsageRules = applySyntaxAndUsageRules;
})();
