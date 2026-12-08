#!/usr/bin/env node
// ============================================================================
// AUTOMATED VERIFICATION SUITE — VSTEP SPEAKING PRACTICE APP
// Checks:
// 1. All local CSS/JS references in index.html & teacher.html exist on disk
// 2. All JS modules parse cleanly without syntax errors
// 3. Shared services & evaluator load in exact HTML script order
// 4. All Part 1, Part 2, Part 3 B1/B2 model answers score in expected bands (0 errors)
// 5. Error detector catches intentional grammar/STT mistakes and produces rewrites
// ============================================================================

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");

function extractLocalAssets(htmlPath) {
  const html = fs.readFileSync(htmlPath, "utf8");
  const assets = [];
  const re = /(?:src|href)="(\.\/[^"?#]+)(?:\?[^"]*)?"/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    assets.push(m[1].replace(/^\.\//, ""));
  }
  return assets;
}

function assert(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    process.exit(1);
  }
}

console.log("1) Checking local asset links in index.html and teacher.html...");
const indexAssets = extractLocalAssets(path.join(ROOT, "index.html"));
const teacherAssets = extractLocalAssets(path.join(ROOT, "teacher.html"));
assert(indexAssets.length > 20, "index.html should reference modular CSS/JS assets");
assert(teacherAssets.length > 20, "teacher.html should reference modular CSS/JS assets");

const allAssets = Array.from(new Set([...indexAssets, ...teacherAssets]));
for (const rel of allAssets) {
  const full = path.join(ROOT, rel);
  assert(fs.existsSync(full), `Missing asset referenced by HTML: ${rel}`);
}
console.log(`   OK: Verified ${allAssets.length} unique local CSS/JS assets exist.`);

console.log("2) Checking JS syntax across all referenced script modules...");
const jsAssets = allAssets.filter(a => a.endsWith(".js"));
for (const rel of jsAssets) {
  execFileSync(process.execPath, ["--check", path.join(ROOT, rel)]);
}
console.log(`   OK: All ${jsAssets.length} JS modules passed syntax check.`);

console.log("3) Verifying SpeakingCloud, Datasets & SpeakingEvaluator load in index.html order...");
const coreScripts = indexAssets.filter(
  a =>
    a.endsWith(".js") &&
    (a.startsWith("config/") ||
      a.startsWith("utils/") ||
      a.startsWith("services/") ||
      a.startsWith("components/review-") ||
      a.startsWith("data/") ||
      a.startsWith("features/evaluator/"))
);

const ctx = { window: {}, console };
ctx.globalThis = ctx;
for (const rel of coreScripts) {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
}

assert(ctx.window.SpeakingCloud && typeof ctx.window.SpeakingCloud.renderSpeakingReviewHtml === "function", "SpeakingCloud facade missing");
assert(ctx.window.SpeakingEvaluator && typeof ctx.window.SpeakingEvaluator.evaluate === "function", "SpeakingEvaluator facade missing");
assert(Array.isArray(ctx.window.SPEAKING_TOPICS) && ctx.window.SPEAKING_TOPICS.length >= 50, "SPEAKING_TOPICS dataset incomplete");

console.log("4) Evaluating all Part 1, Part 2 & Part 3 B1/B2 model answers...");
const topics = ctx.window.SPEAKING_TOPICS;
const ev = ctx.window.SpeakingEvaluator;
let evaluated = 0;
const failures = [];

for (const topic of topics) {
  for (const q of topic.questions || []) {
    for (const lvl of ["b1", "b2"]) {
      const html = q.levels && q.levels[lvl] && q.levels[lvl].modelAnswer;
      if (!html) continue;
      const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      const res = ev.evaluate(q, { transcript: text, durationSec: 30, targetLevel: lvl.toUpperCase() });
      evaluated++;
      if (res.errors.length > 0) {
        failures.push(`${q.id} [${lvl}]: ${res.errors.length} error(s) -> ${res.errors.map(e => e.key).join(", ")}`);
      }
      const isPart1 = !topic.part || topic.part === "part1";
      if (lvl === "b1" && !(res.score >= 4.0 && res.score <= 5.5)) {
        failures.push(`${q.id} [b1]: score ${res.score} outside B1 band (4.0–5.5)`);
      }
      if (lvl === "b2" && (isPart1 ? !(res.score >= 6.0 && res.score <= 8.5) : !(res.score >= 6.0))) {
        failures.push(`${q.id} [b2]: score ${res.score} outside expected B2+ band`);
      }
    }
  }
}

