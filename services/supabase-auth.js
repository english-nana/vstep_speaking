// ============================================================================
// SUPABASE AUTH, CLIENT INITIALIZATION, PAGINATION & TIMEOUT FETCH
// ============================================================================

(function () {
  const { isTransientClientError } = window.AppUtils.formatters;
  let cachedClient = null;
  let refreshSessionInFlight = null;

  function getClient() {
    if (cachedClient) return cachedClient;
    const cfg = window.SUPABASE_CONFIG || {};
    const url = String(cfg.url || "").trim().replace(/\/+$/, "");
    const anonKey = String(cfg.anonKey || "").trim();
    if (!url || !anonKey || !window.supabase || typeof window.supabase.createClient !== "function") {
      return null;
    }
    cachedClient = window.supabase.createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
    return cachedClient;
  }

  function getRedirectUrl() {
    return window.location.origin + window.location.pathname;
  }

  async function signInWithGoogle() {
    const client = getClient();
    if (!client) return { error: new Error("Chưa cấu hình Supabase.") };
    return client.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: getRedirectUrl(),
        queryParams: { prompt: "select_account" }
      }
    });
  }

  async function fetchAllRows(buildQueryFn, pageSize) {
    const size = Math.max(100, Math.min(1000, Number(pageSize) || 1000));
    const maxPages = 50;
    const allRows = [];
    for (let page = 0; page < maxPages; page++) {
      const from = page * size;
      const to = from + size - 1;
      let res = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          res = await buildQueryFn().range(from, to);
          if (!res.error || attempt === 1 || !isTransientClientError(res.error)) {
            break;
          }
        } catch (err) {
          res = { data: null, error: err };
          if (attempt === 1 || !isTransientClientError(err)) break;
        }
        await new Promise(r => setTimeout(r, 500));
      }
      const { data, error } = res || { data: null, error: new Error("Query failed") };
      if (error) {
        return { data: allRows, error };
      }
      const chunk = Array.isArray(data) ? data : [];
      for (let i = 0; i < chunk.length; i++) {
        allRows.push(chunk[i]);
      }
      if (chunk.length < size) break;
    }
    return { data: allRows, error: null };
  }

  async function refreshSessionDeduplicated(client) {
    if (refreshSessionInFlight) {
      return refreshSessionInFlight;
    }
    refreshSessionInFlight = (async () => {
      try {
        const { data: refData } = await client.auth.refreshSession();
        return refData && refData.session && refData.session.access_token ? refData.session.access_token : "";
      } catch (_e) {
        return "";
      } finally {
        refreshSessionInFlight = null;
      }
    })();
    return refreshSessionInFlight;
  }

  async function getValidAccessToken(client, forceRefresh) {
    if (!client) return "";
    try {
      if (forceRefresh) {
        const refreshed = await refreshSessionDeduplicated(client);
        if (refreshed) return refreshed;
      }
      const { data: sessionData } = await client.auth.getSession();
      const session = sessionData && sessionData.session ? sessionData.session : null;
      if (!session || !session.access_token) return "";
      const expSec = Number(session.expires_at || 0);
      if (expSec > 0 && expSec * 1000 - Date.now() < 60000) {
        const refreshed = await refreshSessionDeduplicated(client);
        if (refreshed) return refreshed;
      }
      return session.access_token;
    } catch (_e) {
      return "";
    }
  }

  async function fetchWithTimeout(url, init, timeoutMs) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer =
      controller && timeoutMs > 0
        ? setTimeout(() => {
            try {
              controller.abort();
            } catch (_e) {}
          }, timeoutMs)
        : null;
    try {
      return await fetch(url, controller ? { ...init, signal: controller.signal } : init);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  window.AppServices = window.AppServices || {};
  window.AppServices.auth = {
    getClient,
    getRedirectUrl,
    signInWithGoogle,
    fetchAllRows,
    getValidAccessToken,
    fetchWithTimeout
  };
})();
