// ============================================================================
// SUPABASE RECORDING STORAGE SERVICE (UPLOAD, DELETE & SIGNED URL CACHE)
// ============================================================================

(function () {
  const { pickAudioExtension, promiseWithTimeout } = window.AppUtils.formatters;
  const { getClient, getValidAccessToken } = window.AppServices.auth;

  const AUDIO_BUCKET = "speaking-recordings";
  const SIGNED_URL_TTL_SEC = 7200;
  const SIGNED_URL_CACHE_MS = 90 * 60 * 1000;
  const SIGNED_URL_MAX_ENTRIES = 1000;
  const UPLOAD_TIMEOUT_MS = 30000;

  const signedUrlCache = new Map();
  const inFlightSignedUrls = new Map();

  async function uploadRecording(userId, questionId, takeId, blob) {
    const client = getClient();
    if (!client || !blob) return { path: "", error: null };
    const rawMime = String(blob.type || "audio/webm");
    const cleanMimeType = rawMime.split(";")[0].trim() || "audio/webm";
    const path = `${userId}/${questionId}/${takeId}.${pickAudioExtension(cleanMimeType)}`;
    const maxAttempts = 3;
    const baseDelays = [500, 1500];
    let lastError = null;
    let refreshedAuth = false;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        const { error } = await promiseWithTimeout(
          client.storage.from(AUDIO_BUCKET).upload(path, blob, {
            contentType: cleanMimeType,
            upsert: true
          }),
          UPLOAD_TIMEOUT_MS,
          "Audio upload"
        );
        if (!error) {
          return { path, error: null };
        }
        lastError = error;
        const statusCode = Number(error.statusCode || error.status || 0);
        if (statusCode === 401 && !refreshedAuth) {
          refreshedAuth = true;
          await getValidAccessToken(client, true);
          continue;
        }
        // Không retry các lỗi phân quyền / payload không hợp lệ (4xx trừ 408/429)
        if (statusCode >= 400 && statusCode < 500 && statusCode !== 408 && statusCode !== 429) {
          break;
        }
      } catch (err) {
        lastError = err;
      }
      if (attempt < maxAttempts - 1) {
        const jitter = Math.floor(Math.random() * 350);
        await new Promise(r => setTimeout(r, (baseDelays[attempt] || 1500) + jitter));
      }
    }
    return { path: "", error: lastError };
  }

  async function deleteRecording(audioPath) {
    const client = getClient();
    if (!client || !audioPath) return;
    signedUrlCache.delete(audioPath);
    try {
      await client.storage.from(AUDIO_BUCKET).remove([audioPath]);
    } catch (_e) {}
  }

  async function deleteRecordings(audioPaths) {
    const client = getClient();
    if (!client || !Array.isArray(audioPaths)) return;
    const unique = Array.from(new Set(audioPaths.filter(Boolean)));
    unique.forEach(p => signedUrlCache.delete(p));
    const BATCH = 100;
    for (let i = 0; i < unique.length; i += BATCH) {
      try {
        await client.storage.from(AUDIO_BUCKET).remove(unique.slice(i, i + BATCH));
      } catch (_e) {}
    }
  }

  function invalidateSignedAudioUrl(audioPath) {
    if (audioPath) signedUrlCache.delete(audioPath);
  }

  function clearSignedAudioUrlCache() {
    signedUrlCache.clear();
  }

  function pruneSignedUrlCache(nowMs) {
    if (signedUrlCache.size > 300) {
      for (const [k, v] of signedUrlCache.entries()) {
        if (!v || v.expiresAt <= nowMs) {
          signedUrlCache.delete(k);
        }
      }
    }
    while (signedUrlCache.size > SIGNED_URL_MAX_ENTRIES) {
      const oldestKey = signedUrlCache.keys().next().value;
      if (oldestKey === undefined) break;
      signedUrlCache.delete(oldestKey);
    }
  }

  async function getSignedAudioUrls(paths) {
    const client = getClient();
    const map = {};
    if (!client || !Array.isArray(paths)) return map;
    const uniquePaths = Array.from(new Set(paths.filter(Boolean)));
    if (uniquePaths.length === 0) return map;

    const nowMs = Date.now();
    pruneSignedUrlCache(nowMs);

    const pendingJoin = [];
    const missingPaths = [];
    for (let i = 0; i < uniquePaths.length; i++) {
      const p = uniquePaths[i];
      const cached = signedUrlCache.get(p);
      if (cached && cached.expiresAt > nowMs) {
        map[p] = cached.url;
      } else {
        signedUrlCache.delete(p);
        const inflight = inFlightSignedUrls.get(p);
        if (inflight) {
          pendingJoin.push(
            inflight.then(u => {
              if (u) map[p] = u;
            })
          );
        } else {
          missingPaths.push(p);
        }
      }
    }

    if (missingPaths.length > 0) {
      const BATCH = 50;
      const batches = [];
      for (let i = 0; i < missingPaths.length; i += BATCH) {
        batches.push(missingPaths.slice(i, i + BATCH));
      }

      const resolvers = {};
      missingPaths.forEach(p => {
        let resolveFn = null;
        const prom = new Promise(resolve => {
          resolveFn = resolve;
        });
        resolvers[p] = resolveFn;
        inFlightSignedUrls.set(p, prom);
      });

      let nextIdx = 0;
      const workers = Array.from({ length: Math.min(3, batches.length) }, async () => {
        while (nextIdx < batches.length) {
          const chunk = batches[nextIdx++];
          const resolvedChunk = {};
          try {
            const { data, error } = await client.storage
              .from(AUDIO_BUCKET)
              .createSignedUrls(chunk, SIGNED_URL_TTL_SEC);
            if (!error && Array.isArray(data)) {
              const expAt = Date.now() + SIGNED_URL_CACHE_MS;
              data.forEach(item => {
                if (item && item.path && item.signedUrl) {
                  map[item.path] = item.signedUrl;
                  resolvedChunk[item.path] = item.signedUrl;
                  signedUrlCache.set(item.path, { url: item.signedUrl, expiresAt: expAt });
                }
              });
            }
          } catch (_e) {}
          chunk.forEach(p => {
            inFlightSignedUrls.delete(p);
            if (resolvers[p]) {
              resolvers[p](resolvedChunk[p] || "");
              delete resolvers[p];
            }
          });
        }
      });
      await Promise.all(workers);
      pruneSignedUrlCache(Date.now());
    }

    if (pendingJoin.length > 0) {
      await Promise.all(pendingJoin);
    }
    return map;
  }

  window.AppServices = window.AppServices || {};
  window.AppServices.storage = {
    uploadRecording,
    deleteRecording,
    deleteRecordings,
    invalidateSignedAudioUrl,
    clearSignedAudioUrlCache,
    getSignedAudioUrls
  };
})();
