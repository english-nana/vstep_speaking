// ============================================================================
// SUPABASE EDGE FUNCTION: grade-speaking
// Chấm & sửa bài nói VSTEP Speaking Part 1 bằng Gemini Multimodal (nghe trực tiếp
// file ghi âm + đối chiếu transcript) theo mục tiêu B1 / B2:
// - Phát âm có dễ nghe không & có ngữ điệu lên xuống tự nhiên không
// - Ngữ pháp & chia thì theo câu hỏi
// - Dùng từ tự nhiên & phát hiện các chỗ hơi bị "Vietlish" cần diễn đạt lại
// - Sắp xếp các ý có logic, dễ theo dõi không
// - Ý tưởng hơi "cụt" -> hướng dẫn diễn đạt lại & mở rộng tự nhiên
// - Hẹn trả bài sửa cho học viên sau 6 tiếng + hỗ trợ hàng đợi tự chấm lại (pg_cron)
//
// Triển khai trên Supabase Dashboard (dùng chung dự án với vstep-viet-thu):
// 1. Vào Edge Functions -> Secrets (nếu đã cài cho grade-writing thì dùng lại được ngay):
//    - GEMINI_API_KEYS = <nhiều API key cách nhau bằng dấu phẩy hoặc xuống dòng để tự xoay vòng khi hết quota>
//    - GEMINI_API_KEY  = <API key mặc định (vẫn hỗ trợ 1 key hoặc nhiều key cách nhau bằng dấu phẩy)>
//    - (Tùy chọn) GEMINI_API_KEY_1 .. GEMINI_API_KEY_20
//    - CRON_SECRET     = <chuỗi bí mật dùng cho pg_cron>
// 2. Vào Edge Functions -> Create a new function -> đặt tên: grade-speaking
//    -> Dán toàn bộ nội dung file này vào index.ts -> Deploy.
// 3. Tắt "Verify JWT with legacy secret" trong tab Settings / Details của grade-speaking.
// ============================================================================

