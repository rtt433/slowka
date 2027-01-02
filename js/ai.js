/* ai.js — OPTIONAL AI helper. The app never waits for it and works fully without it.
   It fills gaps Wiktionary leaves (meanings for words Wiktionary doesn't know, example
   sentences, a short usage tip) and saves the results on the device, so they stay
   available offline forever. Nothing here is required: if the AI or internet is gone,
   words wait quietly in a queue and everything else keeps working.

   Providers (all optional, swap any time in More → AI helper):
   - 'manual'     copy a prompt into ANY AI chat (Claude, ChatGPT, Gemini…) and paste the answer back. Free, no key.
   - 'openai'     any OpenAI-compatible API: OpenRouter (has free models), OpenAI, Groq, Mistral, a local Ollama…
   - 'anthropic'  Claude API directly.
   To add a provider, add one function to CALL below. */
(function (App) {
  const { esc } = App.util;

  const PRESETS = {
    openrouter: { provider: 'openai', baseUrl: 'https://openrouter.ai/api/v1', model: 'openrouter/free', label: 'OpenRouter (free models available)' },
    anthropic: { provider: 'anthropic', baseUrl: 'https://api.anthropic.com/v1', model: 'claude-haiku-5-5', label: 'Claude (Anthropic API)' },
    custom: { provider: 'openai', baseUrl: '', model: '', label: 'Other OpenAI-compatible API (OpenAI, Groq, Ollama…)' },
    manual: { provider: 'manual', baseUrl: '', model: '', label: 'Copy & paste into any AI chat (free, no key)' }
  };

  const cfg = () => Object.assign({ preset: 'none', provider: 'none', baseUrl: '', model: '', key: '', level: 'A2–B1', auto: true, perWord: 3 },
    App.state.settings.ai || {});
  const enabled = () => cfg().provider !== 'none';
  const automatic = () => {
    const c = cfg();
    if (c.provider === 'anthropic') return !!(c.key && c.model);
    if (c.provider === 'openai') return !!(c.baseUrl && c.model); // key optional (e.g. local Ollama)
    return false;
  };

  /* ---------- what does a word still need? ---------- */
  function needs(w) {
    if (w.pending || w.kind) return [];     // Wiktionary goes first, when online; grammar cards need nothing
    const n = [];
    if (!w.meanings.length) n.push('info');
    if (App.exercises.clozes(w).length < 2) n.push('sentences');
    if (!w.aiTip) n.push('tip');
    return n;
  }
  const waiting = words => words.filter(w => !w.aiDone && needs(w).length);

  /* ---------- prompt ---------- */
  function prompt(list, opts = {}) {
    const c = cfg(), per = opts.count || c.perWord;
    const items = list.map(w => ({
      id: w.id, word: w.lemma, pos: w.pos || undefined, meaning: w.meanings[0] || undefined,
      needs: opts.only || needs(w)
    }));
    const system = `You are an experienced teacher of Polish as a foreign language. You write natural, correct, everyday Polish for a learner at CEFR level ${c.level}. Reply with JSON only, no other text.`;
    const user = `For each word in the list, return one object in "words" with:
- "id": copied unchanged.
- if needs contains "sentences": "sentences": ${per} different natural Polish sentences (5–12 words, level ${c.level}, everyday life) that each use the word exactly once, in varied grammatical forms (cases, persons, tenses). Each item: {"pl": Polish sentence, "en": natural English translation, "target": the exact form of the word as written in "pl"}.
- if needs contains "tip": "tip": ONE short English sentence about how the word is used, a typical phrase, or a common confusion (e.g. umieć vs móc).
- if needs contains "info": "pos" (Noun, Verb, Adjective, Adverb, Phrase…), "meanings" (1–3 short English meanings), and where relevant "gender" ("m", "f" or "n", nouns only), "aspect" ("impf" or "pf", verbs only), "partner" (the aspect partner verb, verbs only), "forms": an object of arrays using ONLY these keys —
  verbs: "1|s|pres","2|s|pres","3|s|pres","1|p|pres","2|p|pres","3|p|pres" (use "fut" instead of "pres" for perfective verbs), "3|s|m|past","3|s|f|past","3|p|vr|past";
  nouns: "nom|p","gen|s","gen|p","acc|s","ins|s","loc|s";
  adjectives: "nom|f|s","nom|n|s","vr|nom|p","nv|nom|p".
If the word is not real Polish, return {"id": …, "error": "unknown"}.
Answer format: {"words":[…]}

Words:
${JSON.stringify(items, null, 1)}`;
    return { system, user };
  }

  /* ---------- providers ---------- */
  async function post(url, headers, body, ms = 60000, outer) {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
    const stop = () => ctl.abort(); outer?.addEventListener('abort', stop);
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body), signal: ctl.signal });
      const text = await r.text();
      if (!r.ok) {
        const msg = (() => { try { const j = JSON.parse(text); return j.error?.message || j.error || text; } catch { return text; } })();
        const e = new Error(r.status === 401 || r.status === 403 ? 'The API key was refused.' : r.status === 429 ? 'Rate limit reached, try later.' : `AI error ${r.status}: ${String(msg).slice(0, 160)}`);
        e.status = r.status; throw e;
      }
      return JSON.parse(text);
    } catch (e) {
      if (e.name === 'AbortError') throw Object.assign(new Error(outer?.aborted ? 'Stopped.' : 'The AI took too long to answer.'), { status: outer?.aborted ? 499 : 408 });
      if (e instanceof TypeError) throw new Error('Could not reach the AI (offline, or this provider blocks browser apps).');
      throw e;
    } finally { clearTimeout(t); outer?.removeEventListener('abort', stop); }
  }

  // Free models on OpenRouter that handle Polish well (checked Dec 2026), tried first if they still exist.
  const FREE_MODELS = ['google/gemma-4-31b-it:free', 'z-ai/glm-5.3:free', 'google/gemma-4-26b-a4b-it:free', 'nvidia/nemotron-3-ultra-550b-a55b:free', 'nvidia/nemotron-3.5-super-vl:free'];
  const SKIP = /cod(e|er)|toolcall|decision|embed|rerank|lfm-\d|1\.7b|2\.6b|guard|whisper|tts/i;
  // The live list of free models (OpenRouter's public model list; kept 12 hours), so models that were removed aren't tried.
  async function freeModels(base) {
    try {
      const c = JSON.parse(localStorage.getItem('slowka.aiFreeList') || 'null');
      if (c && Date.now() - c.at < 12 * 3600e3 && c.list.length) return c.list;
    } catch {}
    try {
      const ctl = new AbortController(); setTimeout(() => ctl.abort(), 8000);
      const j = await (await fetch(base + '/models', { signal: ctl.signal })).json();
      const list = (j.data || []).filter(m => /:free$/.test(m.id) && !SKIP.test(m.id)
        && (m.architecture?.input_modalities || ['text']).includes('text') && (m.architecture?.output_modalities || ['text']).includes('text'))
        .map(m => ({ id: m.id, think: (m.supported_parameters || []).includes('reasoning'), must: !!(m.reasoning?.mandatory || m.reasoning?.is_mandatory) }));
      if (list.length) { localStorage.setItem('slowka.aiFreeList', JSON.stringify({ at: Date.now(), list })); return list; }
    } catch {}
    return FREE_MODELS.map(id => ({ id, think: true, must: false }));
  }
  const CALL = {
    async openai(c, p, opts = {}) {
      const base = (c.baseUrl || '').replace(/\/+$/, '');
      const one = async (m, ms, signal) => {
        const body = { model: m.id || m, temperature: 0.4, max_tokens: 1200, messages: [{ role: 'system', content: p.system }, { role: 'user', content: p.user }] };
        if (m.think && !m.must) body.reasoning = { effort: 'none' }; // thinking models are much slower; this check doesn't need it
        const j = await post(base + '/chat/completions', c.key ? { Authorization: 'Bearer ' + c.key } : {}, body, ms, signal);
        const out = j.choices?.[0]?.message?.content || '';
        if (!out.trim()) throw Object.assign(new Error('The AI gave an empty answer.'), { status: 502 });
        return out;
      };
      // "openrouter/free" picks any free model, sometimes one that is busy or slow to think.
      // Instead: ask two good free models at the same time, take the first answer, and stop the other.
      if (/openrouter\.ai/.test(base) && c.model === 'openrouter/free') {
        const live = await freeModels(base);
        const ids = live.map(m => m.id), last = localStorage.getItem('slowka.aiFreeModel');
        const order = [last, ...FREE_MODELS, ...ids].filter((id, i, a) => id && a.indexOf(id) === i && (ids.includes(id) || !live.length));
        const list = order.map(id => live.find(m => m.id === id) || { id, think: true, must: false }).slice(0, 6);
        let err;
        for (let i = 0; i < list.length; i += 2) {
          if (opts.signal?.aborted) throw new Error('Stopped.');
          if (i) opts.onRetry?.(i);
          const round = new AbortController(); const stop = () => round.abort(); opts.signal?.addEventListener('abort', stop);
          try {
            const out = await Promise.any(list.slice(i, i + 2).map(m => one(m, 25000, round.signal).then(t => { localStorage.setItem('slowka.aiFreeModel', m.id); return t; })));
            round.abort(); return out;
          } catch (agg) {
            const es = agg.errors || [agg]; err = es.find(e => e.status !== 499) || es[0];
            if (es.some(e => e.status === 401 || e.status === 403)) throw es.find(e => e.status === 401 || e.status === 403); // wrong key
            if (opts.signal?.aborted) throw new Error('Stopped.');
            if (list.slice(i, i + 2).some(m => m.id === last)) localStorage.removeItem('slowka.aiFreeModel');
          } finally { opts.signal?.removeEventListener('abort', stop); }
        }
        throw new Error('None of the free AI models answered (' + (err?.message || 'unknown error') + ') Free models are often busy. Try again in a few minutes, or use "Copy for Claude".');
      }
      return one(c.model, 60000, opts.signal);
    },
    async anthropic(c, p) {
      const j = await post((c.baseUrl || PRESETS.anthropic.baseUrl).replace(/\/+$/, '') + '/messages',
        { 'x-api-key': c.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        { model: c.model, max_tokens: 4000, temperature: 0.4, system: p.system, messages: [{ role: 'user', content: p.user }] });
      return (j.content || []).map(b => b.text || '').join('');
    }
  };

  async function ask(p, opts) {
    const c = cfg();
    if (!CALL[c.provider]) throw new Error('No AI provider with an API set up.');
    if (!navigator.onLine) throw new Error('offline');
    return CALL[c.provider](c, p, opts);
  }

  /* ---------- reading the answer safely ---------- */
  function parse(text) {
    const s = String(text || ''), a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a < 0 || b < a) throw new Error('The AI answer had no JSON in it.');
    const j = JSON.parse(s.slice(a, b + 1));
    const list = Array.isArray(j) ? j : j.words;
    if (!Array.isArray(list)) throw new Error('The AI answer was not in the expected format.');
    return list;
  }

  const has = (sentence, form) => {
    const e = form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|[^\\p{L}])' + e + '(?=$|[^\\p{L}])', 'iu').test(sentence);
  };
  const str = (x, max = 300) => (typeof x === 'string' ? x.trim().slice(0, max) : '');

  /* Applies one AI item to a word. Only fills gaps; never overwrites Wiktionary data or your own text.
     Sentences are checked: the "target" must appear in the sentence and, when Wiktionary forms are
     known, must be a real form of the word. Anything that fails is dropped. Returns number of changes. */
  function apply(w, item) {
    let changes = 0;
    if (!item || item.error) { w.aiDone = Date.now(); return 0; }
    if (!w.meanings.length && Array.isArray(item.meanings)) {
      w.meanings = item.meanings.map(m => str(m, 160)).filter(Boolean).slice(0, 3);
      if (w.meanings.length) { w.meaningsSource = 'ai'; changes++; }
      if (!w.pos && str(item.pos)) w.pos = str(item.pos, 30);
      if (!w.gender && /^[mfn]$/.test(item.gender)) w.gender = item.gender;
      if (!w.aspect && /^(impf|pf)$/.test(item.aspect)) w.aspect = item.aspect;
      if (str(item.partner) && w.aspect) {
        const k = w.aspect === 'impf' ? 'perfective' : 'imperfective';
        w.related[k] = w.related[k] || [str(item.partner, 40)];
      }
      if (!App.grammar.hasForms(w) && item.forms && typeof item.forms === 'object') {
        for (const [k, v] of Object.entries(item.forms)) {
          if (!/^[a-z0-9|]+$/.test(k)) continue;
          const arr = (Array.isArray(v) ? v : [v]).map(x => str(x, 40)).filter(Boolean);
          if (arr.length) w.forms[k] = arr;
        }
        if (App.grammar.hasForms(w)) { w.formsSource = 'ai'; changes++; }
      }
    }
    if (Array.isArray(item.sentences)) {
      const known = App.grammar.hasForms(w) && w.formsSource !== 'ai' ? App.grammar.allForms(w).map(App.check.fold) : null;
      for (const s of item.sentences) {
        const pl = str(s && s.pl), en = str(s && s.en), target = str(s && s.target, 40);
        if (!pl || !target || !has(pl, target)) continue;
        if (known && !known.includes(App.check.fold(target))) continue;
        if (w.examples.some(x => x.pl === pl)) continue;
        w.examples.push({ pl, en, hit: target, src: 'ai' });
        changes++;
      }
      if (w.examples.length > 16) w.examples = w.examples.slice(-16);
    }
    if (!w.aiTip && str(item.tip)) { w.aiTip = str(item.tip, 240); changes++; }
    w.aiDone = Date.now();
    return changes;
  }

  async function applyAnswer(text) {
    const list = parse(text);
    const byId = new Map(App.state.words.map(w => [w.id, w]));
    let words = 0, changes = 0;
    for (const item of list) {
      const w = byId.get(item && item.id);
      if (!w) continue;
      const n = apply(w, item);
      await App.store.put(w);
      words++; changes += n;
    }
    await App.reload();
    return { words, changes };
  }

  /* ---------- background queue (only for API providers) ---------- */
  let running = false, lastError = '';
  async function runQueue({ limit = 40, force = false } = {}) {
    if (running || !automatic() || (!cfg().auto && !force) || !navigator.onLine || document.body.classList.contains('studying')) return { done: 0 };
    running = true; lastError = '';
    let done = 0;
    try {
      while (done < limit) {
        const batch = waiting(App.state.words).slice(0, 5);
        if (!batch.length) break;
        const r = await applyAnswer(await ask(prompt(batch)));
        // anything the AI skipped is marked so we don't loop on it
        for (const w of batch) if (!w.aiDone) { w.aiDone = Date.now(); await App.store.put(w); }
        done += batch.length;
        if (!r.words) break;
      }
    } catch (e) {
      lastError = e.message === 'offline' ? '' : e.message;
    } finally {
      running = false;
      await App.reload();
    }
    return { done, error: lastError };
  }

  /* one word, on request (e.g. "More sentences" button) */
  async function moreSentences(w, count = 3) {
    const r = await applyAnswer(await ask(prompt([w], { only: ['sentences', ...(w.aiTip ? [] : ['tip'])], count })));
    return r.changes;
  }

  async function fillWord(w) {
    return (await applyAnswer(await ask(prompt([w], { only: ['info', 'sentences', 'tip'] })))).changes;
  }

  async function test() {
    const txt = await ask({ system: 'Reply with JSON only.', user: 'Return {"ok":true,"pl":"Dzień dobry"}' });
    const a = txt.indexOf('{');
    if (a < 0) throw new Error('The AI answered, but not in JSON: ' + txt.slice(0, 80));
    return true;
  }

  /* text for the manual copy & paste mode */
  function manualPrompt(list) {
    const p = prompt(list);
    return p.system + '\n\n' + p.user;
  }

  /* ---------- check one sentence the learner wrote ("Make your own sentence") ---------- */
  function checkPrompt(text, w, target) {
    return {
      system: 'You are a careful, encouraging Polish teacher. The learner is at ' + (cfg().level || 'B1') + ' level. ' +
        'Check ONE Polish sentence the learner wrote and answer two separate questions. ' +
        '1) Is it grammatically correct (case endings, verb forms, aspect, agreement, word order, spelling)? Only fix real mistakes; keep the learner\'s meaning. ' +
        '2) Is it natural, i.e. would a native speaker say it this way? If there is a clearly more natural way, give it; if it already sounds natural, say so and do not invent changes. ' +
        'Reply with JSON only, no other text: {"grammar_ok": true|false, "corrected": "grammatically corrected sentence (same as original if correct)", ' +
        '"grammar_notes": ["one short English line per fix, e.g. \'w tym weekend → w ten weekend: w + accusative for weekend\'"], ' +
        '"natural_ok": true|false, "better": "a more natural version (empty if already natural)", "natural_notes": ["one short English line on why it sounds more natural"], ' +
        '"english": "English translation of the best version"}',
      user: `Target word: ${w.lemma}${target ? ` (task: use it ${target})` : ''}\nSentence: ${text}`
    };
  }
  function parseCheck(raw) {
    const m = String(raw || '').match(/\{[\s\S]*\}/);
    if (!m) throw new Error('The AI answer could not be read.');
    const j = JSON.parse(m[0]);
    const list = x => (Array.isArray(x) ? x : x ? [x] : []).map(String).slice(0, 6);
    return {
      grammarOk: j.grammar_ok !== false && j.correct !== false, corrected: String(j.corrected || '').trim(), grammarNotes: list(j.grammar_notes || j.notes),
      naturalOk: j.natural_ok !== false, better: String(j.better || j.natural || '').trim(), naturalNotes: list(j.natural_notes), english: String(j.english || '').trim()
    };
  }
  async function checkSentence(text, w, target, opts) { return parseCheck(await ask(checkPrompt(text, w, target), opts)); }
  function checkManual(text, w, target) {
    return 'Please check my Polish sentence. I\'m learning Polish (' + (cfg().level || 'B1') + ').\n' +
      `Word I had to use: ${w.lemma}${target ? ` (task: ${target})` : ''}\nMy sentence: ${text}\n\n` +
      '1. Is it grammatically correct? If not, give the corrected sentence and explain each fix in one short line (in English).\n' +
      '2. Is it natural — would a Pole say it this way? If there is a better, more natural way, give it and say why. If it already sounds natural, just say so.\n' +
      'Then give an English translation.';
  }

  App.ai = { checkSentence, checkManual, PRESETS, cfg, enabled, automatic, needs, waiting, prompt, manualPrompt, parse, apply, applyAnswer, runQueue, moreSentences, fillWord, test, isRunning: () => running, lastError: () => lastError };
})(self.App = self.App || {});
