// ============================================================================
// VSTEP SPEAKING PART 1 SCORING ENGINE (5 CRITERIA, 0.25 STEP)
// ============================================================================

(function () {
  const { C1_SIGNAL_PHRASES } = window.EvaluatorModules.lexicon;
  const { hasWholeWordOrPhrase } = window.EvaluatorModules.text;

  function scorePart1(ctx) {
    const {
      lower, wordCount, durationSec, promptTokens, matchedDomainCount, uniqueDomainWords,
      b1SampleHits, allB2Lexis, generalHigherHits, usedDiscourse, usedComplex, usedRelative, usedCompound,
      errors, errorTypeCount, correctedSentence, isOffTopic, sophCount, sentenceCount,
      hasAdvancedGrammar, pronErrorCount, vocabErrorCount, grammarErrorCount,
      roundHalf, roundQuarterStep, scoreToBandInfo, scoreToRange, formatScoreRangeText, buildCriterionRanges
    } = ctx;

    const richLexis1 = Array.from(new Set([...allB2Lexis, ...generalHigherHits]));

    let gram1 = wordCount >= 22 ? 4.5 : wordCount >= 15 ? 3.5 : 2.5;
    if (usedCompound.length > 0) gram1 += 0.5;
    if (usedComplex.length >= 1 && wordCount >= 20) gram1 += 0.5;
    if (usedComplex.length >= 2 && wordCount >= 28) gram1 += 0.5;
    if (usedRelative.length >= 1) gram1 += 1.0;
    if (usedRelative.length >= 2) gram1 += 0.5;
    if (usedDiscourse.length >= 1) gram1 += 0.5;
    if (hasAdvancedGrammar && (usedRelative.length >= 1 || usedComplex.length >= 1)) gram1 += 0.5;
    if (sophCount >= 8 && wordCount >= 48) gram1 += 0.5;
    gram1 -= grammarErrorCount * 1.0;

    let vocab1 = isOffTopic ? 2.5 : matchedDomainCount >= 2 ? 4.5 : 3.5;
    if (!isOffTopic && uniqueDomainWords.length >= 4) vocab1 += 0.5;
    if (b1SampleHits.length >= 2) vocab1 += 0.5;
    vocab1 += Math.min(2.5, richLexis1.length * 0.5);
    if (sophCount >= 4) vocab1 += 0.5;
    if (sophCount >= 8) vocab1 += 0.5;
    if (sophCount >= 12) vocab1 += 0.5;
    vocab1 -= vocabErrorCount * 0.5;

    let pron1 = wordCount >= 34 ? 5.5 : wordCount >= 22 ? 5.0 : 4.0;
    if (richLexis1.length >= 2 || sophCount >= 5) pron1 += 0.5;
    if (pronErrorCount === 0 && wordCount >= 36 && (richLexis1.length >= 3 || sophCount >= 6)) pron1 += 1.0;
    if (pronErrorCount === 0 && errorTypeCount === 0 && wordCount >= 50 && (richLexis1.length >= 4 || sophCount >= 9)) pron1 += 1.0;
    pron1 -= pronErrorCount * 1.5;

    let flu1 = 2.5;
    if (wordCount >= 55) flu1 = errorTypeCount === 0 && (usedDiscourse.length >= 2 || usedComplex.length >= 2) ? 9.0 : 7.5;
    else if (wordCount >= 42) flu1 = usedDiscourse.length >= 1 || usedComplex.length >= 1 ? 7.0 : 6.0;
    else if (wordCount >= 34) flu1 = usedDiscourse.length >= 1 || usedRelative.length >= 1 ? 6.5 : 5.5;
    else if (wordCount >= 22) flu1 = 4.5;
    else if (wordCount >= 15) flu1 = 3.5;
    if (durationSec >= 12 && wordCount / durationSec < 0.75) flu1 -= 0.5;
    if (errors.some(e => e.key === "repetitive_can")) flu1 -= 0.5;

    let disc1 = isOffTopic ? 2.5 : wordCount >= 22 ? 4.5 : 3.5;
    if (sentenceCount >= 3) disc1 += 0.5;
    if (usedComplex.length >= 1) disc1 += 0.5;
    if (usedRelative.length >= 1) disc1 += 0.5;
    disc1 += Math.min(1.5, usedDiscourse.length * 0.5);
    if (wordCount >= 48 && sentenceCount >= 3) disc1 += 0.5;
    if (wordCount >= 60 && usedDiscourse.length >= 2 && (usedComplex.length >= 1 || usedRelative.length >= 1)) disc1 += 0.5;
    if (isOffTopic) disc1 = Math.min(disc1, 2.5);

    const criterionScores1 = {
      grammar: roundHalf(gram1),
      vocabulary: roundHalf(vocab1),
      pronunciation: roundHalf(pron1),
      fluency: roundHalf(flu1),
      discourse_management: roundHalf(disc1)
    };

    let rawScore =
      (criterionScores1.grammar +
        criterionScores1.vocabulary +
        criterionScores1.pronunciation +
        criterionScores1.fluency +
        criterionScores1.discourse_management) /
      5;

    const hasB2Lexis =
      richLexis1.length >= 3 ||
      (richLexis1.length >= 2 && (usedRelative.length > 0 || usedDiscourse.length > 0)) ||
      (sophCount >= 6 && (usedRelative.length > 0 || usedDiscourse.length > 0 || hasAdvancedGrammar));
    const hasB2Grammar =
      usedRelative.length > 0 ||
      usedDiscourse.length > 0 ||
      (usedComplex.length >= 2 && hasAdvancedGrammar && sophCount >= 6) ||
      (usedComplex.length >= 1 && hasAdvancedGrammar && richLexis1.length >= 3 && (sophCount >= 7 || richLexis1.length >= 5)) ||
      (hasAdvancedGrammar && richLexis1.length >= 6 && wordCount >= 45);
    const c1LexisHits1 = C1_SIGNAL_PHRASES.filter(
      p => !promptTokens.has(p) && hasWholeWordOrPhrase(lower, p)
    );
    const hasC1Profile =
      errorTypeCount === 0 &&
      wordCount >= 52 &&
      c1LexisHits1.length >= 1 &&
      (richLexis1.length >= 4 || (richLexis1.length >= 2 && sophCount >= 8)) &&
      usedRelative.length >= 1 &&
      usedComplex.length >= 1 &&
      usedDiscourse.length >= 2;

    if (isOffTopic || wordCount < 15) {
      rawScore = Math.min(rawScore, 2.5);
    } else if (wordCount < 22) {
      rawScore = Math.min(rawScore, errorTypeCount >= 2 ? 2.5 : 3.5);
    } else if (errorTypeCount >= 3) {
      rawScore = Math.min(rawScore, 3.5);
    } else if (wordCount < 34 || !hasB2Lexis || !hasB2Grammar || matchedDomainCount < 2 || errorTypeCount >= 2) {
      // Khung B1 tối đa 5.5 (bài ngắn 22-27 từ tối đa 4.5)
      rawScore = Math.min(rawScore, wordCount < 28 ? 4.5 : 5.5);
    } else if (hasC1Profile) {
      rawScore = Math.max(rawScore, 9.0);
    } else {
      // Đủ chuẩn vào khung B2 (6.0 - 8.5): 1 lỗi nhỏ không hệ thống vẫn giữ mức B2
      if (errorTypeCount === 0) {
        rawScore = Math.max(rawScore, 6.5);
      } else {
        rawScore = Math.max(6.0, Math.min(rawScore, 7.0));
      }
      if (wordCount < 45 && richLexis1.length < 4 && sophCount < 8) {
        rawScore = Math.min(rawScore, 7.5);
      } else {
        rawScore = Math.min(rawScore, 8.5);
      }
    }

    const finalScore = roundQuarterStep(Math.max(0, Math.min(10, rawScore)));
    const { levelLabel, shortLetter, badgeTone } = scoreToBandInfo(finalScore);
    const scoreRange = scoreToRange(finalScore);
    const scoreRangeText = formatScoreRangeText(scoreRange, true);
    const criterionRanges1 = buildCriterionRanges(criterionScores1);

    const timeNote = durationSec ? ` / ${durationSec} giây` : "";
    const notes = [];
    if (errorTypeCount === 0) {
      notes.push(`Diễn đạt rõ ràng, không phát hiện lỗi ngữ pháp/từ vựng đáng kể (${wordCount} từ${timeNote}).`);
    }

    if (isOffTopic) {
      notes.push("Nội dung chưa bám sát từ khóa câu hỏi; hãy trả lời trực tiếp vào trọng tâm đề bài.");
    } else if (wordCount < 22) {
      notes.push(`Câu trả lời còn ngắn (${wordCount} từ${timeNote}). Hãy thử triển khai 3 câu theo A-R-E (Trả lời + Lý do → Ví dụ → Cảm xúc) để đạt mức B1.`);
    } else if (badgeTone === "below") {
      notes.push(`Bạn đã có ý trả lời (${wordCount} từ${timeNote}), hãy chỉnh ${errorTypeCount} dạng lỗi bên trên để vững vàng ở mức B1.`);
    } else if (badgeTone === "b1" || levelLabel === "Xấp xỉ B1") {
      if (wordCount < 34) {
        notes.push(`Đạt ${levelLabel} (${scoreRangeText} · ${wordCount} từ${timeNote}). Để nâng lên B2, hãy mở rộng nhẹ khoảng 35+ từ, thêm từ nối tự nhiên (Honestly / Actually) và mệnh đề quan hệ (which/who/where).`);
      } else if (errorTypeCount > 0) {
        notes.push(`Đạt ${levelLabel} (${scoreRangeText} · ${wordCount} từ${timeNote}). Chỉnh nhẹ điểm lỗi bên trên và thêm cụm từ tự nhiên B2 sẽ giúp bạn bật lên mức B2.`);
      } else {
        notes.push(`Đạt ${levelLabel} (${scoreRangeText} · ${wordCount} từ${timeNote}). Bạn đã nói đúng ngữ pháp; hãy thêm 1–2 cụm tự nhiên (Honestly / tend to / , which...) để tiến lên B2.`);
      }
    } else if (badgeTone === "c1") {
      notes.push(`Xuất sắc (${levelLabel} · ${scoreRangeText} · ${wordCount} từ${timeNote}): vốn từ rộng, liên kết tự nhiên và cấu trúc câu linh hoạt.`);
    } else if (errorTypeCount > 0) {
      notes.push(`Tốt (${levelLabel} · ${scoreRangeText} · ${wordCount} từ${timeNote}). Bạn đã đạt độ linh hoạt mức B2; khắc phục thêm lỗi nhỏ bên trên sẽ giúp bài nói mượt mà hơn nữa.`);
    } else {
      notes.push(`Rất tốt (${levelLabel} · ${scoreRangeText} · ${wordCount} từ${timeNote}): trả lời tự nhiên, mạch lạc và dùng được cấu trúc/từ vựng nâng cao.`);
    }

    return {
      hasTranscript: true,
      score: finalScore,
      scoreRange,
      scoreRangeText,
      scoreText: scoreRangeText,
      criterionScores: criterionScores1,
      criterionRanges: criterionRanges1,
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
  window.EvaluatorModules.scorePart1 = scorePart1;
})();
