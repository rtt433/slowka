/* sentencecheck.js — offline checks for a sentence you wrote yourself ("Make your own sentence").
   No AI: a list of common learner mistakes, plus case checks for words whose forms the app knows.
   It can only say "no common mistakes found", never "correct". Each issue: { bad, fix, why }. */
(function (App) {
  const L = s => s.toLowerCase();
  const tokens = text => [...String(text).matchAll(/[\p{L}]+/gu)].map(m => ({ t: m[0], l: L(m[0]), i: m.index }));

  /* fixed phrases learners often get wrong (time expressions, spelling) */
  const PHRASES = [
    [/\bw tym weekend(zie)?\b/i, 'w ten weekend', 'weekend: w + accusative → w ten weekend (or just: w weekend).'],
    [/\bw (ten|przyszły|następny|zeszły|ostatni) tydzień\b/i, m => `w ${{ ten: 'tym', 'przyszły': 'przyszłym', 'następny': 'następnym', 'zeszły': 'zeszłym', ostatni: 'ostatnim' }[L(m[1])]} tygodniu`, 'tydzień: w + locative → w tym / przyszłym / zeszłym tygodniu.'],
    [/\bw tym tydzień\b/i, 'w tym tygodniu', 'tydzień: w + locative → w tym tygodniu.'],
    [/\bw (ten|tym|przyszły|zeszły) miesiąc\b/i, m => `w ${{ ten: 'tym', tym: 'tym', 'przyszły': 'przyszłym', 'zeszły': 'zeszłym' }[L(m[1])]} miesiącu`, 'miesiąc: w + locative → w tym miesiącu.'],
    [/\bw (ten|tym|przyszły|zeszły) rok\b/i, m => `w ${{ ten: 'tym', tym: 'tym', 'przyszły': 'przyszłym', 'zeszły': 'zeszłym' }[L(m[1])]} roku`, 'rok: w + locative → w tym roku, w przyszłym roku.'],
    [/\bw (poniedziałku|wtorku|środzie|czwartku|piątku|sobocie|niedzieli)\b/i, m => ({ 'poniedziałku': 'w poniedziałek', wtorku: 'we wtorek', 'środzie': 'w środę', czwartku: 'w czwartek', 'piątku': 'w piątek', sobocie: 'w sobotę', niedzieli: 'w niedzielę' })[L(m[1])], 'Days of the week: w + accusative → w poniedziałek, we wtorek, w środę, w sobotę.'],
    [/\bw (środa|sobota|niedziela)\b/i, m => `w ${L(m[1]).replace(/a$/, 'ę')}`, 'Days of the week: w + accusative → w środę, w sobotę, w niedzielę.'],
    [/\bw wtorek\b/i, 'we wtorek', 'Before w- Polish says we: we wtorek, we Wrocławiu.'],
    [/\bw (styczeń|luty|marzec|kwiecień|maj|czerwiec|lipiec|sierpień|wrzesień|październik|listopad|grudzień)\b/i, m => 'w ' + ({ 'styczeń': 'styczniu', luty: 'lutym', marzec: 'marcu', 'kwiecień': 'kwietniu', maj: 'maju', czerwiec: 'czerwcu', lipiec: 'lipcu', 'sierpień': 'sierpniu', 'wrzesień': 'wrześniu', 'październik': 'październiku', listopad: 'listopadzie', 'grudzień': 'grudniu' })[L(m[1])], 'Months: w + locative → w maju, w styczniu, w listopadzie.'],
    [/\bnapewno\b/i, 'na pewno', 'Written as two words: na pewno.'], [/\bwog[óu]le\b/i, 'w ogóle', 'Written as two words: w ogóle.'],
    [/\bnarazie\b/i, 'na razie', 'Written as two words: na razie.'], [/\bpoprostu\b/i, 'po prostu', 'Written as two words: po prostu.'],
    [/\bniewiem\b/i, 'nie wiem', 'nie is written apart from verbs: nie wiem, nie mam.'], [/\bniemam\b/i, 'nie mam', 'nie is written apart from verbs: nie mam.'],
    [/\bwkońcu\b/i, 'w końcu', 'Written as two words: w końcu.'], [/\bconajmniej\b/i, 'co najmniej', 'Written as two words: co najmniej.'],
    [/\bprzedewszystkim\b/i, 'przede wszystkim', 'Written as two words: przede wszystkim.'], [/\bnaprzykład\b/i, 'na przykład', 'Written as three words: na przykład.']
  ];

  // \b doesn't know Polish letters (tydzień, środzie): use Unicode-aware word edges instead
  PHRASES.forEach(p => { p[0] = new RegExp(p[0].source.replace(/\\b/g, '(?<![\\p{L}])').replace(/\(\?<!\[\\p\{L\}\]\)$/, '(?![\\p{L}])'), 'iu'); });
  const INF = t => /ć$/.test(t) || /^(móc|pomóc|piec|biec|strzec|zastrzec|upiec|wlec|ciec|tłuc)$/.test(t);
  const NUM = { jeden: 1, jedna: 1, jedno: 1, dwa: 2, dwie: 2, trzy: 3, cztery: 4, 'pięć': 5, 'sześć': 6, siedem: 7, osiem: 8, 'dziewięć': 9, 'dziesięć': 10 };
  const numKind = t => {
    let n = /^\d+$/.test(t) ? +t : NUM[t];
    if (n == null && /(naście|dzieści|set|sto)$/.test(t)) return 'many';
    if (n == null) return '';
    if (n === 1) return 'one';
    return n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'few' : 'many';
  };
  const ACC_VERB = /^(mam|masz|ma|mamy|macie|mają|miał\p{L}*|widzę|widzisz|widzi|widzimy|widział\p{L}*|lubię|lubisz|lubi|lubimy|kupię|kupisz|kupi|kupił\p{L}*|znam|znasz|zna|znamy|chcę|chcesz|chce|chcemy|robię|robisz|robi|czytam|czyta|piję|pije|jem|je|zrobił\p{L}*|dostał\p{L}*|wziął|wzięł\p{L}*)$/u;
  const GEN_VERB = /^(potrzebuję|potrzebujesz|potrzebuje|potrzebujemy|szukam|szukasz|szuka|szukamy|szukał\p{L}*|słucham|słuchasz|słucha|używam|używa|unikam|boję|boisz|boi)$/u;
  const GEN_PREP = /^(do|bez|dla|od|u|według|obok|podczas|zamiast|oprócz|wśród)$/;
  const BYC = /^(jestem|jesteś|jesteśmy|jesteście|byłem|byłam|byłeś|byłaś|był|była|będę|będziesz|będzie)$/;

  /* the forms the app knows: from your own words (Wiktionary tables) */
  function formIndex() {
    const idx = new Map();
    for (const w of App.state.words || []) {
      if (w.kind) continue;
      for (const [tag, fs] of Object.entries(w.forms || {})) for (const f of fs) {
        const k = L(f);
        if (!idx.has(k)) idx.set(k, []);
        idx.get(k).push({ w, tag });
      }
    }
    return idx;
  }
  const caseOf = tag => (tag.split('|').find(x => /^(nom|gen|dat|acc|ins|loc|voc)$/.test(x)) || '');
  const numOf = tag => (tag.split('|').includes('p') ? 'p' : 's');
  function formFor(w, kase, num) {
    const hit = Object.entries(w.forms || {}).find(([t]) => caseOf(t) === kase && numOf(t) === num);
    return hit ? hit[1][0] : '';
  }

  function check(text) {
    const issues = [], tk = tokens(text), idx = formIndex();
    const add = (bad, fix, why) => { if (!issues.some(x => x.bad === bad)) issues.push({ bad, fix, why }); };
    for (const [re, fix, why] of PHRASES) { const m = text.match(re); if (m) add(m[0], typeof fix === 'function' ? fix(m) : fix, why); }
    for (let i = 0; i < tk.length; i++) {
      const a = tk[i].l, b = tk[i + 1], c = tk[i + 2];
      // żebym / żebyś / żebyśmy / żebyście + infinitive
      const zm = a.match(/^(żeby|aby|ażeby)(m|ś|śmy|ście)$/);
      if (zm) { const inf = [b, c].find(x => x && INF(x.l)); if (inf) add(`${tk[i].t} … ${inf.t}`, `żeby ${inf.t}  /  ${tk[i].t} + past form`, `After ${a} use the past form (żebym pojechał / pojechała). If it's the same person as in the main sentence, use żeby + infinitive: żeby ${inf.t}.`); }
      // numbers: 2–4 złote / lata, 5+ złotych / lat
      const nk = b && numKind(a);
      if (nk === 'few' && /^(złotych|lat)$/.test(b.l)) add(`${tk[i].t} ${b.t}`, `${tk[i].t} ${b.l === 'lat' ? 'lata' : 'złote'}`, 'After 2, 3, 4 (and 22–24, 32–34…) the noun is nominative plural: dwa złote, trzy lata.');
      if (nk === 'many' && /^(złote|lata)$/.test(b.l)) add(`${tk[i].t} ${b.t}`, `${tk[i].t} ${b.l === 'lata' ? 'lat' : 'złotych'}`, 'After 5 and more (and 12–14) the noun is genitive plural: pięć złotych, dwadzieścia lat.');
      // nie + verb that normally takes the accusative + a feminine accusative ending (-ę)
      if (a === 'nie' && b && ACC_VERB.test(b.l) && c && /ę$/.test(c.l) && !/^(się|mnie|cię|więcej|chęć)$/.test(c.l)) {
        const k = idx.get(c.l), gen = k && formFor(k[0].w, 'gen', 's');
        add(`nie ${b.t} ${c.t}`, `nie ${b.t} ${gen || c.t.replace(/ę$/, 'y / -i')}`, `After nie the object goes into the genitive: Mam kawę → Nie mam kawy.`);
      }
      // prepositions / verbs that need the genitive, with a word whose forms are known
      const needGen = GEN_PREP.test(a) || (GEN_VERB.test(a) && !(tk[i - 1] && tk[i - 1].l === 'nie'));
      const target = needGen && (b && b.l === 'się' ? c : b);
      if (target && idx.has(target.l)) {
        const opts = idx.get(target.l);
        if (!opts.some(o => caseOf(o.tag) === 'gen') && opts.some(o => /noun/i.test(o.w.pos || ''))) {
          const o = opts.find(x => /noun/i.test(x.w.pos || '')), gen = formFor(o.w, 'gen', numOf(o.tag));
          add(`${tk[i].t} ${target.t}`, gen ? `${tk[i].t} ${gen}` : `${tk[i].t} + genitive`, `${GEN_PREP.test(a) ? a : 'This verb'} takes the genitive${gen ? `: ${o.w.lemma} → ${gen}` : ''}.`);
        }
      }
      // być + a noun of yours in the nominative → instrumental (not after "to jest")
      if (BYC.test(a) && b && idx.has(b.l) && !(tk[i - 1] && tk[i - 1].l === 'to')) {
        const opts = idx.get(b.l);
        if (opts.every(o => /noun/i.test(o.w.pos || '')) && opts.every(o => caseOf(o.tag) !== 'ins') && opts.some(o => caseOf(o.tag) === 'nom')) {
          const o = opts[0], ins = formFor(o.w, 'ins', numOf(o.tag));
          add(`${tk[i].t} ${b.t}`, ins ? `${tk[i].t} ${ins}` : `${tk[i].t} + instrumental`, 'być + noun → instrumental: jestem żołnierzem, była nauczycielką. (But: To jest żołnierz.)');
        }
      }
    }
    return issues;
  }

  /* word by word: what the app knows about each word (offline) */
  function breakdown(text) {
    return tokens(text).map(x => ({ word: x.t, info: App.wordInfo ? App.wordInfo.local(x.t) : null })).filter(x => x.info);
  }

  App.sentenceCheck = { check, breakdown };
})(self.App = self.App || {});
