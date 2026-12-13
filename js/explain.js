/* explain.js — says WHY a word has the form it has in a sentence: which case / number / person,
   what in the sentence decides it (a preposition, a negation, a verb), and what was wrong with
   the learner's own form. Uses the word's Wiktionary form tags ("acc|p", "3|s|m|past", ...). */
(function (App) {
  const { esc } = App.util;
  const CASE = {};
  App.grammar.CASES.forEach(([c, pl, en, q]) => (CASE[c] = { pl, en, q }));
  const NUM = { s: 'singular', p: 'plural' };
  const GEN = { m: 'masculine', f: 'feminine', n: 'neuter', 'm//n': 'masc./neuter', vr: 'men', nv: 'not men' };
  const TENSE = { pres: 'present', fut: 'future', past: 'past', impr: 'command', cond: 'conditional', inf: 'infinitive' };
  const PERSON = { '1s': 'ja', '2s': 'ty', '3s': 'on / ona / ono', '1p': 'my', '2p': 'wy', '3p': 'oni / one' };

  function parse(tag) {
    const o = {};
    tag.split('|').forEach(x => {
      if (CASE[x]) o.c = x;
      else if (x === 's' || x === 'p') o.n = x;
      else if (GEN[x]) o.g = x;
      else if (/^[123]$/.test(x)) o.p = x;
      else if (TENSE[x]) o.t = x;
    });
    return o;
  }

  const norm = s => (s || '').trim().toLowerCase();
  function tagsFor(w, form) {
    const f = norm(form);
    if (!f || !w.forms) return [];
    return Object.keys(w.forms).filter(t => w.forms[t].some(x => x.split(/,\s*/).some(y => norm(y) === f)));
  }

  /* ---- what in the sentence decides the case ---- */
  const C = (cases, why) => ({ cases, why });
  const RULES = {};
  const add = (words, rule) => words.split(' ').forEach(p => (RULES[p] = typeof rule === 'function' ? rule(p) : rule));
  add('bez dla do od u obok koło około podczas według wśród zamiast naprzeciwko oprócz wokół dookoła blisko niedaleko sprzed spod znad zza spoza mimo', p => C(['gen'], `<b lang="pl">${p}</b> always takes the genitive (dopełniacz).`));
  add('przez poprzez', p => C(['acc'], `<b lang="pl">${p}</b> always takes the accusative (biernik).`));
  add('dzięki ku wbrew przeciw przeciwko', p => C(['dat'], `<b lang="pl">${p}</b> always takes the dative (celownik).`));
  add('przy', C(['loc'], '<b lang="pl">przy</b> always takes the locative (miejscownik).'));
  add('w we', p => C(['loc', 'acc'], `<b lang="pl">${p}</b> + locative = where? (w domu); + accusative = where to? / on a day (w poniedziałek).`));
  add('na', C(['loc', 'acc'], '<b lang="pl">na</b> + locative = where? (na stole); + accusative = where to? / for how long (na pocztę, na tydzień).'));
  add('o', C(['loc', 'acc'], '<b lang="pl">o</b> + locative = about (o pracy); + accusative = for, asking for (proszę o pomoc).'));
  add('po', C(['loc', 'acc'], '<b lang="pl">po</b> + locative = after / around (po pracy, po mieście); + accusative = to get (idę po chleb).'));
  add('z ze', p => C(['ins', 'gen'], `<b lang="pl">${p}</b> + instrumental = with (z kolegą); + genitive = from / out of (z Polski).`));
  add('nad pod przed za między', p => C(['ins', 'acc'], `<b lang="pl">${p}</b> + instrumental = where? (position); + accusative = where to? (movement)${p === 'za' ? ', or “for” (dziękuję za pomoc)' : ''}.`));

  const VERBS = [
    [/^(po)?szuka/, 'szukać', 'gen'], [/^potrzeb/, 'potrzebować', 'gen'], [/^(po)?słucha/, 'słuchać', 'gen'],
    [/^(używa|uży[łl])/, 'używać', 'gen'], [/^(boj|boi|bał|bać)/, 'bać się', 'gen'], [/^(na)?ucz/, 'uczyć (się)', 'gen'],
    [/^życz/, 'życzyć', 'gen'], [/^unika/, 'unikać', 'gen'], [/^spodziewa/, 'spodziewać się', 'gen'], [/^dotycz/, 'dotyczyć', 'gen'],
    [/^(pomaga|pomóc|pomog|pomoż|pomóż)/, 'pomagać / pomóc', 'dat'], [/^(po)?dziękuj/, 'dziękować', 'dat'], [/^(za)?ufa/, 'ufać', 'dat'],
    [/^interesuj/, 'interesować się', 'ins'], [/^zajm/, 'zajmować się', 'ins'], [/^opiekuj/, 'opiekować się', 'ins']
  ];

  function clue(before, answerCases) {
    const words = norm(before).split(/[^\p{L}]+/u).filter(Boolean).slice(-3).reverse();
    for (const x of words) {
      const r = RULES[x];
      if (r) {
        const fit = r.cases.filter(c => !answerCases.length || answerCases.includes(c));
        if (fit.length) return { cases: fit, why: r.why };
      }
      if (x === 'nie' && (!answerCases.length || answerCases.includes('gen')))
        return { cases: ['gen'], why: 'After a negative (<b lang="pl">nie</b> …), the object goes into the genitive (dopełniacz).' };
      const v = VERBS.find(([re]) => re.test(x));
      if (v && (!answerCases.length || answerCases.includes(v[2])))
        return { cases: [v[2]], why: `<b lang="pl">${v[1]}</b> takes the ${CASE[v[2]].en} (${CASE[v[2]].pl}).` };
    }
    return null;
  }

  /* ---- describing a set of tags in plain English ---- */
  function describeNominal(tags) {
    const by = new Map(); // "acc" → Set of "plural" / "feminine singular"
    tags.map(parse).filter(o => o.c).forEach(o => {
      const k = o.c;
      if (!by.has(k)) by.set(k, new Set());
      by.get(k).add([o.g && o.g !== 'vr' && o.g !== 'nv' && o.n !== 'p' ? GEN[o.g] : '', NUM[o.n] || '', o.g === 'vr' ? '(men)' : ''].filter(Boolean).join(' '));
    });
    if (by.size > 1) by.delete('voc'); // vocative is rarely what's meant
    const byNum = new Map(); // "singular" → ["nominative", "accusative"]
    [...by].forEach(([c, set]) => set.forEach(n => byNum.set(n, [...(byNum.get(n) || []), CASE[c].en])));
    return [...byNum].map(([n, cs]) => `${cs.join(' / ')} ${n}`.trim());
  }
  function describeVerb(tags) {
    return [...new Set(tags.map(parse).filter(o => o.t).map(o => {
      if (o.t === 'inf') return 'infinitive';
      const who = o.p && o.n ? PERSON[o.p + o.n] : '';
      const g = o.t === 'past' || o.t === 'cond' ? (o.g ? ` (${GEN[o.g]})` : '') : '';
      return `${TENSE[o.t]}${o.t === 'impr' ? '' : ' tense'}${who ? `, ${who} form` : ''}${g}`;
    }))];
  }
  const describe = (w, tags) => App.grammar.isVerb(w) ? describeVerb(tags) : describeNominal(tags);
  const orList = a => a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];

  /* ex: the exercise ({before, after, answers, tag?}); given: what the learner typed ('' if nothing) */
  function html(ex, w, given, expected) {
    expected = expected || ex.answers[0];
    const isVerb = App.grammar.isVerb(w);
    let tags = ex.tag ? [ex.tag] : tagsFor(w, expected);
    const answerCases = [...new Set(tags.map(t => parse(t).c).filter(Boolean))];
    const cl = !isVerb && ex.before != null ? clue(ex.before, answerCases) : null;
    if (cl && tags.length) tags = tags.filter(t => cl.cases.includes(parse(t).c));
    const lines = [];
    const what = describe(w, tags);
    if (what.length) {
      const c = !isVerb && tags.length && answerCases.length ? parse(tags[0]).c : '';
      const pl = c && new Set(tags.map(t => parse(t).c)).size === 1 ? ` · ${CASE[c].pl.toLowerCase()}, ${CASE[c].q}` : '';
      lines.push(`<b lang="pl">${esc(expected)}</b> = ${esc(orList(what))}${esc(pl)}`);
    }
    if (cl) lines.push(`Why: ${cl.why}`);
    if (given && norm(given) !== norm(expected)) {
      const mine = tagsFor(w, given);
      if (mine.length) {
        const myCases = new Set(mine.map(t => parse(t).c).filter(Boolean));
        const want = tags.map(parse);
        const sameCase = want.some(o => o.c && myCases.has(o.c));
        const wantNums = new Set(want.map(o => o.n).filter(Boolean));
        const myNums = new Set(mine.filter(t => want.some(o => o.c && o.c === parse(t).c)).map(t => parse(t).n));
        if (!isVerb && sameCase && wantNums.size === 1 && !myNums.has([...wantNums][0]))
          lines.push(`You wrote <b lang="pl">${esc(given)}</b>: right case, but ${NUM[[...myNums][0]] || 'a different number'}. This sentence needs the ${NUM[[...wantNums][0]]}.`);
        else {
          const d = describe(w, mine);
          const dict = norm(given) === norm(w.lemma) ? ' (the dictionary form)' : '';
          if (d.length) lines.push(`You wrote <b lang="pl">${esc(given)}</b> = ${esc(orList(d))}${dict}.`);
        }
      }
    }
    return lines.length ? `<span class="explain">${lines.map(l => `<span>${l}</span>`).join('')}</span>` : '';
  }

  App.explain = { html, tagsFor, clue };
})(self.App = self.App || {});
