# Project Map — VSTEP Speaking Practice App

This document describes the folder architecture, module responsibilities, and runtime data flows of the application.

## Top-Level Layout

```text
.
├── index.html              # Student Portal entry page (root required for GitHub Pages)
├── teacher.html            # Teacher Portal entry page (root kept for stable URLs/OAuth)
├── AGENTS.md               # Permanent engineering & organization rules
├── GEMINI.md               # Workspace content & technical rules for Speaking topics
├── README.md               # Project overview, setup, and testing instructions
├── config/                 # Public frontend configuration
├── data/                   # Static VSTEP Speaking question banks (exempt from 300-line limit)
├── utils/                  # Pure reusable helpers shared across Student & Teacher portals
├── services/               # Supabase Auth, Recording Storage, AI Grading & Cloud facade
├── components/             # Reusable UI HTML renderers
├── features/               # Feature-specific logic (evaluator, student, teacher)
├── pages/                  # Page/screen view renderers
├── styles/                 # Modular stylesheets loaded in strict cascade order
├── docs/                   # Reference documentation & VSTEP Band Descriptor PDF
├── tests/                  # Automated Node.js verification suite
└── supabase/               # Backend Supabase Edge Functions (kept separate from frontend)
```

## Module Responsibilities

### `config/`
- `supabase-config.js`: Exposes `window.SUPABASE_CONFIG` (`url`, public `anonKey`).

### `data/`
- `part1-topics.js`: 40 Speaking Part 1 topics (`window.SPEAKING_TOPICS`, `PART1_TOPIC_GROUPS`, `PART1_VIETNAMESE_STORIES`, `PART1_LEVEL_PITFALLS`).
- `part2-topics.js`: Speaking Part 2 universal outline & topics (`window.SPEAKING_PART2_OUTLINE`, appends to `window.SPEAKING_TOPICS`).
- `part3-topics.js`: Speaking Part 3 universal outline & topics (`window.SPEAKING_PART3_OUTLINE`, appends to `window.SPEAKING_TOPICS`).

### `utils/` (attaches to `window.AppUtils`)
- `formatters.js`: `CLASS_LIST`, `escapeHtml`, duration/date/countdown formatters, name/class parsers, Google SVG icon, audio extension helper, transient error check, `promiseWithTimeout`.
- `score-utils.js`: Single source of truth for VSTEP 0.25/0.5 rounding, score-to-band/range mapping, numeric score stripping, and AI review grade extraction.
- `speech-tts.js`: Shared Web Speech API text-to-speech (`speakEnglishText`, `stopSpeakingTts`) with Google TTS fallback.
- `audio-utils.js`: Shared recording MIME detection, mic error messaging, recording blob validation, audio container/offset scanning, WAV encoder, interleaved WebM cluster repair, and download URL builder.

### `services/` (attaches to `window.AppServices` & `window.SpeakingCloud`)
- `supabase-auth.js`: Supabase client singleton, Google OAuth, paginated `fetchAllRows`, deduplicated token refresh, and abortable `fetchWithTimeout`.
- `recording-storage.js`: Audio upload with retry/backoff, single/batch delete, and LRU-bounded signed audio URL cache.
- `ai-grading-service.js`: Calls Supabase Edge Function `grade-speaking` (`invokeGradeSpeaking`, `invokeProcessSpeakingQueue`).
- `speaking-cloud.js`: Assembles the backward-compatible `window.SpeakingCloud` facade.

### `components/`
- `review-highlighter.js`: Inline transcript diff highlighter (`buildInlineHighlightedTranscript`), category badge helper, mini speaker button.
- `review-panel.js`: Renders full AI VSTEP Speaking Review cards (`renderSpeakingReviewHtml`) used in both Student and Teacher portals.
- `notification-bell.js`: Student 6-hour AI review notification bell & dropdown.
- `sidebar.js`: Collapsible workspace sidebar with Part 1/2/3 accordions and Part 1 theme groups.
- `topbar.js`: Workspace topbar, breadcrumb, account dropdown, and mobile menu toggle.
- `part-outlines.js`: Universal collapsible outline cards for Speaking Part 2 & Part 3.
- `submitted-take-feedback.js`: Submitted take AI review, 6-hour countdown box, and teacher score/feedback block.
- `vocab-modal.js`: Personal vocabulary bank modal ("Kho từ vựng của tôi").
- `teacher-filters-bar.js`: Teacher multi-criteria filter bar, class/read-status badges, and account menu.
- `teacher-student-modal.js`: Teacher modal displaying student details and recent activity.

