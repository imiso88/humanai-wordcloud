import { list } from '@vercel/blob';
import { cleanCode, send, dec } from './_lib.js';

export default async function handler(req, res) {
  const code = cleanCode(req.query.c);
  if (code.length !== 6) return send(res, 400, { error: 'code' });
  const prefix = `subs/${code}/`;
  const map = new Map();
  let total = 0;
  let cursor;
  try {
    do {
      const r = await list({ prefix, cursor, limit: 1000 });
      for (const b of r.blobs) {
        const name = b.pathname.slice(prefix.length).replace(/\.txt$/, '');
        const parts = name.split('_');
        if (parts.length < 3) continue;
        const w = dec(parts.slice(2).join('_')).trim();
        if (!w) continue;
        total++;
        const key = w.toLocaleLowerCase();
        const cur = map.get(key);
        if (cur) cur.c++;
        else map.set(key, { w, c: 1 });
      }
      cursor = r.hasMore ? r.cursor : undefined;
    } while (cursor);
  } catch (e) {
    return send(res, 500, { error: 'storage' });
  }
  const words = [...map.values()].sort((a, b) => b.c - a.c).slice(0, 200);
  send(res, 200, { total, unique: map.size, words });
}
