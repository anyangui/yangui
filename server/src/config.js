'use strict';
const path = require('path');

const env = process.env;
const num = (v, d) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : d; };

module.exports = {
  port: num(env.PORT, 8080),
  host: env.HOST || '0.0.0.0',
  production: env.NODE_ENV === 'production',
  dataDir: path.resolve(env.DATA_DIR || path.join(__dirname, '..', 'data')),
  siteDir: path.resolve(env.SITE_DIR || path.join(__dirname, '..', '..')),
  // comma-separated list; a user who signs up with one of these emails becomes admin
  adminEmails: (env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean),
  secureCookies: env.COOKIE_SECURE === '1' || env.NODE_ENV === 'production',
  maxUploadBytes: num(env.MAX_UPLOAD_MB, 200) * 1024 * 1024,
  maxDurationSec: num(env.MAX_DURATION_SEC, 900),
  maxJobsPerDay: num(env.MAX_JOBS_PER_DAY, 10),
  // hard ceiling for how long anything a user uploaded or generated can stay on the server
  maxRetentionMs: num(env.MAX_RETENTION_HOURS, 24) * 3600 * 1000,
  sessionDays: num(env.SESSION_DAYS, 14),
  signupsPerHourPerIp: num(env.SIGNUPS_PER_HOUR, 10),
  // 'demucs' (real model) | 'stub' (pipeline test only, refused in production)
  separator: env.MIXDECK_SEPARATOR || 'demucs',
  demucsModel: env.DEMUCS_MODEL || 'htdemucs',
  pythonBin: env.PYTHON_BIN || 'python3',
  inquiryWebhook: env.INQUIRY_WEBHOOK_URL || '',
  trustProxy: env.TRUST_PROXY === '1',
  // public origin used in emailed links (e.g. https://mixdeck.example). Never derived from the Host header.
  publicUrl: (env.PUBLIC_URL || '').replace(/\/+$/, ''),
  // 'smtp' | 'webhook' | 'log' (dev: prints mails to the console, refused in production) | 'memory' (tests) | 'none'
  mailTransport: env.MAIL_TRANSPORT || (env.NODE_ENV === 'production' ? 'none' : 'log'),
  mailFrom: env.MAIL_FROM || '',
  smtpHost: env.SMTP_HOST || '',
  smtpPort: num(env.SMTP_PORT, 587),
  smtpSecure: env.SMTP_SECURE === '1', // true = implicit TLS (port 465); false = STARTTLS
  smtpUser: env.SMTP_USER || '',
  smtpPass: env.SMTP_PASS || '',
  mailWebhookUrl: env.MAIL_WEBHOOK_URL || '',
  // public chart (separate from the 24 h mastering storage: tracks stay until the owner deletes them)
  maxTrackBytes: num(env.MAX_TRACK_MB, 60) * 1024 * 1024,
  maxTrackSec: num(env.MAX_TRACK_SEC, 600),
  maxTrackUploadsPerDay: num(env.MAX_TRACK_UPLOADS_PER_DAY, 5),
  maxTracksPerUser: num(env.MAX_TRACKS_PER_USER, 50),
  reportsToHide: num(env.REPORTS_TO_HIDE, 3),
  // cost dashboard: unit prices you enter from your hosting bill (KRW). Estimates only — not billing data.
  tzOffsetHours: Number.isFinite(Number(env.TZ_OFFSET_HOURS)) && env.TZ_OFFSET_HOURS !== undefined && env.TZ_OFFSET_HOURS !== '' ? Number(env.TZ_OFFSET_HOURS) : 9,
  fixedMonthlyKrw: Number(env.FIXED_MONTHLY_KRW) || 0,
  costPerGbTransferKrw: Number(env.COST_PER_GB_TRANSFER_KRW) || 0,
  costPerGbStorageMonthKrw: Number(env.COST_PER_GB_STORAGE_MONTH_KRW) || 0,
  costPerSepMinuteKrw: Number(env.COST_PER_SEP_MINUTE_KRW) || 0,
  monthlyBudgetKrw: Number(env.MONTHLY_BUDGET_KRW) || 0, // 0 = no budget guard
  // In-app AI assistant (Claude). Server-side only; the key never reaches the browser.
  anthropicConfigured: !!(env.ANTHROPIC_API_KEY || env.ANTHROPIC_AUTH_TOKEN),
  anthropicBaseUrl: env.ANTHROPIC_BASE_URL || '', // for tests / a gateway
  assistantModel: env.ASSISTANT_MODEL || 'claude-opus-5-6',
  assistantEffort: ['low', 'medium', 'high'].includes(env.ASSISTANT_EFFORT) ? env.ASSISTANT_EFFORT : 'low',
  assistantPerDay: num(env.ASSISTANT_PER_DAY, 30),
  assistantMaxOutputTokens: num(env.ASSISTANT_MAX_OUTPUT_TOKENS, 8000),
  assistantRefusalFallback: env.ASSISTANT_REFUSAL_FALLBACK !== '0',
  costPerMtokInKrw: Number(env.COST_PER_MTOK_INPUT_KRW) || 0,
  costPerMtokOutKrw: Number(env.COST_PER_MTOK_OUTPUT_KRW) || 0,
  requireVerifiedEmail: env.REQUIRE_VERIFIED_EMAIL === '1',
};