assert(evaluated >= 200, `Expected >=200 model answers, got ${evaluated}`);
if (failures.length > 0) {
  console.error("Model evaluation failures:\n" + failures.slice(0, 20).join("\n"));
  process.exit(1);
}
console.log(`   OK: All ${evaluated} model answers scored cleanly in their target band with 0 errors.`);

console.log("5) Testing error detector & rewrite generation...");
const sampleQ = topics[0].questions[0];
const broken = ev.evaluate(sampleQ, {
  transcript: "I very like go on trip with my friend because it very fun so I am happy",
  durationSec: 20
});
assert(broken.errors.length >= 4, `Expected >=4 errors on broken transcript, got ${broken.errors.length}`);
assert(Boolean(broken.correctedSentence), "Expected non-empty correctedSentence rewrite");
console.log(`   OK: Detected ${broken.errors.length} errors and generated rewrite.`);

console.log("6) Smoke-testing Teacher Portal data loader & UI renderers with mock Supabase...");
(async () => {
  const teacherScripts = teacherAssets.filter(a => a.endsWith(".js"));
  const domMock = {
    getElementById: () => ({ innerHTML: "" }),
    querySelectorAll: () => [],
    addEventListener: () => {}
  };
  const winMock = {
    location: { origin: "https://example.com", pathname: "/teacher.html", replace: () => {} },
    addEventListener: () => {},
    supabase: {
      createClient: () => ({
        rpc: async () => ({ data: true, error: null }),
        from: table => {
          const chain = {
            select: () => chain,
            or: () => chain,
            eq: () => chain,
            order: () => chain,
            range: async () => {
              if (table === "profiles") {
                return {
                  data: [
                    { id: "stu-1", email: "student1@example.com", full_name: "[ONB204] Nguyen Van A", created_at: "2026-12-01T00:00:00Z", last_active_at: "2026-12-08T10:00:00Z" }
                  ],
                  error: null
                };
              }
              if (table === "speaking_attempts") {
                return {
                  data: [
                    { id: "att-1", user_id: "stu-1", question_id: "travelling_q1", target_level: "B1", is_submitted: true, submitted_at: "2026-12-08T09:00:00Z", duration_sec: 30, take_number: 1, audio_path: "stu-1/travelling_q1/t1.webm", transcript: "I prefer travelling with friends because it is fun." }
                  ],
                  error: null
                };
              }
              if (table === "student_vocab") {
                return { data: [{ word: "affordable", meaning: "giá phải chăng", topic: "Travelling" }], error: null };
              }
              return { data: [], error: null };
            }
          };
          return chain;
        },
        storage: { from: () => ({ createSignedUrls: async () => ({ data: [], error: null }) }) },
        auth: { getSession: async () => ({ data: { session: null } }), onAuthStateChange: () => {} }
      })
    }
  };
  const tCtx = { window: winMock, document: domMock, console, URL, Set, Map, Date, Promise, setTimeout, clearTimeout };
  tCtx.globalThis = tCtx;
  for (const rel of teacherScripts) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), tCtx, { filename: rel });
  }
  const TP = tCtx.window.TeacherPortal;
  assert(TP && typeof TP.verifyAndLoadCloudTeacher === "function", "TeacherPortal failed to initialize");
  await TP.verifyAndLoadCloudTeacher({ id: "admin-1", email: "mtung0208@gmail.com" });
  assert(TP.tState.authenticated === true, "Teacher auth should succeed in mock test");
  assert(TP.tState.students.length === 1, `Expected 1 loaded student, got ${TP.tState.students.length}`);
  assert(TP.tState.submissions.length === 1, `Expected 1 loaded submission, got ${TP.tState.submissions.length}`);
  const dashHtml = TP.ui.renderTeacherDashboard();
  assert(dashHtml.includes("Nguyen Van A"), "Teacher dashboard should render student name");
  await TP.openStudentInfoModal("stu-1");
  const modalHtml = TP.ui.renderStudentInfoModal();
  assert(modalHtml.includes("student1@example.com"), "Student info modal should render student email");
  TP.tState.selectedStudentId = "stu-1";
  const detailHtml = TP.ui.renderStudentSubmissionsSection(TP.tState.students[0]);
  assert(detailHtml.includes("Travelling"), "Student detail view should render submitted topic");
  console.log("   OK: Teacher Portal loaded students, submissions, dashboard, detail view & info modal cleanly.");
  console.log("\nALL CHECKS PASSED!");
})().catch(err => {
  console.error("FAIL (Teacher Portal smoke test):", err);
  process.exit(1);
});
