/* grammar.js — turns a word's stored forms into readable tables and drill questions.
   Form tags come from Wiktionary tables, e.g. "1|s|pres", "3|p|vr|past", "gen|s", "nom|f|s". */
(function (App) {
  const f = (w, tag) => (w.forms && w.forms[tag]) || [];
  const one = (w, tag) => f(w, tag)[0] || '';

  const BE = { '1|s': 'będę', '2|s': 'będziesz', '3|s': 'będzie', '1|p': 'będziemy', '2|p': 'będziecie', '3|p': 'będą' };
  const PERSONS = [
    ['1|s', 'ja'], ['2|s', 'ty'], ['3|s', 'on / ona / ono'],
    ['1|p', 'my'], ['2|p', 'wy'], ['3|p', 'oni / one']
  ];
  const CASES = [
    ['nom', 'Mianownik', 'nominative', 'kto? co?'],
    ['gen', 'Dopełniacz', 'genitive', 'kogo? czego?'],
    ['dat', 'Celownik', 'dative', 'komu? czemu?'],
    ['acc', 'Biernik', 'accusative', 'kogo? co?'],
    ['ins', 'Narzędnik', 'instrumental', 'z kim? z czym?'],
    ['loc', 'Miejscownik', 'locative', 'o kim? o czym?'],
    ['voc', 'Wołacz', 'vocative', 'o!']
  ];

  const isVerb = w => w.pos === 'Verb';
  const isNoun = w => w.pos === 'Noun' || w.pos === 'Proper noun';
  const isAdj = w => w.pos === 'Adjective';
  const hasForms = w => w.forms && Object.keys(w.forms).length > 0;

  /* present for imperfective, simple future for perfective */
  function nonPastTense(w) {
    if (one(w, '1|s|pres')) return 'pres';
    if (one(w, '1|s|fut')) return 'fut';
    return '';
  }

  const aspectName = a => ({ impf: 'imperfective (niedokonany)', pf: 'perfective (dokonany)', both: 'both aspects' }[a] || '');
  const genderName = g => {
    if (!g) return '';
    const base = { m: 'masculine', f: 'feminine', n: 'neuter' }[g.split(' ')[0]] || '';
    const rest = g.split(' ').slice(base ? 1 : 0).join(', ');
    return [base, rest].filter(Boolean).join(', ');
  };
  const genderShort = g => ({ m: 'rodz. męski', f: 'rodz. żeński', n: 'rodz. nijaki' }[(g || '').split(' ')[0]] || '');

  /* The aspect partner(s), e.g. robić → zrobić */
  /* aspect from Wiktionary, or from the built-in pair list when Wiktionary had none */
  const pairInfo = w => (self.App.aspectPairs && self.App.aspectPairs.index[w.lemma]) || null;
  function aspectCode(w) {
    if (w.aspect) return w.aspect;
    const p = pairInfo(w);
    return p ? p.aspect : '';
  }
  function partners(w) {
    const r = w.related || {}, a = aspectCode(w), p = pairInfo(w);
    let words = a === 'impf' ? r.perfective || [] : a === 'pf' ? r.imperfective || [] : [];
    if (!words.length && p && p.aspect === a) words = [p.partner];
    if (a === 'impf') return { label: 'Perfective', words };
    if (a === 'pf') return { label: 'Imperfective', words };
    return { label: '', words: [] };
  }

  /* Short summary rows shown on the "more info" panel */
  function keyForms(w) {
    const rows = [];
    if (isVerb(w)) {
      const t = nonPastTense(w);
      if (t) {
        const lab = t === 'pres' ? 'present' : 'future';
        rows.push(['ja (' + lab + ')', one(w, '1|s|' + t)]);
        rows.push(['on / ona', one(w, '3|s|' + t)]);
        rows.push(['oni / one', one(w, '3|p|' + t)]);
      }
      if (one(w, '3|s|m|past')) rows.push(['past: on / ona', one(w, '3|s|m|past') + ' / ' + one(w, '3|s|f|past')]);
      if (one(w, '2|s|impr')) rows.push(['command (ty)', one(w, '2|s|impr')]);
    } else if (isNoun(w)) {
      if (one(w, 'nom|p')) rows.push(['plural', one(w, 'nom|p')]);
      if (one(w, 'gen|s')) rows.push(['nie ma… (gen.)', one(w, 'gen|s')]);
      if (one(w, 'loc|s')) rows.push(['o… / w… (loc.)', f(w, 'loc|s').join(', ')]);
      if (one(w, 'ins|s')) rows.push(['z… (instr.)', one(w, 'ins|s')]);
    } else if (isAdj(w)) {
      if (one(w, 'nom|m|s')) rows.push(['m / f / n', [one(w, 'nom|m|s'), one(w, 'nom|f|s'), one(w, 'nom|n|s')].join(' / ')]);
      if (one(w, 'vr|nom|p')) rows.push(['plural (men / other)', one(w, 'vr|nom|p') + ' / ' + one(w, 'nv|nom|p')]);
    }
    return rows.filter(r => r[1] && r[1].replace(/[\s/]/g, ''));
  }

  /* Compact table for flashcards / new-word cards: {head, rows, note} or null */
  function cardTable(w) {
    if (isNoun(w)) {
      const rows = [['nom', 'Mianownik', 'To jest…'], ['gen', 'Dopełniacz', 'Nie ma…'], ['acc', 'Biernik', 'Widzę…'], ['loc', 'Miejscownik', 'o…'], ['ins', 'Narzędnik', 'z…']]
        .map(([c, pl, cue]) => [`${pl}<small>${cue}</small>`, f(w, c + '|s').join(', '), f(w, c + '|p').join(', ')]);
      return { head: ['', 'singular', 'plural'], rows };
    }
    if (isVerb(w)) {
      const t = nonPastTense(w);
      const p = partners(w);
      const rows = [];
      if (t) [['1|s', 'ja', '1|p', 'my'], ['2|s', 'ty', '2|p', 'wy'], ['3|s', 'on / ona', '3|p', 'oni / one']]
        .forEach(([a, la, b, lb]) => rows.push([`${la} · ${lb}`, one(w, a + '|' + t), one(w, b + '|' + t)]));
      if (one(w, '3|s|m|past')) rows.push(['past: on · ona', one(w, '3|s|m|past'), one(w, '3|s|f|past')]);
      if (one(w, '3|p|vr|past')) rows.push(['past: oni · one', one(w, '3|p|vr|past'), one(w, '3|p|nv|past')]);
      if (one(w, '2|s|impr')) rows.push(['command: ty · wy', one(w, '2|s|impr'), one(w, '2|p|impr')]);
      const note = [t === 'fut' ? 'Perfective: these forms are the future (no present).' : t === 'pres' ? `Future: będę ${one(w, 'inf') || w.lemma}` : '',
        p.words.length ? `${p.label} partner: ${p.words.join(', ')}` : ''].filter(Boolean);
      return { head: ['', t === 'fut' ? 'future' : 'present', ''], rows, note };
    }
    if (isAdj(w)) {
      const g = (c, x) => one(w, c + '|' + x + '|s') || one(w, c + '|m//n|s');
      const rows = [['To jest… (m / f / n)', [g('nom', 'm'), g('nom', 'f'), g('nom', 'n')].filter(Boolean).join(' / '), ''],
        ['plural (men / other)', [one(w, 'vr|nom|p'), one(w, 'nv|nom|p')].filter(Boolean).join(' / '), ''],
        ['Nie ma… (m / f)', [g('gen', 'm'), g('gen', 'f')].filter(Boolean).join(' / '), '']];
      return { head: [], rows };
    }
    return null;
  }

  /* Full tables as {title, head:[], rows:[[label, ...cells]]} */
  function tables(w) {
    const out = [];
    if (isVerb(w)) {
      const t = nonPastTense(w);
      if (t) out.push({
        title: t === 'pres' ? 'Present tense (czas teraźniejszy)' : 'Future tense (czas przyszły)',
        head: ['', ''], rows: PERSONS.map(([p, l]) => [l, f(w, p + '|' + t).join(', ')])
      });
      if (t === 'pres') {
        const inf = one(w, 'inf') || w.lemma;
        out.push({ title: 'Future tense (czas przyszły)', head: ['', ''], rows: PERSONS.map(([p, l]) => [l, BE[p] + ' ' + inf]) });
      }
      if (one(w, '1|s|m|past')) out.push({
        title: 'Past tense (czas przeszły)', head: ['', 'masc.', 'fem.'],
        rows: [
          ['ja', one(w, '1|s|m|past'), one(w, '1|s|f|past')],
          ['ty', one(w, '2|s|m|past'), one(w, '2|s|f|past')],
          ['on / ona / ono', one(w, '3|s|m|past'), one(w, '3|s|f|past') + (one(w, '3|s|n|past') ? ' · ' + one(w, '3|s|n|past') : '')],
          ['my', one(w, '1|p|vr|past'), one(w, '1|p|nv|past')],
          ['wy', one(w, '2|p|vr|past'), one(w, '2|p|nv|past')],
          ['oni / one', one(w, '3|p|vr|past'), one(w, '3|p|nv|past')]
        ]
      });
      if (one(w, '2|s|impr')) out.push({
        title: 'Imperative (tryb rozkazujący)', head: ['', ''],
        rows: [['ty', one(w, '2|s|impr')], ['my', one(w, '1|p|impr')], ['wy', one(w, '2|p|impr')]]
      });
      if (one(w, '3|s|m|cond')) out.push({
        title: 'Conditional (tryb przypuszczający)', head: ['', 'masc.', 'fem.'],
        rows: [['ja', one(w, '1|s|m|cond'), one(w, '1|s|f|cond')], ['on / ona', one(w, '3|s|m|cond'), one(w, '3|s|f|cond')], ['oni / one', one(w, '3|p|vr|cond'), one(w, '3|p|nv|cond')]]
      });
    } else if (isNoun(w)) {
      out.push({
        title: 'Declension (odmiana)', head: ['', 'singular', 'plural'],
        rows: CASES.map(([c, pl, en, q]) => [pl + ' · ' + q, f(w, c + '|s').join(', '), f(w, c + '|p').join(', ')])
      });
    } else if (isAdj(w)) {
      const g = (c, x) => f(w, c + '|' + x + '|s')[0] || f(w, c + '|m//n|s')[0] || '';
      out.push({
        title: 'Declension (odmiana)', head: ['', 'm', 'f', 'n', 'pl'],
        rows: CASES.slice(0, 6).map(([c, pl]) => {
          const mm = c === 'acc' ? (one(w, 'in|acc|m|s') + (one(w, 'an|acc|m|s') ? ' / ' + one(w, 'an|acc|m|s') : '')) : g(c, 'm');
          const p = one(w, c + '|p') || [one(w, 'vr|' + c + '|p'), one(w, 'nv|' + c + '|p')].filter(Boolean).join(' / ');
          return [pl, mm, g(c, 'f'), g(c, 'n'), p];
        })
      });
    }
    return out.map(t => ({ ...t, rows: t.rows.filter(r => r.slice(1).some(Boolean)) })).filter(t => t.rows.length);
  }

  /* Drill questions: {prompt, before, after, answers, hint} — "oni ___ (umieć)" */
  function drills(w) {
    const L = w.lemma, out = [];
    if (isVerb(w)) {
      const t = nonPastTense(w);
      if (t) PERSONS.forEach(([p, l]) => {
        const a = f(w, p + '|' + t);
        if (a.length) out.push({ tag: p + '|' + t, before: l.split(' / ')[0], after: '', answers: a, hint: `${L} · ${t === 'pres' ? 'present' : 'future'}` });
      });
      [['3|s|m|past', 'on (wczoraj)'], ['3|s|f|past', 'ona (wczoraj)'], ['3|p|vr|past', 'oni (wczoraj)'], ['1|s|m|past', 'ja, man (wczoraj)'], ['1|s|f|past', 'ja, woman (wczoraj)']]
        .forEach(([tag, l]) => { const a = f(w, tag); if (a.length) out.push({ tag, before: l, after: '', answers: a, hint: `${L} · past` }); });
      const imp = f(w, '2|s|impr');
      if (imp.length) out.push({ tag: '2|s|impr', before: '(ty)', after: '!', answers: imp, hint: `${L} · command` });
    } else if (isNoun(w)) {
      // whole sentences that work for almost any noun; the English shows what the sentence means
      const g = shortGloss(w), gs = plural(g);
      const frames = [
        ['gen|s', 'Nie mam ', '.', 'genitive (after nie mam)', `I don't have the ${g}.`],
        ['acc|s', 'Mam już ', '.', 'accusative (after mam)', `I already have the ${g}.`],
        ['ins|s', 'Mam problem z ', '.', 'instrumental (after z = with)', `I have a problem with the ${g}.`],
        ['loc|s', 'Rozmawialiśmy wczoraj o ', '.', 'locative (after o = about)', `We talked about the ${g} yesterday.`],
        ['dat|s', 'Przyglądam się ', ' z bliska.', 'dative (after przyglądać się)', `I'm taking a close look at the ${g}.`],
        ['nom|p', 'Gdzie są ', '?', 'plural', `Where are the ${gs}?`],
        ['gen|p', 'Nie ma tu żadnych ', '.', 'genitive plural (after nie ma)', `There are no ${gs} here.`]
      ];
      frames.forEach(([tag, b, a, lab, en]) => { const ans = f(w, tag); if (ans.length) out.push({ tag, before: b, after: a, answers: ans, hint: `${L} · ${lab}`, en, exact: true }); });
    } else if (isAdj(w)) {
      [['nom|f|s', 'To jest', 'ulica.', 'feminine'], ['nom|n|s', 'To jest', 'okno.', 'neuter'], ['vr|nom|p', 'To są', 'ludzie.', 'plural, men'],
       ['nv|nom|p', 'To są', 'książki.', 'plural'], ['gen|f|s', 'Nie ma', 'kawy.', 'genitive fem.']]
        .forEach(([tag, b, a, lab]) => { const ans = f(w, tag); if (ans.length) out.push({ tag, before: b, after: a, answers: ans, hint: `${L} · ${lab}` }); });
    }
    return out;
  }

  /* "shop, store (…)" → "shop"; used in the English of drill sentences */
  function shortGloss(w) {
    return String((w.meanings && w.meanings[0]) || w.lemma).replace(/\s*[\[(].*$/, '').split(/[;,]/)[0].replace(/^(a|an|the)\s+/i, '').trim() || w.lemma;
  }
  function plural(g) {
    const parts = g.split(' '), last = parts.pop();
    const p = /[^aeiou]y$/i.test(last) ? last.slice(0, -1) + 'ies' : /(s|sh|ch|x|z)$/i.test(last) ? last + 'es' : last + 's';
    return [...parts, p].join(' ');
  }

  /* readable name for form tags: "loc|s" → "locative singular", "3|p|pres" → "present, oni" */
  const CASE_EN = { nom: 'nominative', gen: 'genitive', dat: 'dative', acc: 'accusative', ins: 'instrumental', loc: 'locative', voc: 'vocative' };
  const TENSE_EN = { pres: 'present', fut: 'future', past: 'past', impr: 'command', cond: 'conditional' };
  const WHO = { '1|s': 'ja', '2|s': 'ty', '3|s': 'on/ona', '1|p': 'my', '2|p': 'wy', '3|p': 'oni/one' };
  function tagLabel(tag) {
    const p = tag.split('|');
    const c = p.find(x => CASE_EN[x]);
    if (c) return CASE_EN[c] + (p.includes('p') ? ' plural' : p.includes('s') ? ' singular' : '');
    const t = p.find(x => TENSE_EN[x]);
    if (t) { const who = WHO[p[0] + '|' + p[1]]; return TENSE_EN[t] + (who ? ', ' + who : ''); }
    return '';
  }
  /* which form tags a written form belongs to */
  function tagsOf(w, form) {
    const x = String(form).toLowerCase();
    return Object.keys(w.forms || {}).filter(t => (w.forms[t] || []).some(v => v.toLowerCase() === x));
  }

  /* every form of the word, for spotting it inside a sentence */
  function allForms(w) {
    const s = new Set([w.lemma]);
    Object.values(w.forms || {}).forEach(list => list.forEach(x => x.split(/,\s*/).forEach(y => s.add(y))));
    return [...s].filter(x => x && !/\s/.test(x));
  }

  App.grammar = { aspectCode, tagLabel, tagsOf, shortGloss, keyForms, cardTable, tables, drills, partners, allForms, aspectName, genderName, genderShort, hasForms, isVerb, isNoun, isAdj, CASES };
})(self.App = self.App || {});