### `features/evaluator/` (attaches to `window.EvaluatorModules` & `window.SpeakingEvaluator`)
- `domain-lexicon.js`: Domain vocabulary sets, discourse markers, B2/C1 lexis lists.
- `text-helpers.js`: Tokenization, whole-word phrase matching, question keyword collection, verb `-ing` / 3rd-person helpers.
- `error-rules-grammar.js`: STT pronunciation mishearings, article/plural rules, and verb form checks.
- `error-rules-syntax.js`: Double conjunctions, extra/missing `to be`, prepositions/collocations, quantifiers, tense & repetition checks.
- `error-detector.js`: Orchestrates `detectMainErrors()` and `buildCorrectedTranscript()`.
- `scoring-part1.js`, `scoring-part2.js`, `scoring-part3.js`: VSTEP 5-criteria scoring engines (0.25 step) for each exam part.
- `evaluator.js`: Main `evaluate(question, takeObj)` pipeline.
- `feedback-card.js`: Renders client-side reference feedback card & exposes `window.SpeakingEvaluator`.

### `features/student/` (attaches to `window.StudentApp`)
- `state.js`: Student state, catalog indices, account session container, and DOM/accessor helpers.
- `cloud-loader.js`: Cloud student profile loading, signed URL fetching, and debounced idea note persistence.
- `review-sync.js`: 6-hour AI review polling, unread badge sync, and mark-as-seen updates.
- `cloud-actions.js`: Vocab CRUD and speaking attempt upload/delete/submit + AI grading trigger.
- `speech-recognition.js`: Live browser Web Speech API transcript capture and recorder runtime container.
- `recorder.js`: Multi-take `MediaRecorder`, mic level monitor, and recording lifecycle.
- `navigation.js`: `renderApp`, sidebar accordion sync, topic/question navigation.
- `events-auth.js`: Login, registration, Google OAuth, profile setup, and sign-out handlers.
- `events-navigation.js`: Sidebar, topbar, bell, home, and catalog click handlers.
- `events-practice.js`: Practice room controls, recording/submitting, mind-map/story toggles, TTS, and vocab modal handlers.
- `bootstrap.js`: Wires `bindEvents()`, global lifecycle listeners, and `DOMContentLoaded` auth initialization.

### `features/teacher/` (attaches to `window.TeacherPortal`)
- `state.js`: Teacher state, catalog constants, hidden admin filter, and question metadata map.
- `student-info-loader.js`: Lazy signed URL loading and student info modal data loader.
- `cloud-loader.js`: Teacher RLS verification and full dashboard data refresh.
- `grading-actions.js`: Save teacher score/feedback, trigger AI grade, instant release, and pending queue flush.
- `delete-actions.js`: Delete student account and delete submission for retry.
- `filters.js`: Multi-criteria filtering (class, part, topic, level, status, search), scoped metrics, and UTF-8 CSV export.
- `audio-player.js`: Audio playback error recovery (signed URL refresh, WebM cluster repair, WAV decode fallback).
- `events.js`: `renderTeacherApp()`, event binding, and `DOMContentLoaded` auth bootstrap.

### `pages/`
- Student views: `student-auth-page.js`, `student-home-page.js`, `student-topics-page.js`, `student-submissions-page.js`, `student-practice-left.js`, `student-practice-right.js`, `student-practice-page.js`.
- Teacher views: `teacher-dashboard-page.js`, `teacher-student-detail-page.js`.

### `styles/` (loaded in strict sequential cascade order)
- `base.css`, `practice-left.css`, `practice-right.css`, `auth-and-modals.css`, `teacher-base.css`, `studio-shell.css`, `notifications-and-history.css`, `ai-review.css`, `teacher-portal.css`, `home-hub.css`, `theme-shell.css`, `theme-dashboard.css`, `theme-practice.css`, `part3-and-groups.css`.

### `supabase/` (Backend)
- `functions/grade-speaking/index.ts`: Server-side AI grading Edge Function with 6-hour scheduled release and retry queue.

### `docs/` & `tests/`
- `docs/PROJECT_MAP.md`: This architecture map.
- `docs/Band Descriptor Speaking.pdf`: Official VSTEP Speaking Band Descriptor reference.
- `tests/verify-models.js`: Automated Node.js verification for HTML asset links, module syntax, evaluator parity on all model answers, and error detection.

## Key Data Flows
1. **Student Practice & Submission**: `recorder.js` captures audio + `speech-recognition.js` captures live transcript → `utils/audio-utils.js` validates blob → `cloud-actions.js` uploads audio via `services/recording-storage.js` and saves DB row → triggers `services/ai-grading-service.js` (`grade-speaking`) → `review-sync.js` polls for released reviews after 6 hours → `components/review-panel.js` renders feedback.
2. **Teacher Review**: `features/teacher/cloud-loader.js` verifies admin role and loads submissions → `filters.js` scopes metrics/table → `audio-player.js` streams/recovers audio → `grading-actions.js` saves teacher scores or triggers/releases AI reviews.
