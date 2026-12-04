import { put } from '@vercel/blob';
import { getSession, cleanCode, send, body, enc, randId } from './_lib.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'method' });
  const b = body(req);
  const code = cleanCode(b.c);
  const word = String(b.word || '').replace(/\s+/g, ' ').trim().slice(0, 50);
  if (!word) return send(res, 400, { error: 'empty' });
  const s = await getSession(code);
  if (!s) return send(res, 404, { error: 'notfound' });
  if (Date.now() > s.expiresAt) return send(res, 410, { error: 'expired' });
  try {
    await put(`subs/${code}/${Date.now()}_${randId()}_${enc(word)}.txt`, '1', {
      access: 'public',
      contentType: 'text/plain',
      addRandomSuffix: false,
    });
  } catch (e) {
    return send(res, 500, { error: 'storage' });
  }
  send(res, 200, { ok: true });
}
