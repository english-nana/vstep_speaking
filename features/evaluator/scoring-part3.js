// ============================================================================
// VSTEP SPEAKING PART 3 SCORING ENGINE (5 CRITERIA, 0.25 STEP)
// ============================================================================

(function () {
  const { C1_SIGNAL_PHRASES } = window.EvaluatorModules.lexicon;
  const { hasWholeWordOrPhrase } = window.EvaluatorModules.text;

  function scorePart3(ctx) {
    const {
      lower, wordCount, durationSec, promptTokens, matchedDomainCount, uniqueDomainWords,
      allB2Lexis, generalHigherHits, usedDiscourse, usedComplex, usedRelative, usedCompound,
      errors, errorTypeCount, correctedSentence, isOffTopic, sophCount, sentenceCount,
      hasAdvancedGrammar, pronErrorCount, vocabErrorCount, grammarErrorCount,
      roundHalf, roundQuarterStep, scoreToBandInfo, scoreToRange, formatScoreRangeText, buildCriterionRanges
    } = ctx;

      const PART3_SHARED_OUTLINE_MARKERS = new Set([
        "firstly", "secondly", "finally", "moreover", "in other words",
        "in conclusion", "for example", "this is because", "because of this"
      ]);
      const b2ContentLexis3 = Array.from(
        new Set([...allB2Lexis, ...generalHigherHits])
      ).filter(p => !PART3_SHARED_OUTLINE_MARKERS.has(p.toLowerCase()));
      const c1LexisHits3 = C1_SIGNAL_PHRASES.filter(
        p => !promptTokens.has(p) && hasWholeWordOrPhrase(lower, p)
      );

      let gram3 = wordCount >= 80 ? 4.5 : wordCount >= 45 ? 3.5 : 2.5;
      if (usedCompound.length > 0) gram3 += 0.5;
      if (usedComplex.length >= 1) gram3 += 0.5;
      if (usedComplex.length >= 2) gram3 += 0.5;
      if (usedRelative.length >= 1) gram3 += 1.0;
      if (usedRelative.length >= 2) gram3 += 0.5;
      if (hasAdvancedGrammar && (usedRelative.length >= 1 || usedComplex.length >= 2)) gram3 += 0.5;
      if (b2ContentLexis3.length >= 4 || sophCount >= 22) gram3 += 0.5;
      gram3 -= grammarErrorCount * 1.0;

      let vocab3 = isOffTopic ? 2.5 : matchedDomainCount >= 4 ? 4.5 : 3.5;
      if (!isOffTopic && uniqueDomainWords.length >= 10) vocab3 += 0.5;
      vocab3 += Math.min(2.5, Math.floor(b2ContentLexis3.length / 2) * 0.5 + (b2ContentLexis3.length >= 1 ? 0.5 : 0));
      if (sophCount >= 18) vocab3 += 0.5;
      if (sophCount >= 26) vocab3 += 0.5;
      if (sophCount >= 36) vocab3 += 0.5;
      vocab3 -= vocabErrorCount * 0.5;

      let pron3 = wordCount >= 145 ? 5.5 : wordCount >= 80 ? 5.0 : 4.0;
      if (b2ContentLexis3.length >= 3 || sophCount >= 20) pron3 += 0.5;
      if (pronErrorCount === 0 && wordCount >= 145 && (b2ContentLexis3.length >= 4 || sophCount >= 24)) pron3 += 1.0;
      if (pronErrorCount === 0 && errorTypeCount === 0 && wordCount >= 190 && (c1LexisHits3.length >= 2 || wordCount >= 230)) pron3 += 1.5;
      pron3 -= pronErrorCount * 1.5;

      let flu3 = 2.5;
      if (wordCount >= 230 || (wordCount >= 190 && errorTypeCount === 0 && c1LexisHits3.length >= 2)) flu3 = errorTypeCount === 0 ? 9.0 : 8.0;
      else if (wordCount >= 165) flu3 = b2ContentLexis3.length >= 4 || sophCount >= 22 ? 7.5 : 6.5;
      else if (wordCount >= 120) flu3 = b2ContentLexis3.length >= 3 || sophCount >= 20 ? 6.0 : 5.5;
      else if (wordCount >= 80) flu3 = 4.5;
      else if (wordCount >= 45) flu3 = 3.5;
      if (durationSec >= 12 && wordCount / durationSec < 0.75) flu3 -= 0.5;
      if (errors.some(e => e.key === "repetitive_can")) flu3 -= 0.5;

      const hasStructCue3 = /\b(firstly|secondly|finally|in conclusion|to sum up|as a result|moreover|in other words|because of this)\b/i.test(lower);
      let disc3 = isOffTopic ? 2.5 : wordCount >= 80 ? 4.5 : 3.5;
      if (sentenceCount >= 7) disc3 += 0.5;
      if (usedComplex.length >= 2) disc3 += 0.5;
      if (usedRelative.length >= 1) disc3 += 0.5;
      if (hasStructCue3) disc3 += 1.0;
      if (usedDiscourse.length >= 2 || c1LexisHits3.length >= 2) disc3 += 0.5;
      if (usedDiscourse.length >= 3 || c1LexisHits3.length >= 3) disc3 += 0.5;
      if (wordCount >= 190 && c1LexisHits3.length >= 2) disc3 += 1.0;
      if (wordCount >= 220) disc3 += 0.5;
      if (isOffTopic) disc3 = Math.min(disc3, 2.5);

      const criterionScores3 = {
        grammar: roundHalf(gram3),
        vocabulary: roundHalf(vocab3),
        pronunciation: roundHalf(pron3),
        fluency: roundHalf(flu3),
        discourse_management: roundHalf(disc3)
      };

      let rawScore3 =
        (criterionScores3.grammar +
          criterionScores3.vocabulary +
          criterionScores3.pronunciation +
          criterionScores3.fluency +
          criterionScores3.discourse_management) /
        5;

      const hasB2Lexis3 = b2ContentLexis3.length >= 4 || (b2ContentLexis3.length >= 2 && sophCount >= 22);
      const hasB2Grammar3 =
        usedRelative.length >= 1 ||
        (usedComplex.length >= 2 && (hasAdvancedGrammar || sentenceCount >= 10 || usedDiscourse.length >= 3));
      const hasC1Profile3 =
        errorTypeCount === 0 &&
        wordCount >= 190 &&
        usedRelative.length >= 1 &&
        usedComplex.length >= 2 &&
        (c1LexisHits3.length >= 2 || (wordCount >= 230 && b2ContentLexis3.length >= 6 && usedDiscourse.length >= 2));

      if (isOffTopic || wordCount < 45) {
        rawScore3 = Math.min(rawScore3, 2.5);
      } else if (wordCount < 80 || errorTypeCount >= 4) {
        rawScore3 = Math.min(rawScore3, 3.5);
      } else if (wordCount < 145 || !hasB2Lexis3 || !hasB2Grammar3 || errorTypeCount >= 2 || matchedDomainCount < 4) {
        rawScore3 = Math.min(rawScore3, wordCount < 110 ? 4.5 : 5.5);
      } else if (hasC1Profile3) {
        rawScore3 = Math.max(rawScore3, 9.0);
      } else {
        if (errorTypeCount === 0) {
          rawScore3 = Math.max(rawScore3, 6.75);
        } else {
          rawScore3 = Math.max(6.0, Math.min(rawScore3, 7.0));
        }
        rawScore3 = Math.min(rawScore3, 8.5);
      }

      const finalScore = roundQuarterStep(Math.max(0, Math.min(10, rawScore3)));
      const { levelLabel, shortLetter, badgeTone } = scoreToBandInfo(finalScore);
      const scoreRange = scoreToRange(finalScore);
      const scoreRangeText = formatScoreRangeText(scoreRange, true);
      const criterionRanges3 = buildCriterionRanges(criterionScores3);
      const timeNote = durationSec ? ` / ${durationSec} giây` : "";
      const notes = [];
      if (errorTypeCount === 0) {
        notes.push(`Diễn đạt mạch lạc, không phát hiện lỗi ngữ pháp/từ vựng đáng kể (${wordCount} từ${timeNote}).`);
      }
      if (isOffTopic) {
        notes.push("Nội dung chưa bám sát chủ đề sơ đồ; hãy triển khai lần lượt 3 ý gợi ý (Firstly / Secondly / Finally) và kết luận rõ ràng.");
      } else if (wordCount < 80) {
        notes.push(`Bài nói Part 3 mới dừng ở mức ngắn (${wordCount} từ${timeNote}). Bạn hãy triển khai đủ Mở bài → 3 ý trong sơ đồ (kèm giải thích/ví dụ) → Kết bài (~120+ từ) để đạt mức B1.`);
      } else if (badgeTone === "below") {
        notes.push(`Bạn đã có ý trả lời (${wordCount} từ${timeNote}), tuy nhiên cần khắc phục ${errorTypeCount} dạng lỗi bên trên để đạt mức B1.`);
      } else if (badgeTone === "b1" || levelLabel === "Xấp xỉ B1") {
        notes.push(`Bài nói đạt ${levelLabel} (${scoreRangeText} · ${wordCount} từ${timeNote}). Để vươn lên B2, bạn hãy mở rộng mỗi ý đầy đủ theo mạch Giải thích → Ví dụ → Kết quả và bổ sung từ vựng tự nhiên hơn.`);
      } else if (badgeTone === "c1") {
        notes.push(`Xuất sắc (${levelLabel} · ${scoreRangeText} · ${wordCount} từ${timeNote}): phát triển chủ đề sâu sắc, từ vựng phong phú và lập luận chặt chẽ.`);
      } else {
        notes.push(`Rất tốt (${levelLabel} · ${scoreRangeText} · ${wordCount} từ${timeNote}): phát triển đủ 3 ý sơ đồ mạch lạc, ví dụ cụ thể và liên kết tự nhiên.`);
      }

      return {
        hasTranscript: true,
        score: finalScore,
        scoreRange,
        scoreRangeText,
        scoreText: scoreRangeText,
        criterionScores: criterionScores3,
        criterionRanges: criterionRanges3,
        levelLabel,
        shortLetter,
        badgeTone,
        errorTypeCount,
        wordCount,
        durationSec,
        errors,
        correctedSentence,
        notes
      };
  }

  window.EvaluatorModules = window.EvaluatorModules || {};
  window.EvaluatorModules.scorePart3 = scorePart3;
})();
