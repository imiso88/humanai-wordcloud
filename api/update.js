import { put } from '@vercel/blob';
import { getSession, cleanCode, send, body } from './_lib.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'method' });
  const b = body(req);
  const code = cleanCode(b.c);
  const qUz = String(b.qUz || '').trim().slice(0, 200);
  const qKo = String(b.qKo || '').trim().slice(0, 200);
  if (!qUz && !qKo) return send(res, 400, { error: 'question' });
  const s = await getSession(code);
  if (!s) return send(res, 404, { error: 'notfound' });
  s.qUz = qUz; s.qKo = qKo;
  try {
    await put(`sessions/${code}.json`, JSON.stringify(s), {
      access: 'public', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60,
    });
  } catch (e) {
    return send(res, 500, { error: 'storage' });
  }
  send(res, 200, { ok: true });
}
