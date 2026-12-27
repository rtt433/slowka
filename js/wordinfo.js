/* wordinfo.js — tap any word in a sentence (after answering, in the answer history, on word pages)
   to see what it means: "zdążysz → zdążyć: to make it in time · 2nd person singular future".
   Looks in this order: your words (and their forms) → the word packs → a built-in list of common words
   → Wiktionary (online only; results are cached on this device). */
(function (App) {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const key = s => App.check.fold(App.check.normalize(s));
  const CACHE = 'slowka.wordinfo';

  /* common little words: form → [dictionary word, meaning, which form] */
  const COMMON = {};
  const add = (forms, lemma, meaning, note) => forms.split(' ').forEach(f => { if (!COMMON[f]) COMMON[f] = [lemma, meaning, note || '']; });
  add('ja', 'ja', 'I'); add('mnie mi mną', 'ja', 'me', 'form of ja');
  add('ty', 'ty', 'you (one person)'); add('cię ciebie ci tobą', 'ty', 'you', 'form of ty');
  add('on', 'on', 'he'); add('go jego niego mu jemu nim', 'on', 'him / his', 'form of on');
  add('ona', 'ona', 'she'); add('ją jej nią', 'ona', 'her', 'form of ona');
  add('ono', 'ono', 'it'); add('my', 'my', 'we'); add('nas nam nami', 'my', 'us', 'form of my');
  add('wy', 'wy', 'you (plural)'); add('was wam wami', 'wy', 'you (plural)', 'form of wy');
  add('oni', 'oni', 'they (men or mixed)'); add('one', 'one', 'they (women, things)'); add('ich nich im nimi', 'oni', 'them / their', 'form of oni/one');
  add('się', 'się', 'oneself; makes a verb reflexive (myć się = wash yourself)'); add('sobie siebie sobą', 'siebie', 'oneself', 'form of siebie');
  add('jestem', 'być', 'to be', 'ja, present'); add('jesteś', 'być', 'to be', 'ty, present'); add('jest', 'być', 'to be', 'on/ona, present');
  add('jesteśmy', 'być', 'to be', 'my, present'); add('jesteście', 'być', 'to be', 'wy, present'); add('są', 'być', 'to be', 'oni, present');
  add('byłem byłam', 'być', 'to be', 'ja, past'); add('byłeś byłaś', 'być', 'to be', 'ty, past'); add('był była było', 'być', 'to be', 'past');
  add('byliśmy byłyśmy byliście byli były', 'być', 'to be', 'plural, past');
  add('będę', 'być', 'to be', 'ja, future'); add('będziesz', 'być', 'to be', 'ty, future'); add('będzie', 'być', 'to be', 'on/ona, future');
  add('będziemy będziecie będą', 'być', 'to be', 'plural, future'); add('bądź', 'być', 'to be', 'command: be!');
  add('mam', 'mieć', 'to have', 'ja, present'); add('masz', 'mieć', 'to have', 'ty, present'); add('ma', 'mieć', 'to have', 'on/ona, present');
  add('mamy', 'mieć', 'to have', 'my, present'); add('macie', 'mieć', 'to have', 'wy, present'); add('mają', 'mieć', 'to have', 'oni, present');
  add('miałem miałam miałeś miałaś miał miała miało mieliśmy mieli miały', 'mieć', 'to have', 'past');
  add('nie', 'nie', 'not; no'); add('tak', 'tak', 'yes; so, like this'); add('to', 'to', 'this, it; (in speech) so/well');
  add('ten ta te tego tej temu tym tę tych tymi', 'ten', 'this, that', 'form of ten/ta/to');
  add('tamten tamta tamto', 'tamten', 'that (over there)'); add('taki taka takie', 'taki', 'such, like this');
  add('w we', 'w', 'in (+ locative); into (+ accusative)'); add('na', 'na', 'on, at (+ locative); onto, for (+ accusative)');
  add('do', 'do', 'to, into (+ genitive)'); add('z ze', 'z', 'with (+ instrumental); from, out of (+ genitive)');
  add('o', 'o', 'about (+ locative); at (time), for (+ accusative)'); add('od', 'od', 'from, since (+ genitive)');
  add('po', 'po', 'after, around (+ locative)'); add('przez', 'przez', 'through, across; for (time); by (+ accusative)');
  add('dla', 'dla', 'for (+ genitive)'); add('bez', 'bez', 'without (+ genitive)'); add('przy', 'przy', 'at, by, next to (+ locative)');
  add('za', 'za', 'behind (+ instrumental); for, in (time) (+ accusative); too (za dużo)'); add('przed', 'przed', 'in front of, before (+ instrumental)');
  add('nad', 'nad', 'above, over; by (the sea, a lake) (+ instrumental)'); add('pod', 'pod', 'under (+ instrumental)');
  add('między', 'między', 'between (+ instrumental)'); add('u', 'u', "at (someone's place) (+ genitive)"); add('obok', 'obok', 'next to (+ genitive)');
  add('około', 'około', 'about, approximately'); add('koło', 'koło', 'near; around (also: wheel)'); add('według', 'według', 'according to');
  add('i', 'i', 'and'); add('a', 'a', 'and, while (contrast)'); add('ale', 'ale', 'but'); add('albo lub', 'albo', 'or');
  add('czy', 'czy', 'whether, if; or; (starts a yes/no question)'); add('że', 'że', 'that (I know that…)'); add('żeby aby', 'żeby', 'so that, in order to');
  add('bo', 'bo', 'because'); add('ponieważ', 'ponieważ', 'because, since'); add('więc', 'więc', 'so, therefore');
  add('jeśli jeżeli', 'jeśli', 'if'); add('gdy', 'gdy', 'when'); add('kiedy', 'kiedy', 'when'); add('jak', 'jak', 'how; as, like');
  add('niż', 'niż', 'than'); add('też także również', 'też', 'also, too'); add('nawet', 'nawet', 'even');
  add('już', 'już', 'already; (już nie) no longer'); add('jeszcze', 'jeszcze', 'still, yet; (jeszcze nie) not yet; one more');
  add('tylko', 'tylko', 'only, just'); add('bardzo', 'bardzo', 'very; very much'); add('dużo', 'dużo', 'a lot, much, many');
  add('mało', 'mało', 'little, few'); add('trochę', 'trochę', 'a little, a bit'); add('wszystko', 'wszystko', 'everything');
  add('wszyscy wszystkie', 'wszyscy', 'everybody, all'); add('nic niczego', 'nic', 'nothing'); add('nikt nikogo', 'nikt', 'nobody');
  add('co czego czemu czym', 'co', 'what'); add('kto kogo komu kim', 'kto', 'who'); add('gdzie', 'gdzie', 'where');
  add('dokąd', 'dokąd', 'where to'); add('skąd', 'skąd', 'where from'); add('dlaczego czemu', 'dlaczego', 'why');
  add('ile', 'ile', 'how much, how many'); add('jaki jaka jakie jakiego jakiej', 'jaki', 'what kind of, which');
  add('który która które którego której którym', 'który', 'which, that, who');
  add('tu tutaj', 'tutaj', 'here'); add('tam', 'tam', 'there'); add('teraz', 'teraz', 'now'); add('dziś dzisiaj', 'dzisiaj', 'today');
  add('jutro', 'jutro', 'tomorrow'); add('wczoraj', 'wczoraj', 'yesterday'); add('zawsze', 'zawsze', 'always'); add('często', 'często', 'often');
  add('nigdy', 'nigdy', 'never'); add('czasem czasami', 'czasem', 'sometimes'); add('zaraz', 'zaraz', 'in a moment, right away');
  add('potem', 'potem', 'then, afterwards'); add('wtedy', 'wtedy', 'then, at that time'); add('może', 'może', 'maybe; (on/ona) can');
  add('chyba', 'chyba', 'probably, I think'); add('pewno', 'na pewno', 'na pewno = for sure, definitely'); add('pewnie', 'pewnie', 'probably; sure!');
  add('proszę', 'prosić', 'please; here you are', 'ja, present of prosić'); add('dziękuję', 'dziękować', 'thank you', 'ja, present');
  add('dobrze', 'dobrze', 'well, fine, OK'); add('źle', 'źle', 'badly, wrong'); add('razem', 'razem', 'together'); add('sam sama samo sami', 'sam', 'alone, (by) oneself');
  add('mój moja moje mojego mojej moim moich', 'mój', 'my'); add('twój twoja twoje twojego twojej twoim', 'twój', 'your (one person)');
  add('nasz nasza nasze naszego naszej naszym', 'nasz', 'our'); add('wasz wasza wasze waszego waszej', 'wasz', 'your (plural)');
  add('swój swoja swoje swojego swojej swoim swoich', 'swój', "one's own (my/your/his… referring back to the subject)");
  add('można', 'można', 'one can, it is allowed'); add('trzeba', 'trzeba', 'one must, it is necessary'); add('warto', 'warto', "it's worth (doing)");
  add('chcę', 'chcieć', 'to want', 'ja, present'); add('chcesz', 'chcieć', 'to want', 'ty, present'); add('chce', 'chcieć', 'to want', 'on/ona, present');
  add('mogę', 'móc', 'can, to be able', 'ja, present'); add('możesz', 'móc', 'can, to be able', 'ty, present'); add('muszę', 'musieć', 'must, to have to', 'ja, present');
  add('musisz', 'musieć', 'must, to have to', 'ty, present'); add('musi', 'musieć', 'must, to have to', 'on/ona, present');
  add('wiem', 'wiedzieć', 'to know (a fact)', 'ja, present'); add('wiesz', 'wiedzieć', 'to know (a fact)', 'ty, present'); add('wie', 'wiedzieć', 'to know (a fact)', 'on/ona, present');
  add('idę', 'iść', 'to go (on foot)', 'ja, present'); add('idziesz', 'iść', 'to go (on foot)', 'ty, present'); add('idzie', 'iść', 'to go (on foot)', 'on/ona, present');
  add('jadę', 'jechać', 'to go (by vehicle)', 'ja, present'); add('jedzie', 'jechać', 'to go (by vehicle)', 'on/ona, present');
  add('pan', 'pan', 'Mr; you (polite, to a man)'); add('pani', 'pani', 'Mrs, Ms; you (polite, to a woman)'); add('państwo', 'państwo', 'you (polite, plural); Mr and Mrs; the state');
  add('rok roku', 'rok', 'year'); add('lat', 'rok', 'years', 'genitive plural (5 lat)'); add('dzień dnia', 'dzień', 'day'); add('dni', 'dzień', 'days', 'plural');
  add('czas czasu', 'czas', 'time'); add('raz', 'raz', 'once, one time'); add('jeden jedna jedno', 'jeden', 'one');
  add('dwa dwie', 'dwa', 'two'); add('trzy', 'trzy', 'three'); add('cztery', 'cztery', 'four'); add('pięć', 'pięć', 'five');

  let packIndex = null; // folded form → { lemma, meaning }
  function packs() {
    if (packIndex) return packIndex;
    packIndex = {};
    const put = (form, lemma, meaning) => { const k = key(form); if (k && !packIndex[k]) packIndex[k] = { lemma, meaning }; };
    for (const p of (App.packs && App.packs.list) || []) for (const it of p.items) {
      put(it[0], it[0], it[2]);
      if (it[5]) put(it[5], it[0], it[2]);
      (it[6] || []).forEach(x => x[2] && put(x[2], it[0], it[2]));
      ((App.extraSentences || {})[it[0]] || []).forEach(x => put(x[2], it[0], it[2]));
    }
    return packIndex;
  }
  const cache = () => { try { return JSON.parse(localStorage.getItem(CACHE)) || {}; } catch (e) { return {}; } };
  function remember(k, v) {
    try {
      const c = cache(); c[k] = v;
      const keys = Object.keys(c); if (keys.length > 600) keys.slice(0, keys.length - 600).forEach(x => delete c[x]);
      localStorage.setItem(CACHE, JSON.stringify(c));
    } catch (e) { /* storage full */ }
  }

  /* what is this word? → { word, lemma, meaning, form, mine, wid } (or null when nothing is known offline) */
  function local(token) {
    const k = key(token), low = token.toLowerCase();
    for (const w of App.state.words || []) {
      if (w.kind || w.pending) continue;
      if (key(w.lemma) === k) {
        const tags = Object.keys(w.forms || {}).length ? App.grammar.tagsOf(w, low) : [];
        return { word: token, lemma: w.lemma, meaning: App.exercises.gloss(w), form: tags.slice(0, 2).map(App.grammar.tagLabel).join(' or '), mine: true, wid: w.id };
      }
      for (const [tag, fs] of Object.entries(w.forms || {})) {
        if (fs.some(f => key(f) === k)) {
          const tags = App.grammar.tagsOf(w, low);
          return { word: token, lemma: w.lemma, meaning: App.exercises.gloss(w), form: (tags.length ? tags : [tag]).slice(0, 2).map(App.grammar.tagLabel).join(' or '), mine: true, wid: w.id };
        }
      }
      if ((w.examples || []).some(e => e.hit && key(e.hit) === k)) return { word: token, lemma: w.lemma, meaning: App.exercises.gloss(w), form: '', mine: true, wid: w.id };
    }
    const c = COMMON[low];
    if (c) return { word: token, lemma: c[0], meaning: c[1], form: c[2], common: true };
    const p = packs()[k];
    if (p) return { word: token, lemma: p.lemma, meaning: p.meaning, form: '' };
    return cache()[k] || null;
  }
  async function online(token) {
    const r = await App.wiktionary.lookup(token.toLowerCase());
    const e = r.entries && r.entries[0];
    if (!e || !e.meanings.length) return null;
    const v = { word: token, lemma: r.query, meaning: e.meanings.slice(0, 2).join('; ').replace(/\s+/g, ' ').slice(0, 140), form: r.redirectedFrom ? r.redirectedFrom.desc : '' };
    remember(key(token), v);
    return v;
  }

  /* sentence → HTML with each word tappable */
  function html(sentence) {
    return String(sentence || '').split(/([\p{L}]+(?:-[\p{L}]+)*)/u)
      .map((part, i) => i % 2 ? `<span class="tw" role="button" tabindex="0" data-tw="${esc(part)}">${esc(part)}</span>` : esc(part)).join('');
  }

  function closePop() { document.getElementById('twPop')?.remove(); document.querySelectorAll('.tw.on').forEach(x => x.classList.remove('on')); }
  function render(pop, info, token) {
    if (!info) {
      pop.innerHTML = `<p><b lang="pl">${esc(token)}</b></p><p class="sub">${navigator.onLine ? 'Not found.' : "Not in your words. You're offline, so it can't be looked up right now."}</p>`;
      return;
    }
    const same = info.lemma.toLowerCase() === token.toLowerCase();
    pop.innerHTML = `
      <p><b lang="pl">${esc(token)}</b>${same ? '' : ` → <b lang="pl">${esc(info.lemma)}</b>`} ${App.views.speakBtn(info.lemma)}</p>
      <p>${esc(info.meaning)}</p>
      ${info.form ? `<p class="sub">${esc(info.form)}</p>` : ''}
      ${info.mine ? `<p class="sub">In your words</p>` : info.common ? '' : `<button class="btn tiny" id="twAdd">+ Add ${esc(info.lemma)} to my words</button>`}`;
    pop.querySelector('[data-say]')?.addEventListener('click', e => { e.stopPropagation(); App.speech.say(e.currentTarget.dataset.say); });
    pop.querySelector('#twAdd')?.addEventListener('click', async e => {
      e.stopPropagation();
      if ((App.state.words || []).some(w => w.lemma === info.lemma)) { App.toast('Already in your words'); return; }
      const nw = App.views.newWord({ lemma: info.lemma, pending: true }); // filled in from Wiktionary in the background
      await App.store.put(nw);
      await App.reload();
      App.toast(`Added ${info.lemma}. Details are filled in automatically.`);
      closePop();
      if (navigator.onLine && App.enrich) App.enrich(App.state.words.find(w => w.id === nw.id) || nw).catch(() => {});
    });
  }
  async function show(el) {
    const token = el.dataset.tw;
    const wasOn = el.classList.contains('on');
    closePop();
    if (wasOn) return;
    el.classList.add('on');
    try { localStorage.setItem('slowka.twTapped', '1'); } catch (e) { /* private mode */ }
    const pop = document.createElement('div');
    pop.id = 'twPop'; pop.className = 'twpop'; pop.setAttribute('role', 'dialog');
    document.body.append(pop);
    const r = el.getBoundingClientRect();
    pop.style.top = Math.min(window.innerHeight - 20, r.bottom + 8) + 'px';
    let info = local(token);
    if (!info && navigator.onLine) {
      pop.innerHTML = `<p class="sub">Looking up <b lang="pl">${esc(token)}</b>…</p>`;
      try { info = await online(token); } catch (e) { info = null; }
      if (document.getElementById('twPop') !== pop) return; // closed meanwhile
    }
    render(pop, info, token);
    if (pop.getBoundingClientRect().bottom > window.innerHeight - 10) pop.style.top = Math.max(10, r.top - pop.offsetHeight - 8) + 'px';
  }

  document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('.tw');
    if (t) { e.preventDefault(); e.stopPropagation(); show(t); return; }
    if (!e.target.closest || !e.target.closest('#twPop')) closePop();
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.getElementById('twPop')) { e.stopImmediatePropagation(); closePop(); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('tw')) { e.preventDefault(); show(e.target); }
  }, true);
  window.addEventListener('scroll', closePop, true);

  App.wordInfo = { html, local, online, close: closePop };
})(self.App = self.App || {});
