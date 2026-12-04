import { head } from '@vercel/blob';

const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function randCode(n = 6) {
  let s = '';
  for (let i = 0; i < n; i++) s += ALPHA[Math.floor(Math.random() * ALPHA.length)];
  return s;
}

export function randId(n = 8) {
  const a = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let s = '';
  for (let i = 0; i < n; i++) s += a[Math.floor(Math.random() * a.length)];
  return s;
}

export function send(res, status, data) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(status).send(JSON.stringify(data));
}

export function body(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  return req.body;
}

export function cleanCode(c) {
  return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
}

export function enc(word) {
  return Buffer.from(word, 'utf8').toString('base64url');
}

export function dec(s) {
  try { return Buffer.from(s, 'base64url').toString('utf8'); } catch { return ''; }
}

export async function getSession(code) {
  if (code.length !== 6) return null;
  try {
    const meta = await head(`sessions/${code}.json`);
    const r = await fetch(meta.url + '?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  }
}
