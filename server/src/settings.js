'use strict';
const config = require('./config');

// Operator switches and limits that can be changed from the admin page without restarting the server.
// Anything not stored falls back to the environment/config default.
const DEFS = {
  signupOpen: { type: 'bool', def: () => true },
  separationOpen: { type: 'bool', def: () => true },
  chartUploadOpen: { type: 'bool', def: () => true },
  assistantOpen: { type: 'bool', def: () => true },
  maxJobsPerDay: { type: 'int', min: 1, max: 1000, def: () => config.maxJobsPerDay },
  maxTrackUploadsPerDay: { type: 'int', min: 1, max: 1000, def: () => config.maxTrackUploadsPerDay },
  assistantPerDay: { type: 'int', min: 1, max: 1000, def: () => config.assistantPerDay },
};

function createSettings(db) {
  const q = {
    all: db.prepare('SELECT key, value FROM settings'),
    set: db.prepare('INSERT INTO settings (key, value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'),
  };
  const cache = {};
  q.all.all().forEach((r) => { if (DEFS[r.key]) { try { cache[r.key] = JSON.parse(r.value); } catch (e) { /* ignore a damaged row */ } } });
  const valid = (k, v) => (DEFS[k].type === 'bool' ? typeof v === 'boolean' : Number.isInteger(v) && v >= DEFS[k].min && v <= DEFS[k].max);
  const get = (k) => (k in cache && valid(k, cache[k]) ? cache[k] : DEFS[k].def());
  return {
    get,
    all: () => Object.fromEntries(Object.keys(DEFS).map((k) => [k, get(k)])),
    has: (k) => Object.prototype.hasOwnProperty.call(DEFS, k),
    valid,
    set(k, v) { cache[k] = v; q.set.run(k, JSON.stringify(v)); },
  };
}
module.exports = { createSettings };
