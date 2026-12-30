/* wiktionary.js — looks up a Polish word on English Wiktionary (free, CC BY-SA).
   Returns { query, entries: [Entry], suggestions: [], redirectedFrom }
   Entry = { pos, lemma, gender, aspect, related: {perfective:[..], ...},
             meanings: [..], examples: [{pl, hit, en}], forms: {tag: [..]}, formOf }
   This is the only file that knows about Wiktionary; swap or add sources here. */
(function (App) {
  const BASE = 'https://en.wiktionary.org';
  const POS = /^(Verb|Noun|Adjective|Adverb|Pronoun|Preposition|Conjunction|Particle|Numeral|Interjection|Phrase|Proper noun|Prepositional phrase|Determiner|Proverb|Idiom)\b/;
  const KEEP = /^(Conjugation|Declension|Inflection|Usage notes)\b/;

  async function getJSON(url) {
    const r = await fetch(url);
    if (r.status === 404) return null;
    if (!r.ok) throw new Error('Wiktionary answered ' + r.status);
    return r.json();
  }

  const OLD_OR_DIALECT = /dialect|archaic|obsolete|dated|regional|Middle Polish|Old Polish|nonstandard|proscribed|Silesia|Podhale|Goral|Kashubian|Masovia|Masuria|Warmia|Kurpie|Kresy|Borderland|Lesser Poland|Greater Poland|Kraków|Poznań|Łódź|Lublin|Podlasie|Cieszyn|Spisz|Orawa|Kociewie|Chełmno|Kujawy|Lviv|Vilnius/i;
  const html = s => new DOMParser().parseFromString('<body>' + (s || '') + '</body>', 'text/html').body;
  const clean = s => String(s || '').replace(/\s+/g, ' ').replace(/\s+([,.;:)\]])/g, '$1').replace(/([(\[])\s+/g, '$1').trim();

  /* ---- REST definitions: meanings + examples ---- */
  function parseDefs(list) {
    const meanings = [], examples = [], formOf = [], dropped = [], droppedMeanings = [];
    for (const d of list || []) {
      const body = html(d.definition);
      // senses labelled dialectal, archaic, regional, Middle Polish… are not what you want to learn:
      // "chyba (dialectal) except" → "On ta dzieci ni ma, chyba jedną córkę."
      const label = ((body.querySelector('.usage-label-sense') || {}).textContent || (clean(body.textContent).match(/^\(([^)]*)\)/) || [])[1] || '');
      const odd = OLD_OR_DIALECT.test(label);
      const fo = body.querySelector('.form-of-definition');
      if (fo) {
        // "genitive plural of dom", or "inflection of obcy:" followed by sub-items without a link
        const link = fo.querySelector('.form-of-definition-link a');
        formOf.push({ lemma: link ? (link.getAttribute('title') || link.textContent).trim() : null, desc: clean(fo.textContent) });
        continue;
      }
      // sub-senses come as their own definitions too, so drop the nested list here
      body.querySelectorAll('ol,ul,dl,link,style,sup.reference').forEach(n => n.remove());
      const t = clean(body.textContent);
      if (odd) { if (t) droppedMeanings.push(t, t.replace(/^\([^)]*\)\s*/, '')); (d.parsedExamples || []).forEach(ex => dropped.push(clean(html(ex.example).textContent))); continue; }
      if (t && !meanings.includes(t)) meanings.push(t);
      for (const ex of d.parsedExamples || []) {
        const e = html(ex.example);
        const hit = e.querySelector('b') ? clean(e.querySelector('b').textContent) : '';
        const pl = clean(e.textContent);
        if (pl && !examples.some(x => x.pl === pl)) examples.push({ pl, hit, en: clean(html(ex.translation).textContent) });
      }
    }
    // a word that ONLY has such senses keeps them (better than nothing), its examples still dropped
    if (!meanings.length && droppedMeanings.length) meanings.push(...droppedMeanings.filter((m, i) => i % 2 === 0));
    return { meanings, examples: examples.slice(0, 8), formOf: formOf.find(f => f.lemma) || null, formOfAll: formOf, droppedMeanings, droppedExamples: dropped };
  }

  /* ---- Rendered page: headword (gender/aspect/partners) + inflection table ---- */
  function polishBlocks(pageHtml) {
    const doc = new DOMParser().parseFromString(pageHtml, 'text/html');
    const h2 = doc.querySelector('h2#Polish');
    if (!h2) return [];
    let el = (h2.closest('.mw-heading') || h2).nextElementSibling;
    const blocks = []; let cur = null;
    while (el && !(el.matches('.mw-heading2') || el.tagName === 'H2')) {
      const h = el.matches('.mw-heading') ? el.querySelector('h3,h4,h5,h6') : (/^H[3-6]$/.test(el.tagName) ? el : null);
      if (h) {
        const title = clean(h.textContent).replace(/\[edit\]$/, '').trim();
        const m = title.match(POS);
        if (m) { cur = { pos: m[1], els: [] }; blocks.push(cur); }
        else if (!KEEP.test(title)) cur = null;
      } else if (cur) cur.els.push(el);
      el = el.nextElementSibling;
    }
    return blocks.map(readBlock);
  }

  const GENDER = {
    'masculine gender': 'm', 'feminine gender': 'f', 'neuter gender': 'n',
    'inanimate': 'inanimate', 'animate': 'animate', 'personal': 'personal', 'virile': 'virile',
    'plural number': 'plural only', 'plural': 'plural only'
  };

  function readBlock(b) {
    const find = sel => { for (const e of b.els) { const x = e.matches(sel) ? e : e.querySelector(sel); if (x) return x; } return null; };
    const hw = find('.headword-line');
    const out = { pos: b.pos, lemma: '', gender: '', aspect: '', related: {}, forms: {}, fallbackDefs: [] };
    if (hw) {
      out.lemma = clean(hw.querySelector('.headword')?.textContent || '');
      const titles = [...hw.querySelectorAll('.gender abbr')].map(a => a.getAttribute('title') || '');
      if (titles.some(t => /^imperfective/.test(t))) out.aspect = 'impf';
      if (titles.some(t => /^perfective/.test(t))) out.aspect = out.aspect ? 'both' : 'pf';
      if (titles.some(t => /biaspectual/.test(t))) out.aspect = 'both';
      out.gender = titles.map(t => GENDER[t]).filter(Boolean).join(' ');
      // labels like "perfective zrobić", "comparative lepszy", "diminutive domek"
      let label = null;
      for (const n of hw.children) {
        if (n.tagName === 'I') {
          const t = clean(n.textContent);
          if (t !== 'or' && t !== 'and') label = t;
        } else if (n.tagName === 'B' && label) {
          const word = clean(n.textContent);
          if (word) (out.related[label] = out.related[label] || []).push(word);
        }
      }
    }
    const table = find('table.inflection-table');
    if (table) {
      table.querySelectorAll('[class*="-form-of"]').forEach(s => {
        const c = [...s.classList].find(c => c.endsWith('-form-of'));
        if (!c) return;
        const tag = c.slice(0, -8), form = clean(s.textContent);
        if (!form) return;
        const list = out.forms[tag] = out.forms[tag] || [];
        if (!list.includes(form)) list.push(form);
      });
    }
    const ol = find('ol');
    if (ol) {
      for (const li of ol.children) {
        const c = li.cloneNode(true);
        c.querySelectorAll('ol,ul,dl,.nyms,.citation-whole,style,link').forEach(n => n.remove());
        const t = clean(c.textContent);
        if (t) out.fallbackDefs.push(t);
      }
    }
    return out;
  }

  async function lookupExact(title) {
    const t = encodeURIComponent(title);
    const [defs, page] = await Promise.all([
      getJSON(`${BASE}/api/rest_v1/page/definition/${t}`).catch(() => null),
      getJSON(`${BASE}/w/api.php?action=parse&page=${t}&prop=text&format=json&formatversion=2&origin=*`).catch(() => null)
    ]);
    const restPl = (defs && defs.pl) || [];
    const blocks = page && page.parse ? polishBlocks(page.parse.text) : [];
    const used = {};
    let entries;
    if (blocks.length) {
      entries = blocks.map(b => {
        const i = used[b.pos] = (used[b.pos] ?? -1) + 1;
        const rest = restPl.filter(r => r.partOfSpeech === b.pos)[i];
        const d = parseDefs(rest && rest.definitions);
        return {
          pos: b.pos, lemma: b.lemma || title, gender: b.gender, aspect: b.aspect, related: b.related,
          forms: b.forms, examples: d.examples, formOf: d.formOf, formOfAll: d.formOfAll, droppedMeanings: d.droppedMeanings, droppedExamples: d.droppedExamples,
          meanings: d.meanings.length ? d.meanings : (d.formOf ? [] : b.fallbackDefs)
        };
      });
    } else {
      entries = restPl.map(r => {
        const d = parseDefs(r.definitions);
        return { pos: r.partOfSpeech, lemma: title, gender: '', aspect: '', related: {}, forms: {}, examples: d.examples, formOf: d.formOf, formOfAll: d.formOfAll, meanings: d.meanings, droppedMeanings: d.droppedMeanings, droppedExamples: d.droppedExamples };
      });
    }
    // an entry that is only "first-person singular of X" counts as form-of
    entries = entries.filter(e => e.meanings.length || e.formOf);
    entries.forEach(e => { if (e.meanings.length) e.formOf = null; });
    return entries;
  }

  /* "genitive/locative plural or virile accusative plural" — what form the typed word is */
  function formLabel(entries, lemma) {
    const labels = entries.flatMap(e => e.formOfAll || [])
      .filter(f => !f.lemma || f.lemma === lemma)
      .map(f => f.desc.replace(/\s+of\s+\S+\s*:?\s*$/, '').replace(/:$/, '').trim())
      .filter(d => d && !/^(inflection|form)$/i.test(d));
    return [...new Set(labels)].join(' or ') || 'a form';
  }

  async function suggest(q) {
    const j = await getJSON(`${BASE}/w/api.php?action=opensearch&search=${encodeURIComponent(q)}&limit=12&namespace=0&format=json&origin=*`).catch(() => null);
    const titles = (j && j[1]) || [];
    const f = App.check.fold(q);
    const same = titles.filter(t => App.check.fold(t) === f);
    const rest = titles.filter(t => !same.includes(t) && !/\s/.test(t));
    return [...same, ...rest].slice(0, 6);
  }

  async function lookup(raw) {
    const q = String(raw || '').trim();
    if (!q) return { query: q, entries: [], suggestions: [] };
    if (!navigator.onLine) throw new Error('offline');
    let entries = await lookupExact(q);
    if (!entries.length && q !== q.toLowerCase()) entries = await lookupExact(q.toLowerCase());
    if (!entries.length) {
      const suggestions = await suggest(q);
      // typed without Polish letters ("umiec") and there is exactly one match → use it
      const exact = [...new Set(suggestions
        .filter(s => /^[a-ząćęłńóśźż\s-]+$/i.test(s) && s.toLowerCase() !== q.toLowerCase() && App.check.fold(s) === App.check.fold(q))
        .map(s => suggestions.includes(s.toLowerCase()) ? s.toLowerCase() : s))];
      if (exact.length === 1) {
        const r = await lookup(exact[0]);
        r.correctedFrom = q;
        return r;
      }
      return { query: q, entries: [], suggestions };
    }
    const lemmas = entries.filter(e => !e.formOf);
    if (!lemmas.length) {
      const fo = entries[0].formOf;
      const sub = (await lookupExact(fo.lemma)).filter(e => !e.formOf);
      return { query: fo.lemma, entries: sub, suggestions: [], redirectedFrom: { word: q, desc: formLabel(entries, fo.lemma) } };
    }
    return { query: q, entries: lemmas, suggestions: [], alsoFormOf: entries.filter(e => e.formOf).map(e => e.formOf) };
  }

  App.wiktionary = { lookup, suggest, source: 'Wiktionary (CC BY-SA 4.0)' };
})(self.App = self.App || {});
