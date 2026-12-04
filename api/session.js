import { getSession, cleanCode, send } from './_lib.js';

export default async function handler(req, res) {
  const code = cleanCode(req.query.c);
  const s = await getSession(code);
  if (!s) return send(res, 404, { error: 'notfound' });
  send(res, 200, { ...s, serverNow: Date.now() });
}
