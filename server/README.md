# MixDeck server

Backend for the MixDeck AI site: accounts, user-controlled file retention, stem-separation jobs, inquiries and an admin API. It also serves the static site (`index.html`, `studio.html`, …) so everything is one origin.

Node 22.13+ only (uses the built-in `node:sqlite`; one npm dependency, the Anthropic SDK: run `npm ci`). Separation needs `ffmpeg` and, for the real engine, Python with PyTorch + [Demucs](https://github.com/facebookresearch/demucs).

## Run locally

```bash
cd server
ADMIN_EMAILS=you@example.com npm start            # http://localhost:8080
MIXDECK_SEPARATOR=stub npm start                   # no ML installed: wiring test only (refused when NODE_ENV=production)
npm test                                           # 11 HTTP tests (stub engine + "engine missing" behaviour)
```

Without Demucs installed the server says so (`/api/health` → `separation.available:false`, uploads get `503 engine_unavailable`). It never pretends to separate.

**Admin account.** `ADMIN_EMAILS` grants the role only after that address is verified by mail (or a password reset), so nobody can claim it by signing up first; outside production it applies at signup. Without mail: sign up, then `npm run make-admin -- you@example.com` (`--remove` to undo). Admin > 회원 lists members and can block/unblock them: blocking signs them out everywhere and hides their chart tracks.

**Preview without a server.** `md-preview.js` replaces the API with sample data so signup, login, account, chart and admin can be clicked through. It only loads when `/api/health` does not answer *and* the page is opened from disk, inside the Claude artifact viewer, or with `?preview=1`. It never asks for a real password and is labelled on every page.

## What it does with user files

| Rule | Where |
|---|---|
| Upload is only accepted for logged-in users, ≤ `MAX_UPLOAD_MB`, audio extension, readable by `ffprobe`, ≤ `MAX_DURATION_SEC` | `routes.js` |
| The user picks `once` (delete when the studio confirms all stems arrived) or `24h` at upload time | `X-Retention` header |
| The original upload is deleted the moment the job finishes (done or failed) | `jobs.js` |
| Every file has a hard expiry of `MAX_RETENTION_HOURS` (24); a purge runs at start and every 5 min | `storage.js`, `index.js` |
| Users can delete one file, one job, everything, or their account; each deletion is written to an audit log the user can read (`/api/audit`) | `routes.js` |
| One active job per user, `MAX_JOBS_PER_DAY` per user per 24 h | `routes.js` |

Files live unencrypted under `DATA_DIR/files/<userId>/<fileId>`. If you need encryption at rest, use an encrypted volume. Update `privacy.html` (it has `[ ]` placeholders) before going public.

## API (all JSON unless noted; state-changing requests need header `X-MixDeck: 1`)

`GET /api/health` · `POST /api/auth/signup|login|logout` · `GET|PATCH|DELETE /api/me` · `POST /api/me/password` · `GET /api/audit` ·
`GET /api/files` · `GET /api/files/:id/download` · `DELETE /api/files/:id` · `DELETE /api/files` ·
`POST /api/jobs` (raw body = audio file; headers `X-Filename` (URL-encoded), `X-Retention`) · `GET /api/jobs[/:id]` · `POST /api/jobs/:id/ack` · `DELETE /api/jobs/:id` ·
`POST /api/auth/verify|resend-verification|forgot|reset` ·
`GET /api/tracks` (`sort=chart|new`, `period=week|month|all`, `genre`, `q`) · `POST /api/tracks` (raw audio body; headers `X-Filename`, `X-Meta` = URL-encoded JSON) · `GET /api/tracks/:id[/stream]` (Range) · `POST /api/tracks/:id/play-start|play|like|report` · `DELETE /api/tracks/:id[/like]` · `GET /api/me/tracks` ·
`POST /api/inquiries`

Admin (`src/admin.js`, admin role required, every change is written to `admin_log`):
- `GET /api/admin/overview` (to-do counts, 7/30-day figures, system state) · `GET usage` · `GET reports` · `GET log`
- `GET users?q=&filter=blocked|unverified|admin|new7` · `GET users/:id` (the viewing itself is logged) · `PATCH users/:id` (`blocked`+`reason`, `note`, `jobsPerDay`, `role`) · `POST users/:id/logout` · `POST users/:id/mail` (`verify`/`reset`) · `DELETE users/:id`. Role changes and deletion need the admin's own password; yourself, other admins and `ADMIN_EMAILS` accounts are protected.
- `GET tracks?q=&status=published|hidden|featured` · `PATCH tracks/:id` (`featured`, or `status` + `reason` + `notify`)
- `GET/PATCH/DELETE inquiries/:id` · `POST inquiries/:id/reply` (sends mail; 503 when mail is not configured) · `GET/DELETE jobs`
- `GET/POST/PATCH/DELETE notices` (live ones are served in `/api/health` and shown on every page)
- `GET/PATCH settings`: signup, separation, chart upload and assistant switches plus daily limits. Stored in the database and applied at once; a stored value overrides the matching environment variable.

## Security notes

- Passwords: scrypt with a per-user salt; login runs the hash for unknown emails too (no user enumeration by timing); same error for both failure cases.
- Sessions: random 256-bit token in an `HttpOnly; SameSite=Lax` cookie (`Secure` in production); only a SHA-256 of it is stored.
- CSRF: the custom `X-MixDeck` header plus an `Origin` check.
- Rate limits (in memory, per process): login 10/min, signup `SIGNUPS_PER_HOUR`/h, inquiries 5/h, password changes 5/h. Use a shared store if you run more than one process.
- Static files: only flat, whitelisted names are served — never `server/`, `data/`, dotfiles or traversal paths (tested).
- Run it behind HTTPS and set `TRUST_PROXY=1` only if your proxy overwrites `X-Forwarded-For`.

## Not done yet (be honest with users about these)

- Email works only after you configure a transport (see *Email* below). Without it the forgot-password page says so honestly and verification mails are not sent.
- No payments. The site has no checkout and none should be implied.
- SQLite + local disk + one worker process: fine for a beta; move to Postgres/object storage/queue workers if it grows.
- The Demucs worker (`separator/worker.py`) and `Dockerfile` follow the Demucs CLI, but were **not run against the real model** while writing this (the authoring sandbox could not download model weights). Run one real separation after deploying and check the stems before launch. CPU separation is slow (minutes per song); a GPU image is much faster.

## Email (verification + password reset)

Set `PUBLIC_URL` (the https origin used in mailed links — never taken from the request) and one transport:

- `MAIL_TRANSPORT=smtp` with `SMTP_HOST`, `SMTP_PORT` (587 STARTTLS or 465 + `SMTP_SECURE=1`), `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM="MixDeck AI <no-reply@your-domain>"` — works with the SMTP of Cafe24 mail hosting or any provider. Certificates are verified.
- `MAIL_TRANSPORT=webhook` with `MAIL_WEBHOOK_URL`: the server POSTs `{from,to,subject,text}`; forward it to any mail API.
- Default is `log` (prints mails to the console) outside production and `none` in production; `log`/`memory` are refused in production.

Tokens are 256-bit random, stored only as SHA-256, single use; verification links last 3 days, reset links 1 hour. `forgot` answers identically for unknown addresses and is rate limited per IP and per address. A reset signs out every device and counts as verification. `REQUIRE_VERIFIED_EMAIL=1` makes server jobs and chart uploads require a verified address (turn it on once mail delivery works). Set SPF/DKIM/DMARC on the sending domain or the mails will land in spam.

## Public chart

`tracks` are public and **separate from the 24 h mastering storage** (`DATA_DIR/tracks`, kept until the owner or an admin deletes them; account deletion removes them too). Publishing requires: AI disclosure for vocal/lyrics/composition (ai | human | mixed), a rights basis (`paid_plan`, `human_made`, `licensed` — `free_tier` is refused because those terms are non-commercial), explicit rights consent, 10 s–10 min, size/day/count limits (`MAX_TRACK_MB`, `MAX_TRACK_SEC`, `MAX_TRACK_UPLOADS_PER_DAY`, `MAX_TRACKS_PER_USER`).

Ranking = distinct listeners + 3 × likes within the period. A play is only counted when the client reports it with a server-signed token **after the minimum listening time has elapsed on the server clock**, once per viewer per 6 h, never for the owner. This stops trivial scripted inflation, not a determined botnet — add account-age/IP-reputation checks before money depends on rankings. Plays are always recorded but weighted: logged-in accounts older than 24 h count 1, anonymous or unverified-email (when mail is configured) 0.5, accounts younger than 24 h 0; at most 3 counted plays per track and 150 per day from one network address. Likes only move the ranking when the account was already 24 h old when it liked. Admin > 곡 신고 lists tracks whose last-24 h plays are mostly low-trust or come from very few addresses (≥15 viewers, ≥60 % low-trust or ≤40 % address/viewer ratio) for a human decision — nothing is removed automatically. Still, determined abuse (aged accounts, many IPs) is not stopped by this; do not tie money to rankings without further checks. Reports: one per reporter per track; `REPORTS_TO_HIDE` (default 3) distinct members whose accounts are at least 24 h old hide a track until an admin restores or removes it (reports from visitors and new accounts only reach the admin). **No money moves here**; do not describe revenue sharing as available until a payment provider, tax handling and terms exist.

## Backups, pre-launch check, cost dashboard

- `npm run backup` (`scripts/backup.js`): consistent online snapshot of the SQLite database (`VACUUM INTO`, integrity-checked, SHA-256 in `manifest.json`) plus the public chart tracks (unchanged files hard-linked from the previous snapshot). It deliberately **skips `DATA_DIR/files`** — the 24 h mastering uploads must not outlive their promise. Snapshots older than `BACKUP_KEEP_DAYS` (14) are rotated out; `BACKUP_DIR` must be outside `DATA_DIR`. Schedule it with `deploy/crontab.example`.
- `npm run restore -- latest [--force]` (stop the server first): verifies the checksum and integrity, refuses to overwrite existing data without `--force` (which moves it aside). Accounts/tracks deleted after the snapshot come back — redo deletions that arrived since. **Practise a restore before you rely on the backups.**
- `npm run preflight`: reads the production environment and prints PASS/WARN/FAIL (https `PUBLIC_URL`, `NODE_ENV`, mail, admin emails, ffmpeg, Demucs, disk space, backups, unfilled `[ ]` placeholders in `privacy.html`/`terms.html`, cost settings). Exit code 1 on any FAIL. The human-only items are in `DEPLOY_CHECKLIST.md`; examples for systemd, nginx and cron are in `deploy/`.
- Admin > 비용: daily aggregate counters (chart streaming bytes, downloads, uploads, mails, separations/minutes, storage) turned into an **estimate** using the unit prices you set (`FIXED_MONTHLY_KRW`, `COST_PER_GB_*`, `COST_PER_SEP_MINUTE_KRW`). With `MONTHLY_BUDGET_KRW` set, new stem separations pause when the estimate reaches it; mastering in the browser and the chart keep working. It is not your hosting bill — compare it with the real invoice and adjust the unit prices. Streaming bytes count what was written to the client (including partial Range requests); "requests" is approximate.

## AI engineer (Claude API)

`POST /api/assistant` (login required) powers the opt-in "Claude AI 엔지니어" in the studio chat. The browser sends the user's message, the last few chat turns and a compact snapshot of the mixer numbers (plus the latest measured mastering report) — **never audio**. The server adds a fixed system prompt, calls the Anthropic Messages API with the official SDK (`@anthropic-ai/sdk`, run `npm ci` in `server/`), and gets back a JSON object `{reply, actions}` through structured outputs. Every proposed action is validated and clamped on the server (known track ids with audio only, fixed parameter whitelist and ranges, max 8), re-clamped in the browser, and applied through the same undoable path as the built-in rule engine; the user sees badges and can undo. The model cannot press buttons (mastering, export, separation).

- Setup: set `ANTHROPIC_API_KEY` (Claude Console key; not a claude.ai subscription). Without it `/api/health` reports `assistant.available=false` and the studio keeps the rule-based chat. `ASSISTANT_MODEL` defaults to `claude-opus-5-6` (30-day retention requirement on Anthropic's side); `claude-sonnet-5-6` / `claude-haiku-5-5` are far cheaper per chat — measure quality on your own prompts before choosing. Refusal fallback (`server-side-fallback-2026-07-01`, `fallbacks: "default"`) is on and switches itself off if the API rejects it (`ASSISTANT_REFUSAL_FALLBACK=0` to disable).
- Cost control: login required, 6 messages/min and `ASSISTANT_PER_DAY` (30) per user, 60/hour per address, hard caps on input sizes and `ASSISTANT_MAX_OUTPUT_TOKENS`, `effort: low`, a cached system prompt, and the monthly budget guard (`MONTHLY_BUDGET_KRW`) also pauses the assistant. Token counts are recorded per day; set `COST_PER_MTOK_INPUT_KRW` / `COST_PER_MTOK_OUTPUT_KRW` to see an estimate in admin > 비용.
- Privacy: the chat text and the mixer numbers go to Anthropic. The studio shows this next to the toggle, it is off until the user turns it on, and `privacy.html` says so — keep that text in sync with what you actually send (`server/src/assistant.js`).
- It is not a listening engineer: it never hears the audio, and the prompt forbids claiming otherwise. Tests use a local stand-in for the API (`test/assistant.test.js`); nothing here has been run against the live API in the authoring sandbox. Run `ANTHROPIC_API_KEY=sk-ant-... npm run check:assistant` (in `server/`) on your own machine or server: it sends four sample messages (including a prompt-injection attempt) through the same code path with a made-up mixer state and prints the answers, the validated actions and the token usage — roughly 5-15 US cents on the default model. A Claude API key cannot be stored as a network secret in a cloud session, so the live check has to happen outside it.

## Docker

```bash
cp server/.env.example server/.env   # edit
docker compose -f server/docker-compose.yml up -d --build
```
