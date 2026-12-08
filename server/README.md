# MixDeck server

Backend for the MixDeck AI site: accounts, user-controlled file retention, stem-separation jobs, inquiries and an admin API. It also serves the static site (`index.html`, `studio.html`, …) so everything is one origin.

Node 22.13+ only (uses the built-in `node:sqlite`; no npm dependencies). Separation needs `ffmpeg` and, for the real engine, Python with PyTorch + [Demucs](https://github.com/facebookresearch/demucs).

## Run locally

```bash
cd server
ADMIN_EMAILS=you@example.com npm start            # http://localhost:8080
MIXDECK_SEPARATOR=stub npm start                   # no ML installed: wiring test only (refused when NODE_ENV=production)
npm test                                           # 11 HTTP tests (stub engine + "engine missing" behaviour)
```

Without Demucs installed the server says so (`/api/health` → `separation.available:false`, uploads get `503 engine_unavailable`). It never pretends to separate.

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
`POST /api/inquiries` · `GET /api/admin/stats|users|jobs|inquiries` · `PATCH /api/admin/inquiries/:id`

## Security notes

- Passwords: scrypt with a per-user salt; login runs the hash for unknown emails too (no user enumeration by timing); same error for both failure cases.
- Sessions: random 256-bit token in an `HttpOnly; SameSite=Lax` cookie (`Secure` in production); only a SHA-256 of it is stored.
- CSRF: the custom `X-MixDeck` header plus an `Origin` check.
- Rate limits (in memory, per process): login 10/min, signup `SIGNUPS_PER_HOUR`/h, inquiries 5/h, password changes 5/h. Use a shared store if you run more than one process.
- Static files: only flat, whitelisted names are served — never `server/`, `data/`, dotfiles or traversal paths (tested).
- Run it behind HTTPS and set `TRUST_PROXY=1` only if your proxy overwrites `X-Forwarded-For`.

## Not done yet (be honest with users about these)

- No email: no address verification and no automatic password reset (the login page points users to the inquiry form). Add a mail provider to do this properly.
- No payments. The site has no checkout and none should be implied.
- SQLite + local disk + one worker process: fine for a beta; move to Postgres/object storage/queue workers if it grows.
- The Demucs worker (`separator/worker.py`) and `Dockerfile` follow the Demucs CLI, but were **not run against the real model** while writing this (the authoring sandbox could not download model weights). Run one real separation after deploying and check the stems before launch. CPU separation is slow (minutes per song); a GPU image is much faster.

## Docker

```bash
cp server/.env.example server/.env   # edit
docker compose -f server/docker-compose.yml up -d --build
```
