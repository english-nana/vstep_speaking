// ============================================================================
// SHARED VSTEP SCORE, BAND & RANGE UTILITIES (SINGLE SOURCE OF TRUTH)
// ============================================================================

(function () {
  function roundQuarterStep(score) {
    const n = Number(score);
    if (!Number.isFinite(n)) return null;
    const clamped = Math.max(0, Math.min(10, n));
    return Math.round(clamped * 4) / 4;
  }

  function roundHalfStep(score) {
    const n = Number(score);
    if (!Number.isFinite(n)) return null;
    const clamped = Math.max(0, Math.min(10, n));
    return Math.round(clamped * 2) / 2;
  }

  function scoreToBandLabel(score) {
    const r = roundQuarterStep(score);
    if (r === null) return "";
    if (r >= 9.0) return "Đạt C1";
    if (r >= 8.75) return "Xấp xỉ C1";
    if (r >= 6.0) return "Đạt B2";
    if (r >= 5.75) return "Xấp xỉ B2";
    if (r >= 4.0) return "Đạt B1";
    if (r >= 3.75) return "Xấp xỉ B1";
    return "Chưa đạt B1";
  }

  function scoreToShortLetter(score) {
    const r = roundQuarterStep(score);
    if (r === null) return "";
    if (r >= 9.0) return "C1";
    if (r >= 8.75) return "~C1";
    if (r >= 6.0) return "B2";
    if (r >= 5.75) return "~B2";
    if (r >= 4.0) return "B1";
    if (r >= 3.75) return "~B1";
    return "<B1";
  }

  function scoreToRange(score) {
    const r = roundQuarterStep(score);
    if (r === null) return null;
    if (r >= 9.5) return { min: 9.5, max: 10.0 };
    if (r >= 9.0) return { min: 9.0, max: 9.5 };
    if (r >= 8.75) return { min: 8.5, max: 9.0 };
    if (r >= 8.0) return { min: 8.0, max: 8.5 };
    if (r >= 7.5) return { min: 7.5, max: 8.0 };
    if (r >= 7.0) return { min: 7.0, max: 7.5 };
    if (r >= 6.5) return { min: 6.5, max: 7.0 };
    if (r >= 6.0) return { min: 6.0, max: 6.5 };
    if (r >= 5.75) return { min: 5.5, max: 6.0 };
    if (r >= 5.0) return { min: 5.0, max: 5.5 };
    if (r >= 4.5) return { min: 4.5, max: 5.0 };
    if (r >= 4.0) return { min: 4.0, max: 4.5 };
    if (r >= 3.75) return { min: 3.5, max: 4.0 };
    if (r >= 3.0) return { min: 3.0, max: 3.5 };
    if (r >= 2.5) return { min: 2.5, max: 3.0 };
    if (r >= 2.0) return { min: 2.0, max: 2.5 };
    if (r >= 1.5) return { min: 1.5, max: 2.0 };
    if (r >= 1.0) return { min: 1.0, max: 1.5 };
    if (r >= 0.5) return { min: 0.5, max: 1.0 };
    return { min: 0.0, max: 0.5 };
  }

  function bandLabelToFallbackRange(bandLabel) {
    const lower = String(bandLabel || "").toLowerCase();
    if (!lower) return null;
    if (lower.includes("xấp xỉ c1")) return { min: 8.5, max: 9.0 };
    if (lower.includes("c1")) return { min: 9.0, max: 10.0 };
    if (lower.includes("xấp xỉ b2")) return { min: 5.5, max: 6.0 };
    if (lower.includes("b2")) return { min: 6.0, max: 8.5 };
    if (lower.includes("chưa đạt")) return { min: 0.0, max: 3.5 };
    if (lower.includes("xấp xỉ b1")) return { min: 3.5, max: 4.0 };
    if (lower.includes("b1")) return { min: 4.0, max: 5.5 };
    return null;
  }

  function normalizeScoreRange(rawRange, fallbackScore, fallbackBand) {
    if (rawRange && typeof rawRange === "object" && !Array.isArray(rawRange)) {
      const a = Number(rawRange.min);
      const b = Number(rawRange.max);
      if (Number.isFinite(a) && Number.isFinite(b)) {
        const low = roundHalfStep(Math.min(a, b));
        const high = roundHalfStep(Math.max(a, b));
        if (low !== null && high !== null) {
          if (high > low) return { min: low, max: high };
          return scoreToRange(low);
        }
      }
    }
    if (typeof rawRange === "string") {
      const m = rawRange.match(/(\d+(?:[.,]\d+)?)\s*[-–—]\s*(\d+(?:[.,]\d+)?)/);
      if (m) {
        const a = Number(m[1].replace(",", "."));
        const b = Number(m[2].replace(",", "."));
        if (Number.isFinite(a) && Number.isFinite(b)) {
          const low = roundHalfStep(Math.min(a, b));
          const high = roundHalfStep(Math.max(a, b));
          if (low !== null && high !== null) {
            if (high > low) return { min: low, max: high };
            return scoreToRange(low);
          }
        }
      }
    }
    if (fallbackScore !== null && fallbackScore !== undefined && fallbackScore !== "") {
      const fromScore = scoreToRange(fallbackScore);
      if (fromScore) return fromScore;
    }
    if (fallbackBand) {
      return bandLabelToFallbackRange(fallbackBand);
    }
    return null;
  }

  function formatScoreRangeText(rangeObj, withScale) {
    if (!rangeObj || !Number.isFinite(Number(rangeObj.min)) || !Number.isFinite(Number(rangeObj.max))) return "";
    const low = Number(rangeObj.min).toFixed(1);
    const high = Number(rangeObj.max).toFixed(1);
    return withScale === false ? `${low} – ${high}` : `${low} – ${high}/10`;
  }

  function stripNumericScores(text) {
    return String(text || "")
      // Chỉ loại bỏ con số điểm tuyệt đối đơn lẻ (ví dụ 6.75/10, 7.0 điểm), giữ nguyên khoảng điểm như 6.5–7.0/10
      .replace(/(^|[^\d.,\-–—\s])\s*\(?\s*\b\d+(?:[.,]\d+)?\s*\/\s*10\s*\)?/gi, "$1")
      .replace(/\(\s*\d+(?:[.,]\d+)?\s*(?:điểm|đ|pts?)\s*\)/gi, "")
      .replace(/\b(?:band|mức điểm|số điểm)\s*\d+(?:[.,]\d+)?(?![\s]*[-–—][\s]*\d)\b/gi, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function formatCleanBandLabel(rawBand, rawAssess, rawScore) {
    if (rawScore !== null && rawScore !== undefined && rawScore !== "") {
      const fromScore = scoreToBandLabel(rawScore);
      if (fromScore) return fromScore;
    }
    const cleaned = stripNumericScores(rawBand);
    const combined = `${cleaned} ${rawAssess || ""}`.toLowerCase();
    if (/xấp xỉ\s*c1|gần\s*(đạt\s*)?(mức\s*)?c1/.test(combined)) return "Xấp xỉ C1";
    if (/đạt\s*(mức\s*)?c1|\bc1\b/.test(combined)) return "Đạt C1";
    if (/xấp xỉ\s*b2|gần\s*(đạt\s*)?(mức\s*)?b2|b1\+/.test(combined)) return "Xấp xỉ B2";
    if (/đạt\s*(mức\s*)?b2|\bb2\b/.test(combined)) return "Đạt B2";
    if (/chưa\s*đạt\s*(mức\s*)?b1|dưới\s*b1|\ba1\b|\ba2\b/.test(combined)) return "Chưa đạt B1";
    if (/xấp xỉ\s*b1|gần\s*(đạt\s*)?(mức\s*)?b1/.test(combined)) return "Xấp xỉ B1";
    if (/đạt\s*(mức\s*)?b1|\bb1\b/.test(combined)) return "Đạt B1";
    return cleaned || "";
  }

  function extractReviewGradeInfo(reviewJson) {
    if (!reviewJson || typeof reviewJson !== "object") {
      return { band: "", shortLetter: "", range: null, rangeText: "", rangeShort: "", combinedText: "", hasGrade: false };
    }
    const rawScore =
      reviewJson.internal_score !== null &&
      reviewJson.internal_score !== undefined &&
      reviewJson.internal_score !== ""
        ? roundQuarterStep(reviewJson.internal_score)
        : null;
    const explicitRange = normalizeScoreRange(reviewJson.score_range, null, "");
    const effectiveScore =
      rawScore !== null
        ? rawScore
        : explicitRange
          ? roundQuarterStep((explicitRange.min + explicitRange.max) / 2)
          : null;
    const band = formatCleanBandLabel(reviewJson.estimated_band, reviewJson.level_assessment, effectiveScore);
    const range = normalizeScoreRange(reviewJson.score_range, effectiveScore, band);
    const rangeText = formatScoreRangeText(range, true);
    const rangeShort = formatScoreRangeText(range, false);
    const shortLetter =
      effectiveScore !== null
        ? scoreToShortLetter(effectiveScore)
        : range
          ? scoreToShortLetter((range.min + range.max) / 2)
          : "";
    const combinedText = band && rangeText ? `${band} (${rangeText})` : band || rangeText || "";
    return {
      band,
      shortLetter,
      range,
      rangeText,
      rangeShort,
      combinedText,
      hasGrade: Boolean(band || rangeText)
    };
  }

  // Tất cả các lớp (kể cả C1) đều hiển thị đầy đủ điểm chữ & khoảng điểm số
  function isCorrectionOnlyClass(_className) {
    return false;
  }

  function getBandToneClass(bandLabel) {
    const lower = String(bandLabel || "").toLowerCase();
    if (lower.includes("chưa đạt") || lower.includes("<b1")) return "band-below";
    if (lower.includes("xấp xỉ") || lower.startsWith("~")) return "band-approx";
    if (lower.includes("c1")) return "band-achieved band-c1";
    if (lower.includes("b2")) return "band-achieved band-b2";
    return "band-achieved band-b1";
  }

  window.AppUtils = window.AppUtils || {};
  window.AppUtils.score = {
    roundQuarterStep,
    roundHalfStep,
    scoreToBandLabel,
    scoreToShortLetter,
    scoreToRange,
    bandLabelToFallbackRange,
    normalizeScoreRange,
    formatScoreRangeText,
    stripNumericScores,
    formatCleanBandLabel,
    extractReviewGradeInfo,
    isCorrectionOnlyClass,
    getBandToneClass
  };
})();
