import { put } from '@vercel/blob';
import { randCode, send, body, cleanCode, getSession } from './_lib.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'method' });
  const b = body(req);
  const qUz = String(b.qUz || '').trim().slice(0, 200);
  const qKo = String(b.qKo || '').trim().slice(0, 200);
  if (!qUz && !qKo) return send(res, 400, { error: 'question' });
  const minutes = Math.min(Math.max(parseInt(b.minutes, 10) || 10, 1), 720);
  const max = Math.min(Math.max(parseInt(b.max, 10) || 3, 1), 50);
  let code = cleanCode(b.code);
  if (code.length !== 6 || await getSession(code)) code = randCode();
  const now = Date.now();
  const s = { code, qUz, qKo, max, createdAt: now, expiresAt: now + minutes * 60000 };
  try {
    await put(`sessions/${code}.json`, JSON.stringify(s), {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
    });
  } catch (e) {
    return send(res, 500, { error: 'storage', detail: String(e && e.message || e) });
  }
  send(res, 200, { code });
}
