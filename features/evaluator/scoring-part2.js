// ============================================================================
// VSTEP SPEAKING PART 2 SCORING ENGINE (5 CRITERIA, 0.25 STEP)
// ============================================================================

(function () {
  const { C1_SIGNAL_PHRASES } = window.EvaluatorModules.lexicon;
  const { hasWholeWordOrPhrase } = window.EvaluatorModules.text;

  function scorePart2(ctx) {
    const {
      lower, wordCount, durationSec, promptTokens, matchedDomainCount, uniqueDomainWords,
      allB2Lexis, generalHigherHits, usedDiscourse, usedComplex, usedRelative, usedCompound,
      errors, errorTypeCount, correctedSentence, isOffTopic, sophCount, sentenceCount,
      hasAdvancedGrammar, pronErrorCount, vocabErrorCount, grammarErrorCount,
      roundHalf, roundQuarterStep, scoreToBandInfo, scoreToRange, formatScoreRangeText, buildCriterionRanges
    } = ctx;

      const PART2_SHARED_OUTLINE_MARKERS = new Set([
        "first of all", "moreover", "regarding the other two options", "as for",
        "although", "in other words", "in conclusion", "step by step", "close friends",
        "important projects"
      ]);
      const b2ContentLexis2 = Array.from(
        new Set([...allB2Lexis, ...generalHigherHits])
      ).filter(p => !PART2_SHARED_OUTLINE_MARKERS.has(p.toLowerCase()));
      const c1LexisHits2 = C1_SIGNAL_PHRASES.filter(
        p => !promptTokens.has(p) && hasWholeWordOrPhrase(lower, p)
      );

      let gram2 = wordCount >= 75 ? 4.5 : wordCount >= 45 ? 3.5 : 2.5;
      if (usedCompound.length > 0) gram2 += 0.5;
      if (usedComplex.length >= 1) gram2 += 0.5;
      if (usedComplex.length >= 2) gram2 += 0.5;
      if (usedRelative.length >= 1) gram2 += 1.0;
      if (usedRelative.length >= 2) gram2 += 0.5;
      if (hasAdvancedGrammar && (usedRelative.length >= 1 || usedComplex.length >= 2)) gram2 += 0.5;
      if (b2ContentLexis2.length >= 4 || sophCount >= 34) gram2 += 0.5;
      gram2 -= grammarErrorCount * 1.0;

      let vocab2 = isOffTopic ? 2.5 : matchedDomainCount >= 4 ? 4.5 : 3.5;
      if (!isOffTopic && uniqueDomainWords.length >= 12) vocab2 += 0.5;
      vocab2 += Math.min(2.5, Math.floor(b2ContentLexis2.length / 2) * 0.5 + (b2ContentLexis2.length >= 1 ? 0.5 : 0));
      if (sophCount >= 32) vocab2 += 0.5;
      if (sophCount >= 36) vocab2 += 0.5;
      if (sophCount >= 44) vocab2 += 0.5;
      vocab2 -= vocabErrorCount * 0.5;

      let pron2 = wordCount >= 135 ? 5.5 : wordCount >= 75 ? 5.0 : 4.0;
      if (b2ContentLexis2.length >= 3 || sophCount >= 32) pron2 += 0.5;
      if (pronErrorCount === 0 && wordCount >= 135 && (b2ContentLexis2.length >= 4 || sophCount >= 35)) pron2 += 1.0;
      if (pronErrorCount === 0 && errorTypeCount === 0 && wordCount >= 160 && (c1LexisHits2.length >= 2 || wordCount >= 220)) pron2 += 1.5;
      pron2 -= pronErrorCount * 1.5;

      let flu2 = 2.5;
      if (wordCount >= 230 || (wordCount >= 160 && errorTypeCount === 0 && c1LexisHits2.length >= 2)) flu2 = errorTypeCount === 0 ? 9.0 : 8.0;
      else if (wordCount >= 175) flu2 = b2ContentLexis2.length >= 4 || sophCount >= 35 ? 7.5 : 6.5;
      else if (wordCount >= 130) flu2 = b2ContentLexis2.length >= 3 || sophCount >= 30 ? 6.5 : 5.5;
      else if (wordCount >= 100) flu2 = 5.0;
      else if (wordCount >= 75) flu2 = 4.5;
      else if (wordCount >= 45) flu2 = 3.5;
      if (durationSec >= 12 && wordCount / durationSec < 0.75) flu2 -= 0.5;
      if (errors.some(e => e.key === "repetitive_can")) flu2 -= 0.5;

      const hasStructCue2 = /\b(in conclusion|to sum up|all in all|all things considered|overall|regarding|as for|on the other hand|whereas|although|however|nevertheless)\b/i.test(lower);
      let disc2 = isOffTopic ? 2.5 : wordCount >= 75 ? 4.5 : 3.5;
      if (sentenceCount >= 6) disc2 += 0.5;
      if (usedComplex.length >= 2) disc2 += 0.5;
      if (usedRelative.length >= 1) disc2 += 0.5;
      if (hasStructCue2) disc2 += 1.0;
      if (usedDiscourse.length >= 2 || c1LexisHits2.length >= 2) disc2 += 0.5;
      if (usedDiscourse.length >= 4 || c1LexisHits2.length >= 3) disc2 += 0.5;
      if (wordCount >= 165 && c1LexisHits2.length >= 2) disc2 += 1.0;
      if (wordCount >= 200) disc2 += 0.5;
      if (isOffTopic) disc2 = Math.min(disc2, 2.5);

      const criterionScores2 = {
        grammar: roundHalf(gram2),
        vocabulary: roundHalf(vocab2),
        pronunciation: roundHalf(pron2),
        fluency: roundHalf(flu2),
        discourse_management: roundHalf(disc2)
      };

      let rawScore2 =
        (criterionScores2.grammar +
          criterionScores2.vocabulary +
          criterionScores2.pronunciation +
          criterionScores2.fluency +
          criterionScores2.discourse_management) /
        5;

      const hasB2Lexis2 = b2ContentLexis2.length >= 4 || (b2ContentLexis2.length >= 2 && sophCount >= 32);
      const hasB2Grammar2 = usedRelative.length >= 1 || /\bis worth considering\b/i.test(lower) || (usedComplex.length >= 2 && hasAdvancedGrammar && usedDiscourse.length >= 2);
      const hasC1Profile2 =
        errorTypeCount === 0 &&
        wordCount >= 160 &&
        usedRelative.length >= 1 &&
        usedComplex.length >= 2 &&
        (c1LexisHits2.length >= 2 || (wordCount >= 220 && b2ContentLexis2.length >= 6 && usedDiscourse.length >= 2));

      if (isOffTopic || wordCount < 45) {
        rawScore2 = Math.min(rawScore2, 2.5);
      } else if (wordCount < 75 || errorTypeCount >= 4) {
        rawScore2 = Math.min(rawScore2, 3.5);
      } else if (wordCount < 120 || !hasB2Lexis2 || !hasB2Grammar2 || errorTypeCount >= 2 || matchedDomainCount < 4) {
        rawScore2 = Math.min(rawScore2, wordCount < 110 ? 4.5 : 5.5);
      } else if (hasC1Profile2) {
        rawScore2 = Math.max(rawScore2, 9.0);
      } else {
        // Khung B2 (6.0 - 8.5): 1 lỗi nhỏ không hệ thống vẫn có thể đạt B2 theo VSTEP Band Descriptor
        if (errorTypeCount === 0) {
          rawScore2 = Math.max(rawScore2, 6.75);
        } else {
          rawScore2 = Math.max(6.0, Math.min(rawScore2, 7.0));
        }
        rawScore2 = Math.min(rawScore2, 8.5);
      }

      const finalScore = roundQuarterStep(Math.max(0, Math.min(10, rawScore2)));
      const { levelLabel, shortLetter, badgeTone } = scoreToBandInfo(finalScore);
      const scoreRange = scoreToRange(finalScore);
      const scoreRangeText = formatScoreRangeText(scoreRange, true);
      const criterionRanges2 = buildCriterionRanges(criterionScores2);
      const timeNote = durationSec ? ` / ${durationSec} giây` : "";
      const notes = [];
      if (errorTypeCount === 0) {
        notes.push(`Diễn đạt mạch lạc, không phát hiện lỗi ngữ pháp/từ vựng đáng kể (${wordCount} từ${timeNote}).`);
      }
      if (isOffTopic) {
        notes.push("Nội dung chưa bám sát tình huống; hãy nêu rõ lựa chọn trong 3 phương án của đề và lý do chọn.");
      } else if (wordCount < 70) {
        notes.push(`Bài nói Part 2 mới dừng ở mức ngắn (${wordCount} từ${timeNote}). Bạn hãy triển khai đủ 3 phần: Mở bài → Thân bài (2 lý do chọn + so sánh 2 phương án còn lại) → Kết bài (~105+ từ) để đạt mức B1.`);
      } else if (badgeTone === "below") {
        notes.push(`Bạn đã có ý trả lời (${wordCount} từ${timeNote}), tuy nhiên cần khắc phục ${errorTypeCount} dạng lỗi bên trên để đạt mức B1.`);
      } else if (badgeTone === "b1" || levelLabel === "Xấp xỉ B1") {
        notes.push(`Bài nói đạt ${levelLabel} (${scoreRangeText} · ${wordCount} từ${timeNote}). Để vươn lên B2, bạn có thể bổ sung thêm từ nối đa dạng, mệnh đề quan hệ (which/who/where) và từ vựng tự nhiên hơn.`);
      } else if (badgeTone === "c1") {
        notes.push(`Xuất sắc (${levelLabel} · ${scoreRangeText} · ${wordCount} từ${timeNote}): lập luận chặt chẽ, từ vựng phong phú và kiểm soát cấu trúc linh hoạt.`);
      } else {
        notes.push(`Rất tốt (${levelLabel} · ${scoreRangeText} · ${wordCount} từ${timeNote}): trình bày mạch lạc, tự nhiên và biết so sánh hợp lý giữa các lựa chọn.`);
      }

      return {
        hasTranscript: true,
        score: finalScore,
        scoreRange,
        scoreRangeText,
        scoreText: scoreRangeText,
        criterionScores: criterionScores2,
        criterionRanges: criterionRanges2,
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
  window.EvaluatorModules.scorePart2 = scorePart2;
})();
