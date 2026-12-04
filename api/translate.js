import { generateText } from 'ai';
import { send, body } from './_lib.js';

// Vercel AI Gateway (OIDC on Vercel, or AI_GATEWAY_API_KEY). Model can be changed with TRANSLATE_MODEL.
const MODEL = process.env.TRANSLATE_MODEL || 'anthropic/claude-haiku-5.5';

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'method' });
  const b = body(req);
  const words = (Array.isArray(b.words) ? b.words : [])
    .map(w => String(w || '').replace(/\s+/g, ' ').trim().slice(0, 50))
    .filter(Boolean)
    .slice(0, 60);
  if (!words.length) return send(res, 200, { items: [] });
  try {
    const { text } = await generateText({
      model: MODEL,
      prompt:
        'Translate each keyword below for a bilingual Uzbek-Korean classroom word cloud. ' +
        'For every input give its Uzbek (Latin script) and Korean form. ' +
        'Keep brand and product names (ChatGPT, Claude, Excel) unchanged in both. ' +
        'Keep each short (1-3 words), noun form, no explanations. ' +
        'Return ONLY a JSON array of objects {"src": input exactly as given, "uz": ..., "ko": ...}.\nKeywords:\n' +
        JSON.stringify(words),
    });
    const m = text.match(/\[[\s\S]*\]/);
    const arr = m ? JSON.parse(m[0]) : [];
    const items = arr
      .filter(x => x && x.src)
      .map(x => ({ src: String(x.src), uz: String(x.uz || x.src).slice(0, 60), ko: String(x.ko || x.src).slice(0, 60) }));
    send(res, 200, { items });
  } catch (e) {
    send(res, 502, { error: 'translate' });
  }
}
