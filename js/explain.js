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
  function tagsFor(w, form, mine) {
    const f = norm(form);
    if (!f) return [];
    const hits = w.forms ? Object.keys(w.forms).filter(t => w.forms[t].some(x => x.split(/,\s*/).some(y => norm(y) === f))) : [];
    if (hits.length || (w.forms && Object.keys(w.forms).length > 5)) return hits;
    if (!App.grammar.isVerb(w)) return [];
    const g = guessVerb(w, f); // no table yet: recognise the ending
    return mine && g.length && !/past|inf/.test(g[0]) ? [] : g; // your own answer may be another verb's present: don't guess that
  }

  /* Verb endings are regular enough to read the person/tense from the word itself */
  const PAST = [['liśmy', '1|p|vr'], ['łyśmy', '1|p|nv'], ['liście', '2|p|vr'], ['łyście', '2|p|nv'], ['łem', '1|s|m'], ['łam', '1|s|f'],
    ['łeś', '2|s|m'], ['łaś', '2|s|f'], ['li', '3|p|vr'], ['ły', '3|p|nv'], ['ła', '3|s|f'], ['ło', '3|s|n'], ['ł', '3|s|m']];
  function guessVerb(w, f) {
    if (/(ć|c)$/.test(f)) return ['inf'];
    if (/(bym|byś|by|byśmy|byście)$/.test(f)) return [];
    const p = PAST.find(([e]) => f.endsWith(e));
    if (p) return [p[1].replace(/^(\d\|[sp])\|(.*)$/, '$1|$2|past')];
    const t = w.aspect === 'pf' ? 'fut' : 'pres';
    if (/my$/.test(f)) return ['1|p|' + t];
    if (/cie$/.test(f)) return ['2|p|' + t];
    if (/ą$/.test(f)) return ['3|p|' + t];
    if (/ę$/.test(f) || /am$|em$/.test(f)) return ['1|s|' + t];
    if (/sz$/.test(f)) return ['2|s|' + t];
    if (/[aeiy]$/.test(f)) return ['3|s|' + t];
    return [];
  }

  /* one line on what the ending means, for verbs */
  function verbWhy(tags, w) {
    const o = tags.length === 1 ? parse(tags[0]) : null;
    if (!o) return '';
    if (o.t === 'past' && o.n === 'p') return o.g === 'vr'
      ? 'Past plural <b>-li</b> = a group with at least one man. (<b>-ły</b> is for groups with no men.)'
      : 'Past plural <b>-ły</b> = a group with no men: women, children (dzieci), animals, things. (<b>-li</b> needs at least one man.)';
    if (o.t === 'past') return 'Past singular: <b>-ł</b> for a man, <b>-ła</b> for a woman, <b>-ło</b> for neuter (dziecko, to); ja/ty add -em/-am, -eś/-aś.';
    if (o.t === 'fut' && w.aspect === 'pf') return 'Perfective verb: its present-looking forms mean the future (jutro załatwię = I\'ll sort it out tomorrow).';
    return '';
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

  const VERBS = [ // real verb forms only (not potrzebne, życzenia, słuchawki, boisko, zaufanie, do widzenia, zamówienie, sprawdzian, zguba…)
    [/^(po)?szuk(am|asz|a|amy|acie|ają|ał\p{L}*|ać|aj|ajcie)$/u, 'szukać', 'gen'], [/^potrzeb(uję|ujesz|uje|ujemy|ujecie|ują|ował\p{L}*|ować)$/u, 'potrzebować', 'gen'],
    [/^(po)?słuch(am|asz|a|amy|acie|ają|ał\p{L}*|ać|aj|ajcie)$/u, 'słuchać', 'gen'],
    [/^uży(wam|wasz|wa|wamy|wacie|wają|wał\p{L}*|wać|ł\p{L}*|ć|j)$/u, 'używać', 'gen'], [/^(boję|boisz|boi|boimy|boicie|boją|bał\p{L}*|bać|bój)$/u, 'bać się', 'gen'],
    [/^(na)?ucz(ę|ysz|y|ymy|ycie|ą|ył\p{L}*|yć)$/u, 'uczyć (się)', 'gen'],
    [/^życz(ę|ysz|y|ymy|ycie|ą|ył\p{L}*|yć)$/u, 'życzyć', 'gen'], [/^unika(m|sz|my|cie|ją|ł\p{L}*|ć|j)?$/u, 'unikać', 'gen'], [/^spodziewa(m|sz|my|cie|ją|ł\p{L}*|ć|j)?$/u, 'spodziewać się', 'gen'],
    [/^dotycz(y|ą|ył\p{L}*|yć)$/u, 'dotyczyć', 'gen'],
    [/^(pomaga(m|sz|my|cie|ją|ł\p{L}*|ć|j)?|pomóc|pomogę|pomoże\p{L}*|pomogą|pomógł|pomogł\p{L}*|pomóż\p{L}*)$/u, 'pomagać / pomóc', 'dat'],
    [/^(po)?dziękuj(ę|esz|e|emy|ecie|ą)$|^(po)?dziękował\p{L}*$|^(po)?dziękować$/u, 'dziękować', 'dat'], [/^(za)?ufa(m|sz|my|cie|ją|ł\p{L}*|ć|j)?$/u, 'ufać', 'dat'],
    [/^interesuj(ę|esz|e|emy|ecie|ą)$/u, 'interesować się', 'ins'], [/^zajm(uję|ujesz|uje|ujemy|ujecie|ują|ował\p{L}*|ować)$/u, 'zajmować się', 'ins'],
    [/^opiekuj(ę|esz|e|emy|ecie|ą)$/u, 'opiekować się', 'ins'],
    // common verbs whose object is in the accusative (after "nie" it becomes genitive: see clue)
    [/^(mam|masz|ma|mamy|macie|mają|miał\p{L}*|mieć|miej)$/u, 'mieć', 'acc'], [/^(po)?pros(zę|isz|i|imy|icie|zą|ił\p{L}*)$/u, 'poprosić', 'acc'],
    [/^(kupi(ć|ę|sz|my|cie|ą|ł\p{L}*)?|kupuj\p{L}*|kupował\p{L}*|kup|kupmy|kupcie)$/u, 'kupić / kupować', 'acc'],
    [/^(widzę|widzisz|widzi|widzimy|widzicie|widzą|widział\p{L}*|widzieć|zobacz(ę|ysz|y|ymy|ycie|ą|ył\p{L}*|yć)?)$/u, 'widzieć / zobaczyć', 'acc'],
    [/^(znam|znasz|zna|znamy|znacie|znają|znał\p{L}*)$/u, 'znać', 'acc'],
    [/^(lubi(ę|sz|my|cie|ą|ł\p{L}*|ć)?|polubi\p{L}*)$/u, 'lubić', 'acc'], [/^(chcę|chcesz|chce|chcemy|chcecie|chcą|chciał\p{L}*)$/u, 'chcieć', 'acc'],
    [/^zamów(ię|isz|i|imy|icie|ią|ił\p{L}*|ić|my|cie)?$/u, 'zamówić', 'acc'],
    [/^(wezmę|weźmiesz|weźmie|weźmiemy|weźmiecie|wezmą|weź|weźmy|weźcie|wziął|wzięł\p{L}*|wziąć|biorę|bierzesz|bierze|bierzemy|bierzecie|biorą|brał\p{L}*|brać|bierz)$/u, 'wziąć / brać', 'acc'],
    [/^dosta(ł\p{L}*|ję|jesz|je|jemy|jecie|ją|ć|nę|niesz|nie|niemy|niecie|ną)$/u, 'dostać', 'acc'],
    [/^(wysła(ć|ł\p{L}*|łem|łam)|wyśl(ę|esz|e|emy|ecie|ą|ij|ijcie))$/u, 'wysłać', 'acc'],
    [/^(odebra(ć|ł\p{L}*)|odbior(ę|ą)|odbierz\p{L}*|odbiera\p{L}*)$/u, 'odebrać', 'acc'], [/^(wypełni(ć|ę|sz|my|cie|ą|ł\p{L}*)?|wypełnij\p{L}*)$/u, 'wypełnić', 'acc'],
    [/^podpis(ać|ał\p{L}*|z|ze|zesz|zemy|zecie|zą|zcie|uj\p{L}*|ywa\p{L}*)$/u, 'podpisać', 'acc'],
    [/^napraw(ić|ię|isz|i|imy|icie|ią|ił\p{L}*|ia(m|sz|my|cie|ją|ł\p{L}*|ć)?)$/u, 'naprawić', 'acc'],
    [/^(wymieni(ć|ę|sz|my|cie|ą|ł\p{L}*)?|wymień\p{L}*)$/u, 'wymienić', 'acc'],
    [/^sprawd(zić|zę|zisz|zi|zimy|zicie|zą|ził\p{L}*|zam|zasz|za|zamy|zacie|zają|zał\p{L}*|zać|ź|źmy|źcie)$/u, 'sprawdzić', 'acc'],
    [/^(prze)?czyta(m|sz|my|cie|ją|ł\p{L}*|ć|j)?$/u, 'czytać', 'acc'], [/^(oglądam|oglądasz|ogląda|oglądamy|oglądacie|oglądają|oglądał\p{L}*|oglądać|obejrz\p{L}*)$/u, 'oglądać', 'acc'],
    [/^(zgubi(ć|ę|sz|my|cie|ą|ł\p{L}*)?|zgub)$/u, 'zgubić', 'acc'], [/^(znalaz\p{L}*|znajd(ę|ziesz|zie|ziemy|ziecie|ą|ź)|znaleźć)$/u, 'znaleźć', 'acc']
  ];

  /* Only the word right before the gap decides its case. We look further back only past words that describe
     the noun (na *lewym* skrzydle, Jakie ma *pani* objawy). Anything else (jest, poziom, minut…) stops the search:
     "Pod samolotem jest wyciek" → wyciek is the subject, not "pod + accusative".
     With an unknown form (answerCases empty) only a one-case preposition right before the gap counts. */
  const QUANT = /^(dużo|mało|wiele|więcej|mniej|najwięcej|kilka|kilku|kilkanaście|parę|sporo|trochę|ile|tyle|pełno|brak|coś|nic|niczego|pięć|sześć|siedem|osiem|dziewięć|dziesięć|\p{L}+naście|\p{L}+dzieści|\p{L}+set|sto|tysiąc|tysięcy|milion\p{L}*)$/u;
  const BYC = /^(jest|są|jestem|jesteś|jesteśmy|jesteście|był\p{L}*|będ\p{L}*|bądź)$/u;
  const MODIFIER = w => !BYC.test(w) && !RULES[w] && w !== 'nie' && (w === 'się' ||
    /^(ten|ta|to|te|tego|tej|temu|tym|tę|tych|tymi|tamt\p{L}*|mój|moj\p{L}*|twój|twoj\p{L}*|nasz\p{L}*|wasz\p{L}*|swój|swoj\p{L}*|jego|jej|ich|pana|pani|państwa|każd\p{L}*|żadn\p{L}*|cał\p{L}*|inn\p{L}*|oba|obie|obu|dwa|dwie|dwóch|trzy|cztery)$/u.test(w)
      || /(ego|emu|ej|ym|im|ych|ich|ymi|imi|owy|owa|owe|ny|na|ne|ni|ty|ta|te|ci|wy|wa|we)$/u.test(w));
  function clue(before, answerCases) {
    const words = norm(before).split(/[^\p{L}]+/u).filter(Boolean).slice(-4).reverse();
    if (!answerCases.length) { // unknown form: only a one-case preposition right before the gap is safe
      const r = words.length && RULES[words[0]];
      return r && r.cases.length === 1 ? r : null;
    }
    for (let i = 0; i < words.length; i++) {
      const x = words[i];
      if (QUANT.test(x)) return answerCases.includes('gen')
        ? { cases: ['gen'], why: `After an amount word (<b lang="pl">${x}</b>), the noun goes into the genitive (dopełniacz): dużo pracy, pięć minut, coś ciekawego.` } : null;
      const r = RULES[x];
      if (r) {
        const fit = r.cases.filter(c => answerCases.includes(c));
        if (fit.length) return { cases: fit, why: r.why };
        if (i === 0) return null;
        continue; // "Mam do pana ___": do belongs to pana; keep looking (mam)
      }
      if (x === 'nie') return answerCases.includes('gen')
        ? { cases: ['gen'], why: 'After a negative (<b lang="pl">nie</b> …), the object goes into the genitive (dopełniacz).' } : null;
      const v = VERBS.find(([re]) => re.test(x));
      if (v) {
        if (v[2] === 'acc' && words[i + 1] === 'nie') // "Nie mam ___": with nie the accusative object becomes genitive
          return answerCases.includes('gen')
            ? { cases: ['gen'], why: `After <b lang="pl">nie ${x}</b>, the object goes into the genitive (dopełniacz), not the accusative: <i lang="pl">Mam drobne → Nie mam drobnych.</i>` } : null;
        return answerCases.includes(v[2]) ? { cases: [v[2]], why: `<b lang="pl">${v[1]}</b> takes the ${CASE[v[2]].en} (${CASE[v[2]].pl}).` } : null;
      }
      if (!MODIFIER(x)) return null; // jest, poziom, minut…: the gap word doesn't depend on anything further back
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
      const past = o.t === 'past' || o.t === 'cond';
      const who3 = { m: 'on', f: 'ona', n: 'ono', vr: 'oni', nv: 'one' };
      const who = past && o.p === '3' && who3[o.g] ? who3[o.g] : (o.p && o.n ? PERSON[o.p + o.n] : '');
      const g = past && o.g && !(o.p === '3') ? ` (${o.g === 'vr' ? 'with a man' : o.g === 'nv' ? 'no men' : GEN[o.g]})` : '';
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
    // only words that change their case get a case explanation (not jednak, zwłaszcza, dać znać…)
    const declines = App.grammar.isNoun(w) || App.grammar.isAdj(w) || /pronoun|numeral|determiner/i.test(w.pos || '');
    const cl = !isVerb && declines && ex.before != null ? clue(ex.before, answerCases) : null;
    if (cl && tags.length) tags = tags.filter(t => cl.cases.includes(parse(t).c));
    const lines = [];
    const what = describe(w, tags);
    if (what.length) {
      const c = !isVerb && tags.length && answerCases.length ? parse(tags[0]).c : '';
      const pl = c && new Set(tags.map(t => parse(t).c)).size === 1 ? ` · ${CASE[c].pl.toLowerCase()}, ${CASE[c].q}` : '';
      lines.push(`<b lang="pl">${esc(expected)}</b> = ${esc(orList(what))}${esc(pl)}`);
    }
    if (cl) lines.push(`Why: ${cl.why}`);
    else if (isVerb) { const vw = verbWhy(tags, w); if (vw) lines.push(`Why: ${vw}`); }
    if (given && norm(given) !== norm(expected)) {
      const mine = tagsFor(w, given, true);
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
