// ============================================================================
// TEACHER PORTAL — AUDIO PLAYBACK RECOVERY & BLOB LIFECYCLE
// ============================================================================

(function () {
  const TP = window.TeacherPortal;
  const { CLOUD, escapeHtml, tState, activeAudioBlobUrls } = TP;
  const {
    detectAudioContainerAndOffset,
    audioBufferToWavBlob,
    repairInterleavedWebmBytes,
    buildForceDownloadUrl
  } = window.AppUtils.audio;

  function revokeTeacherAudioBlobUrls() {
    activeAudioBlobUrls.forEach(u => {
      try {
        URL.revokeObjectURL(u);
      } catch (_e) {}
    });
    activeAudioBlobUrls.clear();
  }

  function bindTeacherAudioPlayers() {
    document.querySelectorAll("audio.student-audio-player").forEach(audioEl => {
      const wrap = audioEl.closest(".teacher-audio-wrap");
      const noteEl = wrap ? wrap.querySelector(".audio-diag-note") : null;
      let rawUrl = audioEl.getAttribute("data-audio-url") || "";
      const rawPath = audioEl.getAttribute("data-audio-path") || "";
      const baseName = rawPath ? rawPath.split("/").pop() : "recording.webm";
      let downloadHref = buildForceDownloadUrl(rawUrl, baseName);

      const handleAudioFailure = async () => {
        if (!rawUrl || audioEl.dataset.recovering === "1") return;
        const alreadyTriedBlob = audioEl.dataset.blobTried === "1";

        if (!alreadyTriedBlob) {
          audioEl.dataset.recovering = "1";
          audioEl.dataset.blobTried = "1";
          try {
            let res = await fetch(rawUrl);
            if (!res.ok && (res.status === 400 || res.status === 403) && rawPath && audioEl.dataset.urlRefreshed !== "1") {
              audioEl.dataset.urlRefreshed = "1";
              if (typeof CLOUD.invalidateSignedAudioUrl === "function") {
                CLOUD.invalidateSignedAudioUrl(rawPath);
              }
              const freshMap = await CLOUD.getSignedAudioUrls([rawPath]);
              if (freshMap && freshMap[rawPath]) {
                rawUrl = freshMap[rawPath];
                downloadHref = buildForceDownloadUrl(rawUrl, baseName);
                audioEl.setAttribute("data-audio-url", rawUrl);
                const subItem = tState.submissions.find(s => s.audioPath === rawPath);
                if (subItem) subItem.audioUrl = rawUrl;
                res = await fetch(rawUrl);
              }
            }
            if (!res.ok) {
              audioEl.dataset.recovering = "0";
              if (noteEl) {
                noteEl.style.display = "block";
                noteEl.innerHTML = `⚠️ Không tải được file ghi âm (HTTP ${res.status}). Thử bấm <strong>Làm mới</strong> ở góc trên.`;
              }
              return;
            }
            const serverType = (res.headers.get("content-type") || "").split(";")[0].trim();
            const buf = await res.arrayBuffer();
            const sizeKb = (buf.byteLength / 1024).toFixed(1);
            const fullBytes = new Uint8Array(buf);
            const headHex = Array.from(fullBytes.slice(0, 12))
              .map(b => b.toString(16).padStart(2, "0"))
              .join(" ");
            const detected = detectAudioContainerAndOffset(fullBytes);
            const detectedMime = detected.mime;
            let cleanBuf = detected.offset > 0 ? buf.slice(detected.offset) : buf;
            if (detectedMime === "audio/webm") {
              const deinterleaved = repairInterleavedWebmBytes(fullBytes, detected.offset);
              if (deinterleaved && deinterleaved.byteLength >= 400) {
                cleanBuf = deinterleaved.buffer;
              }
            }
            audioEl.dataset.diagInfo = `${sizeKb} KB · ${detectedMime || serverType || "không rõ"}${detected.offset > 0 ? ` · đã tách luồng sạch` : ""} · hex: ${headHex}`;

            if (cleanBuf.byteLength >= 400 && detectedMime) {
              const blobUrl = URL.createObjectURL(new Blob([cleanBuf], { type: detectedMime }));
              activeAudioBlobUrls.add(blobUrl);
              audioEl.dataset.recovering = "0";
              audioEl.src = blobUrl;
              audioEl.load();
              return;
            }

            // Thử giải mã trực tiếp bằng Web Audio API rồi chuyển sang WAV
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx && cleanBuf.byteLength >= 400) {
              let ctx = null;
              try {
                ctx = new AudioCtx();
                const decoded = await ctx.decodeAudioData(cleanBuf.slice(0));
                if (decoded && decoded.duration > 0) {
                  const wavUrl = URL.createObjectURL(audioBufferToWavBlob(decoded));
                  activeAudioBlobUrls.add(wavUrl);
                  audioEl.dataset.recovering = "0";
                  audioEl.src = wavUrl;
                  audioEl.load();
                  return;
                }
              } catch (_decodeErr) {
              } finally {
                if (ctx && typeof ctx.close === "function") {
                  await ctx.close().catch(() => {});
                }
              }
            }

            audioEl.dataset.recovering = "0";
            if (noteEl) {
              noteEl.style.display = "block";
              noteEl.innerHTML = `⚠️ File ghi âm từ máy học viên bị lỗi cấu trúc (${escapeHtml(audioEl.dataset.diagInfo)}${baseName ? ` · ${escapeHtml(baseName)}` : ""}) nên trình duyệt không phát được. <a href="${escapeHtml(downloadHref)}" download="${escapeHtml(baseName)}" style="color:#1D4ED8;font-weight:700;text-decoration:underline;margin-left:4px;">Tải file về máy</a>`;
            }
          } catch (err) {
            audioEl.dataset.recovering = "0";
            if (noteEl) {
              noteEl.style.display = "block";
              noteEl.innerHTML = `⚠️ Không mở được file ghi âm trên trình duyệt này. <a href="${escapeHtml(downloadHref)}" download="${escapeHtml(baseName)}" style="color:#1D4ED8;font-weight:700;text-decoration:underline;margin-left:4px;">Tải file về máy</a>`;
            }
          }
          return;
        }

        if (noteEl) {
          const info = audioEl.dataset.diagInfo ? ` (${escapeHtml(audioEl.dataset.diagInfo)})` : "";
          noteEl.style.display = "block";
          noteEl.innerHTML = `⚠️ File ghi âm bị lỗi dữ liệu âm thanh${info}. <a href="${escapeHtml(downloadHref)}" download="${escapeHtml(baseName)}" style="color:#1D4ED8;font-weight:700;text-decoration:underline;margin-left:4px;">Tải file về máy</a>`;
        }
      };

      audioEl.addEventListener("error", handleAudioFailure);
      audioEl.addEventListener("loadedmetadata", () => {
        if (noteEl) noteEl.style.display = "none";
        const expectedSec = Number(audioEl.getAttribute("data-expected-sec")) || 0;
        if (
          audioEl.dataset.blobTried !== "1" &&
          /\.webm(\?|$)/i.test(rawPath || rawUrl) &&
          expectedSec > 0 &&
          Number.isFinite(audioEl.duration) &&
          audioEl.duration > expectedSec * 3 + 30
        ) {
          handleAudioFailure();
        }
      });
      if (audioEl.error) {
        handleAudioFailure();
      }
    });
  }

  TP.revokeTeacherAudioBlobUrls = revokeTeacherAudioBlobUrls;
  TP.bindTeacherAudioPlayers = bindTeacherAudioPlayers;
})();
