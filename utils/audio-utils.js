// ============================================================================
// SHARED AUDIO UTILITIES (MIME, VALIDATION, CONTAINER DETECTION, WAV & WEBM REPAIR)
// ============================================================================

(function () {
  function pickSupportedAudioMimeType() {
    if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") {
      return "";
    }
    const candidates = [
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/mp4;codecs=mp4a.40.2",
      "audio/mp4",
      "audio/ogg;codecs=opus"
    ];
    for (let i = 0; i < candidates.length; i++) {
      try {
        if (MediaRecorder.isTypeSupported(candidates[i])) return candidates[i];
      } catch (_e) {}
    }
    return "";
  }

  function formatMicErrorMessage(err) {
    const name = String((err && err.name) || "");
    if (name === "NotAllowedError" || name === "PermissionDeniedError") {
      return "Bạn chưa cấp quyền Micro cho trang web. Hãy bấm biểu tượng ổ khóa trên thanh địa chỉ → Cho phép Micro rồi tải lại trang và ghi âm lại nhé.";
    }
    if (name === "NotFoundError" || name === "DevicesNotFoundError") {
      return "Không tìm thấy Micro trên thiết bị của bạn. Hãy kiểm tra lại tai nghe/micro rồi thử lại.";
    }
    if (name === "NotReadableError" || name === "TrackStartError") {
      return "Micro đang bị ứng dụng khác chiếm dụng. Hãy đóng các ứng dụng gọi điện/ghi âm khác rồi thử lại.";
    }
    return "Không thể bật ghi âm Micro trên trình duyệt này (thường gặp khi mở link trực tiếp trong Zalo/Facebook). Hãy mở bằng Chrome hoặc Safari và cấp quyền Micro nhé.";
  }

  function detectValidAudioBlobMime(u8) {
    if (!u8 || u8.length < 12) return "";
    if (u8[0] === 0x1a && u8[1] === 0x45 && u8[2] === 0xdf && u8[3] === 0xa3) return "audio/webm";
    const box4 = String.fromCharCode(u8[4], u8[5], u8[6], u8[7]);
    if (
      box4 === "ftyp" ||
      box4 === "styp" ||
      box4 === "moof" ||
      box4 === "moov" ||
      box4 === "mdat" ||
      box4 === "wide" ||
      box4 === "free"
    ) {
      return "audio/mp4";
    }
    if (u8[0] === 0x4f && u8[1] === 0x67 && u8[2] === 0x67 && u8[3] === 0x53) return "audio/ogg";
    if (u8[0] === 0x52 && u8[1] === 0x49 && u8[2] === 0x46 && u8[3] === 0x46) return "audio/wav";
    if (u8[0] === 0x66 && u8[1] === 0x4c && u8[2] === 0x61 && u8[3] === 0x43) return "audio/flac";
    if ((u8[0] === 0x49 && u8[1] === 0x44 && u8[2] === 0x33) || (u8[0] === 0xff && (u8[1] & 0xe0) === 0xe0)) {
      return "audio/mpeg";
    }
    return "";
  }

  async function validateRecordedAudioBlob(blob) {
    if (!blob || blob.size < 400) {
      return {
        ok: false,
        reason:
          "Bản ghi âm quá nhỏ hoặc không thu được dữ liệu từ Micro. Hãy kiểm tra quyền Micro (hoặc mở bằng Chrome/Safari) và ghi âm lại nhé!"
      };
    }
    if (blob.size > 14 * 1024 * 1024) {
      return {
        ok: false,
        reason:
          "Tệp ghi âm vượt quá dung lượng cho phép (14 MB). Bạn hãy ghi âm ngắn gọn hơn và thử lại nhé!"
      };
    }

    let finalBlob = blob;
    try {
      const ab = await blob.arrayBuffer();
      const head = new Uint8Array(ab, 0, Math.min(16, ab.byteLength));
      const detectedMime = detectValidAudioBlobMime(head);
      if (!detectedMime) {
        return {
          ok: false,
          reason:
            "Tệp ghi âm vừa tạo bị lỗi cấu trúc trên trình duyệt này. Bạn hãy bấm ghi âm lại (khuyên dùng Chrome hoặc Safari bản mới nhất) nhé!"
        };
      }
      if (!blob.type || blob.type.split(";")[0].trim() !== detectedMime) {
        finalBlob = new Blob([ab], { type: detectedMime });
      }
    } catch (_e) {}

    // Kiểm tra khả năng phát thực tế ngay trên trình duyệt bằng thẻ <audio> tạm
    const testUrl = URL.createObjectURL(finalBlob);
    const canPlay = await new Promise(resolve => {
      const probe = document.createElement("audio");
      let settled = false;
      const done = ok => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        probe.onloadedmetadata = null;
        probe.oncanplay = null;
        probe.onerror = null;
        try {
          probe.removeAttribute("src");
          probe.load();
        } catch (_e) {}
        resolve(ok);
      };
      const timer = setTimeout(() => done(true), 1600);
      probe.preload = "metadata";
      probe.onloadedmetadata = () => done(true);
      probe.oncanplay = () => done(true);
      probe.onerror = () => done(false);
      probe.src = testUrl;
    });

    if (!canPlay) {
      try {
        URL.revokeObjectURL(testUrl);
      } catch (_e) {}
      return {
        ok: false,
        reason:
          "Tệp ghi âm vừa tạo không thể phát lại trên trình duyệt. Hãy kiểm tra lại Micro/tai nghe và ghi âm lại nhé!"
      };
    }

    return { ok: true, blob: finalBlob, previewUrl: testUrl };
  }

  function detectAudioContainerAndOffset(u8) {
    if (!u8 || u8.length < 12) return { mime: "", offset: 0 };
    const headMime = detectValidAudioBlobMime(u8);
    if (headMime) return { mime: headMime, offset: 0 };

    // Phục hồi các bản ghi cũ bị dính chunk rác của bản ghi trước ở đầu file:
    // quét tìm chữ ký EBML (1A 45 DF A3 - WebM) hoặc ftyp (MP4) để cắt bỏ phần rác đầu file.
    const scanMax = Math.min(u8.length - 8, 262144);
    for (let i = 1; i <= scanMax; i++) {
      if (u8[i] === 0x1a && u8[i + 1] === 0x45 && u8[i + 2] === 0xdf && u8[i + 3] === 0xa3) {
        return { mime: "audio/webm", offset: i };
      }
    }
    for (let i = 4; i <= scanMax; i++) {
      if (
        u8[i] === 0x66 &&
        u8[i + 1] === 0x74 &&
        u8[i + 2] === 0x79 &&
        u8[i + 3] === 0x70 &&
        u8[i - 4] === 0x00 &&
        u8[i - 3] === 0x00
      ) {
        return { mime: "audio/mp4", offset: i - 4 };
      }
    }
    return { mime: "", offset: 0 };
  }

  function audioBufferToWavBlob(audioBuffer) {
    const numCh = Math.min(audioBuffer.numberOfChannels || 1, 2);
    const sampleRate = audioBuffer.sampleRate || 44100;
    const length = audioBuffer.length;
    const bytesPerSample = 2;
    const blockAlign = numCh * bytesPerSample;
    const dataSize = length * blockAlign;
    const ab = new ArrayBuffer(44 + dataSize);
    const view = new DataView(ab);
    const writeStr = (off, s) => {
      for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
    };
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numCh, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, dataSize, true);
    let offset = 44;
    const channels = [];
    for (let c = 0; c < numCh; c++) channels.push(audioBuffer.getChannelData(c));
    for (let i = 0; i < length; i++) {
      for (let c = 0; c < numCh; c++) {
        const s = Math.max(-1, Math.min(1, channels[c][i]));
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        offset += 2;
      }
    }
    return new Blob([ab], { type: "audio/wav" });
  }

  function repairInterleavedWebmBytes(u8, ebmlOff) {
    if (!u8 || ebmlOff < 0 || ebmlOff >= u8.length - 16) return null;
    const clusterOffsets = [];
    for (let i = ebmlOff; i <= u8.length - 12; i++) {
      if (u8[i] === 0x1f && u8[i + 1] === 0x43 && u8[i + 2] === 0xb6 && u8[i + 3] === 0x75) {
        clusterOffsets.push(i);
      }
    }
    if (clusterOffsets.length < 2) {
      return ebmlOff > 0 ? u8.slice(ebmlOff) : null;
    }

    const parseCluster = (start, end) => {
      let p = start + 4;
      const sb = u8[p];
      let sLen = 1;
      for (let bit = 0x80; bit > 0 && !(sb & bit); bit >>= 1) sLen++;
      p += sLen;
      if (p >= end || u8[p] !== 0xe7) return null;
      const tcLen = u8[p + 1] & 0x7f;
      if (tcLen === 0 || tcLen > 6 || p + 2 + tcLen > end) return null;
      let tc = 0;
      for (let k = 0; k < tcLen; k++) tc = tc * 256 + u8[p + 2 + k];
      const headerEnd = p + 2 + tcLen;
      const headerBytes = u8.slice(start, headerEnd);
      const blocks = [];
      let q = headerEnd;
      while (q < end) {
        if (u8[q] !== 0xa3) break;
        const b0 = u8[q + 1];
        let vLen = 1;
        let bSize = 0;
        if (b0 & 0x80) {
          vLen = 1;
          bSize = b0 & 0x7f;
        } else if (b0 & 0x40) {
          vLen = 2;
          bSize = ((b0 & 0x3f) << 8) | u8[q + 2];
        } else if (b0 & 0x20) {
          vLen = 3;
          bSize = ((b0 & 0x1f) << 16) | (u8[q + 2] << 8) | u8[q + 3];
        } else {
          break;
        }
        const dataStart = q + 1 + vLen;
        const blockEnd = dataStart + bSize;
        if (blockEnd > end || bSize < 4) break;
        const relTcRaw = (u8[dataStart + 1] << 8) | u8[dataStart + 2];
        const relTc = relTcRaw >= 0x8000 ? relTcRaw - 0x10000 : relTcRaw;
        blocks.push({ relTc, bytes: u8.slice(q, blockEnd) });
        q = blockEnd;
      }
      const lastRel = blocks.length > 0 ? Math.max(0, blocks[blocks.length - 1].relTc) : 0;
      return { start, tc, endTc: tc + lastRel, headerBytes, blocks };
    };

    const clusters = [];
    for (let i = 0; i < clusterOffsets.length; i++) {
      const end = i + 1 < clusterOffsets.length ? clusterOffsets[i + 1] : u8.length;
      const c = parseCluster(clusterOffsets[i], end);
      if (c) clusters.push(c);
    }
    if (clusters.length < 2) {
      return ebmlOff > 0 ? u8.slice(ebmlOff) : null;
    }

    let hasInterleaving = false;
    for (let i = 1; i < clusters.length; i++) {
      const prev = clusters[i - 1];
      const curr = clusters[i];
      if (curr.tc < prev.tc || curr.tc < prev.endTc - 500 || curr.tc - prev.endTc > 10000) {
        hasInterleaving = true;
        break;
      }
    }
    if (!hasInterleaving) {
      return ebmlOff > 0 ? u8.slice(ebmlOff) : null;
    }

    const outParts = [u8.slice(ebmlOff, clusters[0].start)];
    let expectedMinTc = clusters[0].tc;
    let expectedEndTc = clusters[0].tc;
    for (let i = 0; i < clusters.length; i++) {
      const c = clusters[i];
      const isSequential =
        i === 0 || (c.tc >= expectedMinTc && c.tc >= expectedEndTc - 500 && c.tc - expectedEndTc <= 10000);
      if (isSequential) {
        outParts.push(c.headerBytes);
        let lastRel = -1;
        for (let j = 0; j < c.blocks.length; j++) {
          const blk = c.blocks[j];
          if (blk.relTc > lastRel) {
            outParts.push(blk.bytes);
            lastRel = blk.relTc;
          } else {
            break;
          }
        }
        if (i + 1 < clusters.length) {
          const nextC = clusters[i + 1];
          const nextIsForeign = nextC.tc < c.tc || nextC.tc < c.endTc - 500 || nextC.tc - c.endTc > 10000;
          if (nextIsForeign && nextC.blocks.length > 0) {
            for (let j = 0; j < nextC.blocks.length; j++) {
              const fBlk = nextC.blocks[j];
              if (fBlk.relTc >= lastRel + 40 && fBlk.relTc <= lastRel + 90) {
                outParts.push(fBlk.bytes);
                lastRel = fBlk.relTc;
              }
            }
          }
        }
        expectedMinTc = c.tc + 1;
        expectedEndTc = c.tc + Math.max(0, lastRel);
      }
    }

    const totalLen = outParts.reduce((s, p) => s + p.length, 0);
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (let i = 0; i < outParts.length; i++) {
      out.set(outParts[i], pos);
      pos += outParts[i].length;
    }
    return out;
  }

  function buildForceDownloadUrl(signedUrl, fileName) {
    if (!signedUrl) return "";
    const sep = signedUrl.includes("?") ? "&" : "?";
    return `${signedUrl}${sep}download=${encodeURIComponent(fileName || "recording.webm")}`;
  }

  window.AppUtils = window.AppUtils || {};
  window.AppUtils.audio = {
    pickSupportedAudioMimeType,
    formatMicErrorMessage,
    detectValidAudioBlobMime,
    validateRecordedAudioBlob,
    detectAudioContainerAndOffset,
    audioBufferToWavBlob,
    repairInterleavedWebmBytes,
    buildForceDownloadUrl
  };
})();