import { createClient, SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-secret",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

const AUDIO_BUCKET = "speaking-recordings";
const RELEASE_DELAY_HOURS = 6;
const MAX_STUDENT_GRADES_PER_QUESTION = 5;
const MAX_AUTO_RETRIES = 20;
const STALE_GRADING_MS = 3 * 60 * 1000;
const MAX_INLINE_AUDIO_BYTES = 14 * 1024 * 1024;
const GEMINI_TRANSCRIBE_TIMEOUT_MS = 60 * 1000;
const GEMINI_GRADE_TIMEOUT_MS = 50 * 1000;
const STORAGE_DOWNLOAD_TIMEOUT_MS = 15 * 1000;
const QUEUE_TIME_BUDGET_MS = 115 * 1000;

function getRetryCooldownMs(retryCount: number): number {
  if (retryCount <= 2) return 60 * 1000;
  if (retryCount <= 5) return 180 * 1000;
  return 600 * 1000;
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function promiseWithTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_resolve, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timeout (${Math.round(timeoutMs / 1000)}s)`)), timeoutMs);
      })
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json; charset=utf-8" }
  });
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x4000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function repairInterleavedWebmBytes(u8: Uint8Array, ebmlOff: number): Uint8Array | null {
  if (!u8 || ebmlOff < 0 || ebmlOff >= u8.length - 16) return null;
  const clusterOffsets: number[] = [];
  for (let i = ebmlOff; i <= u8.length - 12; i++) {
    if (u8[i] === 0x1f && u8[i + 1] === 0x43 && u8[i + 2] === 0xb6 && u8[i + 3] === 0x75) {
      clusterOffsets.push(i);
    }
  }
  if (clusterOffsets.length < 2) {
    return ebmlOff > 0 ? u8.slice(ebmlOff) : null;
  }

  const parseCluster = (start: number, end: number) => {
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
    const blocks: Array<{ relTc: number; bytes: Uint8Array }> = [];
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

  const clusters: Array<{
    start: number;
    tc: number;
    endTc: number;
    headerBytes: Uint8Array;
    blocks: Array<{ relTc: number; bytes: Uint8Array }>;
  }> = [];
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

  const outParts: Uint8Array[] = [u8.slice(ebmlOff, clusters[0].start)];
  let expectedMinTc = clusters[0].tc;
  let expectedEndTc = clusters[0].tc;
  for (let i = 0; i < clusters.length; i++) {
    const c = clusters[i];
    const isSequential =
      i === 0 || (c.tc >= expectedMinTc && c.tc >= expectedEndTc - 500 && c.tc - expectedEndTc <= 10000);
    if (isSequential) {
      outParts.push(c.headerBytes);
      let lastRel = -1;
      for (const blk of c.blocks) {
        if (blk.relTc > lastRel) {
          outParts.push(blk.bytes);
          lastRel = blk.relTc;
        } else {
          break;
        }
      }
      if (i + 1 < clusters.length) {
        const nextC = clusters[i + 1];
        const nextIsForeign =
          nextC.tc < c.tc || nextC.tc < c.endTc - 500 || nextC.tc - c.endTc > 10000;
        if (nextIsForeign && nextC.blocks.length > 0) {
          for (const fBlk of nextC.blocks) {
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
  for (const p of outParts) {
    out.set(p, pos);
    pos += p.length;
  }
  return out;
}

function toExactArrayBuffer(u8: Uint8Array): ArrayBuffer {
  return u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength) as ArrayBuffer;
}

function trimCorruptedAudioPrefix(buffer: ArrayBuffer, fallbackMime: string): { buffer: ArrayBuffer; mimeType: string } {
  const u8 = new Uint8Array(buffer);
  if (u8.length < 16) return { buffer, mimeType: fallbackMime };
  if (u8[0] === 0x1a && u8[1] === 0x45 && u8[2] === 0xdf && u8[3] === 0xa3) {
    const deinterleaved = repairInterleavedWebmBytes(u8, 0);
    return { buffer: deinterleaved ? toExactArrayBuffer(deinterleaved) : buffer, mimeType: "audio/webm" };
  }
  if (u8[4] === 0x66 && u8[5] === 0x74 && u8[6] === 0x79 && u8[7] === 0x70) {
    return { buffer, mimeType: "audio/mp4" };
  }
  const scanMax = Math.min(u8.length - 8, 262144);
  for (let i = 1; i <= scanMax; i++) {
    if (u8[i] === 0x1a && u8[i + 1] === 0x45 && u8[i + 2] === 0xdf && u8[i + 3] === 0xa3) {
      const deinterleaved = repairInterleavedWebmBytes(u8, i);
      return { buffer: deinterleaved ? toExactArrayBuffer(deinterleaved) : buffer.slice(i), mimeType: "audio/webm" };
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
      return { buffer: buffer.slice(i - 4), mimeType: "audio/mp4" };
    }
  }
  return { buffer, mimeType: fallbackMime };
}

function resolveCleanAudioMimeType(audioPath: string, blobType?: string): string {
  const lowerType = String(blobType || "").toLowerCase().split(";")[0].trim();
  const lowerPath = String(audioPath || "").toLowerCase();
  if (lowerType.includes("mp4") || lowerType.includes("m4a") || lowerPath.endsWith(".mp4") || lowerPath.endsWith(".m4a")) {
    return "audio/mp4";
  }
  if (lowerType.includes("ogg") || lowerPath.endsWith(".ogg")) {
    return "audio/ogg";
  }
  if (lowerType.includes("wav") || lowerPath.endsWith(".wav")) {
    return "audio/wav";
  }
  if (lowerType.includes("mpeg") || lowerType.includes("mp3") || lowerPath.endsWith(".mp3")) {
    return "audio/mp3";
  }
  return "audio/webm";
}

interface ScoreRange {
  min: number;
  max: number;
}

interface Stage1AudioAnalysis {
  attempt_id?: string;
  recognized_transcript: string;
  has_english_speech: boolean;
  pronunciation_notes_vi: string;
  fluency_notes_vi: string;
  intelligibility?: string;
  hesitation_level?: string;
  pronunciation_band_estimate: number | null;
  fluency_band_estimate: number | null;
  pronunciation_range?: ScoreRange | null;
  fluency_range?: ScoreRange | null;
  pronunciation_fixes: Array<{ word: string; ipa: string; issue_vi: string }>;
}

function buildAudioTranscribePrompt(params: {
  topicTitle: string;
  promptText: string;
  durationSec: number;
}) {
  return `Bạn là chuyên gia phiên âm (Verbatim ASR) và giám khảo nghe Phát âm / Độ trôi chảy chuẩn VSTEP Speaking Scoring Guide cho học viên Việt Nam.

NGỮ CẢNH THAM KHẢO (CHỈ dùng để viết đúng chính tả từ khóa nếu học viên thực sự nói, TUYỆT ĐỐI KHÔNG chép lại hay tự bịa nội dung từ đề bài):
- Chủ đề: ${params.topicTitle || "Speaking"}
- Đề bài: "${params.promptText || "(Không có đề bài)"}"
- Thời lượng ghi âm: ~${params.durationSec || 0} giây

NHIỆM VỤ BẮT BUỘC — CHỈ NGHE FILE ÂM THANH ĐÍNH KÈM:
1. "recognized_transcript": Chép NGUYÊN VĂN 100% (VERBATIM) từng từ tiếng Anh học viên thực sự nói từ giây đầu tiên đến giây cuối cùng của file ghi âm.
   - TUYỆT ĐỐI KHÔNG sửa lỗi ngữ pháp, KHÔNG viết lại câu cho mượt, KHÔNG tóm tắt, KHÔNG bỏ sót bất kỳ ý/câu/đoạn nào (kể cả phần giữa và phần kết luận).
   - Giữ nguyên lỗi nói thật và chỗ tự sửa; chỉ ghi "[inaudible]" ở đoạn thực sự mất tiếng/không thể nghe ra.
   - Nếu toàn bộ file im lặng, chỉ có tiếng ồn hoặc hoàn toàn không có tiếng Anh thì đặt "recognized_transcript": "" và "has_english_speech": false.
2. "intelligibility": chọn 1 mức phản ánh đúng thực tế nghe được: "clear" (rõ ràng, dễ hiểu), "mostly_clear" (phần lớn dễ hiểu, đôi chỗ hơi mờ), "partly_unclear" (khó nghe ở nhiều cụm), hoặc "unclear" (hầu như không hiểu/không có tiếng Anh).
3. "hesitation_level": chọn 1 mức: "very_low" (rất trôi chảy, hầu như không ngập ngừng), "low" (ít ngập ngừng, nhịp đều), "moderate" (có ngập ngừng/tự sửa rõ khi tìm từ hoặc ngữ pháp), hoặc "high" (ngập ngừng nhiều, ngắt quãng/lặp lại thường xuyên).
4. "pronunciation_notes_vi": 2–3 câu tiếng Việt cụ thể, khách quan về những gì nghe được: (a) độ rõ âm đơn lẻ & âm cuối cố hữu của từ gốc, (b) trọng âm từ, (c) trọng âm câu và ngữ điệu lên xuống tự nhiên (lưu ý: giọng có âm sắc Việt nhẹ nhưng rõ ràng, dễ hiểu vẫn đánh giá công tâm; BỎ QUA hoàn toàn đuôi chia động từ "-s", "-es", "-ed"; TUYỆT ĐỐI không ghi điểm tuyệt đối đơn lẻ).
5. "fluency_notes_vi": 2–3 câu tiếng Việt cụ thể, khách quan về tốc độ nói, nhịp điệu, mức độ ngập ngừng/lặp từ/tự sửa lỗi và độ liền mạch nghe thấy thực tế (TUYỆT ĐỐI không ghi điểm tuyệt đối đơn lẻ).
6. "pronunciation_range" và "fluency_range": khoảng điểm ước lượng ĐÚNG BỀ RỘNG 0.5 ĐIỂM trên thang 0.0–10.0 theo VSTEP Speaking Scoring Guide (ví dụ {"min": 6.0, "max": 6.5} hoặc {"min": 5.0, "max": 5.5}; đặt {"min": 0.0, "max": 0.5} nếu không có tiếng Anh).
   - Quy chuẩn tham chiếu nhanh:
     * 0.0–3.5: Chưa đạt B1 (khó hiểu hoặc chỉ nói cụm ngắn, ngập ngừng nặng)
     * 3.5–4.0: Xấp xỉ B1
     * 4.0–5.5: Đạt B1 (nhìn chung dễ hiểu, còn sai một số âm đơn lẻ / ngập ngừng tìm từ rõ)
     * 5.5–6.0: Xấp xỉ B2
     * 6.0–8.5: Đạt B2 (rõ, khá/rất tự nhiên, trọng âm từ tốt, có trọng âm câu & ngữ điệu ở 7.0–8.5, trôi chảy nhịp đều ít ngập ngừng)
     * 8.5–9.0: Xấp xỉ C1
     * 9.0–10.0: Đạt C1 (phát âm rất rõ, trọng âm từ & câu chính xác, ngữ điệu linh hoạt, nói mạch lạc dài hầu như không ngập ngừng)
7. "pronunciation_fixes": tối đa 6 từ thực sự phát âm sai, sai trọng âm hoặc nuốt mất final sound CỐ HỮU của từ gốc (như nice, house, place, price, stress, relax...) nghe được trong audio. BỎ QUA lỗi thiếu đuôi chia động từ "-s/-es/-ed". Mỗi từ chỉ ghi 1 lần. Nếu nghe rõ dễ hiểu hết thì trả [].

TRẢ VỀ DUY NHẤT 1 JSON HỢP LỆ (không bọc markdown):
{
  "has_english_speech": true,
  "recognized_transcript": "Chép nguyên văn toàn bộ lời nói tiếng Anh từ đầu đến cuối file âm thanh",
  "intelligibility": "clear | mostly_clear | partly_unclear | unclear",
  "hesitation_level": "very_low | low | moderate | high",
  "pronunciation_notes_vi": "Nhận xét cụ thể, khách quan về âm đơn lẻ, trọng âm từ/câu và ngữ điệu nghe thực tế",
  "fluency_notes_vi": "Nhận xét cụ thể, khách quan về tốc độ, nhịp điệu, ngập ngừng và tự sửa nghe thực tế",
  "pronunciation_range": { "min": 6.0, "max": 6.5 },
  "fluency_range": { "min": 6.0, "max": 6.5 },
  "pronunciation_fixes": [
    {
      "word": "từ phát âm chưa chuẩn",
      "ipa": "/US IPA/",
      "issue_vi": "Mô tả ngắn lỗi phát âm/trọng âm và mẹo đọc chuẩn"
    }
  ]
}`;
}

function buildSpeakingGradingPrompt(params: {
  topicId: string;
  questionId: string;
  topicTitle: string;
  promptText: string;
  spokenTranscript: string;
  durationSec: number;
  targetLevel: string;
  hasAudio: boolean;
  audioAnalysis?: Stage1AudioAnalysis | null;
}) {
  const practiceTabLevel = String(params.targetLevel || "B1").toUpperCase() === "B2" ? "B2" : "B1";
  const isPart3 =
    /^part3[-_]/i.test(params.topicId || "") || /^p3_/i.test(params.questionId || "");
  const isPart2 =
    !isPart3 && (/^part2[-_]/i.test(params.topicId || "") || /^p2_/i.test(params.questionId || ""));

  const partLabel = isPart3
    ? "VSTEP Speaking Part 3 (Topic Development — trình bày quan điểm/chủ đề, phát triển 3 ý gợi ý + ý riêng kèm giải thích/ví dụ và kết luận mạch lạc)"
    : isPart2
      ? "VSTEP Speaking Part 2 (Solution Discussion — chọn 1 trong 3 phương án, nêu lý do thuyết phục kèm chi tiết/ví dụ, đối chiếu/so sánh với 2 phương án còn lại và kết luận rõ ràng)"
      : "VSTEP Speaking Part 1 (Social Interaction — trả lời tự nhiên, đúng trọng tâm, có lý do và ví dụ/cảm nhận rõ ràng)";

  const wordCount = String(params.spokenTranscript || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const partCalibration = isPart3
    ? `CHUẨN ĐÁNH GIÁ THEO PART 3 (Topic Development):
- Bài nói tốt thường dài khoảng 2–3 phút (~150–280+ từ): giới thiệu rõ chủ đề, triển khai mạch lạc các nhánh ý và có thêm ví dụ/chi tiết thực tế, dùng phương tiện liên kết mượt mà và kết luận rõ ràng.
- Nếu bài quá ngắn (< 85 từ), chỉ liệt kê ý rời rạc không giải thích, hoặc bỏ sót hoàn toàn mạch phát triển chủ đề thì tiêu chí Discourse Management & Fluency KHÔNG được chấm vượt quá ngưỡng 5.0–5.5.`
    : isPart2
      ? `CHUẨN ĐÁNH GIÁ THEO PART 2 (Solution Discussion):
- Bài nói tốt thường dài khoảng 1.5–3 phút (~120–240+ từ): nêu rõ lựa chọn trong 3 phương án, phát triển các lý do thuyết phục kèm ví dụ/giải thích cụ thể, có đề cập/so sánh hợp lý với 2 phương án còn lại và kết luận tự nhiên.
- Nếu bài dưới 75 từ, chỉ chọn phương án mà không giải thích cụ thể, hoặc không hề nhắc tới các phương án còn lại thì Discourse Management KHÔNG thể đạt mức B2 (tối đa 5.0–5.5).
- KHÔNG chấm rập khuôn theo một mẫu câu cố định nào: miễn là học viên lựa chọn rõ ràng, lập luận mạch lạc và phát triển ý tự nhiên bằng BẤT KỲ cách diễn đạt tiếng Anh chuẩn nào thì đều đánh giá đúng năng lực thực tế (B1, B2 hoặc C1).`
      : `CHUẨN ĐÁNH GIÁ THEO PART 1 (Social Interaction):
- Trong đề thi VSTEP Part 1, câu trả lời tự nhiên thường dài khoảng 20–45 giây (~30–80 từ). KHÔNG trừ điểm chỉ vì bài Part 1 ngắn gọn theo đúng định dạng phỏng vấn: một câu trả lời ~35–75 từ nhưng phát âm tự nhiên, trôi chảy, từ vựng linh hoạt/chính xác, có cấu trúc câu phức và lý do + ví dụ rõ ràng HOÀN TOÀN có thể đạt B2 (6.0–8.5) hoặc C1 (9.0–10.0).
- Ngược lại, nếu bài chỉ trả lời cụt 1 câu (< 20 từ), thiếu lý do/ví dụ hoặc lặp lại nguyên đề bài thì KHÔNG đủ dữ liệu để đạt B2 ở Discourse Management và Fluency (tối đa 3.5–4.5 tùy độ chính xác).
- KHÔNG ép dùng từ C1/C2 sách vở cứng nhắc; văn nói tự nhiên, lưu loát, đúng ngữ cảnh luôn được đánh giá cao.`;

  const audioObs = params.audioAnalysis;
  const pronRangeStr = audioObs?.pronunciation_range
    ? `${audioObs.pronunciation_range.min.toFixed(1)}–${audioObs.pronunciation_range.max.toFixed(1)}/10`
    : audioObs?.pronunciation_band_estimate !== null && audioObs?.pronunciation_band_estimate !== undefined
      ? `${scoreToRange(audioObs.pronunciation_band_estimate)?.min.toFixed(1)}–${scoreToRange(audioObs.pronunciation_band_estimate)?.max.toFixed(1)}/10`
      : "";
  const fluRangeStr = audioObs?.fluency_range
    ? `${audioObs.fluency_range.min.toFixed(1)}–${audioObs.fluency_range.max.toFixed(1)}/10`
    : audioObs?.fluency_band_estimate !== null && audioObs?.fluency_band_estimate !== undefined
      ? `${scoreToRange(audioObs.fluency_band_estimate)?.min.toFixed(1)}–${scoreToRange(audioObs.fluency_band_estimate)?.max.toFixed(1)}/10`
      : "";

  const audioContextNote =
    params.hasAudio && audioObs
      ? `BƯỚC 1 ĐÃ NGHE TRỰC TIẾP FILE GHI ÂM THẬT CỦA HỌC VIÊN (~${params.durationSec || 0} giây · ~${wordCount} từ) VÀ GHI NHẬN:
- Độ dễ hiểu (Intelligibility): ${audioObs.intelligibility || "(chưa phân loại)"} | Mức ngập ngừng (Hesitation): ${audioObs.hesitation_level || "(chưa phân loại)"}
- Phát âm nghe thực tế: ${audioObs.pronunciation_notes_vi || "(Không có ghi chú riêng)"} ${pronRangeStr ? `(khoảng ước lượng: ${pronRangeStr})` : ""}
- Độ trôi chảy nghe thực tế: ${audioObs.fluency_notes_vi || "(Không có ghi chú riêng)"} ${fluRangeStr ? `(khoảng ước lượng: ${fluRangeStr})` : ""}
- Các từ phát âm chưa chuẩn nghe thấy: ${
          audioObs.pronunciation_fixes.length > 0
            ? audioObs.pronunciation_fixes.map(p => `${p.word} (${p.ipa || ""}): ${p.issue_vi}`).join(" | ")
            : "Không phát hiện từ phát âm sai gây khó hiểu."
        }
- BẮT BUỘC bám sát ghi nhận nghe thực tế này cho tiêu chí Pronunciation & Fluency (không tự bịa thêm lỗi phát âm không có trong ghi nhận, và không chấm chênh lệch phi lý so với khoảng ước lượng nghe thực tế).`
      : `CẢNH BÁO: Không đọc được file âm thanh gốc, hệ thống chỉ có transcript văn bản sơ bộ từ trình duyệt (~${params.durationSec || 0} giây · ~${wordCount} từ):
- Dựa vào transcript văn bản, độ dài/mạch diễn đạt và thời lượng nói để ước lượng thận trọng, khách quan tiêu chí Pronunciation & Fluency (không chấm phóng đại lên 8.0–10.0 cho Phát âm khi chưa nghe trực tiếp audio).`;

  return `Bạn là giám khảo chấm thi VSTEP Speaking chính thức (chấm theo đúng VSTEP Speaking Scoring Guide) và là giáo viên hướng dẫn công tâm, kỹ lưỡng, khách quan, giàu tính xây dựng (constructive) dành cho học viên Việt Nam.

THÔNG TIN BÀI NÓI:
- Phần thi: ${partLabel}
- Chủ đề: ${params.topicTitle || (isPart3 ? "Speaking Part 3" : isPart2 ? "Speaking Part 2" : "Speaking Part 1")}
- Câu hỏi / Tình huống của giám khảo: "${params.promptText || "(Không có câu hỏi)"}"
- Tab bài luyện học viên đang mở: Level ${practiceTabLevel} (CHỈ LÀ NGỮ CẢNH THAM KHẢO — TUYỆT ĐỐI KHÔNG DÙNG ĐỂ KHỐNG CHẾ HAY ÉP ĐIỂM)
- Thời lượng ghi âm: ${params.durationSec || 0} giây | Số từ ghi nhận: ${wordCount} từ
- Lời nói nguyên văn của học viên (VERBATIM TRANSCRIPT — TUYỆT ĐỐI KHÔNG THAY ĐỔI, KHÔNG THÊM BỚT):
"""
${params.spokenTranscript || ""}
"""
- Ghi nhận âm thanh: ${audioContextNote}

NGUYÊN TẮC CHẤM KỸ, CHÍNH XÁC & KHÁCH QUAN (CỰC KỲ QUAN TRỌNG):
1. CHỐNG THIÊN LỆCH TRÌNH ĐỘ:
   - Tab "Level ${practiceTabLevel}" hay lớp học của học viên KHÔNG PHẢI trình độ thật. Hãy chấm 100% dựa trên bằng chứng thực tế trong bài nói (transcript + ghi nhận âm thanh).
   - Nếu bài nói thực sự đạt B2 hoặc C1 dù đang mở tab B1, PHẢI chấm đúng khoảng điểm B2 hoặc C1. Ngược lại, nếu mở tab B2 nhưng chỉ dùng câu đơn cơ bản hoặc nhiều lỗi hệ thống, PHẢI chấm đúng mức B1 hoặc Chưa đạt B1.
2. CHỐNG THỔI PHỒNG ĐIỂM (ANTI-INFLATION):
   - KHÔNG nâng một bài chỉ dùng câu đơn giản, từ vựng lặp lại, phát triển ý mỏng lên B2 (6.0+) chỉ vì nói trôi hoặc không mắc nhiều lỗi. Để đạt B2 (6.0+), bài nói PHẢI thể hiện rõ: có kiểm soát câu phức, vốn từ đủ rộng/tránh lặp từ, phát triển ý có chi tiết/ví dụ rõ ràng, và phát âm/trôi chảy đạt mức tương xứng.
   - Nếu trả lời LẠC ĐỀ hoàn toàn: Discourse Management tối đa 2.0–2.5 và điểm chung không vượt quá 3.5–4.0.
3. CHỐNG DÌM ĐIỂM BẤT CÔNG (ANTI-DEFLATION):
   - Theo VSTEP Speaking Scoring Guide chính thức, Band 6–8 (B2) và Band 9 (C1) VẪN ĐƯỢC PHÉP có một vài lỗi nhỏ không mang tính hệ thống (non-systematic errors) hoặc tự sửa lỗi (self-correction) miễn không gây hiểu nhầm.
   - Giọng có âm sắc Việt nhẹ nhưng phát âm rõ âm, dễ hiểu, có trọng âm từ/câu tốt vẫn hoàn toàn có thể đạt Pronunciation 6.5–8.5.
   - KHÔNG trừ điểm chỉ vì học viên không dùng câu chữ trong bài mẫu.
4. CHỈ DÙNG KHOẢNG ĐIỂM — TUYỆT ĐỐI KHÔNG ĐƯA ĐIỂM TUYỆT ĐỐI:
   - Với MỖI tiêu chí trong 5 tiêu chí, hãy đối chiếu kỹ từng mức mô tả từ Band 2 đến Band 10 bên dưới và chấm thành một KHOẢNG ĐIỂM rộng ĐÚNG 0.5 điểm: {"min": x, "max": x + 0.5} (ví dụ: {"min": 4.5, "max": 5.0}, {"min": 5.5, "max": 6.0}, {"min": 6.5, "max": 7.0}, {"min": 8.5, "max": 9.0}, {"min": 9.0, "max": 9.5}).
   - Hệ thống sẽ tự tính tổng hợp khoảng điểm chung và điểm chữ (Chưa đạt B1 / Xấp xỉ B1 / Đạt B1 / Xấp xỉ B2 / Đạt B2 / Xấp xỉ C1 / Đạt C1) từ 5 khoảng điểm tiêu chí này.
   - TUYỆT ĐỐI KHÔNG viết con số điểm tuyệt đối đơn lẻ (như "6.75/10", "7.0 điểm", "band 6.5") trong "overall_comment", "level_assessment", "next_level_tip", hay bất kỳ trường nào trong "criteria". Nếu cần nhắc mức năng lực trong lời nhận xét, hãy dùng mức chữ (ví dụ: B1, B2, C1) hoặc khoảng điểm (ví dụ: 6.5–7.0/10).

${partCalibration}

BẢNG MÔ TẢ CHUẨN VSTEP SPEAKING SCORING GUIDE (5 TIÊU CHÍ ĐỒNG TRỌNG SỐ 20%, THANG 0.0–10.0):
Hãy chấm mỗi tiêu chí thành khoảng 0.5 điểm sát nhất với năng lực thực tế:

1. GRAMMAR (Ngữ pháp - 20%):
   - 0.0–3.5 (Band 2–3 · Chưa đạt B1): Kiểm soát hạn chế vài mẫu câu đơn giản hoặc dùng được vài câu đơn nhưng vẫn sai lỗi cơ bản mang tính hệ thống.
   - 4.0–4.5 (Band 4 · B1): Dùng tương đối chính xác các cấu trúc đơn giản quen thuộc; có vài lỗi nhưng vẫn dễ hiểu.
   - 5.0–5.5 (Band 5 · B1): Dùng tương đối chính xác cấu trúc đơn giản quen thuộc; có cố gắng dùng câu phức nhưng còn nhiều lỗi.
   - 6.0–6.5 (Band 6 · B2): Dùng tương đối linh hoạt, chính xác cấu trúc đơn và kiểm soát được một số cấu trúc phức; có lỗi không hệ thống nhưng không gây hiểu nhầm.
   - 7.0–7.5 (Band 7 · B2): Dùng linh hoạt, chính xác cấu trúc đơn và kiểm soát tốt các cấu trúc phức; thỉnh thoảng có lỗi không hệ thống nhưng không gây hiểu nhầm.
   - 8.0–8.5 (Band 8 · B2): Dùng linh hoạt, chính xác cả cấu trúc đơn lẫn đa dạng cấu trúc phức tạp; thỉnh thoảng có lỗi không hệ thống kèm tự sửa lỗi.
   - 9.0–10.0 (Band 9–10 · C1): Dùng linh hoạt và chính xác rất đa dạng cấu trúc ngữ pháp; 9.0–9.5 thỉnh thoảng có sơ suất nhỏ không hệ thống; 9.5–10.0 hầu như không mắc lỗi.

2. VOCABULARY (Từ vựng - 20%):
   - 0.0–3.5 (Band 2–3 · Chưa đạt B1): Vốn từ cơ bản/hẹp, rời rạc hoặc chỉ kiểm soát được lượng từ ít ỏi cho tình huống quen thuộc.
   - 4.0–4.5 (Band 4 · B1): Đủ từ vựng cho chủ đề quen thuộc nhưng hay lặp từ; khó khăn và nhiều lỗi từ vựng ở chủ đề lạ.
   - 5.0–5.5 (Band 5 · B1): Có vốn từ khá cho chủ đề quen thuộc, đôi khi lặp từ; còn lúng túng và có vài lỗi từ vựng khi diễn đạt ý phức tạp/chủ đề lạ.
   - 6.0–6.5 (Band 6 · B2): Có vốn từ khá rộng cho hầu hết chủ đề, thỉnh thoảng biết tránh lặp từ; độ chính xác khá cao dù còn vài lỗi chọn từ hoặc sai từ loại (word form).
   - 7.0–7.5 (Band 7 · B2): Vốn từ rộng cho hầu hết chủ đề, có nỗ lực tránh lặp từ; độ chính xác nhìn chung cao dù thỉnh thoảng có nhầm lẫn nhỏ.
   - 8.0–8.5 (Band 8 · B2): Vốn từ rộng, rất chủ động tránh lặp từ, biết dùng một số từ ít phổ biến và cụm diễn đạt tự nhiên/idiomatic; độ chính xác cao.
   - 9.0–10.0 (Band 9–10 · C1): Làm chủ vốn từ rộng, gồm từ ít phổ biến, thành ngữ (idiomatic expressions) và cách nói tự nhiên (colloquialisms); hầu như không có lỗi từ vựng đáng kể.

3. PRONUNCIATION (Phát âm - 20%):
   - 0.0–3.5 (Band 2–3 · Chưa đạt B1): Thường khó hiểu hoặc chỉ phát âm được từ/cụm đơn giản, người nghe phải đoán/hỏi lại.
   - 4.0–4.5 (Band 4 · B1): Phần lớn dễ hiểu, khá rõ nhưng sai nhiều âm đơn lẻ; có cố gắng trọng âm từ dù phát âm sai còn phổ biến.
   - 5.0–5.5 (Band 5 · B1): Phần lớn dễ hiểu, khá rõ; thỉnh thoảng sai âm đơn lẻ; có cố gắng trọng âm từ dù còn vài từ sai.
   - 6.0–6.5 (Band 6 · B2): Dễ hiểu, khá rõ và tự nhiên; phát âm rõ hầu hết âm đơn lẻ; đặt đúng trọng âm từ nhưng chưa rõ trọng âm câu; có cố gắng ngữ điệu.
   - 7.0–7.5 (Band 7 · B2): Dễ hiểu, khá rõ và tự nhiên; đặt tốt trọng âm từ và có nỗ lực trọng âm câu (dù chưa thật chuẩn); có nỗ lực ngữ điệu.
   - 8.0–8.5 (Band 8 · B2): Rất rõ ràng và tự nhiên; phát âm rõ các âm đơn lẻ; nhìn chung đặt đúng cả trọng âm từ và trọng âm câu; thể hiện tốt ngữ điệu.
   - 9.0–10.0 (Band 9–10 · C1): Phát âm rõ ràng, đặt chính xác trọng âm từ và trọng âm câu, ngữ điệu tự nhiên và linh hoạt truyền tải sắc thái ý nghĩa.

4. FLUENCY (Độ trôi chảy - 20%):
   - 0.0–3.5 (Band 2–3 · Chưa đạt B1): Chỉ nói được từ/cụm ngắn, ngập ngừng rõ rệt, nhiều lần dừng lâu, bắt đầu lại hoặc lặp từ.
   - 4.0–4.5 (Band 4 · B1): Giữ được mạch nói dễ hiểu ở chủ đề quen thuộc nhưng ngập ngừng rõ để tìm từ/ngữ pháp; nói đoạn dài chủ yếu bằng câu đơn.
   - 5.0–5.5 (Band 5 · B1): Duy trì mạch nói dễ hiểu dù còn một số chỗ ngập ngừng tìm từ/ngữ pháp và có dấu hiệu tự sửa lỗi rõ.
   - 6.0–6.5 (Band 6 · B2): Xử lý chủ đề tương đối thoải mái; có thể ngập ngừng tìm từ/ngữ pháp nhưng không quá lộ; có chút tự sửa lỗi.
   - 7.0–7.5 (Band 7 · B2): Nói dễ dàng, trôi chảy tốt và nhịp khá đều; thỉnh thoảng mới thấy ngập ngừng hoặc lặp/tự sửa lỗi.
   - 8.0–8.5 (Band 8 · B2): Rất trôi chảy, nhịp đều tự nhiên; hiếm khi thấy ngập ngừng, rất ít lặp lại hay tự sửa lỗi.
   - 9.0–10.0 (Band 9–10 · C1): Thường xuyên nói các đoạn dài rất mượt, hầu như không ngập ngừng/lặp từ; nếu dừng chủ yếu chỉ để sắp xếp ý cho khái niệm khó.

5. DISCOURSE MANAGEMENT (Tổ chức & Phát triển ý - 20%):
   - 0.0–3.5 (Band 2–3 · Chưa đạt B1): Hầu như không phát triển ý hoặc liên quan hạn chế, lặp lại đề bài, chỉ nối bằng and/but/because/then.
   - 4.0–4.5 (Band 4 · B1): Trả lời đúng trọng tâm theo dạng liệt kê điểm đơn giản, có chút mở rộng nhưng còn lặp ý; dùng từ nối đơn giản.
   - 5.0–5.5 (Band 5 · B1): Trả lời đúng trọng tâm, phát triển ý theo danh sách điểm, có mở rộng chi tiết/ví dụ nhưng còn hơi chung chung hoặc lặp; dùng linh hoạt từ nối đơn giản.
   - 6.0–6.5 (Band 6 · B2): Phát triển ý đúng trọng tâm tương đối thoải mái, mở rộng bằng một số chi tiết/ví dụ phù hợp; bắt đầu dùng từ nối phức tạp hơn dù liên kết quan hệ ý đôi chỗ chưa thật sắc.
   - 7.0–7.5 (Band 7 · B2): Phát triển ý dễ dàng, mở rộng bằng nhiều chi tiết/ví dụ xác đáng; dùng đa dạng từ nối thể hiện rõ quan hệ giữa các ý.
   - 8.0–8.5 (Band 8 · B2): Phát triển ý mạch lạc, tự nhiên với chi tiết/ví dụ thuyết phục; dùng từ nối đa dạng và hiệu quả cao.
   - 9.0–10.0 (Band 9–10 · C1): Phát triển ý sâu sắc, mạch lạc với chi tiết/ví dụ phong phú, chốt/kết ý gọn gàng; bố cục chặt chẽ và dùng nhuần nhuyễn cohesive devices.

QUY TẮC ĐẶC BIỆT BẮT BUỘC PHẢI TUÂN THỦ:
- QUY TẮC 1 (BỎ QUA ĐUÔI CHIA ĐỘNG TỪ "-s", "-es", "-ed" — CHỈ BẮT FINAL SOUND CỐ HỮU CỦA TỪ):
  + BỎ QUA HOÀN TOÀN lỗi thiếu hoặc phát âm thiếu đuôi "-s", "-es", "-ed" khi chia động từ (bao gồm quên thêm "-s/-es" ở động từ ngôi thứ 3 số ít hiện tại đơn như "it help", "he like", "my mother cook", "weather affect" VÀ phát âm thiếu âm cuối "-s/-es/-ed" của động từ chia thì như "worked", "played", "visited", "watched", "helped", "makes"...). TUYỆT ĐỐI không trừ điểm, không bắt lỗi trong phần ngữ pháp hay phát âm, không đưa vào "language_corrections" hay "pronunciation_fixes".
  + NHƯNG vẫn lưu ý nhẹ nhàng, mang tính xây dựng nếu học viên nuốt mất final sound CỐ HỮU của từ gốc gây khó phân biệt nghĩa (ví dụ: nice /naɪs/, house /haʊs/, place /pleɪs/, price /praɪs/, office /ˈɔːfɪs/, because /bɪˈkɔːz/, always /ˈɔːlweɪz/, relax /rɪˈlæks/, stress /stres/, bus /bʌs/, class /klæs/, famous /ˈfeɪməs/...).
- QUY TẮC 2 (TÍNH THEO DẠNG LỖI — KHÔNG CỘNG DỒN LẶP LỖI):
  + Nếu cùng 1 từ bị phát âm chưa chuẩn hoặc cùng 1 dạng lỗi ngữ pháp/Vietlish lặp lại nhiều lần trong bài thì chỉ tính là 1 DẠNG LỖI DUY NHẤT, không trừ điểm lặp lại và chỉ liệt kê 1 lần.
- QUY TẮC 3 (CHẤM DỰA TRÊN BẰNG CHỨNG CỤ THỂ):
  + Ở mỗi tiêu chí trong "criteria", PHẢI trích dẫn/chỉ rõ dẫn chứng cụ thể từ chính bài nói của học viên (ví dụ: cụm câu phức học viên dùng được, lỗi cấu trúc/Vietlish cụ thể, chỗ mở rộng ý tốt hoặc còn chung chung) để học viên thấy rõ lý do đạt khoảng điểm đó.

PHONG CÁCH NHẬN XÉT MANG TÍNH XÂY DỰNG (CONSTRUCTIVE COACHING):
- Luôn ghi nhận rõ điểm làm tốt trước tiên (từ phát âm, sự tự tin, từ vựng hay, cấu trúc câu đẹp, đến cách triển khai ý), rồi mới chỉ ra 1–2 điểm ưu tiên cải thiện sát nhất để bật lên khoảng điểm cao hơn.
- "next_level_tip": Đưa ra 1 lời khuyên hành động thực tế nhất (actionable tip) giúp học viên nâng cấp bài nói lên mức tiếp theo.
- "language_corrections": Tối đa 8 mục thực sự giá trị. Chỉ điền "category" là 1 trong 4 nhãn: "Ngữ pháp", "Vietlish", "Từ vựng tự nhiên", hoặc "Nâng cấp diễn đạt".
  + BẮT BUỘC rà soát kỹ từng câu trong VERBATIM TRANSCRIPT: nếu có lỗi sai rõ ràng về cấu trúc câu (thiếu chủ ngữ/động từ, sai động từ khuyết thiếu như "can makes", sai giới từ như "affect to", sai bị động như "get flood", sai mạo từ/danh từ số nhiều, lặp/rối câu...) hoặc lỗi dùng từ/Vietlish (chọn nhầm từ sai nghĩa/không tự nhiên) thì PHẢI liệt kê đầy đủ các lỗi quan trọng nhất, TUYỆT ĐỐI không bỏ sót hay trả về [] khi bài còn lỗi rõ ràng.
  + Với bài nói đã sạch lỗi ở mức B2/C1, KHÔNG tự bịa lỗi sai; có thể chọn 1–2 cụm câu hay của học viên để gợi ý "Nâng cấp diễn đạt" mượt hơn/idiomatic hơn nếu hữu ích, hoặc trả về [] nếu thực sự hoàn hảo.
  + "original" BẮT BUỘC phải COPY CHÍNH XÁC NGUYÊN VĂN TỪNG KÝ TỰ (2–10 từ, giữ đúng chính tả/lỗi sai gốc) từ đoạn "VERBATIM TRANSCRIPT" ở trên để hệ thống gạch đỏ/sửa xanh trực tiếp trên văn bản. "corrected" phải phù hợp với trình độ thực tế của học viên (TUYỆT ĐỐI không sửa câu B2/C1 thành câu đơn giản cấp B1).
- "idea_expansions": Tối đa 2 gợi ý mang tính mở rộng chiều sâu (chi tiết, ví dụ, so sánh hoặc kết nối ý) nếu ý còn hơi mỏng; nếu bài nói đã phát triển ý đầy đủ, mạch lạc ở mức hiện tại thì trả về [].
- "natural_spoken_version" & "suggested_level": Đặt "suggested_level" là "B1", "B2" hoặc "C1" tương ứng với năng lực thực tế của bài nói (hoặc nhỉnh hơn 1 nấc nhẹ để học viên học hỏi), rồi viết lại phiên bản hoàn chỉnh dựa trên CHÍNH Ý TƯỞNG CỦA HỌC VIÊN ở đúng "suggested_level" đó — giữ nguyên phong thái tự nhiên, KHÔNG hạ cấp câu B2/C1 xuống B1.

NẾU FILE GHI ÂM IM LẶNG, CHỈ CÓ TIẾNG ỒN, HOẶC KHÔNG CÓ TIẾNG ANH:
- Trả về JSON hợp lệ với tất cả "criterion_ranges" = {"min": 0.0, "max": 0.5}, "estimated_band": "Chưa đạt B1", nhắc nhẹ nhàng để học viên kiểm tra micro và ghi âm lại, kèm gợi ý trong "idea_expansions" và "natural_spoken_version".

TRẢ VỀ DUY NHẤT MỘT JSON HỢP LỆ (không bọc markdown ngoài JSON) theo đúng cấu trúc sau:
{
  "criterion_ranges": {
    "grammar": { "min": 6.0, "max": 6.5 },
    "vocabulary": { "min": 6.0, "max": 6.5 },
    "pronunciation": { "min": 6.0, "max": 6.5 },
    "fluency": { "min": 6.0, "max": 6.5 },
    "discourse_management": { "min": 6.0, "max": 6.5 }
  },
  "level_assessment": "Nhận xét ngắn gọn 1 cụm về năng lực thực tế (KHÔNG ghi điểm tuyệt đối đơn lẻ)",
  "estimated_band": "Chưa đạt B1 | Xấp xỉ B1 | Đạt B1 | Xấp xỉ B2 | Đạt B2 | Xấp xỉ C1 | Đạt C1",
  "suggested_level": "B1 | B2 | C1",
  "overall_comment": "2-3 câu nhận xét tổng quan công tâm, khích lệ và xây dựng bằng tiếng Việt (KHÔNG ghi con số điểm tuyệt đối đơn lẻ): nêu rõ điểm mạnh thực tế trước, rồi chỉ trọng tâm cần nâng cấp.",
  "next_level_tip": "1-2 câu gợi ý bước đi cụ thể nhất để nâng cấp bài nói lên khoảng điểm tiếp theo (KHÔNG ghi con số điểm tuyệt đối đơn lẻ).",
  "criteria": {
    "grammar": "2-3 câu nhận xét có dẫn chứng cụ thể từ bài nói về độ đa dạng & độ chính xác cấu trúc câu theo VSTEP Band Descriptor (bỏ qua đuôi -s/-es/-ed chia động từ).",
    "vocabulary": "2-3 câu nhận xét có dẫn chứng cụ thể về vốn từ, độ tự nhiên, collocations/idioms và chỗ Vietlish/lặp từ (nếu có).",
    "pronunciation": "2-3 câu nhận xét sát ghi nhận audio về độ rõ âm, final sound gốc của từ, trọng âm từ/câu và ngữ điệu.",
    "fluency": "2-3 câu nhận xét sát ghi nhận audio về độ trôi chảy, tốc độ, nhịp nói, ngập ngừng và khả năng tự sửa lỗi.",
    "discourse_management": "2-3 câu nhận xét có dẫn chứng về độ bám sát đề, cách sắp xếp mạch ý, phát triển chi tiết/ví dụ và từ nối."
  },
  "pronunciation_fixes": [
    {
      "word": "từ phát âm chưa chuẩn hoặc mất final sound gốc",
      "ipa": "/phiên âm US IPA/",
      "issue_vi": "Mô tả nhẹ nhàng, dễ hiểu lỗi phát âm/trọng âm và mẹo đọc chuẩn"
    }
  ],
  "language_corrections": [
    {
      "id": 1,
      "original": "cụm từ gốc trong bài nói",
      "corrected": "cách diễn đạt chuẩn xác, tự nhiên hơn phù hợp năng lực học viên",
      "category": "Ngữ pháp | Vietlish | Từ vựng tự nhiên | Nâng cấp diễn đạt",
      "explanation_vi": "Giải thích ngắn gọn, tích cực lý do và hiệu quả của cách diễn đạt mới"
    }
  ],
  "idea_expansions": [
    {
      "where_vi": "Phần có thể đào sâu thêm",
      "issue_vi": "Gợi ý mở rộng thêm chi tiết, ví dụ hoặc góc nhìn để bài nói thuyết phục hơn",
      "suggested_en": "1-2 câu tiếng Anh mẫu tự nhiên",
      "meaning_vi": "Nghĩa tiếng Việt tương ứng"
    }
  ],
  "natural_spoken_version": "Phiên bản bài nói hoàn chỉnh, tự nhiên, giữ nguyên ý tưởng của học viên ở đúng mức suggested_level"
}`;
}

function roundQuarterStep(score: number): number {
  if (!Number.isFinite(score)) return 0;
  const clamped = Math.max(0, Math.min(10, score));
  return Math.round(clamped * 4) / 4;
}

function roundHalfStep(score: number): number {
  if (!Number.isFinite(score)) return 0;
  const clamped = Math.max(0, Math.min(10, score));
  return Math.round(clamped * 2) / 2;
}

function scoreToBandLabel(score: number): string {
  const r = roundQuarterStep(score);
  if (r >= 9.0) return "Đạt C1";
  if (r >= 8.75) return "Xấp xỉ C1";
  if (r >= 6.0) return "Đạt B2";
  if (r >= 5.75) return "Xấp xỉ B2";
  if (r >= 4.0) return "Đạt B1";
  if (r >= 3.75) return "Xấp xỉ B1";
  return "Chưa đạt B1";
}

function scoreToRange(score: number): ScoreRange {
  const r = roundQuarterStep(score);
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

function parseCriterionRange(rawRange: unknown, fallbackScore?: unknown): ScoreRange | null {
  if (rawRange && typeof rawRange === "object" && !Array.isArray(rawRange)) {
    const r = rawRange as Record<string, unknown>;
    const rawMin = Number(r.min);
    const rawMax = Number(r.max);
    if (Number.isFinite(rawMin) && Number.isFinite(rawMax)) {
      const low = roundHalfStep(Math.min(rawMin, rawMax));
      const high = roundHalfStep(Math.max(rawMin, rawMax));
      if (high - low === 0.5) {
        return { min: low, max: high };
      }
      const mid = (low + high) / 2;
      return scoreToRange(mid);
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
        if (high - low === 0.5) return { min: low, max: high };
        return scoreToRange((low + high) / 2);
      }
    }
  }
  const fb = parseHalfStepScore(fallbackScore);
  if (fb !== null) {
    return scoreToRange(fb);
  }
  return null;
}

function clampRangeMidpoint(range: ScoreRange, minMid: number, maxMid: number): ScoreRange {
  const mid = (range.min + range.max) / 2;
  const clamped = Math.max(minMid, Math.min(maxMid, mid));
  return clamped === mid ? range : scoreToRange(clamped);
}

function stripAbsoluteScores(text: string): string {
  return String(text || "")
    // Strip standalone single scores like "6.75/10" or "(7.0/10)" while keeping ranges like "6.5–7.0/10"
    .replace(/(?<![\d.,]\s*[-–—]\s*)[·]?\s*\(?\s*\b\d+(?:[.,]\d+)?\s*\/\s*10\s*\)?/gi, "")
    .replace(/\(\s*\d+(?:[.,]\d+)?\s*(?:điểm|đ|pts?)\s*\)/gi, "")
    .replace(/\b(?:band|mức điểm|số điểm)\s*\d+(?:[.,]\d+)?(?![\s]*[-–—][\s]*\d)\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function normalizeLevelBandLabel(rawBand: string, rawAssess: string): string {
  const combined = `${rawBand || ""} ${rawAssess || ""}`.toLowerCase();
  if (/xấp xỉ\s*c1|gần\s*(đạt\s*)?(mức\s*)?c1|c1-/.test(combined)) return "Xấp xỉ C1";
  if (/đạt\s*(mức\s*)?c1|\bc1\b/.test(combined)) return "Đạt C1";
  if (/xấp xỉ\s*b2|gần\s*(đạt\s*)?(mức\s*)?b2|b1\+|b2-/.test(combined)) return "Xấp xỉ B2";
  if (/đạt\s*(mức\s*)?b2|\bb2\b/.test(combined)) return "Đạt B2";
  if (/chưa\s*đạt\s*(mức\s*)?b1|dưới\s*b1|\ba1\b|\ba2\b/.test(combined)) return "Chưa đạt B1";
  if (/xấp xỉ\s*b1|gần\s*(đạt\s*)?(mức\s*)?b1|b1-/.test(combined)) return "Xấp xỉ B1";
  if (/đạt\s*(mức\s*)?b1|\bb1\b/.test(combined)) return "Đạt B1";
  return "Xấp xỉ B1";
}

const PLURAL_DETERMINERS = new Set([
  "many", "two", "three", "four", "five", "some", "several", "few", "both",
  "these", "those", "all", "other", "different", "various", "lots", "lot"
]);

function isIgnoredVerbInflectionPronFix(word: string, issueVi: string): boolean {
  const wLower = String(word || "").trim().toLowerCase().replace(/[^a-z']/g, "");
  const issueLower = String(issueVi || "").toLowerCase();
  const mentionsVerbInflection =
    /(?:đuôi|âm cuối|phát âm thiếu|nuốt âm|quên)\s*(?:chữ\s*)?["']?-?(?:ed|es|s)["']?/.test(issueLower) &&
    /(?:chia động từ|động từ|quá khứ|ngôi thứ 3|chủ ngữ số ít|đuôi\s*["']?-?ed["']?|âm\s*["']?-?ed["']?)/.test(issueLower);
  if (mentionsVerbInflection) return true;
  if (
    wLower.endsWith("ed") &&
    /(?:đuôi\s*["']?-?ed["']?|thiếu\s*["']?-?ed["']?|âm\s*\/?[tdɪd]+\/?\s*cuối|chia\s*quá\s*khứ)/.test(issueLower)
  ) {
    return true;
  }
  return false;
}

function isIgnoredVerbInflectionFix(original: string, corrected: string, category: string, explanation: string): boolean {
  const expLower = String(explanation || "").toLowerCase();
  if (
    (expLower.includes("chia động từ") || expLower.includes("ngôi thứ 3") || expLower.includes("chủ ngữ số ít")) &&
    /(?:thêm|thiếu|quên|đuôi)\s*["']?-?(?:s|es|ed)["']?/.test(expLower)
  ) {
    return true;
  }
  if (!String(category || "").toLowerCase().includes("ngữ pháp")) return false;

  const cleanTokens = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9'\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean);

  const origWords = cleanTokens(original);
  const corrWords = cleanTokens(corrected);
  if (origWords.length === 0 || origWords.length !== corrWords.length) return false;

  let diffIdx = -1;
  for (let i = 0; i < origWords.length; i++) {
    if (origWords[i] !== corrWords[i]) {
      if (diffIdx !== -1) return false;
      diffIdx = i;
    }
  }
  if (diffIdx === -1) return false;

  const wOrig = origWords[diffIdx];
  const wCorr = corrWords[diffIdx];
  const isAddingVerbS =
    wCorr === wOrig + "s" ||
    wCorr === wOrig + "es" ||
    (wOrig.endsWith("y") && wCorr === wOrig.slice(0, -1) + "ies");
  const isAddingVerbEd =
    wCorr === wOrig + "ed" ||
    wCorr === wOrig + "d" ||
    (wOrig.endsWith("y") && wCorr === wOrig.slice(0, -1) + "ied");

  if (isAddingVerbEd && /(?:phát âm|đuôi\s*["']?-?ed["']?|chia động từ)/.test(expLower)) {
    return true;
  }

  if (!isAddingVerbS) return false;

  const prevWord = diffIdx > 0 ? origWords[diffIdx - 1] : "";
  if (PLURAL_DETERMINERS.has(prevWord)) return false;

  const singularSubjects = new Set([
    "he", "she", "it", "this", "that", "which", "who", "everyone", "everybody",
    "someone", "somebody", "nobody", "nothing", "everything", "weather", "mother",
    "father", "mom", "dad", "friend", "brother", "sister", "teacher", "music", "travel", "travelling"
  ]);
  return singularSubjects.has(prevWord);
}

function parseHalfStepScore(val: unknown): number | null {
  if (val === null || val === undefined || val === "") return null;
  const n = Number(val);
  if (!Number.isFinite(n)) return null;
  const clamped = Math.max(0, Math.min(10, n));
  return Math.round(clamped * 2) / 2;
}

function extractRawJsonObject(rawText: string): Record<string, unknown> {
  const trimmed = String(rawText || "").trim();
  const unfenced = trimmed
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const tryParse = (str: string): unknown => {
    try {
      return JSON.parse(str);
    } catch (_e) {
      return JSON.parse(str.replace(/,\s*([}\]])/g, "$1"));
    }
  };

  let parsed: unknown;
  try {
    parsed = tryParse(unfenced);
  } catch (_e) {
    const firstBrace = unfenced.indexOf("{");
    const lastBrace = unfenced.lastIndexOf("}");
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      parsed = tryParse(unfenced.slice(firstBrace, lastBrace + 1));
    } else {
      throw _e;
    }
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Phản hồi AI không phải JSON object hợp lệ");
  }
  return parsed as Record<string, unknown>;
}

function normalizePronFixesList(rawList: unknown, limit = 6): Array<{ word: string; ipa: string; issue_vi: string }> {
  if (!Array.isArray(rawList)) return [];
  const seen = new Set<string>();
  const out: Array<{ word: string; ipa: string; issue_vi: string }> = [];
  for (const rawItem of rawList) {
    const p = (rawItem && typeof rawItem === "object" ? rawItem : {}) as Record<string, unknown>;
    const word = String(p.word || "").trim();
    const ipa = String(p.ipa || "").trim();
    const issue_vi = String(p.issue_vi || "").trim();
    if (!word || !issue_vi) continue;
    if (isIgnoredVerbInflectionPronFix(word, issue_vi)) continue;
    const normKey = word.toLowerCase().replace(/[^a-z0-9']/g, "");
    if (!normKey || seen.has(normKey)) continue;
    seen.add(normKey);
    out.push({ word, ipa, issue_vi });
    if (out.length >= limit) break;
  }
  return out;
}

function parseStage1AudioJson(rawText: string): Stage1AudioAnalysis {
  const obj = extractRawJsonObject(rawText);
  if (typeof obj.recognized_transcript !== "string") {
    throw new Error("Bước 1 thiếu trường recognized_transcript hợp lệ");
  }
  const transcript = obj.recognized_transcript.trim();
  const hasSpeech =
    typeof obj.has_english_speech === "boolean" ? obj.has_english_speech && transcript.length > 0 : transcript.length > 0;
  const pronRange = parseCriterionRange(obj.pronunciation_range, obj.pronunciation_band_estimate);
  const fluRange = parseCriterionRange(obj.fluency_range, obj.fluency_band_estimate);
  const pronEst = pronRange ? roundQuarterStep((pronRange.min + pronRange.max) / 2) : parseHalfStepScore(obj.pronunciation_band_estimate);
  const fluEst = fluRange ? roundQuarterStep((fluRange.min + fluRange.max) / 2) : parseHalfStepScore(obj.fluency_band_estimate);
  return {
    recognized_transcript: hasSpeech ? transcript : "",
    has_english_speech: hasSpeech,
    intelligibility: String(obj.intelligibility || "").trim(),
    hesitation_level: String(obj.hesitation_level || "").trim(),
    pronunciation_notes_vi: stripAbsoluteScores(String(obj.pronunciation_notes_vi || "")),
    fluency_notes_vi: stripAbsoluteScores(String(obj.fluency_notes_vi || "")),
    pronunciation_band_estimate: pronEst,
    fluency_band_estimate: fluEst,
    pronunciation_range: pronRange,
    fluency_range: fluRange,
    pronunciation_fixes: normalizePronFixesList(obj.pronunciation_fixes, 6)
  };
}

function extractGeminiCandidateText(geminiJson: Record<string, unknown>): string {
  const candidates = Array.isArray(geminiJson?.candidates) ? geminiJson.candidates : [];
  const firstCand = (candidates[0] && typeof candidates[0] === "object" ? candidates[0] : {}) as Record<string, unknown>;
  const finishReason = String(firstCand?.finishReason || "");
  const content = (firstCand?.content && typeof firstCand.content === "object" ? firstCand.content : {}) as Record<string, unknown>;
  const candParts = Array.isArray(content?.parts) ? content.parts : [];
  const nonThoughtText = candParts
    .filter((p: Record<string, unknown>) => !p?.thought && typeof p?.text === "string")
    .map((p: Record<string, unknown>) => String(p.text))
    .join("");
  const rawCandidate = nonThoughtText || String((candParts[0] as Record<string, unknown> | undefined)?.text || "");
  if (!String(rawCandidate).trim()) {
    throw new Error(`Phản hồi rỗng từ Gemini${finishReason ? ` (finishReason: ${finishReason})` : ""}`);
  }
  return rawCandidate;
}

const DEFAULT_GEMINI_MODEL = "gemini-3-flash-preview";
const KEY_DISABLED_COOLDOWN_MS = 30 * 60 * 1000;
const KEY_MODEL_404_COOLDOWN_MS = 30 * 60 * 1000;
const KEY_MODEL_429_RPM_COOLDOWN_MS = 65 * 1000;
const KEY_MODEL_429_RPD_COOLDOWN_MS = 5 * 60 * 1000;
const MODEL_503_COOLDOWN_MS = 15 * 1000;

// In-memory health & round-robin state (persisted across requests within the same Deno isolate)
const keyDisabledUntil = new Map<string, number>();
const keyModelCooldownUntil = new Map<string, number>();
const modelOverloadUntil = new Map<string, number>();
let rrKeyCursor = 0;

function parseApiKeyList(raw: string): string[] {
  return String(raw || "")
    .split(/[\s,;|\r\n]+/)
    .map(k => k.trim())
    .filter(k => k.length >= 20);
}

function loadGeminiApiKeys(): string[] {
  const keys: string[] = [];
  const append = (raw?: string) => {
    for (const k of parseApiKeyList(raw || "")) {
      if (!keys.includes(k)) keys.push(k);
    }
  };
  // Prioritize GEMINI_API_KEYS pool, then GEMINI_API_KEY, then numbered GEMINI_API_KEY_1..20
  append(Deno.env.get("GEMINI_API_KEYS"));
  append(Deno.env.get("GEMINI_API_KEY"));
  for (let i = 1; i <= 20; i++) {
    append(Deno.env.get(`GEMINI_API_KEY_${i}`));
  }
  return keys;
}

function getKeyModelCooldownKey(apiKey: string, modelName: string): string {
  return `${apiKey}::${modelName}`;
}

function buildGeminiGenerationConfig(
  modelName: string,
  opts: { temperature: number; maxOutputTokens: number; thinkingBudget: number; includeThinkingConfig?: boolean }
): Record<string, unknown> {
  const cfg: Record<string, unknown> = {
    temperature: opts.temperature,
    maxOutputTokens: opts.maxOutputTokens,
    responseMimeType: "application/json"
  };
  if (opts.includeThinkingConfig !== false) {
    const lower = String(modelName || "").toLowerCase();
    const isGemini3OrLatest =
      lower.includes("gemini-3") ||
      lower.includes("gemini-4") ||
      lower.includes("flash-latest") ||
      lower.includes("flash-lite-latest");
    const isGemini25 = lower.includes("2.5");
    if (isGemini3OrLatest) {
      const supportsMinimalLevel =
        lower.includes("flash-lite") || lower === "gemini-3-flash-preview";
      cfg.thinkingConfig = {
        thinkingLevel:
          opts.thinkingBudget <= 0 && supportsMinimalLevel
            ? "minimal"
            : opts.thinkingBudget >= 2048
              ? "medium"
              : "low"
      };
    } else if (isGemini25) {
      const isPro = lower.includes("-pro");
      cfg.thinkingConfig = {
        thinkingBudget: isPro ? Math.max(128, opts.thinkingBudget) : Math.max(0, opts.thinkingBudget)
      };
    }
  }
  return cfg;
}

function parseModelJson(rawText: string): Record<string, unknown> {
  const obj = extractRawJsonObject(rawText);
  const critObj =
    obj.criteria && typeof obj.criteria === "object" && !Array.isArray(obj.criteria)
      ? (obj.criteria as Record<string, unknown>)
      : null;
  const critScoresObj =
    obj.criterion_scores && typeof obj.criterion_scores === "object" && !Array.isArray(obj.criterion_scores)
      ? (obj.criterion_scores as Record<string, unknown>)
      : null;
  const critRangesObj =
    obj.criterion_ranges && typeof obj.criterion_ranges === "object" && !Array.isArray(obj.criterion_ranges)
      ? (obj.criterion_ranges as Record<string, unknown>)
      : null;
  const hasRealContent =
    (typeof obj.overall_comment === "string" && obj.overall_comment.trim().length > 0) ||
    (typeof obj.estimated_band === "string" && obj.estimated_band.trim().length > 0) ||
    (typeof obj.natural_spoken_version === "string" && obj.natural_spoken_version.trim().length > 0) ||
    Boolean(critObj && Object.values(critObj).some(v => typeof v === "string" && v.trim().length > 0)) ||
    Boolean(critScoresObj && Object.values(critScoresObj).some(v => typeof v === "number" && Number.isFinite(v))) ||
    Boolean(critRangesObj && Object.values(critRangesObj).some(v => v && typeof v === "object"));
  if (!hasRealContent) {
    throw new Error("Phản hồi AI thiếu nội dung chấm bài hợp lệ");
  }
  return obj;
}

interface AttemptRow {
  id: string;
  user_id: string;
  topic_id: string;
  topic_title?: string;
  question_id: string;
  prompt_text?: string;
  target_level?: string;
  take_number?: number;
  duration_sec?: number;
  transcript?: string;
  audio_path?: string;
  is_submitted?: boolean;
  submitted_at?: string;
  ai_status?: string;
  ai_release_at?: string;
  created_at?: string;
}

interface ReviewRow {
  id: string;
  attempt_id: string;
  user_id?: string;
  question_id?: string;
  grade_count?: number;
  retry_count?: number;
  release_at?: string;
  status?: string;
  review_json?: Record<string, unknown> | null;
  updated_at?: string;
}

async function claimGradingLock(
  admin: SupabaseClient,
  att: AttemptRow,
  existingReview: ReviewRow | null,
  forceTeacher: boolean
): Promise<boolean> {
  const staleSec = Math.floor(STALE_GRADING_MS / 1000);
  try {
    const { data: rpcData, error: rpcErr } = await admin.rpc("claim_speaking_attempt_lock", {
      p_attempt_id: att.id,
      p_stale_seconds: staleSec,
      p_force: Boolean(forceTeacher)
    });
    if (!rpcErr && typeof rpcData === "boolean") {
      return rpcData;
    }
    const errMsg = String(rpcErr?.message || "");
    const errCode = String(rpcErr?.code || "");
    const isMissingRpc =
      errCode === "PGRST202" ||
      errCode === "42883" ||
      /claim_speaking_attempt_lock|schema cache|does not exist/i.test(errMsg);
    if (!isMissingRpc && rpcErr) {
      return false;
    }
  } catch (_e) {
    // Fallback to conditional PostgREST update below
  }

  if (forceTeacher) {
    await admin.from("speaking_attempts").update({ ai_status: "grading" }).eq("id", att.id);
    return true;
  }

  if (att.ai_status !== "grading") {
    const { data: claimedRows, error: claimErr } = await admin
      .from("speaking_attempts")
      .update({ ai_status: "grading" })
      .eq("id", att.id)
      .neq("ai_status", "grading")
      .select("id");
    if (claimErr) return false;
    return Array.isArray(claimedRows) && claimedRows.length > 0;
  }

  if (isGradingLockActive(att, existingReview, Date.now())) {
    return false;
  }

  // Reclaim stale lock atomically via updated_at CAS on existingReview if available
  if (existingReview && existingReview.id && existingReview.updated_at) {
    const { data: reclaimed } = await admin
      .from("speaking_ai_reviews")
      .update({ status: "grading", updated_at: new Date().toISOString() })
      .eq("id", existingReview.id)
      .eq("updated_at", existingReview.updated_at)
      .select("id");
    if (!Array.isArray(reclaimed) || reclaimed.length === 0) {
      return false;
    }
  }
  await admin.from("speaking_attempts").update({ ai_status: "grading" }).eq("id", att.id);
  return true;
}

async function isAttemptSuperseded(admin: SupabaseClient, att: AttemptRow): Promise<boolean> {
  try {
    const { data: latestSub } = await admin
      .from("speaking_attempts")
      .select("id, submitted_at, created_at")
      .eq("user_id", att.user_id)
      .eq("question_id", att.question_id)
      .eq("is_submitted", true)
      .order("submitted_at", { ascending: false, nullsFirst: false })
      .limit(1)
      .maybeSingle();

    if (!latestSub || latestSub.id === att.id) return false;
    const latestMs = new Date(latestSub.submitted_at || latestSub.created_at || 0).getTime();
    const attMs = new Date(att.submitted_at || att.created_at || 0).getTime();
    return latestMs >= attMs;
  } catch (_e) {
    return false;
  }
}

function isGradingLockActive(att: AttemptRow, rev: ReviewRow | null, nowMs: number): boolean {
  const isAttGrading = att.ai_status === "grading";
  const isRevGrading = Boolean(rev && rev.attempt_id === att.id && rev.status === "grading");
  if (!isAttGrading && !isRevGrading) return false;
  const refIso = (rev && rev.attempt_id === att.id && rev.updated_at) || att.submitted_at || att.created_at;
  if (!refIso) return false;
  const refMs = new Date(refIso).getTime();
  return !isNaN(refMs) && nowMs - refMs < STALE_GRADING_MS;
}

async function gradeSingleAttempt(
  admin: SupabaseClient,
  geminiApiKeys: string[],
  geminiModel: string,
  att: AttemptRow,
  existingReview: ReviewRow | null,
  options: {
    isTeacherOrCron: boolean;
    forceTeacher?: boolean;
    releaseNow: boolean;
    timeBudgetMs?: number;
    transcribeModel?: string;
    gradeModel?: string;
    overridePromptText?: string;
    overrideTopicTitle?: string;
    overrideTargetLevel?: string;
  }
) {
  const reviewId = existingReview?.id || `${att.user_id}__${att.question_id}`;
  const nowMs = Date.now();
  const hasExistingReadyReview = Boolean(
    existingReview && existingReview.attempt_id === att.id && existingReview.status === "ready"
  );

  // Deduplication: if this exact attempt is already graded, return cached review unless teacher forced re-grade
  if (hasExistingReadyReview && !options.forceTeacher) {
    const cachedReleaseAt = existingReview?.release_at || att.ai_release_at || new Date(nowMs).toISOString();
    const isAlreadyRel = new Date(cachedReleaseAt).getTime() <= nowMs;
    return {
      ok: true,
      status: 200,
      ai_status: isAlreadyRel ? "ready" : "scheduled",
      release_at: cachedReleaseAt,
      transcript_source: String((existingReview?.review_json as Record<string, unknown>)?.transcript_source || "audio"),
      recognized_transcript: String(
        (existingReview?.review_json as Record<string, unknown>)?.recognized_transcript ?? att.transcript ?? ""
      ).trim(),
      review_json: existingReview?.review_json || undefined
    };
  }

  const prevCount = existingReview?.grade_count || 0;
  const prevRetry = existingReview?.retry_count || 0;

  if (!options.isTeacherOrCron && prevCount >= MAX_STUDENT_GRADES_PER_QUESTION) {
    return {
      ok: false,
      status: 429,
      error: `Bạn đã dùng hết ${MAX_STUDENT_GRADES_PER_QUESTION} lượt chấm AI cho câu hỏi này.`
    };
  }

  // Fast-path concurrency guard before atomic lock claim
  if (!options.forceTeacher && isGradingLockActive(att, existingReview, nowMs)) {
    return {
      ok: true,
      status: 200,
      ai_status: "grading",
      release_at: existingReview?.release_at || att.ai_release_at || new Date(nowMs + RELEASE_DELAY_HOURS * 3600 * 1000).toISOString(),
      recognized_transcript: String(att.transcript || "").trim()
    };
  }

  // Claim atomic row lock BEFORE downloading audio or calling Gemini
  const lockAcquired = await claimGradingLock(admin, att, existingReview, Boolean(options.forceTeacher));
  if (!lockAcquired) {
    return {
      ok: true,
      status: 200,
      ai_status: "grading",
      release_at: existingReview?.release_at || att.ai_release_at || new Date(nowMs + RELEASE_DELAY_HOURS * 3600 * 1000).toISOString(),
      recognized_transcript: String(att.transcript || "").trim()
    };
  }

  const browserTranscript = String(att.transcript || "").trim();
  const wordCount = browserTranscript.split(/\s+/).filter(Boolean).length;
  const targetLevel =
    String(options.overrideTargetLevel || att.target_level || "B1").toUpperCase() === "B2"
      ? "B2"
      : "B1";
  const topicTitle = String(options.overrideTopicTitle || att.topic_title || att.topic_id || "Speaking Part 1").trim();
  const promptText = String(options.overridePromptText || att.prompt_text || att.question_id || "").trim();

  const lockNowMs = Date.now();
  const lockNowIso = new Date(lockNowMs).toISOString();
  const submittedMs = new Date(att.submitted_at || att.created_at || lockNowMs).getTime();
  const baseSubmitMs = isNaN(submittedMs) ? lockNowMs : submittedMs;

  let releaseAtIso = new Date(baseSubmitMs + RELEASE_DELAY_HOURS * 60 * 60 * 1000).toISOString();
  if (options.isTeacherOrCron && options.releaseNow) {
    releaseAtIso = lockNowIso;
  } else if (existingReview && existingReview.attempt_id === att.id && existingReview.release_at) {
    releaseAtIso = existingReview.release_at;
  } else if (att.ai_release_at) {
    releaseAtIso = att.ai_release_at;
  }

  const restoreAttemptOnPreservedReady = async () => {
    const existingRelIso = existingReview?.release_at || releaseAtIso;
    const isAlreadyRel = new Date(existingRelIso).getTime() <= Date.now();
    await admin
      .from("speaking_attempts")
      .update({ ai_status: isAlreadyRel ? "ready" : "scheduled", ai_release_at: existingRelIso })
      .eq("id", att.id);
  };

  try {
    await admin
      .from("speaking_attempts")
      .update({
        ai_status: "grading",
        ai_release_at: releaseAtIso,
        target_level: targetLevel,
        topic_title: topicTitle,
        prompt_text: promptText
      })
      .eq("id", att.id);

    if (!hasExistingReadyReview) {
      await admin.from("speaking_ai_reviews").upsert(
        {
          id: reviewId,
          attempt_id: att.id,
          user_id: att.user_id,
          topic_id: att.topic_id || "",
          topic_title: topicTitle,
          question_id: att.question_id,
          prompt_text: promptText,
          target_level: targetLevel,
          status: "grading",
          release_at: releaseAtIso,
          error_message: "",
          grade_count: prevCount,
          retry_count: prevRetry,
          updated_at: new Date().toISOString()
        },
        { onConflict: "id" }
      );
    }

    // Kiểm tra checkpoint Bước 1 (audio đã được nghe & chép lời sẵn từ lần chạy trước cùng attempt_id)
    const rawCachedStage1 =
      !options.forceTeacher &&
      existingReview &&
      existingReview.attempt_id === att.id &&
      existingReview.review_json &&
      typeof existingReview.review_json === "object"
        ? ((existingReview.review_json as Record<string, unknown>).stage1_cache as Record<string, unknown> | undefined)
        : undefined;

    let stage1Result: Stage1AudioAnalysis | null =
      rawCachedStage1 &&
      rawCachedStage1.attempt_id === att.id &&
      typeof rawCachedStage1.recognized_transcript === "string"
        ? {
            attempt_id: att.id,
            recognized_transcript: String(rawCachedStage1.recognized_transcript || "").trim(),
            has_english_speech: Boolean(rawCachedStage1.has_english_speech),
            intelligibility: String(rawCachedStage1.intelligibility || "").trim(),
            hesitation_level: String(rawCachedStage1.hesitation_level || "").trim(),
            pronunciation_notes_vi: String(rawCachedStage1.pronunciation_notes_vi || "").trim(),
            fluency_notes_vi: String(rawCachedStage1.fluency_notes_vi || "").trim(),
            pronunciation_band_estimate: parseHalfStepScore(rawCachedStage1.pronunciation_band_estimate),
            fluency_band_estimate: parseHalfStepScore(rawCachedStage1.fluency_band_estimate),
            pronunciation_range: parseCriterionRange(rawCachedStage1.pronunciation_range, rawCachedStage1.pronunciation_band_estimate),
            fluency_range: parseCriterionRange(rawCachedStage1.fluency_range, rawCachedStage1.fluency_band_estimate),
            pronunciation_fixes: normalizePronFixesList(rawCachedStage1.pronunciation_fixes, 6)
          }
        : null;

    let audioBase64 = "";
    let audioMimeType = "audio/webm";
    let audioTooLarge = false;
    let audioDownloadErrorMsg = "";

    if (!stage1Result && att.audio_path) {
      for (let dlTry = 0; dlTry < 2; dlTry++) {
        try {
          const { data: audioBlob, error: dlErr } = await promiseWithTimeout(
            admin.storage.from(AUDIO_BUCKET).download(att.audio_path),
            STORAGE_DOWNLOAD_TIMEOUT_MS,
            "Storage download"
          );
          if (!dlErr && audioBlob && audioBlob.size > 0) {
            if (audioBlob.size > MAX_INLINE_AUDIO_BYTES) {
              audioTooLarge = true;
              break;
            }
            const rawAb = await audioBlob.arrayBuffer();
            if (rawAb.byteLength > MAX_INLINE_AUDIO_BYTES) {
              audioTooLarge = true;
              break;
            }
            const rawMime = resolveCleanAudioMimeType(att.audio_path, audioBlob.type);
            const cleaned = trimCorruptedAudioPrefix(rawAb, rawMime);
            if (cleaned.buffer.byteLength > MAX_INLINE_AUDIO_BYTES) {
              audioTooLarge = true;
              break;
            }
            audioBase64 = arrayBufferToBase64(cleaned.buffer);
            audioMimeType = cleaned.mimeType;
            break;
          }
          if (dlErr) {
            audioDownloadErrorMsg = dlErr.message || "Storage download error";
          }
        } catch (dlCatchErr) {
          audioDownloadErrorMsg = dlCatchErr instanceof Error ? dlCatchErr.message : "Storage download timeout";
          if (dlTry === 0) {
            await new Promise(r => setTimeout(r, 600));
          }
        }
      }
    }

    let usedAudio = Boolean(stage1Result || audioBase64);
    let audioFallbackReason = "";
    if (!usedAudio) {
      if (audioTooLarge) {
        audioFallbackReason = "File ghi âm quá lớn (> 14 MB) nên AI chấm tạm theo transcript trình duyệt.";
      } else if (att.audio_path) {
        audioFallbackReason = audioDownloadErrorMsg
          ? `Không tải được file ghi âm (${audioDownloadErrorMsg.slice(0, 80)}) nên AI chấm tạm theo transcript trình duyệt.`
          : "File ghi âm rỗng hoặc không đọc được nên AI chấm tạm theo transcript trình duyệt.";
      } else {
        audioFallbackReason = "Bài nộp không có tệp ghi âm nên AI chấm theo transcript trình duyệt.";
      }
    }

    if (!stage1Result && !audioBase64 && audioTooLarge && wordCount < 3) {
      if (hasExistingReadyReview) {
        await restoreAttemptOnPreservedReady();
      } else {
        await admin
          .from("speaking_attempts")
          .update({ ai_status: "no_audio" })
          .eq("id", att.id);
      }
      return {
        ok: false,
        status: 400,
        error: "File ghi âm quá lớn (> 14 MB) và không có transcript văn bản để chấm thay thế."
      };
    }

    if (!stage1Result && !audioBase64 && wordCount < 2) {
      const noAudioMsg =
        "Bản nộp không có tệp âm thanh và không có transcript văn bản để chấm (thường do học viên chưa cấp quyền micro hoặc dùng trình duyệt trong Zalo/Facebook). Học viên cần ghi âm lại và nộp lại.";
      const nowIsoNoAudio = new Date().toISOString();
      if (hasExistingReadyReview) {
        await restoreAttemptOnPreservedReady();
      } else if (!options.forceTeacher && (await isAttemptSuperseded(admin, att))) {
        await admin.from("speaking_attempts").update({ ai_status: "no_audio" }).eq("id", att.id);
      } else {
        await admin.from("speaking_ai_reviews").upsert(
          {
            id: reviewId,
            attempt_id: att.id,
            user_id: att.user_id,
            topic_id: att.topic_id || "",
            topic_title: topicTitle,
            question_id: att.question_id,
            prompt_text: promptText,
            target_level: targetLevel,
            status: "no_audio",
            release_at: att.ai_release_at || nowIsoNoAudio,
            error_message: noAudioMsg,
            grade_count: existingReview?.grade_count || 0,
            retry_count: MAX_AUTO_RETRIES,
            updated_at: nowIsoNoAudio
          },
          { onConflict: "id" }
        );
        await admin
          .from("speaking_attempts")
          .update({ ai_status: "no_audio" })
          .eq("id", att.id);
      }

      return {
        ok: false,
        status: 400,
        error: noAudioMsg
      };
    }

    const RETIRED_MODELS = new Set(["gemini-2.0-flash", "gemini-2.0-flash-lite", "gemini-2.0-flash-exp"]);
    const HIGH_TIER_TIMEOUT_CAP_MS = 25 * 1000;
    const isHighTierSlowCapModel = (modelName: string): boolean => {
      const low = String(modelName || "").toLowerCase();
      return (
        low.startsWith("gemini-4-") ||
        low === "gemini-3.5-flash" ||
        low === "gemini-3.6-flash" ||
        low === "gemini-3.7-flash" ||
        low === "gemini-3.8-flash"
      );
    };

    const normalizeModelList = (list: string[]): string[] =>
      Array.from(new Set(list)).filter(m => Boolean(m) && !RETIRED_MODELS.has(m));

    // Bước 1 (nghe audio): ưu tiên các model nhanh, ổn định, hỗ trợ audio mượt
    const transcribeModels = normalizeModelList([
      options.transcribeModel || "",
      geminiModel,
      "gemini-3-flash-preview",
      "gemini-3.5-flash-lite",
      "gemini-3.1-flash-lite",
      "gemini-flash-lite-latest",
      "gemini-2.5-flash",
      "gemini-2.5-flash-lite"
    ]);

    // Bước 2 (chấm điểm & sửa lỗi VSTEP): ưu tiên model cao hơn (gemini-4-hydrogen -> gemini-3.5-flash),
    // tự động rơi ngay xuống gemini-3-flash-preview / flash-lite nếu gặp 503 quá tải hoặc 429
    const gradeModels = normalizeModelList([
      options.gradeModel || "",
      "gemini-4-hydrogen",
      "gemini-3.5-flash",
      geminiModel,
      "gemini-3-flash-preview",
      "gemini-3.5-flash-lite",
      "gemini-3.1-flash-lite",
      "gemini-flash-lite-latest",
      "gemini-2.5-flash",
      "gemini-2.5-flash-lite"
    ]);

    const extractGeminiErrorMessage = (rawText: string): string => {
      const trimmed = String(rawText || "").trim();
      if (!trimmed) return "";
      try {
        const parsed = JSON.parse(trimmed);
        const msg = parsed?.error?.message || parsed?.message;
        if (msg) return String(msg).replace(/\s+/g, " ").trim();
      } catch (_e) {
        // keep raw text fallback
      }
      return trimmed.replace(/\s+/g, " ").trim();
    };

    const attemptDeadlineMs = Date.now() + (options.timeBudgetMs || 115_000);

    const callGeminiStage = async (cfg: {
      models: string[];
      parts: Array<Record<string, unknown>>;
      temperature: number;
      maxOutputTokens: number;
      thinkingBudget: number;
      perReqTimeoutMs: number;
    }) => {
      let okRes: Response | null = null;
      let usedModel = "";
      const errors: Array<{ model: string; keyIdx: number; status: number; detail: string }> = [];
      const keyCount = geminiApiKeys.length;
      const startKeyOffset = keyCount > 0 ? rrKeyCursor++ % keyCount : 0;

      const buildRotatedKeyIndices = (modelName: string, allowCooledFallback: boolean): number[] => {
        const now = Date.now();
        const ready: number[] = [];
        const cooled: Array<{ idx: number; until: number }> = [];
        const disabled: Array<{ idx: number; until: number }> = [];
        for (let step = 0; step < keyCount; step++) {
          const idx = (startKeyOffset + step) % keyCount;
          const apiKey = geminiApiKeys[idx];
          const disUntil = keyDisabledUntil.get(apiKey) || 0;
          if (disUntil > now) {
            if (allowCooledFallback) disabled.push({ idx, until: disUntil });
            continue;
          }
          const kmUntil = keyModelCooldownUntil.get(getKeyModelCooldownKey(apiKey, modelName)) || 0;
          if (kmUntil > now) {
            // Never retry cached 404 model-unavailable pairs during fallback
            if (allowCooledFallback && kmUntil - now <= KEY_MODEL_429_RPD_COOLDOWN_MS) {
              cooled.push({ idx, until: kmUntil });
            }
            continue;
          }
          ready.push(idx);
        }
        if (ready.length > 0) return ready;
        if (allowCooledFallback && cooled.length > 0) {
          cooled.sort((a, b) => a.until - b.until);
          return [cooled[0].idx];
        }
        if (allowCooledFallback && disabled.length > 0) {
          disabled.sort((a, b) => a.until - b.until);
          return [disabled[0].idx];
        }
        return [];
      };

      const runPass = async (allowCooledFallback: boolean) => {
        let stopAllModels = false;
        for (let mIdx = 0; mIdx < cfg.models.length; mIdx++) {
          const modelName = cfg.models[mIdx];
          if (stopAllModels || okRes) break;
          const remainingBeforeModel = attemptDeadlineMs - Date.now();
          if (remainingBeforeModel < 8000) break;

          if (!allowCooledFallback) {
            const ovUntil = modelOverloadUntil.get(modelName) || 0;
            if (ovUntil > Date.now()) continue;
          }

          const keyIndices = buildRotatedKeyIndices(modelName, allowCooledFallback);
          if (keyIndices.length === 0) continue;
          const hasFallbackModels = mIdx < cfg.models.length - 1;
          const modelTimeoutCap =
            hasFallbackModels && isHighTierSlowCapModel(modelName)
              ? Math.min(cfg.perReqTimeoutMs, HIGH_TIER_TIMEOUT_CAP_MS)
              : cfg.perReqTimeoutMs;

          for (const keyIdx of keyIndices) {
            if (stopAllModels || okRes) break;
            const remainingBeforeKey = attemptDeadlineMs - Date.now();
            if (remainingBeforeKey < 8000) break;

            const apiKey = geminiApiKeys[keyIdx];
            const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
            let reqStatus = 500;
            let reqErrText = "";
            let includeThinkingConfig = true;
            let moveToNextModel = false;

            for (let attempt = 0; attempt < 2; attempt++) {
              const remainingMs = attemptDeadlineMs - Date.now();
              if (remainingMs < 8000) break;
              const reqTimeoutMs = Math.min(modelTimeoutCap, remainingMs);
              try {
                const res = await fetchWithTimeout(
                  endpoint,
                  {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      contents: [{ role: "user", parts: cfg.parts }],
                      generationConfig: buildGeminiGenerationConfig(modelName, {
                        temperature: cfg.temperature,
                        maxOutputTokens: cfg.maxOutputTokens,
                        thinkingBudget: cfg.thinkingBudget,
                        includeThinkingConfig
                      })
                    })
                  },
                  reqTimeoutMs
                );
                if (res.ok) {
                  okRes = res;
                  usedModel = modelName;
                  break;
                }
                reqStatus = res.status;
                reqErrText = await res.text().catch(() => "");
                const cleanErrMsg = extractGeminiErrorMessage(reqErrText);

                // Nếu model từ chối thinkingConfig (HTTP 400 kể cả message chung "invalid argument"), thử lại ngay không kèm thinkingConfig
                if (res.status === 400 && includeThinkingConfig && !/api[_\s-]?key/i.test(cleanErrMsg)) {
                  includeThinkingConfig = false;
                  continue;
                }

                // 401/403 hoặc API key lỗi -> vô hiệu hóa tạm key này và chuyển ngay sang key kế tiếp
                if (
                  res.status === 401 ||
                  res.status === 403 ||
                  (res.status === 400 && /api[_\s-]?key/i.test(cleanErrMsg))
                ) {
                  keyDisabledUntil.set(apiKey, Date.now() + KEY_DISABLED_COOLDOWN_MS);
                  break;
                }

                // 404 -> model không mở cho project/key này -> cache 30 phút và thử key/model khác
                if (res.status === 404) {
                  keyModelCooldownUntil.set(
                    getKeyModelCooldownKey(apiKey, modelName),
                    Date.now() + KEY_MODEL_404_COOLDOWN_MS
                  );
                  break;
                }

                // 429 -> key+model này chạm quota -> đặt cooldown và xoay ngay sang key kế tiếp!
                if (res.status === 429) {
                  const isDailyQuota = /perday|daily|limit:\s*0|plan and billing|exceeded your current quota/i.test(
                    cleanErrMsg
                  );
                  keyModelCooldownUntil.set(
                    getKeyModelCooldownKey(apiKey, modelName),
                    Date.now() + (isDailyQuota ? KEY_MODEL_429_RPD_COOLDOWN_MS : KEY_MODEL_429_RPM_COOLDOWN_MS)
                  );
                  break;
                }

                // 503 (high demand) thường quá tải toàn model -> chuyển thẳng sang model dự phòng nhanh hơn
                if (res.status === 503) {
                  modelOverloadUntil.set(modelName, Date.now() + MODEL_503_COOLDOWN_MS);
                  moveToNextModel = true;
                  break;
                }

                // 400 thật (file audio hỏng / payload không hợp lệ) sẽ giống nhau ở mọi key/model
                if (res.status === 400) {
                  stopAllModels = true;
                  break;
                }

                // 500/502/504 -> nếu chỉ có 1 key thì thử lại 1 lần, nếu có nhiều key thì chuyển nhanh sang key khác
                if (
                  (res.status === 500 || res.status === 502 || res.status === 504) &&
                  keyCount === 1 &&
                  attempt === 0 &&
                  attemptDeadlineMs - Date.now() >= 18000
                ) {
                  await new Promise(r => setTimeout(r, 700 + Math.floor(Math.random() * 600)));
                  continue;
                }
                break;
              } catch (fetchErr) {
                const isAbort = fetchErr instanceof Error && fetchErr.name === "AbortError";
                reqStatus = isAbort ? 504 : 503;
                reqErrText = isAbort
                  ? `Gemini timeout (${Math.round(reqTimeoutMs / 1000)}s)`
                  : fetchErr instanceof Error
                    ? fetchErr.message
                    : "Network error";
                if (isAbort) {
                  // Model phản hồi quá chậm -> chuyển sang model nhanh hơn
                  moveToNextModel = true;
                  break;
                }
                if (keyCount === 1 && attempt === 0 && attemptDeadlineMs - Date.now() >= 20000) {
                  await new Promise(r => setTimeout(r, 700 + Math.floor(Math.random() * 600)));
                  continue;
                }
                break;
              }
            }

            if (okRes) break;
            errors.push({
              model: modelName,
              keyIdx: keyIdx + 1,
              status: reqStatus,
              detail: extractGeminiErrorMessage(reqErrText)
            });
            if (moveToNextModel) break;
          }
        }
      };

      await runPass(false);
      // Nếu toàn bộ các cặp (key, model) đều đang nằm trong cooldown 429/503 từ request trước, thử thêm 1 lượt nhẹ
      if (!okRes && errors.length === 0 && attemptDeadlineMs - Date.now() >= 10000) {
        await runPass(true);
      }

      return { okRes, usedModel, errors };
    };

    const failWithRetryOrPreserve = async (
      stageLabel: string,
      lastStatus: number,
      conciseDetail: string,
      isPermanentBadAudio = false
    ) => {
      const reasonLabel =
        lastStatus === 504
          ? `AI xử lý quá thời gian chờ ở ${stageLabel}`
          : lastStatus === 429
            ? `AI tạm chạm giới hạn lượt gọi ở ${stageLabel}`
            : `AI tạm gặp lỗi ở ${stageLabel}`;

      if (hasExistingReadyReview) {
        await restoreAttemptOnPreservedReady();
        return {
          ok: false,
          status: 502,
          rateLimited: lastStatus === 429,
          error: `${reasonLabel} (${lastStatus}) — đã giữ nguyên bài sửa cũ.`
        };
      }

      if (!options.forceTeacher && (await isAttemptSuperseded(admin, att))) {
        await admin.from("speaking_attempts").update({ ai_status: "" }).eq("id", att.id);
        return {
          ok: false,
          status: 409,
          error: "Đã có bản nộp mới hơn cho câu hỏi này."
        };
      }

      const rawNextRetry = prevRetry + 1;
      const nextRetry = isPermanentBadAudio && rawNextRetry >= 2 ? MAX_AUTO_RETRIES : rawNextRetry;
      const errNowIso = new Date().toISOString();
      const errPayload: Record<string, unknown> = {
        id: reviewId,
        attempt_id: att.id,
        user_id: att.user_id,
        topic_id: att.topic_id || "",
        topic_title: topicTitle,
        question_id: att.question_id,
        prompt_text: promptText,
        target_level: targetLevel,
        status: "error",
        release_at: releaseAtIso,
        error_message: `Gemini ${stageLabel} lỗi (${lastStatus}): ${conciseDetail.slice(0, 210)}`,
        grade_count: prevCount,
        retry_count: nextRetry,
        updated_at: errNowIso
      };
      // Nếu Bước 1 đã nghe xong, giữ nguyên stage1_cache để lần tự chấm lại sau nhảy thẳng vào Bước 2!
      if (stage1Result) {
        errPayload.review_json = {
          stage1_cache: { ...stage1Result, attempt_id: att.id }
        };
      }

      await admin.from("speaking_ai_reviews").upsert(errPayload, { onConflict: "id" });
      await admin
        .from("speaking_attempts")
        .update({ ai_status: "pending_retry", ai_release_at: releaseAtIso })
        .eq("id", att.id);

      return {
        ok: false,
        status: 502,
        rateLimited: lastStatus === 429,
        error: `${reasonLabel} (${lastStatus}) — đã xếp hàng đợi tự chấm lại (lần ${nextRetry}/${MAX_AUTO_RETRIES}).`
      };
    };

    // ========================================================================
    // BƯỚC 1: CHỈ NGHE AUDIO & CHÉP NGUYÊN VĂN + GHI NHẬN PHÁT ÂM / TRÔI CHẢY
    // (temperature = 0.0, thinkingBudget = 0 -> cực nhanh & chính xác cho bài dài)
    // ========================================================================
    let stage1ModelUsed = "";
    if (!stage1Result && audioBase64) {
      const stage1Prompt = buildAudioTranscribePrompt({
        topicTitle,
        promptText,
        durationSec: Number(att.duration_sec) || 0
      });
      const stage1Parts: Array<Record<string, unknown>> = [
        { inlineData: { mimeType: audioMimeType, data: audioBase64 } },
        { text: stage1Prompt }
      ];

      const s1Call = await callGeminiStage({
        models: transcribeModels,
        parts: stage1Parts,
        temperature: 0.0,
        maxOutputTokens: 4096,
        thinkingBudget: 0,
        perReqTimeoutMs: GEMINI_TRANSCRIBE_TIMEOUT_MS
      });

      if (!s1Call.okRes) {
        const hitAudioBadRequest =
          wordCount >= 3 && s1Call.errors.some(e => e.status === 400 && !/api[_\s-]?key/i.test(e.detail));
        if (hitAudioBadRequest) {
          usedAudio = false;
          audioFallbackReason = "File ghi âm bị lỗi cấu trúc/định dạng nên AI chấm tạm theo transcript trình duyệt.";
        } else {
          const pErr =
            s1Call.errors.find(e => e.status !== 404 && e.status !== 403) ||
            s1Call.errors.find(e => e.status !== 404) ||
            s1Call.errors[0] || { model: geminiModel, keyIdx: 1, status: 500, detail: "" };
          const tried = s1Call.errors
            .slice(-6)
            .map(e => `${e.model}#k${e.keyIdx}:${e.status}`)
            .join(", ");
          const detail = pErr.detail ? `${pErr.detail.slice(0, 120)} [${geminiApiKeys.length} keys: ${tried}]` : tried;
          return await failWithRetryOrPreserve("Bước 1 (nghe audio)", pErr.status, detail, pErr.status === 400 && wordCount < 3);
        }
      } else {
        stage1ModelUsed = s1Call.usedModel;
        try {
          const s1Json = (await s1Call.okRes.json()) as Record<string, unknown>;
          const s1RawText = extractGeminiCandidateText(s1Json);
          stage1Result = {
            ...parseStage1AudioJson(s1RawText),
            attempt_id: att.id
          };
          usedAudio = true;

          // Lưu checkpoint ngay sau Bước 1: cập nhật transcript chuẩn & cache phân tích âm thanh
          try {
            await admin
              .from("speaking_attempts")
              .update({ transcript: stage1Result.recognized_transcript })
              .eq("id", att.id);
            if (!hasExistingReadyReview) {
              await admin.from("speaking_ai_reviews").upsert(
                {
                  id: reviewId,
                  attempt_id: att.id,
                  user_id: att.user_id,
                  topic_id: att.topic_id || "",
                  topic_title: topicTitle,
                  question_id: att.question_id,
                  prompt_text: promptText,
                  target_level: targetLevel,
                  status: "grading",
                  release_at: releaseAtIso,
                  review_json: { stage1_cache: { ...stage1Result, attempt_id: att.id } },
                  error_message: "",
                  grade_count: prevCount,
                  retry_count: prevRetry,
                  updated_at: new Date().toISOString()
                },
                { onConflict: "id" }
              );
            }
          } catch (_ckptErr) {}
        } catch (s1ParseErr) {
          const parseMsg = s1ParseErr instanceof Error ? s1ParseErr.message : "JSON Bước 1 không hợp lệ";
          return await failWithRetryOrPreserve("Bước 1 (đọc transcript)", 502, parseMsg);
        }
      }
    }

    // ========================================================================
    // BƯỚC 2: CHẤM & SỬA BÀI THEO CHUẨN VSTEP (TEXT-ONLY — SIÊU NHANH & ỔN ĐỊNH)
    // ========================================================================
    const lockedTranscript =
      usedAudio && stage1Result ? stage1Result.recognized_transcript : browserTranscript;

    const stage2Prompt = buildSpeakingGradingPrompt({
      topicId: att.topic_id || "",
      questionId: att.question_id || "",
      topicTitle,
      promptText,
      spokenTranscript: lockedTranscript,
      durationSec: Number(att.duration_sec) || 0,
      targetLevel,
      hasAudio: Boolean(usedAudio && stage1Result),
      audioAnalysis: usedAudio ? stage1Result : null
    });

    const s2Call = await callGeminiStage({
      models: gradeModels,
      parts: [{ text: stage2Prompt }],
      temperature: 0.15,
      maxOutputTokens: 8192,
      thinkingBudget: 2048,
      perReqTimeoutMs: GEMINI_GRADE_TIMEOUT_MS
    });

    if (!s2Call.okRes) {
      const pErr =
        s2Call.errors.find(e => e.status !== 404 && e.status !== 403) ||
        s2Call.errors.find(e => e.status !== 404) ||
        s2Call.errors[0] || { model: geminiModel, keyIdx: 1, status: 500, detail: "" };
      const tried = s2Call.errors
        .slice(-6)
        .map(e => `${e.model}#k${e.keyIdx}:${e.status}`)
        .join(", ");
      const detail = pErr.detail ? `${pErr.detail.slice(0, 120)} [${geminiApiKeys.length} keys: ${tried}]` : tried;
      return await failWithRetryOrPreserve("Bước 2 (chấm điểm)", pErr.status, detail);
    }

    let parsedReview: Record<string, unknown> | null = null;
    try {
      const geminiJson = (await s2Call.okRes.json()) as Record<string, unknown>;
      const rawCandidate = extractGeminiCandidateText(geminiJson);
      parsedReview = parseModelJson(rawCandidate);
    } catch (parseErr) {
      const parseMsg = parseErr instanceof Error ? parseErr.message : "JSON Bước 2 không hợp lệ";
      return await failWithRetryOrPreserve("Bước 2 (đọc kết quả)", 502, parseMsg);
    }

    // Khóa chặt recognized_transcript đúng theo Bước 1 (Bước 2 không bao giờ được sửa/bịa transcript)
    const recognizedTranscript = lockedTranscript;
    const spokenWords = recognizedTranscript
      .replace(/\[inaudible\]/gi, " ")
      .trim()
      .split(/\s+/)
      .filter(w => /[a-zA-Z]/.test(w));
    const spokenWordCount = spokenWords.length;
    const hasSpokenEnglish = Boolean(
      spokenWordCount >= 2 && (!usedAudio || !stage1Result || stage1Result.has_english_speech)
    );

    const rawCritRanges = (
      parsedReview?.criterion_ranges &&
      typeof parsedReview.criterion_ranges === "object" &&
      !Array.isArray(parsedReview.criterion_ranges)
        ? parsedReview.criterion_ranges
        : {}
    ) as Record<string, unknown>;

    const rawCritScores = (
      parsedReview?.criterion_scores &&
      typeof parsedReview.criterion_scores === "object" &&
      !Array.isArray(parsedReview.criterion_scores)
        ? parsedReview.criterion_scores
        : {}
    ) as Record<string, unknown>;

    const isPart3Attempt =
      /^part3[-_]/i.test(att.topic_id || "") || /^p3_/i.test(att.question_id || "");
    const isPart2Attempt =
      !isPart3Attempt && (/^part2[-_]/i.test(att.topic_id || "") || /^p2_/i.test(att.question_id || ""));

    let criterionRanges: {
      grammar: ScoreRange | null;
      vocabulary: ScoreRange | null;
      pronunciation: ScoreRange | null;
      fluency: ScoreRange | null;
      discourse_management: ScoreRange | null;
    } = {
      grammar: parseCriterionRange(rawCritRanges.grammar, rawCritScores.grammar),
      vocabulary: parseCriterionRange(rawCritRanges.vocabulary, rawCritScores.vocabulary),
      pronunciation: parseCriterionRange(rawCritRanges.pronunciation, rawCritScores.pronunciation),
      fluency: parseCriterionRange(rawCritRanges.fluency, rawCritScores.fluency),
      discourse_management: parseCriterionRange(rawCritRanges.discourse_management, rawCritScores.discourse_management)
    };

    // Bảo vệ tính khách quan: đồng bộ nhẹ tiêu chí Pronunciation/Fluency với ghi nhận nghe trực tiếp ở Bước 1
    if (hasSpokenEnglish && usedAudio && stage1Result) {
      const s1Pron = stage1Result.pronunciation_range ||
        (stage1Result.pronunciation_band_estimate !== null ? scoreToRange(stage1Result.pronunciation_band_estimate) : null);
      const s1Flu = stage1Result.fluency_range ||
        (stage1Result.fluency_band_estimate !== null ? scoreToRange(stage1Result.fluency_band_estimate) : null);
      if (s1Pron && criterionRanges.pronunciation) {
        const s1Mid = (s1Pron.min + s1Pron.max) / 2;
        criterionRanges.pronunciation = clampRangeMidpoint(criterionRanges.pronunciation, Math.max(0, s1Mid - 1.25), Math.min(10, s1Mid + 1.25));
      } else if (s1Pron && !criterionRanges.pronunciation) {
        criterionRanges.pronunciation = s1Pron;
      }
      if (s1Flu && criterionRanges.fluency) {
        const s1Mid = (s1Flu.min + s1Flu.max) / 2;
        criterionRanges.fluency = clampRangeMidpoint(criterionRanges.fluency, Math.max(0, s1Mid - 1.25), Math.min(10, s1Mid + 1.25));
      } else if (s1Flu && !criterionRanges.fluency) {
        criterionRanges.fluency = s1Flu;
      }
    }

    // Bảo vệ tính khách quan khi bài nói im lặng / quá ngắn không đủ dữ liệu
    if (!hasSpokenEnglish) {
      const zeroRange: ScoreRange = { min: 0.0, max: 0.5 };
      criterionRanges = {
        grammar: zeroRange,
        vocabulary: zeroRange,
        pronunciation: zeroRange,
        fluency: zeroRange,
        discourse_management: zeroRange
      };
    } else if ((!isPart2Attempt && !isPart3Attempt && spokenWordCount < 12) || ((isPart2Attempt || isPart3Attempt) && spokenWordCount < 35)) {
      // Câu trả lời cực ngắn không thể đạt B2 trở lên ở Fluency & Discourse Management
      if (criterionRanges.fluency) {
        criterionRanges.fluency = clampRangeMidpoint(criterionRanges.fluency, 0, 3.75);
      }
      if (criterionRanges.discourse_management) {
        criterionRanges.discourse_management = clampRangeMidpoint(criterionRanges.discourse_management, 0, 3.75);
      }
    }

    const criterionScores = {
      grammar: criterionRanges.grammar ? roundQuarterStep((criterionRanges.grammar.min + criterionRanges.grammar.max) / 2) : null,
      vocabulary: criterionRanges.vocabulary ? roundQuarterStep((criterionRanges.vocabulary.min + criterionRanges.vocabulary.max) / 2) : null,
      pronunciation: criterionRanges.pronunciation ? roundQuarterStep((criterionRanges.pronunciation.min + criterionRanges.pronunciation.max) / 2) : null,
      fluency: criterionRanges.fluency ? roundQuarterStep((criterionRanges.fluency.min + criterionRanges.fluency.max) / 2) : null,
      discourse_management: criterionRanges.discourse_management ? roundQuarterStep((criterionRanges.discourse_management.min + criterionRanges.discourse_management.max) / 2) : null
    };

    const critScoreValues = [
      criterionScores.grammar,
      criterionScores.vocabulary,
      criterionScores.pronunciation,
      criterionScores.fluency,
      criterionScores.discourse_management
    ];
    const hasAllFiveCriterionScores = critScoreValues.every((v): v is number => v !== null);
    const validCritValues = critScoreValues.filter((v): v is number => v !== null);

    const rawInternalScore = Number(parsedReview?.internal_score);
    const hasValidScore =
      Number.isFinite(rawInternalScore) &&
      parsedReview?.internal_score !== "" &&
      parsedReview?.internal_score !== null &&
      parsedReview?.internal_score !== undefined;

    const parsedExplicitOverallRange = parseCriterionRange(parsedReview?.score_range);

    let roundedScore: number | null = !hasSpokenEnglish
      ? 0.25
      : hasAllFiveCriterionScores
        ? roundQuarterStep(critScoreValues.reduce((sum, v) => sum + v, 0) / 5)
        : validCritValues.length > 0
          ? roundQuarterStep(validCritValues.reduce((sum, v) => sum + v, 0) / validCritValues.length)
          : parsedExplicitOverallRange
            ? roundQuarterStep((parsedExplicitOverallRange.min + parsedExplicitOverallRange.max) / 2)
            : hasValidScore
              ? roundQuarterStep(rawInternalScore)
              : null;

    if (roundedScore !== null && !hasSpokenEnglish) {
      roundedScore = 0.25;
    }

    const overallScoreRange: ScoreRange | null =
      roundedScore !== null ? scoreToRange(roundedScore) : parsedExplicitOverallRange;

    const cleanBandLabel = !hasSpokenEnglish
      ? "Chưa đạt B1"
      : roundedScore !== null
        ? scoreToBandLabel(roundedScore)
        : normalizeLevelBandLabel(
            String(parsedReview?.estimated_band || ""),
            String(parsedReview?.level_assessment || "")
          );

    // Ưu tiên lỗi phát âm nghe trực tiếp từ Bước 1 (audio) + bổ sung từ Bước 2 nếu còn chỗ (tối đa 6 từ)
    const rawCombinedPron = [
      ...(usedAudio && stage1Result ? stage1Result.pronunciation_fixes : []),
      ...(Array.isArray(parsedReview?.pronunciation_fixes) ? parsedReview.pronunciation_fixes : [])
    ];
    const dedupedPronFixes = normalizePronFixesList(rawCombinedPron, 6);

    // Deduplicate language corrections by (category + normalized original)
    const normalizeLangCategory = (rawCat: string): string => {
      const low = String(rawCat || "").toLowerCase();
      if (low.includes("vietlish") || low.includes("việt")) return "Vietlish";
      if (low.includes("nâng cấp") || low.includes("upgrade")) return "Nâng cấp diễn đạt";
      if (low.includes("ngữ pháp") || low.includes("grammar")) return "Ngữ pháp";
      return "Từ vựng tự nhiên";
    };

    const seenLangKeys = new Set<string>();
    const dedupedLangCorrections = Array.isArray(parsedReview?.language_corrections)
      ? parsedReview.language_corrections
          .map((rawItem: unknown) => {
            const c = (rawItem && typeof rawItem === "object" ? rawItem : {}) as Record<string, unknown>;
            return {
              original: String(c.original || "").trim(),
              corrected: String(c.corrected || "").trim(),
              category: normalizeLangCategory(String(c.category || "Từ vựng tự nhiên")),
              explanation_vi: String(c.explanation_vi || "").trim()
            };
          })
          .filter((c: { original: string; corrected: string; category: string; explanation_vi: string }) => {
            if (!c.original || !c.corrected) return false;
            if (c.original.toLowerCase() === c.corrected.toLowerCase()) return false;
            if (isIgnoredVerbInflectionFix(c.original, c.corrected, c.category, c.explanation_vi)) return false;
            const normKey = `${c.category.toLowerCase()}__${c.original.toLowerCase().replace(/[^a-z0-9\s']/g, "").trim()}`;
            if (seenLangKeys.has(normKey)) return false;
            seenLangKeys.add(normKey);
            return true;
          })
          .map((c: { original: string; corrected: string; category: string; explanation_vi: string }, idx: number) => ({
            id: idx + 1,
            ...c
          }))
      : [];

    const rawCriteria = (
      parsedReview?.criteria && typeof parsedReview.criteria === "object" && !Array.isArray(parsedReview.criteria)
        ? parsedReview.criteria
        : {}
    ) as Record<string, unknown>;

    const rawSuggestedLevel = String(parsedReview?.suggested_level || "").trim().toUpperCase();
    const cleanSuggestedLevel =
      rawSuggestedLevel === "C1" || rawSuggestedLevel === "B2" || rawSuggestedLevel === "B1"
        ? rawSuggestedLevel
        : cleanBandLabel.includes("C1")
          ? "C1"
          : cleanBandLabel.includes("B2")
            ? "B2"
            : "B1";

    const normalizedReview = {
      recognized_transcript: recognizedTranscript,
      grading_pipeline: "two_stage_v3_range",
      transcribe_model: stage1ModelUsed || (stage1Result ? "cached_stage1" : ""),
      grade_model: s2Call.usedModel || "",
      transcript_source: usedAudio ? "audio" : "browser_fallback",
      audio_fallback_reason: usedAudio ? "" : audioFallbackReason,
      correction_only: false,
      score_range: overallScoreRange,
      criterion_ranges: criterionRanges,
      criterion_scores: criterionScores,
      internal_score: roundedScore,
      level_assessment: stripAbsoluteScores(String(parsedReview?.level_assessment || "")),
      estimated_band: cleanBandLabel,
      suggested_level: cleanSuggestedLevel,
      overall_comment: stripAbsoluteScores(String(parsedReview?.overall_comment || "")),
      next_level_tip: stripAbsoluteScores(String(parsedReview?.next_level_tip || "")),
      criteria: {
        grammar: stripAbsoluteScores(String(rawCriteria.grammar || "")),
        vocabulary: stripAbsoluteScores(String(rawCriteria.vocabulary || rawCriteria.vocabulary_vietlish || "")),
        pronunciation: stripAbsoluteScores(String(rawCriteria.pronunciation || rawCriteria.pronunciation_intonation || "")),
        fluency: stripAbsoluteScores(String(rawCriteria.fluency || "")),
        discourse_management: stripAbsoluteScores(String(rawCriteria.discourse_management || rawCriteria.coherence_logic || ""))
      },
      pronunciation_fixes: dedupedPronFixes,
      language_corrections: dedupedLangCorrections,
      idea_expansions: Array.isArray(parsedReview?.idea_expansions)
        ? parsedReview.idea_expansions
            .map((rawItem: unknown) => {
              const it = (rawItem && typeof rawItem === "object" ? rawItem : {}) as Record<string, unknown>;
              return {
                where_vi: String(it.where_vi || "").trim(),
                issue_vi: String(it.issue_vi || "").trim(),
                suggested_en: String(it.suggested_en || "").trim(),
                meaning_vi: String(it.meaning_vi || "").trim()
              };
            })
            .filter((it: { suggested_en: string; issue_vi: string }) => Boolean(it.suggested_en || it.issue_vi))
        : [],
      natural_spoken_version: String(parsedReview?.natural_spoken_version || "").trim()
    };

    if (!options.forceTeacher && (await isAttemptSuperseded(admin, att))) {
      await admin.from("speaking_attempts").update({ ai_status: "" }).eq("id", att.id);
      return {
        ok: false,
        status: 409,
        error: "Đã có bản nộp mới hơn cho câu hỏi này."
      };
    }

    const nextCount = options.isTeacherOrCron ? Math.max(1, prevCount) : prevCount + 1;
    const isAlreadyReleased = new Date(releaseAtIso).getTime() <= Date.now();
    const readyNowIso = new Date().toISOString();

    const { error: upsertRevErr } = await admin.from("speaking_ai_reviews").upsert(
      {
        id: reviewId,
        attempt_id: att.id,
        user_id: att.user_id,
        topic_id: att.topic_id || "",
        topic_title: topicTitle,
        question_id: att.question_id,
        prompt_text: promptText,
        target_level: targetLevel,
        status: "ready",
        release_at: releaseAtIso,
        review_json: normalizedReview,
        error_message: "",
        grade_count: nextCount,
        retry_count: 0,
        student_seen_at: null,
        updated_at: readyNowIso
      },
      { onConflict: "id" }
    );

    if (upsertRevErr) {
      return {
        ok: false,
        status: 500,
        error: `Lỗi lưu bài sửa vào speaking_ai_reviews: ${upsertRevErr.message}`
      };
    }

    const attemptUpdatePayload: Record<string, unknown> = {
      ai_status: isAlreadyReleased ? "ready" : "scheduled",
      ai_release_at: releaseAtIso
    };
    if (usedAudio && stage1Result) {
      attemptUpdatePayload.transcript = recognizedTranscript;
    } else if (recognizedTranscript && recognizedTranscript.length > browserTranscript.length) {
      attemptUpdatePayload.transcript = recognizedTranscript;
    }

    const { error: updAttErr } = await admin
      .from("speaking_attempts")
      .update(attemptUpdatePayload)
      .eq("id", att.id);

    if (updAttErr) {
      return {
        ok: false,
        status: 500,
        error: `Lỗi cập nhật trạng thái speaking_attempts: ${updAttErr.message}`
      };
    }

    return {
      ok: true,
      status: 200,
      ai_status: isAlreadyReleased ? "ready" : "scheduled",
      release_at: releaseAtIso,
      transcript_source: usedAudio ? "audio" : "browser_fallback",
      audio_fallback_reason: usedAudio ? "" : audioFallbackReason,
      recognized_transcript: recognizedTranscript,
      review_json: normalizedReview
    };
  } catch (unexpectedErr) {
    const errMsg = unexpectedErr instanceof Error ? unexpectedErr.message : "Lỗi ngoài ý muốn khi chấm bài";
    try {
      if (hasExistingReadyReview) {
        await restoreAttemptOnPreservedReady();
      } else if (!options.forceTeacher && (await isAttemptSuperseded(admin, att))) {
        await admin.from("speaking_attempts").update({ ai_status: "" }).eq("id", att.id);
      } else {
        const catchNowIso = new Date().toISOString();
        await admin.from("speaking_ai_reviews").upsert(
          {
            id: reviewId,
            attempt_id: att.id,
            user_id: att.user_id,
            topic_id: att.topic_id || "",
            topic_title: topicTitle,
            question_id: att.question_id,
            prompt_text: promptText,
            target_level: targetLevel,
            status: "error",
            release_at: releaseAtIso,
            error_message: `Lỗi hệ thống: ${errMsg.slice(0, 180)}`,
            grade_count: prevCount,
            retry_count: prevRetry + 1,
            updated_at: catchNowIso
          },
          { onConflict: "id" }
        );
        await admin
          .from("speaking_attempts")
          .update({ ai_status: "pending_retry", ai_release_at: releaseAtIso })
          .eq("id", att.id);
      }
    } catch (_releaseErr) {}
    return {
      ok: false,
      status: 500,
      error: errMsg
    };
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }
  if (req.method !== "POST") {
    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const supabaseServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const geminiApiKeys = loadGeminiApiKeys();
    const geminiModel = Deno.env.get("GEMINI_MODEL") || DEFAULT_GEMINI_MODEL;
    const geminiTranscribeModel = Deno.env.get("GEMINI_TRANSCRIBE_MODEL") || "";
    const geminiGradeModel = Deno.env.get("GEMINI_GRADE_MODEL") || "";
    const cronSecretEnv = Deno.env.get("CRON_SECRET") || "";

    if (!supabaseUrl || !supabaseServiceRoleKey) {
      return jsonResponse({ ok: false, error: "Thiếu cấu hình Supabase trên Edge Function." }, 500);
    }
    if (geminiApiKeys.length === 0) {
      return jsonResponse(
        { ok: false, error: "Chưa cấu hình GEMINI_API_KEYS / GEMINI_API_KEY trong Supabase Edge Functions Secrets." },
        500
      );
    }

    const admin = createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });

    const body = await req.json().catch(() => ({}));
    const mode = String(body?.mode || "single").trim();

    const incomingCronSecret = req.headers.get("x-cron-secret") || "";
    const isCronCall = Boolean(cronSecretEnv && incomingCronSecret && incomingCronSecret === cronSecretEnv);

    let callerId = "";
    let callerEmail = "";
    let isTeacher = false;

    if (!isCronCall) {
      const authHeader = req.headers.get("Authorization") || "";
      if (!authHeader.startsWith("Bearer ")) {
        return jsonResponse({ ok: false, error: "Chưa đăng nhập." }, 401);
      }
      const jwt = authHeader.replace(/^Bearer\s+/i, "").trim();
      const { data: authData, error: authErr } = await admin.auth.getUser(jwt);
      if (authErr || !authData?.user) {
        return jsonResponse({ ok: false, error: "Phiên đăng nhập không hợp lệ: " + (authErr?.message || "") }, 401);
      }
      callerId = authData.user.id;
      callerEmail = String(authData.user.email || "").trim().toLowerCase();
      const { data: teacherRow } = await admin
        .from("teachers")
        .select("email")
        .ilike("email", callerEmail)
        .maybeSingle();
      isTeacher = Boolean(teacherRow) || callerEmail === "mtung0208@gmail.com";
    }

    // ========================================================================
    // MODE 1: HÀNG ĐỢI TỰ ĐỘNG CHẤM LẠI (pg_cron mỗi 2 phút hoặc Giáo viên bấm)
    // ========================================================================
    if (mode === "process_queue") {
      if (!isCronCall && !isTeacher) {
        return jsonResponse({ ok: false, error: "Chỉ hệ thống hoặc Giáo viên được chạy hàng đợi chấm bài." }, 403);
      }

      const queueStartMs = Date.now();
      const batchSize = Math.max(1, Math.min(15, Number(body?.batch_size) || 8));

      const [{ data: pendingAttemptsRaw, error: attErr }, { data: retryReviewsRaw }] = await Promise.all([
        admin
          .from("speaking_attempts")
          .select("*")
          .eq("is_submitted", true)
          .or("ai_status.is.null,ai_status.eq.,ai_status.eq.pending,ai_status.eq.pending_retry,ai_status.eq.grading")
          .order("submitted_at", { ascending: true })
          .limit(500),
        admin
          .from("speaking_ai_reviews")
          .select("id, attempt_id, user_id, question_id, status, retry_count, grade_count, release_at, review_json, updated_at")
          .in("status", ["pending", "error", "grading"])
          .lt("retry_count", MAX_AUTO_RETRIES)
          .order("updated_at", { ascending: true })
          .limit(150)
      ]);

      if (attErr) {
        return jsonResponse({ ok: false, error: "Lỗi đọc danh sách bài nói chờ chấm: " + attErr.message }, 500);
      }

      const attemptPool: AttemptRow[] = Array.isArray(pendingAttemptsRaw) ? [...pendingAttemptsRaw] : [];
      const seenAttemptIds = new Set(attemptPool.map(a => a.id));

      // Bắt thêm các review pending/error bị lệch trạng thái với speaking_attempts
      const missingAttemptIds = (retryReviewsRaw || [])
        .map((r: ReviewRow) => r.attempt_id)
        .filter((id): id is string => Boolean(id) && !seenAttemptIds.has(id));

      if (missingAttemptIds.length > 0) {
        for (let i = 0; i < missingAttemptIds.length; i += 100) {
          const { data: extraAttempts } = await admin
            .from("speaking_attempts")
            .select("*")
            .in("id", missingAttemptIds.slice(i, i + 100))
            .eq("is_submitted", true);
          (extraAttempts || []).forEach((att: AttemptRow) => {
            if (!seenAttemptIds.has(att.id)) {
              seenAttemptIds.add(att.id);
              attemptPool.push(att);
            }
          });
        }
      }

      // Mỗi (user_id, question_id) chỉ lấy bản nộp mới nhất
      const latestByKey: Record<string, AttemptRow> = {};
      attemptPool.forEach((att: AttemptRow) => {
        const key = `${att.user_id}__${att.question_id}`;
        const prev = latestByKey[key];
        if (!prev) {
          latestByKey[key] = att;
          return;
        }
        const tPrev = new Date(prev.submitted_at || prev.created_at || 0).getTime();
        const tCurr = new Date(att.submitted_at || att.created_at || 0).getTime();
        if (tCurr >= tPrev) {
          latestByKey[key] = att;
        }
      });

      const reviewByKey: Record<string, ReviewRow> = {};
      (retryReviewsRaw || []).forEach((r: ReviewRow) => {
        if (!r) return;
        const k = r.user_id && r.question_id ? `${r.user_id}__${r.question_id}` : r.id;
        if (k) reviewByKey[k] = r;
      });

      const missingUsers = Array.from(
        new Set(
          Object.entries(latestByKey)
            .filter(([k]) => !reviewByKey[k])
            .map(([, att]) => att.user_id)
            .filter(Boolean)
        )
      );
      for (let i = 0; i < missingUsers.length; i += 50) {
        const chunkUsers = missingUsers.slice(i, i + 50);
        const { data: matchedRevs } = await admin
          .from("speaking_ai_reviews")
          .select("id, attempt_id, user_id, question_id, status, retry_count, grade_count, release_at, review_json, updated_at")
          .in("user_id", chunkUsers);
        (matchedRevs || []).forEach((r: ReviewRow) => {
          if (!r) return;
          const k = r.user_id && r.question_id ? `${r.user_id}__${r.question_id}` : r.id;
          if (k) reviewByKey[k] = r;
        });
      }

      const nowMs = Date.now();
      const emptyNoAudioAttempts: AttemptRow[] = [];
      const pendingList = Object.values(latestByKey)
        .filter((att: AttemptRow) => {
          const key = `${att.user_id}__${att.question_id}`;
          const rev = reviewByKey[key] || null;
          if (rev && rev.attempt_id === att.id && (rev.status === "ready" || rev.status === "no_audio")) return false;
          if (att.ai_status === "no_audio") return false;
          if (isGradingLockActive(att, rev, nowMs)) return false;
          if (!isTeacher && rev && rev.attempt_id === att.id && (rev.retry_count || 0) >= MAX_AUTO_RETRIES) return false;
          const wc = String(att.transcript || "").trim().split(/\s+/).filter(Boolean).length;
          if (!att.audio_path && wc < 2) {
            emptyNoAudioAttempts.push(att);
            return false;
          }
          // CHỈ áp dụng cooldown khi bài đã từng lỗi (status === "error" & retry_count > 0), không chặn bài mới nộp!
          if (
            !isTeacher &&
            rev &&
            rev.attempt_id === att.id &&
            rev.status === "error" &&
            (rev.retry_count || 0) > 0 &&
            rev.updated_at
          ) {
            const lastTryMs = new Date(rev.updated_at).getTime();
            const cooldownMs = getRetryCooldownMs(rev.retry_count || 0);
            if (!isNaN(lastTryMs) && nowMs - lastTryMs < cooldownMs) return false;
          }
          return true;
        })
        .sort((a, b) => {
          const keyA = `${a.user_id}__${a.question_id}`;
          const keyB = `${b.user_id}__${b.question_id}`;
          const revA = reviewByKey[keyA];
          const revB = reviewByKey[keyB];
          const isErrA = Boolean(revA && revA.attempt_id === a.id && revA.status === "error" && (revA.retry_count || 0) > 0);
          const isErrB = Boolean(revB && revB.attempt_id === b.id && revB.status === "error" && (revB.retry_count || 0) > 0);
          if (isErrA !== isErrB) return isErrA ? 1 : -1;
          if (isErrA && isErrB) {
            const retryDiff = (revA?.retry_count || 0) - (revB?.retry_count || 0);
            if (retryDiff !== 0) return retryDiff;
            const ua = new Date(revA?.updated_at || 0).getTime();
            const ub = new Date(revB?.updated_at || 0).getTime();
            if (ua !== ub) return ua - ub;
          }
          const ta = new Date(a.submitted_at || a.created_at || 0).getTime();
          const tb = new Date(b.submitted_at || b.created_at || 0).getTime();
          return ta - tb;
        });

      // Đánh dấu ngay các bài nộp rỗng (thiếu audio + transcript) là no_audio để không bao giờ kẹt hàng đợi
      if (emptyNoAudioAttempts.length > 0) {
        const nowIsoSkip = new Date().toISOString();
        const noAudioMsg =
          "Bản nộp không có tệp âm thanh và không có transcript văn bản để chấm. Học viên cần kiểm tra micro và ghi âm nộp lại.";
        for (const emptyAtt of emptyNoAudioAttempts.slice(0, 20)) {
          const emptyKey = `${emptyAtt.user_id}__${emptyAtt.question_id}`;
          const emptyRevId = reviewByKey[emptyKey]?.id || emptyKey;
          await admin.from("speaking_ai_reviews").upsert(
            {
              id: emptyRevId,
              attempt_id: emptyAtt.id,
              user_id: emptyAtt.user_id,
              topic_id: emptyAtt.topic_id || "",
              topic_title: String(emptyAtt.topic_title || emptyAtt.topic_id || "Speaking Part 1").trim(),
              question_id: emptyAtt.question_id,
              prompt_text: String(emptyAtt.prompt_text || emptyAtt.question_id || "").trim(),
              target_level: String(emptyAtt.target_level || "B1").toUpperCase() === "B2" ? "B2" : "B1",
              status: "no_audio",
              release_at: emptyAtt.ai_release_at || nowIsoSkip,
              error_message: noAudioMsg,
              grade_count: reviewByKey[emptyKey]?.grade_count || 0,
              retry_count: MAX_AUTO_RETRIES,
              updated_at: nowIsoSkip
            },
            { onConflict: "id" }
          );
          await admin.from("speaking_attempts").update({ ai_status: "no_audio" }).eq("id", emptyAtt.id);
        }
      }

      const slice = pendingList.slice(0, batchSize);
      const results: Array<{ id: string; ok: boolean; error?: string }> = [];
      let nextIdx = 0;
      let sharedRateLimited = false;
      const workerCount = Math.min(Math.max(3, Math.min(5, geminiApiKeys.length)), slice.length);

      const runWorker = async (workerIdx: number) => {
        while (nextIdx < slice.length) {
          if (Date.now() - queueStartMs >= QUEUE_TIME_BUDGET_MS - 15_000) break;
          if (sharedRateLimited && workerIdx > 0) break;
          const myIdx = nextIdx++;
          const att = slice[myIdx];
          const key = `${att.user_id}__${att.question_id}`;
          const res = await gradeSingleAttempt(
            admin,
            geminiApiKeys,
            geminiModel,
            att,
            reviewByKey[key] || null,
            {
              isTeacherOrCron: true,
              releaseNow: false,
              timeBudgetMs: 65_000,
              transcribeModel: geminiTranscribeModel,
              gradeModel: geminiGradeModel
            }
          );
          results.push({ id: att.id, ok: res.ok, error: res.ok ? undefined : res.error });
          if ((res as { rateLimited?: boolean }).rateLimited) {
            sharedRateLimited = true;
            if (workerIdx > 0) break;
            await new Promise(r => setTimeout(r, 1500));
          } else if (nextIdx < slice.length) {
            await new Promise(r => setTimeout(r, sharedRateLimited ? 900 : 300));
          }
        }
      };

      await Promise.all(Array.from({ length: workerCount }, (_v, idx) => runWorker(idx)));

      return jsonResponse({
        ok: true,
        mode: "process_queue",
        pending_total: pendingList.length,
        processed: results.length,
        succeeded: results.filter(r => r.ok).length,
        failed: results.filter(r => !r.ok).length,
        results
      });
    }

    // ========================================================================
    // MODE 2: CHẤM 1 BẢN GHI ÂM CỤ THỂ (Học viên vừa nộp hoặc Giáo viên bấm chấm)
    // ========================================================================
    const attemptId = String(body?.attempt_id || "").trim();
    const releaseNow = Boolean(body?.release_now);
    const forceTeacher = Boolean(body?.force_teacher) && isTeacher;

    if (!attemptId) {
      return jsonResponse({ ok: false, error: "Thiếu attempt_id." }, 400);
    }

    const { data: att, error: attErr } = await admin
      .from("speaking_attempts")
      .select("*")
      .eq("id", attemptId)
      .maybeSingle();

    if (attErr) {
      return jsonResponse(
        { ok: false, error: `Lỗi đọc speaking_attempts (${attErr.code || "DB"}): ${attErr.message}` },
        500
      );
    }
    if (!att) {
      return jsonResponse({ ok: false, error: `Không tìm thấy bản ghi âm trên hệ thống (id: ${attemptId}).` }, 404);
    }
    if (att.user_id !== callerId && !isTeacher) {
      return jsonResponse({ ok: false, error: "Bạn không có quyền chấm bản ghi âm này." }, 403);
    }

    const { data: existingReview } = await admin
      .from("speaking_ai_reviews")
      .select("id, attempt_id, user_id, question_id, grade_count, retry_count, release_at, status, review_json, updated_at")
      .eq("user_id", att.user_id)
      .eq("question_id", att.question_id)
      .maybeSingle();

    const gradeRes = await gradeSingleAttempt(admin, geminiApiKeys, geminiModel, att, existingReview || null, {
      isTeacherOrCron: isTeacher,
      forceTeacher,
      releaseNow,
      timeBudgetMs: 115_000,
      transcribeModel: geminiTranscribeModel,
      gradeModel: geminiGradeModel,
      overridePromptText: body?.prompt_text ? String(body.prompt_text) : undefined,
      overrideTopicTitle: body?.topic_title ? String(body.topic_title) : undefined,
      overrideTargetLevel: body?.target_level ? String(body.target_level) : undefined
    });

    if (!gradeRes.ok) {
      return jsonResponse({ ok: false, error: gradeRes.error }, gradeRes.status || 500);
    }

    return jsonResponse({
      ok: true,
      status: gradeRes.ai_status,
      release_at: gradeRes.release_at,
      transcript_source: (gradeRes as { transcript_source?: string }).transcript_source || "audio",
      audio_fallback_reason: (gradeRes as { audio_fallback_reason?: string }).audio_fallback_reason || "",
      recognized_transcript: gradeRes.recognized_transcript,
      review_json: isTeacher ? gradeRes.review_json : undefined
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Lỗi không xác định khi chấm bài nói.";
    return jsonResponse({ ok: false, error: msg }, 500);
  }
});
