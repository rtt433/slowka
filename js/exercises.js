/* exercises.js — picks an exercise for a word based on how well it is known.
   Each exercise: { type, word, prompt, ... }. Add new types here + a renderer in study.js. */
(function (App) {
  const { shuffle, pick } = App.util;
  const G = App.grammar;

  /* short English gloss for buttons: "to be able to; can, to know how (…)" → "to be able to; can, to know how" */
  function gloss(w) {
    const m = (w.meanings && w.meanings[0]) || '';
    // keep clarifications like "change (money back)", drop labels like "(transitive)" at the start and [wiki notes]
    let s = m.replace(/\[[^\]]*\]/g, '').replace(/^\s*\((?:(?:in)?transitive|colloquial|informal|formal|figurative(?:ly)?|literal(?:ly)?|reflexive|(?:im)?perfective|rare|dated|chiefly[^)]*|intransitive, reflexive|with się)\)\s*/i, '').replace(/\s+/g, ' ').trim() || m;
    if (s.length > 70) s = s.slice(0, 67).replace(/[\s,;]+\S*$/, '') + '…';
    return s;
  }

  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  /* sentences with the word blanked out */
  function clozes(w) {
    const out = [];
    const add = (pl, en, hit, mine, src, alts) => {
      if (!pl || !hit || (!mine && !src && pl.split(/\s+/).length < 3)) return; // skip Wiktionary's bare phrases like "dom aukcyjny"
      const re = new RegExp('(^|[^\\p{L}])(' + escRe(hit) + ')(?=$|[^\\p{L}])', 'iu');
      const m = pl.match(re);
      if (!m) return;
      const i = m.index + m[1].length;
      // other words that fit this gap too (built-in list, or "My answer fits too")
      const also = [...(alts || []), ...((App.packs?.altAnswers || {})[pl] || [])].filter(a => a && a.toLowerCase() !== m[2].toLowerCase());
      out.push({ before: pl.slice(0, i), after: pl.slice(i + m[2].length), answers: [m[2], ...new Set(also)], en, mine, pl });
    };
    if (w.sentence && w.sentence.pl) {
      const forms = G.allForms(w).sort((a, b) => b.length - a.length);
      const hit = forms.find(f => new RegExp('(^|[^\\p{L}])' + escRe(f) + '(?=$|[^\\p{L}])', 'iu').test(w.sentence.pl));
      add(w.sentence.pl, w.sentence.en, hit, true);
    }
    (w.examples || []).forEach(e => add(e.pl, e.en, e.hit, false, e.src, e.alts));
    return out;
  }

  /* form drills built from whole sentences: the word's form in the sentence becomes the gap */
  function formDrills(w) {
    if (!G.hasForms(w)) return [];
    const basic = G.isVerb(w) ? ['inf'] : G.isNoun(w) ? ['nom|s'] : ['nom|m|s'];
    const out = [];
    for (const c of clozes(w)) {
      let tags = G.tagsOf(w, c.answers[0]);
      if (!tags.length || tags.every(t => basic.includes(t))) continue;
      // the sentence often decides an ambiguous form: "przez ___" → accusative, not "nominative plural or genitive singular"
      const cl = App.explain && App.explain.clue(c.before, [...new Set(tags.map(t => t.split('|').find(x => /^(nom|gen|dat|acc|ins|loc|voc)$/.test(x))).filter(Boolean))]);
      if (cl) { const fit = tags.filter(t => cl.cases.some(k => t.split('|').includes(k))); if (fit.length) tags = fit; }
      // could still just be the dictionary form (nominative), and nothing in the sentence says otherwise:
      // "Aktywny wypoczynek to coś dla mnie." is nominative, not accusative → not a fair "right form" question
      if (tags.some(t => basic.includes(t))) continue;
      const labels = [...new Set(tags.filter(t => !basic.includes(t)).map(G.tagLabel).filter(Boolean))];
      if (!labels.length) continue;
      out.push({
        tag: tags.length === 1 ? tags[0] : undefined, before: c.before, after: c.after, answers: c.answers,
        hint: `${w.lemma} · ${labels.slice(0, 2).join(' or ')}`, en: c.en, exact: true, pl: c.pl
      });
    }
    return out;
  }

  /* the plain English words a word can mean: "change (money back); the rest" → ["change", "rest"] */
  function keyWords(w) {
    const out = [];
    (w.meanings || []).forEach(m => String(m).replace(/\([^)]*\)|\[[^\]]*\]/g, ' ').split(/[;,/]/).forEach(p => {
      const k = p.toLowerCase().replace(/^\s*(to|a|an|the)\s+/, '').replace(/\s+/g, ' ').trim();
      if (k && k.length > 1) out.push(k);
    }));
    return out;
  }
  const hasWord = (long, short) => new RegExp('(^|\\s)' + short.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|\\s)').test(long);
  const overlaps = (a, b) => a === b || hasWord(a, b) || hasWord(b, a);
  function mcOptions(w, pool, dir) {
    pool = pool.filter(x => !x.kind); // grammar cards are never options
    const samePos = pool.filter(x => x.id !== w.id && x.pos === w.pos);
    const others = pool.filter(x => x.id !== w.id && x.pos !== w.pos);
    const label = x => dir === 'pl-en' ? gloss(x) : x.lemma;
    const seen = new Set([label(w)]);
    const opts = [], mine = keyWords(w);
    for (const x of [...shuffle(samePos), ...shuffle(others)]) {
      const l = label(x);
      if (!l || seen.has(l)) continue;
      if (keyWords(x).some(k => mine.some(m => overlaps(k, m)))) continue; // "change": reszta, zmiana and drobne would all be right
      seen.add(l); opts.push(l);
      if (opts.length === 3) break;
    }
    if (opts.length < 3) return null;
    return shuffle([label(w), ...opts]);
  }

  /* Past/conditional verb forms for ja, ty, my, wy show the gender, which the sentence alone can't tell you:
     Załatwiłeś (you = a man) / Załatwiłaś (you = a woman). The exercise says which one it wants,
     and the other form is accepted too. */
  const WHO = {
    '1|s|m': 'I = a man', '1|s|f': 'I = a woman', '2|s|m': 'you = a man', '2|s|f': 'you = a woman',
    '1|p|vr': 'we = men or mixed', '1|p|nv': 'we = women only', '2|p|vr': 'you all = men or mixed', '2|p|nv': 'you all = women only'
  };
  const SWAP_G = { m: 'f', f: 'm', vr: 'nv', nv: 'vr' };
  const ENDINGS = [['ąłem', 'ęłam'], ['ąłeś', 'ęłaś'], ['łbym', 'łabym'], ['łbyś', 'łabyś'], ['łem', 'łam'], ['łeś', 'łaś'],
    ['libyśmy', 'łybyśmy'], ['libyście', 'łybyście'], ['liśmy', 'łyśmy'], ['liście', 'łyście']];
  function genderInfo(w, form, tag) {
    const tags = tag ? [tag] : (App.explain ? App.explain.tagsFor(w, form) : []);
    for (const t of tags) {
      const p = t.split('|');
      if (!(p.includes('past') || p.includes('cond')) || !/^[12]$/.test(p[0])) continue;
      const g = p.find(x => SWAP_G[x]), key = p[0] + '|' + p[1] + '|' + g;
      if (!g || !WHO[key]) continue;
      const otherTag = p.map(x => x === g ? SWAP_G[g] : x).join('|');
      const otherKey = p[0] + '|' + p[1] + '|' + SWAP_G[g];
      let alt = (w.forms && w.forms[otherTag] || [])[0];
      if (!alt && !(w.forms && Object.keys(w.forms).length > 5)) { // no table: swap the ending
        const fem = g === 'f' || g === 'nv';
        for (const [m, f] of ENDINGS) {
          const [from, to] = fem ? [f, m] : [m, f];
          if (form.toLowerCase().endsWith(from)) { alt = form.slice(0, -from.length) + to; break; }
        }
      }
      if (alt && /^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(form)) alt = alt[0].toUpperCase() + alt.slice(1);
      return { who: WHO[key], alt, whoAlt: WHO[otherKey] };
    }
    return null;
  }
  function withGender(ex, w) {
    if (!ex || !['cloze', 'listen', 'drill'].includes(ex.type) || ex.kind === 'aspect' || ex.who || !G.isVerb(w)) return ex;
    if (ex.type === 'drill' && !ex.exact) return ex; // "ja, man (wczoraj) ___" already says it
    const gi = genderInfo(w, ex.answers[0], ex.tag);
    if (!gi) return ex;
    ex.who = gi.who;
    if (gi.alt && !ex.answers.includes(gi.alt)) { ex.answers = [...ex.answers, gi.alt]; ex.alt = gi.alt; ex.whoAlt = gi.whoAlt; }
    return ex;
  }

  function make(type, w, pool) { return withGender(makeRaw(type, w, pool), w); }
  function makeRaw(type, w, pool) {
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
      case 'make': { // write your own sentence with the word (generation: the strongest way to make a word stick)
        if (w.kind || !w.lemma) return null;
        const work = (w.tags || []).some(t => /work|aviation|itwl/i.test(t));
        const topics = work ? ['your work', 'the institute', 'your team', 'a problem at work', 'your week at work']
          : ['your home', 'yesterday', 'your weekend plans', 'your family', 'shopping', 'your Polish lessons', 'Warsaw', 'your work', 'travelling', 'something that annoys you'];
        const forms = G.isVerb(w) ? ['in the past tense', 'as a question', 'with nie', 'about the future', 'as a command or request', 'with ja (about yourself)']
          : G.isNoun(w) ? ['with a preposition (w, na, do, z, o…)', ...(pluralOnly(w) ? [] : ['in the plural']), 'after nie ma (genitive)', 'as the object of a verb (mam, widzę, potrzebuję…)']
          : G.isAdj(w) ? ['describing something feminine', 'describing people (plural)', 'comparing two things', 'with bardzo or za']
          : [];
        return { type: 'make', word: w, topic: pick(topics), target: forms.length && Math.random() < 0.6 ? pick(forms) : '' };
      }
      case 'speak': { // see English, say the Polish sentence aloud, then compare (production + pronunciation)
        if (App.state?.settings?.speaking === false) return null;
        const c = clozes(w).filter(x => x.en);
        return c.length ? { type: 'speak', word: w, ...pick(c) } : null;
      }
      case 'mixup': { // words people mix up: "___ nie wiem, co powiedzieć." (właściwie / rzeczywiście / naprawdę)
        const C = App.confusables, gs = C && C.index[w.lemma];
        if (!gs) return null;
        const g = C.list[pick(gs)], mine = g[1].filter(s => s[3] === w.lemma);
        const x = C.gap(g, pick(mine.length ? mine : g[1]));
        return x ? { type: 'gram', word: w, lesson: 'g-confuse', ...x } : null;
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
    ['type', 'cloze', 'mc-en-pl', 'drill', 'listen', 'aspect', 'choose', 'mixup'],  // 2
    ['cloze', 'drill', 'type', 'listen', 'speak', 'aspect', 'choose', 'mixup', 'make'],  // 3
    ['cloze', 'drill', 'type', 'speak', 'listen', 'choose', 'mixup'],               // 4
    ['cloze', 'drill', 'type', 'speak', 'make']                          // 5 mastered
  ];

  /* nouns that only exist in the plural (drobne, drzwi, okulary…): no "try it in the plural" */
  const PLURAL_ONLY = /^(drobne|resztki|imieniny|urodziny|nadgodziny|drzwi|okulary|spodnie|nożyczki|wakacje|ferie|pieniądze|zeznania|dreszcze|życzenia|gratulacje|kondolencje|punkty karne|badania nieniszczące|ćwiczenia|plecy|usta|skrzypce|sanki|chrzciny|imiona|warunki)$/;
  function pluralOnly(w) {
    if (PLURAL_ONLY.test(w.lemma)) return true;
    const tags = Object.keys(w.forms || {});
    return tags.length > 3 && !tags.some(t => t.split('|').includes('s'));
  }

  /* which word of your sentence is this word (in any form)? "" if none */
  function findUse(w, sentence) {
    const f = t => App.check.fold(App.check.normalize(t));
    const S = f(sentence), lem = f(w.lemma).replace(/ si[eę]$/, '');
    if (lem.includes(' ')) return S.includes(lem) ? w.lemma : ''; // phrases: na pewno, w sumie…
    const forms = new Set([lem, ...Object.values(w.forms || {}).flat().map(f)]);
    const stem = lem.replace(/(owac|iwac|ywac|ac|ec|ic|yc|c|osc|anie|enie|a|o|e|y|i)$/, ''); // lem is already without Polish letters
    for (const tok of String(sentence).split(/[^\p{L}]+/u).filter(Boolean)) {
      const t = f(tok);
      if (forms.has(t)) return tok;
      if (stem.length >= 3 && t.startsWith(stem.slice(0, Math.max(3, stem.length - 1))) && Math.abs(t.length - lem.length) <= 5) return tok;
      // vowel changes in the stem (wypoczynek → wypoczynku, urząd → urzędzie): enough shared letters at the start
      let k = 0; while (k < t.length && k < lem.length && t[k] === lem[k]) k++;
      if (k >= Math.max(lem.length <= 5 ? 3 : 4, lem.length - 3) && Math.abs(t.length - lem.length) <= 4) return tok;
    }
    return '';
  }

  const MAKE_SINCE = new Date(2026, 11, 28).getTime(); // the day "Make your own sentence" arrived
  function forWord(w, pool, opts = {}) {
    if (w.kind === 'grammar') return { type: 'gram', word: w, ...w.gram };
    if (!w.srs.introduced && !opts.noIntro) return make('intro', w, pool);
    // once per NEW word (met since this exercise exists), at most 2 per session: write your own sentence with it.
    // (v2.2.1: before, every older word got it too, so whole sessions were only sentence-writing)
    const makeOk = opts.makeOk !== false && App.state?.settings?.makeSentences !== false;
    if (makeOk && !w.kind && !w.made && w.srs.level >= 1 && (w.srs.introducedOn || 0) >= MAKE_SINCE) { const e = make('make', w, pool); if (e) return e; }
    const types = shuffle(PLAN[Math.min(w.srs.level, 5)]).filter(t => t !== 'make' || makeOk);
    for (const t of types) { const e = make(t, w, pool); if (e) return e; }
    return make('type', w, pool);
  }

  App.exercises = { findUse, genderInfo, formDrills, forWord, make, gloss, clozes };
})(self.App = self.App || {});
