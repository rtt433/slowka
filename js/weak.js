/* weak.js — "weak spots": every wrong answer in a fill-in, listening, form or grammar exercise is filed
   under what it tested (a case, a tense, choosing the aspect, a grammar lesson). The Today screen shows the
   biggest ones, and "Practise" runs the exercises you missed plus fresh ones of the same kind.
   A missed exercise is cleared once you answer it right (without Hint). Kept on this device only. */
(function (App) {
  const KEY = 'slowka.mistakes', MAX_ITEMS = 12, MAX_AGE = 60 * 864e5;
  const G = () => App.grammar;

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* storage full or blocked */ } };

  const CASE = { nom: 'Nominative', gen: 'Genitive', dat: 'Dative', acc: 'Accusative', ins: 'Instrumental', loc: 'Locative', voc: 'Vocative' };
  const TENSE = {
    pres: ['Present tense endings', 'robię, robisz, robią…'], past: ['Past tense', 'robiłem, robiła, robili…'],
    fut: ['Perfective future', 'zrobię = I will do'], impr: ['Commands', 'zrób!, nie rób!'], cond: ['Conditional', 'zrobiłbym…']
  };

  /* what did this exercise test? → { key, label, sub } or null (plain vocabulary: the review schedule handles that) */
  function category(ex, w, expected) {
    if (!ex) return null;
    if (ex.type === 'gram') {
      if (ex.lesson === 'g-aspect-ctx') return { key: 'aspect', label: 'Choosing the aspect', sub: 'robić or zrobić? process or result' };
      const L = (App.lessons?.list || []).find(l => l.id === ex.lesson);
      return L ? { key: 'lesson:' + L.id, label: L.title, sub: 'grammar lesson' } : null;
    }
    if (ex.kind === 'aspect') return { key: 'partner', label: 'Aspect partners', sub: 'robić → zrobić' };
    if (!['cloze', 'listen', 'drill'].includes(ex.type) || !w || w.kind) return null;
    const tags = ex.tag ? [ex.tag] : App.explain.tagsFor(w, expected || ex.answers[0]);
    return categoryOfTags(w, tags);
  }
  function categoryOfTags(w, tags) {
    for (const t of tags) {
      const p = t.split('|');
      if (G().isVerb(w)) {
        const tn = p.find(x => TENSE[x]);
        if (tn) return { key: 'tense:' + tn, label: TENSE[tn][0], sub: TENSE[tn][1] };
        continue;
      }
      const c = p.find(x => CASE[x]);
      if (!c) continue;
      const pl = p.includes('p');
      if (G().isAdj(w)) return { key: 'adj', label: 'Adjective endings', sub: 'agreeing with the noun' };
      if (c === 'nom' && !pl) continue; // the dictionary form
      return { key: 'case:' + c + (pl ? '|p' : ''), label: CASE[c] + (pl ? ' plural' : ''), sub: 'noun endings' };
    }
    return null;
  }

  const snap = ex => {
    const o = {};
    ['type', 'kind', 'tag', 'lesson', 'choose', 'before', 'after', 'answers', 'hint', 'en', 'why', 'exact', 'mine', 'who', 'alt', 'whoAlt'].forEach(k => { if (ex[k] !== undefined) o[k] = ex[k]; });
    return o;
  };
  const same = (a, wid, ex) => a.wid === wid && a.ex.before === ex.before && a.ex.after === ex.after && String(a.ex.answers) === String(ex.answers);

  /* called after every typed answer */
  function note(ex, w, outcome, expected) {
    if (!w || !ex) return;
    const d = load();
    if (outcome === 'right') { // cleared: you got this exact one right
      let changed = false;
      for (const k of Object.keys(d)) {
        const n = d[k].items.length;
        d[k].items = d[k].items.filter(a => !same(a, w.id, ex));
        if (d[k].items.length !== n) { changed = true; d[k].fixed = (d[k].fixed || 0) + 1; }
        if (!d[k].items.length) delete d[k];
      }
      if (changed) save(d);
      return;
    }
    if (outcome !== 'wrong') return;
    const c = category(ex, w, expected);
    if (!c) return;
    const e = d[c.key] || (d[c.key] = { label: c.label, sub: c.sub, items: [], misses: 0 });
    e.label = c.label; e.sub = c.sub; e.misses++; e.last = Date.now();
    e.items = e.items.filter(a => !same(a, w.id, ex));
    e.items.push({ wid: w.id, ex: snap(ex), t: Date.now() });
    if (e.items.length > MAX_ITEMS) e.items = e.items.slice(-MAX_ITEMS);
    save(d);
  }

  /* you typed word B where word A was right: practise the two side by side */
  function noteMix(ex, w, other) {
    const ids = [w.id, other.id].sort(), key = 'mix:' + ids.join('|');
    const d = load();
    const e = d[key] || (d[key] = { label: `${w.lemma} ↔ ${other.lemma}`, sub: 'words you mixed up', items: [], misses: 0 });
    e.misses++; e.last = Date.now();
    e.items = e.items.filter(a => !same(a, w.id, ex));
    e.items.push({ wid: w.id, ex: snap(ex), t: Date.now() });
    if (e.items.length > MAX_ITEMS) e.items = e.items.slice(-MAX_ITEMS);
    save(d);
  }

  /* biggest weak spots first: { key, label, sub, count } */
  function top(n = 3) {
    const d = load(), now = Date.now(), ids = new Set((App.state.words || []).map(w => w.id));
    let changed = false;
    for (const k of Object.keys(d)) {
      const before = d[k].items.length;
      d[k].items = d[k].items.filter(a => now - a.t < MAX_AGE && ids.has(a.wid));
      if (d[k].items.length !== before) changed = true;
      if (!d[k].items.length) { delete d[k]; changed = true; }
    }
    if (changed) save(d);
    return Object.entries(d).map(([key, e]) => ({ key, label: e.label, sub: e.sub, count: e.items.length, last: e.last || 0 }))
      .sort((a, b) => b.count - a.count || b.last - a.last).slice(0, n);
  }

  /* fresh exercises of the same kind, from words you've already met */
  function fresh(key, max) {
    const X = App.exercises, words = (App.state.words || []).filter(w => w.srs && w.srs.introduced && !w.pending);
    const out = [];
    const shuffle = App.util.shuffle;
    if (key === 'aspect') {
      for (const w of shuffle(words.filter(w => !w.kind && App.aspectPairs?.index[w.lemma]))) { const e = X.make('choose', w, []); if (e) out.push(e); }
      for (const w of shuffle(words.filter(w => w.kind === 'grammar' && w.gram.lesson === 'g-aspect-ctx'))) out.push({ type: 'gram', word: w, ...w.gram });
    } else if (key.startsWith('lesson:')) {
      const id = key.slice(7);
      for (const w of shuffle(words.filter(w => w.kind === 'grammar' && w.gram.lesson === id))) out.push({ type: 'gram', word: w, ...w.gram });
    } else if (key.startsWith('mix:')) {
      const pair = key.slice(4).split('|').map(id => words.find(w => w.id === id) || (App.state.words || []).find(w => w.id === id)).filter(Boolean);
      if (pair.length === 2) {
        const hint = pair.map(w => w.lemma).join(' / '), why = pair.map(w => `${w.lemma} = ${X.gloss(w)}`).join(' · ');
        for (const w of pair) for (const c of X.clozes(w)) out.push({ type: 'gram', word: w, lesson: 'g-confuse', before: c.before, after: c.after, answers: c.answers, hint, en: c.en, why });
      }
      return shuffle(out).slice(0, max);
    } else if (key === 'partner') {
      for (const w of shuffle(words.filter(w => !w.kind && G().partners(w).words.length))) { const e = X.make('aspect', w, []); if (e) out.push(e); }
    } else {
      for (const w of shuffle(words.filter(w => !w.kind))) {
        const all = [...X.formDrills(w).map(d => ({ ...d, type: 'drill', word: w })), ...G().drills(w).map(d => ({ ...d, type: 'drill', word: w }))];
        const hit = shuffle(all).find(d => { const c = categoryOfTags(w, d.tag ? [d.tag] : G().tagsOf(w, d.answers[0])); return c && c.key === key; });
        if (hit) out.push(hit);
        if (out.length >= max) break;
      }
    }
    return out.slice(0, max);
  }

  /* a practice session: the ones you missed + fresh ones (about 12 in all) */
  function practise(key) {
    const d = load(), e = d[key];
    const byId = new Map((App.state.words || []).map(w => [w.id, w]));
    const missed = (e ? e.items : []).filter(a => byId.has(a.wid)).slice(-8).map(a => ({ id: a.wid, ex: { ...a.ex, word: byId.get(a.wid) } }));
    const extra = fresh(key, Math.max(4, 12 - missed.length))
      .filter(x => !missed.some(m => m.id === x.word.id && m.ex.before === x.before))
      .map(x => ({ id: x.word.id, ex: x }));
    const items = App.util.shuffle([...missed, ...extra]);
    if (!items.length) { App.toast('Nothing to practise for this yet'); return; }
    const words = [...new Set(items.map(i => byId.get(i.id)).filter(Boolean))];
    App.study.start(words, { items, weak: key });
  }

  function clear(key) { const d = load(); delete d[key]; save(d); }

  /* remove saved exercises built on sentences that turned out to be wrong */
  function dropSentences(list) {
    const norm = t => String(t || '').toLowerCase().replace(/[^\p{L}]+/gu, ' ').trim();
    const bad = (list || []).map(norm).filter(Boolean);
    if (!bad.length) return;
    const d = load(); let changed = false;
    for (const k of Object.keys(d)) {
      const n = d[k].items.length;
      // the saved exercise has a gap, so: all words of the sentence but one (the answer) are in it
      d[k].items = d[k].items.filter(a => {
        const t = ' ' + norm(JSON.stringify(a.ex)) + ' ';
        return !bad.some(b => { const ws = b.split(' '); return ws.filter(x => t.includes(' ' + x + ' ')).length >= ws.length - 1; });
      });
      if (d[k].items.length !== n) changed = true;
      if (!d[k].items.length) delete d[k];
    }
    if (changed) save(d);
  }
  App.weak = { dropSentences, noteMix, note, top, practise, category, clear, KEY };
})(self.App = self.App || {});
