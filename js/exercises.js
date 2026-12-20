/* exercises.js — picks an exercise for a word based on how well it is known.
   Each exercise: { type, word, prompt, ... }. Add new types here + a renderer in study.js. */
(function (App) {
  const { shuffle, pick } = App.util;
  const G = App.grammar;

  /* short English gloss for buttons: "to be able to; can, to know how (…)" → "to be able to; can, to know how" */
  function gloss(w) {
    const m = (w.meanings && w.meanings[0]) || '';
    let s = m.replace(/\s*[\[(].*$/, '').trim() || m;
    if (s.length > 70) s = s.slice(0, 67).replace(/[\s,;]+\S*$/, '') + '…';
    return s;
  }

  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  /* sentences with the word blanked out */
  function clozes(w) {
    const out = [];
    const add = (pl, en, hit, mine, src) => {
      if (!pl || !hit || (!mine && !src && pl.split(/\s+/).length < 3)) return; // skip Wiktionary's bare phrases like "dom aukcyjny"
      const re = new RegExp('(^|[^\\p{L}])(' + escRe(hit) + ')(?=$|[^\\p{L}])', 'iu');
      const m = pl.match(re);
      if (!m) return;
      const i = m.index + m[1].length;
      out.push({ before: pl.slice(0, i), after: pl.slice(i + m[2].length), answers: [m[2]], en, mine });
    };
    if (w.sentence && w.sentence.pl) {
      const forms = G.allForms(w).sort((a, b) => b.length - a.length);
      const hit = forms.find(f => new RegExp('(^|[^\\p{L}])' + escRe(f) + '(?=$|[^\\p{L}])', 'iu').test(w.sentence.pl));
      add(w.sentence.pl, w.sentence.en, hit, true);
    }
    (w.examples || []).forEach(e => add(e.pl, e.en, e.hit, false, e.src));
    return out;
  }

  /* form drills built from whole sentences: the word's form in the sentence becomes the gap */
  function formDrills(w) {
    if (!G.hasForms(w)) return [];
    const basic = G.isVerb(w) ? ['inf'] : G.isNoun(w) ? ['nom|s'] : ['nom|m|s'];
    const out = [];
    for (const c of clozes(w)) {
      const tags = G.tagsOf(w, c.answers[0]);
      if (!tags.length || tags.every(t => basic.includes(t))) continue;
      const labels = [...new Set(tags.filter(t => !basic.includes(t)).map(G.tagLabel).filter(Boolean))];
      if (!labels.length) continue;
      out.push({
        tag: tags.length === 1 ? tags[0] : undefined, before: c.before, after: c.after, answers: c.answers,
        hint: `${w.lemma} · ${labels.slice(0, 2).join(' or ')}`, en: c.en, exact: true
      });
    }
    return out;
  }

  function mcOptions(w, pool, dir) {
    pool = pool.filter(x => !x.kind); // grammar cards are never options
    const samePos = pool.filter(x => x.id !== w.id && x.pos === w.pos);
    const others = pool.filter(x => x.id !== w.id && x.pos !== w.pos);
    const label = x => dir === 'pl-en' ? gloss(x) : x.lemma;
    const seen = new Set([label(w)]);
    const opts = [];
    for (const x of [...shuffle(samePos), ...shuffle(others)]) {
      const l = label(x);
      if (!l || seen.has(l)) continue;
      seen.add(l); opts.push(l);
      if (opts.length === 3) break;
    }
    if (opts.length < 3) return null;
    return shuffle([label(w), ...opts]);
  }

  function make(type, w, pool) {
    switch (type) {
      case 'intro': return { type: 'flash', word: w, front: 'pl', intro: true };
      case 'flash-pl': return { type: 'flash', word: w, front: 'pl' };
      case 'flash-en': return { type: 'flash', word: w, front: 'en' };
      case 'mc-pl-en': {
        const o = mcOptions(w, pool, 'pl-en');
        return o && { type: 'mc', word: w, dir: 'pl-en', prompt: w.lemma, options: o, correct: gloss(w) };
      }
      case 'mc-en-pl': {
        const o = mcOptions(w, pool, 'en-pl');
        return o && { type: 'mc', word: w, dir: 'en-pl', prompt: gloss(w), options: o, correct: w.lemma };
      }
      case 'type': return { type: 'type', word: w, prompt: gloss(w), answers: [w.lemma] };
      case 'cloze': {
        const c = clozes(w);
        if (!c.length) return null;
        const mine = c.filter(x => x.mine);
        return { type: 'cloze', word: w, ...(mine.length && Math.random() < 0.5 ? mine[0] : pick(c)) };
      }
      case 'drill': {
        // prefer real sentences (your own, the pack's, Wiktionary's, AI) where the word is NOT in its basic form
        const real = formDrills(w);
        const covered = new Set(real.map(d => d.tag).filter(Boolean));
        const frames = G.drills(w).filter(d => !covered.has(d.tag));
        const d = real.length && (Math.random() < 0.75 || !frames.length) ? pick(real) : frames.length ? pick(frames) : null;
        return d ? { type: 'drill', word: w, ...d } : null;
      }
      case 'listen': { // hear a sentence, type the missing word (listening + spelling)
        if (!App.speech?.available() || App.state?.settings?.listening === false) return null;
        const c = clozes(w);
        return c.length ? { type: 'listen', word: w, ...pick(c) } : null;
      }
      case 'speak': { // see English, say the Polish sentence aloud, then compare (production + pronunciation)
        if (App.state?.settings?.speaking === false) return null;
        const c = clozes(w).filter(x => x.en);
        return c.length ? { type: 'speak', word: w, ...pick(c) } : null;
      }
      case 'choose': { // aspect in context: "Codziennie ___ zakupy." (robić / zrobić)
        const AP = App.aspectPairs;
        if (!AP || !AP.index[w.lemma]) return null;
        const pair = AP.list.find(p => p[0] === w.lemma || p[1] === w.lemma);
        const g = AP.gap(pair, pick(pair[3]));
        return g ? { type: 'gram', word: w, lesson: 'g-aspect-ctx', choose: true, ...g } : null;
      }
      case 'aspect': { // robić → zrobić
        const p = G.partners(w);
        if (!p.words.length) return null;
        return { type: 'drill', word: w, kind: 'aspect', before: `${w.lemma} →`, after: '', answers: p.words, hint: `${p.label.toLowerCase()} partner` };
      }
    }
    return null;
  }

  /* Recognition first, then production (typing, forms, speaking), mixed so each review asks something different.
     Research basis: retrieval practice + spacing; recall (L1→L2) is harder but builds the knowledge you need to speak. */
  const PLAN = [
    ['mc-pl-en', 'mc-en-pl', 'flash-pl'],                               // 0: new / just missed
    ['mc-pl-en', 'mc-en-pl', 'cloze', 'flash-en', 'listen'],             // 1
    ['type', 'cloze', 'mc-en-pl', 'drill', 'listen', 'aspect', 'choose'],  // 2
    ['cloze', 'drill', 'type', 'listen', 'speak', 'aspect', 'choose'],     // 3
    ['cloze', 'drill', 'type', 'speak', 'listen', 'choose'],               // 4
    ['cloze', 'drill', 'type', 'speak']                                  // 5 mastered
  ];

  function forWord(w, pool, opts = {}) {
    if (w.kind === 'grammar') return { type: 'gram', word: w, ...w.gram };
    if (!w.srs.introduced && !opts.noIntro) return make('intro', w, pool);
    const types = shuffle(PLAN[Math.min(w.srs.level, 5)]);
    for (const t of types) { const e = make(t, w, pool); if (e) return e; }
    return make('type', w, pool);
  }

  App.exercises = { formDrills, forWord, make, gloss, clozes };
})(self.App = self.App || {});
