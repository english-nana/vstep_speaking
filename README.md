# VSTEP Speaking Practice App (VSTEP with Mr. Tung)

Web-based VSTEP Speaking practice studio covering **Part 1 (Social Interaction)**, **Part 2 (Solution Discussion)**, and **Part 3 (Topic Development)** with multi-take audio recording, live browser speech-to-text, instant reference scoring, 6-hour scheduled AI speaking reviews, and a Teacher Portal.

## Tech Stack
- **Frontend**: Plain HTML5, modular CSS3 (`styles/`), and modular vanilla JavaScript (`utils/`, `services/`, `components/`, `features/`, `pages/`) — no build step or bundler required.
- **Data**: Static structured question banks in `data/` (`part1-topics.js`, `part2-topics.js`, `part3-topics.js`).
- **Backend & Cloud**: Supabase (Auth with Email/Google OAuth, Postgres with RLS, Storage bucket `speaking-recordings`, and Edge Function `supabase/functions/grade-speaking/index.ts`).
- **Hosting**: Static deployment via GitHub Pages (entry points `index.html` and `teacher.html` at repository root).

## Project Structure
See [docs/PROJECT_MAP.md](./docs/PROJECT_MAP.md) for the complete folder structure, module map, and data flows.

## Running Locally
Because the app uses plain HTML/CSS/JS with no build step, serve the project root with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open:
- Student Portal: `http://localhost:8080/index.html` (includes a local preview button on `localhost` so you can browse topics without signing in)
- Teacher Portal: `http://localhost:8080/teacher.html` (requires an authorized teacher Supabase account)

## Verification & Tests
Run the automated Node.js verification suite (checks asset links in `index.html` & `teacher.html`, JS syntax across all modules, evaluator parity across all 238 Part 1/2/3 model answers, and error detection):

```bash
node tests/verify-models.js
```

## Security & Configuration
- `config/supabase-config.js` contains only the public Supabase URL and publishable (`anon`) key, protected by database Row Level Security (RLS).
- Private credentials (Supabase service role keys, AI API keys) live exclusively in Supabase Edge Function secrets — never in frontend files.
- Always follow [AGENTS.md](./AGENTS.md) and [GEMINI.md](./GEMINI.md) when adding lessons or modifying code.
