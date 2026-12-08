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
};
