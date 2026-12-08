// ============================================================================
// EVALUATOR ERROR RULES: STT MISHEARINGS, ARTICLES, PLURALS & VERB STRUCTURES
// ============================================================================

(function () {
  const { VERB_ING_MAP, ING_TO_BASE_MAP, toIng, toThirdSg } = window.EvaluatorModules.text;

  function applyGrammarAndSttRules(ctx) {
    const { raw, lower, addIssue, isPastPrompt, hasPastCue } = ctx;

    // 1. Lỗi phát âm / STT nghe nhầm ("I lie travel", "because it happened", "local foot", "share the cause", "pack close")
    const lieLikeMatch = raw.match(/\b(i|we|they|you)\s+((?:really|usually|often|also)\s+)?(lie|light|live|life)\s+(travel|traveling|travelling|go|going|visit|visiting|stay|staying|eat|eating|try|trying|take|taking|explore|exploring|swim|swimming|camp|camping|shop|shopping)\b/i);
    if (lieLikeMatch) {
      const adv = lieLikeMatch[2] ? lieLikeMatch[2].trim() + " " : "";
      const vIng = toIng(lieLikeMatch[4]);
      const fixedPhrase = `${lieLikeMatch[1]} ${adv}like ${vIng}`;
      addIssue(
        "stt_lie_like",
        lieLikeMatch[0],
        fixedPhrase,
        `Phát âm thiếu âm cuối /k/ hoặc nhầm nguyên âm khiến "${lieLikeMatch[3]}" sai nghĩa thay cho "like"; sau "like" dùng V-ing ("like ${vIng}").`,
        lieLikeMatch[0],
        fixedPhrase
      );
    }

    const becHappenedMatch = raw.match(/\bbecause\s+(?:it\s+)?(happened|happen)\b/i);
    if (becHappenedMatch && (!hasPastCue || /\bwe\s+(talk|share|eat|go|play|take|can)\b/i.test(lower))) {
      addIssue(
        "stt_because_happened",
        becHappenedMatch[0],
        "because it is very fun",
        'Sai thì hoặc phát âm nhầm ("because it happened" không hợp ở câu hỏi sở thích hiện tại); hãy nêu lý do rõ ràng như "because it is very fun".',
        becHappenedMatch[0],
        "because it is very fun"
      );
    }

    const becFanMatch = raw.match(/\bbecause\s+it\s+(fan|fine|fun|have\s+fun|has\s+fun)\b/i);
    if (becFanMatch) {
      addIssue(
        "stt_because_fun",
        becFanMatch[0],
        "because it is fun",
        'Thiếu động từ to be ("is") hoặc nhầm phát âm từ "fun" (/fʌn/) sau "because it".',
        becFanMatch[0],
        "because it is fun"
      );
    }

    const photoMatch = raw.match(/\b(take\s+(?:me\s+)?a(?:\s+\w+)?\s+photos?)\b/i);
    if (photoMatch) {
      const hasMe = /\bme\b/i.test(photoMatch[1]);
      const rewrite = hasMe ? "take many nice photos" : "take nice photos";
      addIssue(
        "take_photos_a",
        photoMatch[1],
        hasMe ? "take many nice photos" : "take a lot of nice photos / take nice photos",
        'Không dùng mạo từ "a" trước danh từ số nhiều "photos"; hãy phát âm rõ "many" hoặc "a lot of".',
        photoMatch[1],
        rewrite
      );
    }

    const localFootMatch = raw.match(/\blocal\s+foot\b/i);
    if (localFootMatch) {
      addIssue("local_foot", localFootMatch[0], "local food", 'Phát âm rõ âm cuối /d/ của từ "food" (/fuːd/) để tránh nhầm thành "foot".', localFootMatch[0], "local food");
    }
    const shareCauseMatch = raw.match(/\bshare\s+the\s+cause\b/i);
    if (shareCauseMatch) {
      addIssue("share_cause", shareCauseMatch[0], "share the cost", 'Chú ý phân biệt âm cuối /st/ của từ "cost" (/kɔːst/).', shareCauseMatch[0], "share the cost");
    }
    const packCloseMatch = raw.match(/\bpack\s+(my\s+)?close\b/i);
    if (packCloseMatch) {
      const myPart = packCloseMatch[1] || "";
      addIssue("pack_close", packCloseMatch[0], `pack ${myPart}clothes`, 'Danh từ "quần áo" là "clothes" (/kloʊðz/), không phải "close".', packCloseMatch[0], `pack ${myPart}clothes`);
    }

    // 2. Lỗi danh từ số ít thiếu số nhiều hoặc thiếu mạo từ ("with my friend", "go on trip", "there is + số nhiều")
    const withBareFriend = raw.match(/\bwith\s+friend\b/i);
    if (withBareFriend) {
      addIssue(
        "with_bare_friend",
        withBareFriend[0],
        "with my friends",
        'Danh từ đếm được số ít "friend" không đứng một mình; hãy dùng "with my friends" (hoặc "with a friend").',
        withBareFriend[0],
        "with my friends"
      );
    } else {
      const withMyFriend = raw.match(/\bwith\s+my\s+friend\b/i);
      if (withMyFriend && !hasPastCue && !/\b(named|called|best\s+friend\s+is)\b/i.test(lower)) {
        addIssue(
          "with_my_friend_sg",
          withMyFriend[0],
          "with my friends",
          'Khi nói sở thích hoặc thói quen chung, hãy chia số nhiều "with my friends" (trừ khi kể về một người bạn cụ thể).',
          withMyFriend[0],
          "with my friends"
        );
      }
    }

    const missingArtMatch = raw.match(/\b(go\s+on|going\s+on|went\s+on|prepare\s+for|preparing\s+for|have|had|take|taking|took|make|making|made|need|book|booking)\s+(trip|vacation|holiday|journey|flight|plan|itinerary|hotel|ticket|suitcase|camera|passport|budget)\b/i);
    if (missingArtMatch) {
      const noun = missingArtMatch[2].toLowerCase();
      const art = /^i/.test(noun) ? "an" : "a";
      const fixedArt = `${missingArtMatch[1]} ${art} ${noun}`;
      addIssue(
        "missing_article_" + noun,
        missingArtMatch[0],
        fixedArt,
        `Danh từ đếm được số ít "${noun}" cần có mạo từ "${art}" đứng trước ("${fixedArt}").`,
        missingArtMatch[0],
        fixedArt
      );
    }

    const thereIsPlural = raw.match(/\bthere\s+(is|was)\s+((?:(?:many|several|a\s+lot\s+of|lots\s+of|some|two|three|four|five|various|numerous)\s+)?(?:(?:delicious|nice|beautiful|good|famous|interesting|new|great)\s+)?)(friends|photos|pictures|places|clothes|things|trips|seasons|hotels|dishes|activities|attractions|destinations|options|reasons|beaches|mountains|restaurants)\b/i);
    if (thereIsPlural) {
      const beFix = thereIsPlural[1].toLowerCase() === "was" ? "were" : "are";
      const mid = thereIsPlural[2] || "";
      const plural = thereIsPlural[3].toLowerCase();
      const fixedThere = `there ${beFix} ${mid}${plural}`;
      addIssue(
        "there_is_plural",
        thereIsPlural[0],
        fixedThere,
        `Trước danh từ số nhiều "${plural}" phải dùng "there ${beFix}".`,
        thereIsPlural[0],
        fixedThere
      );
    }

    // 3. Lỗi "a / an" đi với danh từ số nhiều hoặc không đếm được
    const aPluralRegex = /\b(an?\s+(?:[a-z]+\s+)?(friends|photos|pictures|places|clothes|things|trips|seasons|hotels|memories|dishes|plans|tickets|bags|items|mountains|beaches|luggage|baggage|information|advice|equipment|weather|money|food|scenery|accommodation|music|time))\b/gi;
    let m;
    while ((m = aPluralRegex.exec(raw)) !== null) {
      if (
        /^an?\s+(?:long|short|good|great|hard|nice|wonderful|fun|busy|tough|difficult|free)\s+time$/i.test(m[1]) ||
        /^a\s+(?:few|little|bit|lot|couple|number|bunch|pair|set|group|variety)\s+/i.test(m[1])
      ) {
        continue;
      }
      const beforeMatch = raw.slice(Math.max(0, m.index - 20), m.index);
      const afterMatch = raw.slice(m.index + m[0].length);
      if (
        /^a\s+time$/i.test(m[1]) &&
        (/\b(?:there\s+(?:was|is)|at|for|once\s+upon)\s+$/i.test(beforeMatch) || /^\s+when\b/i.test(afterMatch))
      ) {
        continue;
      }
      if (
        /^food$/i.test(m[2]) &&
        /^\s+(?:stall|court|truck|market|shop|stand|vendor|store|item|chain|delivery|place|cart|festival|blogger)\b/i.test(afterMatch)
      ) {
        continue;
      }
      if (
        /^time$/i.test(m[2]) &&
        /^\s+(?:limit|frame|slot|period|zone|span|window|table|machine|saver|capsule|schedule)\b/i.test(afterMatch)
      ) {
        continue;
      }
      if (!seenKeys.has("take_photos_a") || !/photos?/i.test(m[1])) {
        const noun = m[2].toLowerCase();
        const phraseNoArticle = m[1].replace(/^an?\s+/i, "");
        addIssue(
          "a_plural_" + noun,
          m[1],
          `${phraseNoArticle} / some ${phraseNoArticle}`,
          `Không dùng "a/an" trước danh từ số nhiều hoặc không đếm được ("${noun}").`,
          m[1],
          phraseNoArticle
        );
      }
    }

    // 4. Lỗi chia động từ & cấu trúc động từ ("very like", "makes me to feel", "is help", "no like", modal + V-ing/to V)
    const veryVerbMatch = raw.match(/\b(i|we|they|you)\s+very\s+(like|love|enjoy|prefer|want)\b/i);
    if (veryVerbMatch) {
      const fixedVery = `${veryVerbMatch[1]} really ${veryVerbMatch[2].toLowerCase()}`;
      addIssue(
        "very_verb",
        veryVerbMatch[0],
        fixedVery,
        `Không dùng "very" đứng trước động từ thường; hãy dùng "really ${veryVerbMatch[2].toLowerCase()}" hoặc "... very much".`,
        veryVerbMatch[0],
        fixedVery
      );
    }

    const makeHelpObjRegex = /\b(make|makes|made|help|helps|helped)\s+(me|us|him|her|them|you|people|tourists)\s+(?:to\s+(feel|relax|unwind|enjoy|save|stay|work|focus|travel|go|forget|clear)|(feeling))\b/gi;
    let mh;
    while ((mh = makeHelpObjRegex.exec(raw)) !== null) {
      const verbFix = mh[4] ? "feel" : mh[3].toLowerCase();
      const fixedMakeHelp = `${mh[1]} ${mh[2]} ${verbFix}`;
      addIssue(
        "make_help_obj_" + mh[1].toLowerCase(),
        mh[0],
        fixedMakeHelp,
        `Sau cấu trúc "${mh[1]} + tân ngữ" dùng động từ nguyên mẫu không "to" và không "-ing" ("${fixedMakeHelp}").`,
        mh[0],
        fixedMakeHelp
      );
    }

    const isLikeWeatherMatch = raw.match(/\b(is)\s+like\s+(hot|cold|cool|warm|sunny|rainy|humid|windy|wet|dry|nice|good|bad|pleasant|beautiful|terrible|cloudy)\b/i);
    if (isLikeWeatherMatch) {
      const fixedWeatherLike = `${isLikeWeatherMatch[1]} ${isLikeWeatherMatch[2].toLowerCase()}`;
      addIssue(
        "weather_is_like_adj",
        isLikeWeatherMatch[0],
        fixedWeatherLike,
        `Khi trả lời về thời tiết không dùng "like" trước tính từ; hãy nói "${fixedWeatherLike}".`,
        isLikeWeatherMatch[0],
        fixedWeatherLike
      );
    }

    const isBaseVerbMatch = raw.match(/\b(it|this|that|the\s+weather|my\s+hometown|my\s+city|traveling)\s+is\s+(help|rain|affect|make|feel|depend|cheer|get|give|keep|bring|cost|need)\b/i);
    if (isBaseVerbMatch) {
      const fixedIsVerb = `${isBaseVerbMatch[1]} ${toThirdSg(isBaseVerbMatch[2])}`;
      addIssue(
        "is_before_base_verb",
        isBaseVerbMatch[0],
        fixedIsVerb,
        `Không dùng "is" trước động từ thường ở Hiện tại đơn; bỏ "is" và chia "-s" thành "${fixedIsVerb}".`,
        isBaseVerbMatch[0],
        fixedIsVerb
      );
    }

    const noVerbMatch = raw.match(/\b(i|we|they|you|he|she|it)\s+no\s+(like|prefer|love|enjoy|want|need|have|know|go|travel|stay|feel|get|rain|affect)\b/i);
    if (noVerbMatch) {
      const auxNeg = /^(he|she|it)$/i.test(noVerbMatch[1]) ? "doesn't" : "don't";
      const fixedNoVerb = `${noVerbMatch[1]} ${auxNeg} ${noVerbMatch[2].toLowerCase()}`;
      addIssue(
        "no_before_verb",
        noVerbMatch[0],
        fixedNoVerb,
        `Phủ định với động từ thường phải dùng "${auxNeg} + V nguyên mẫu" ("${fixedNoVerb}"), không dùng "no + V".`,
        noVerbMatch[0],
        fixedNoVerb
      );
    }

    const gerundRegex = /\b(prefer|enjoy|avoid|finish|suggest|mind|like|love|hate|keep)\s+(travel|go|visit|stay|eat|try|take|explore|pack|swim|camp|walk|fly|talk|share|spend|plan|book|wait|cook|shop)\b/gi;
    let gm;
    while ((gm = gerundRegex.exec(raw)) !== null) {
      const v1Low = gm[1].toLowerCase();
      const beforeChunk = raw.slice(Math.max(0, gm.index - 12), gm.index).toLowerCase();
      if ((v1Low === "like" || v1Low === "love") && /\b(would|'d)\s+$/.test(beforeChunk)) {
        continue;
      }
      const fixedV = toIng(gm[2]);
      const fixedPhrase = `${gm[1]} ${fixedV}`;
      addIssue(
        "gerund_after_" + v1Low,
        gm[0],
        fixedPhrase,
        `Sau động từ "${v1Low}" cần dùng danh động từ V-ing ("${v1Low} ${fixedV}") thay vì nguyên mẫu.`,
        gm[0],
        fixedPhrase
      );
      break;
    }

    const toInfMatch = raw.match(/\b(would\s+like|'d\s+like|would\s+love|'d\s+love|wants?|wanted|plans?|planned|hopes?|hoped|needs?|needed|decides?|decided)\s+(travel|go|visit|stay|eat|try|take|explore|pack|swim|camp|walk|fly|book|save|spend|relax|experience|join|prepare|talk|share)\b/i);
    if (toInfMatch) {
      const fixedToInf = `${toInfMatch[1]} to ${toInfMatch[2].toLowerCase()}`;
      addIssue(
        "to_inf_" + toInfMatch[1].toLowerCase().replace(/\s+/g, "_"),
        toInfMatch[0],
        fixedToInf,
        `Sau "${toInfMatch[1]}" cần dùng "to + V nguyên mẫu" ("${fixedToInf}").`,
        toInfMatch[0],
        fixedToInf
      );
    }

    const modalErrMatch = raw.match(/\b(can't|cannot|couldn't|won't|wouldn't|shouldn't|don't|doesn't|didn't|can|could|will|would|should|must|may|might)\s+(?:to\s+(travel|go|visit|stay|eat|try|take|explore|pack|swim|camp|walk|fly|relax|share|talk|save|book|prepare|spend|affect|study)|(traveling|travelling|going|visiting|staying|eating|trying|taking|exploring|packing|swimming|camping|walking|flying|relaxing|sharing|talking|saving|booking|preparing|spending|affecting|studying))\b/i);
    if (modalErrMatch) {
      const modal = modalErrMatch[1];
      const baseV = (modalErrMatch[2] || ING_TO_BASE_MAP[modalErrMatch[3].toLowerCase()] || modalErrMatch[3]).toLowerCase();
      const fixedModal = `${modal} ${baseV}`;
      addIssue(
        "modal_form",
        modalErrMatch[0],
        fixedModal,
        `Sau trợ động từ / khuyết thiếu "${modal.toLowerCase()}" chỉ dùng động từ nguyên mẫu ("${fixedModal}").`,
        modalErrMatch[0],
        fixedModal
      );
    }

    const prepGerundMatch =
      raw.match(/\b(before|after|without)\s+(travel|go|visit|stay|eat|try|take|explore|pack|swim|camp|walk|fly|book|prepare|talk|share|relax|spend|leave)\b/i) ||
      raw.match(/\b(for|about)\s+(go|visit|stay|eat|try|take|explore|pack|swim|camp|fly|book|prepare|talk|share|relax|spend|leave)\b/i);
    if (prepGerundMatch) {
      const prep = prepGerundMatch[1];
      const fixedPrep = `${prep} ${toIng(prepGerundMatch[2])}`;
      addIssue(
        "prep_gerund",
        prepGerundMatch[0],
        fixedPrep,
        `Sau giới từ "${prep.toLowerCase()}" cần dùng danh động từ V-ing ("${fixedPrep}").`,
        prepGerundMatch[0],
        fixedPrep
      );
    }

  }

  window.EvaluatorModules = window.EvaluatorModules || {};
  window.EvaluatorModules.applyGrammarAndSttRules = applyGrammarAndSttRules;
})();
