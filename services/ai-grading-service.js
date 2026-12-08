// ============================================================================
// AI SPEAKING GRADING EDGE FUNCTION SERVICE (6-HOUR RELEASE & RETRY QUEUE)
// ============================================================================

(function () {
  const { getClient, getValidAccessToken, fetchWithTimeout } = window.AppServices.auth;

  async function invokeEdgeFunction(payload, timeoutMs, fallbackErrMsg) {
    const client = getClient();
    const cfg = window.SUPABASE_CONFIG || {};
    const baseUrl = String(cfg.url || "").trim().replace(/\/+$/, "");
    const anonKey = String(cfg.anonKey || "").trim();
    if (!client || !baseUrl || !anonKey) {
      return { ok: false, httpStatus: 0, error: "Chưa kết nối Supabase." };
    }
    const endpoint = `${baseUrl}/functions/v1/grade-speaking`;

    for (let authTry = 0; authTry < 2; authTry++) {
      try {
        const accessToken = await getValidAccessToken(client, authTry > 0);
        if (!accessToken) {
          return { ok: false, httpStatus: 401, error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại." };
        }

        const res = await fetchWithTimeout(
          endpoint,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "apikey": anonKey,
              "Authorization": `Bearer ${accessToken}`
            },
            body: JSON.stringify(payload)
          },
          timeoutMs
        );

        if (res.status === 401 && authTry === 0) {
          continue;
        }

        const rawText = await res.text().catch(() => "");
        let parsed = null;
        try {
          parsed = rawText ? JSON.parse(rawText) : null;
        } catch (_e) {}

        if (!res.ok || !parsed || parsed.ok !== true) {
          const detail =
            (parsed && (parsed.error || parsed.message || parsed.msg)) ||
            (rawText ? rawText.slice(0, 220) : `HTTP ${res.status}`);
          return {
            ok: false,
            httpStatus: res.status,
            error: `[HTTP ${res.status}] ${detail}`
          };
        }
        return parsed;
      } catch (err) {
        if (err && err.name === "AbortError") {
          return {
            ok: false,
            httpStatus: 0,
            isTimeout: true,
            error: "Kết nối tới hệ thống chấm bài bị quá thời gian chờ."
          };
        }
        return {
          ok: false,
          httpStatus: 0,
          isTimeout: false,
          error: err && err.message ? err.message : fallbackErrMsg
        };
      }
    }
    return { ok: false, httpStatus: 401, error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại." };
  }

  async function invokeGradeSpeaking(attemptId, options) {
    if (!attemptId) {
      return { ok: false, error: "Chưa kết nối Supabase." };
    }
    const opts = options || {};
    return invokeEdgeFunction(
      {
        attempt_id: attemptId,
        prompt_text: opts.promptText || "",
        topic_title: opts.topicTitle || "",
        target_level: opts.targetLevel || "B1",
        force_teacher: Boolean(opts.forceTeacher),
        release_now: Boolean(opts.releaseNow)
      },
      130000,
      "Lỗi kết nối hệ thống chấm bài."
    );
  }

  async function invokeProcessSpeakingQueue(batchSize) {
    return invokeEdgeFunction(
      {
        mode: "process_queue",
        batch_size: batchSize || 6
      },
      135000,
      "Lỗi chạy hàng đợi chấm bài."
    );
  }

  window.AppServices = window.AppServices || {};
  window.AppServices.aiGrading = {
    invokeGradeSpeaking,
    invokeProcessSpeakingQueue
  };
})();
