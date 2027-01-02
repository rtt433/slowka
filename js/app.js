/* app.js — starts the app: loads words, routes between screens, offline handling. */
(function (App) {
  App.VERSION = '2.2.9';
  async function updatePackSentences() { // swap old infinitive sentences in words added from packs
    const U = App.packs?.sentenceUpdates || {}, M = App.packs?.meaningUpdates || {}, changed = [];
    for (const w of App.state.words || []) {
      let hit = false;
      const mu = M[w.lemma]; // clearer meaning for pack words, unless you changed it yourself
      if (mu && w.meanings && w.meanings[0] === mu[0]) { w.meanings = [mu[1], ...w.meanings.slice(1)]; hit = true; }
      (w.examples || []).forEach(e => { const n = U[e.pl]; if (n && e.src === 'pack' && (e.pl !== n[0] || e.en !== n[1] || e.hit !== n[2])) { [e.pl, e.en, e.hit] = n; hit = true; } });
      // Dec 2026: extra example sentences in other forms for pack words
      const more = (App.extraSentences || {})[w.lemma];
      if (more && (w.examples || []).some(e => e.src === 'pack')) {
        const have = new Set(w.examples.map(e => e.pl));
        more.forEach(([pl, en, h]) => { if (!have.has(pl)) { w.examples.push({ pl, en, hit: h, src: 'pack' }); hit = true; } });
      }
      if (hit) { w.updated = Date.now(); changed.push(w); }
    }
    // grammar cards follow the lesson text, so corrections reach cards you already have
    const L = {}, byPos = {};
    (App.lessons?.list || []).forEach(l => l.items.forEach((it, i) => {
      const k = l.id + ':' + (it[6] || i); L[k] = { l, it }; byPos[l.id + ':' + i] = k;
    }));
    // 30 Dec 2026: cards of generated lessons were keyed by position; move them to stable keys
    const O = App.confusables?.oldOrder, removed = [];
    const posKeyed = (App.state.words || []).filter(w => w.kind === 'grammar' && w.gramKey && !L[w.gramKey] && /:\d+$/.test(w.gramKey));
    for (const w of posKeyed) {
      const [lid, n] = [w.gramKey.replace(/:\d+$/, ''), +w.gramKey.match(/\d+$/)[0]];
      let pos = n;
      if (lid === 'g-confuse' && O) { const t = w.created || 0; const lay = t < O.t1 ? O.L0 : t < O.t2 ? O.L1 : null; if (lay && lay[n] != null) pos = lay[n]; }
      const k = byPos[lid + ':' + pos];
      if (!k) continue;
      const twin = (App.state.words || []).find(x => x !== w && x.kind === 'grammar' && x.gramKey === k && !removed.includes(x));
      if (twin) { // two cards for one sentence: keep the one you know better
        const lose = (twin.srs?.level || 0) >= (w.srs?.level || 0) ? w : twin;
        removed.push(lose); if (lose === twin) w.gramKey = k;
      } else w.gramKey = k;
      w.updated = Date.now(); if (!changed.includes(w)) changed.push(w);
    }
    for (const w of removed) { const i = changed.indexOf(w); if (i >= 0) changed.splice(i, 1); await App.store.remove(w.id); }
    if (removed.length) App.state.words = App.state.words.filter(w => !removed.includes(w));
    for (const w of App.state.words || []) {
      if (w.kind !== 'grammar' || !w.gramKey || !L[w.gramKey]) continue;
      const [before, answers, after, hint, en, why] = L[w.gramKey].it, g = w.gram || {};
      if (g.before !== before || g.after !== after || String(g.answers) !== String(answers.split('|')) || g.en !== en || g.why !== why || g.hint !== hint) {
        w.gram = { ...g, before, after, answers: answers.split('|'), hint, en, why }; w.meanings = [hint];
        w.updated = Date.now(); if (!changed.includes(w)) changed.push(w);
      }
    }
    // 26 Dec 2026: Wiktionary examples from dialect/archaic senses ("On ta dzieci ni ma, chyba jedną córkę"):
    // refresh words with Wiktionary examples once, with the new filter
    for (const w of App.state.words || []) {
      if (w.kind || w.dialectChecked || !(w.examples || []).some(e => !e.src)) continue;
      w.dialectChecked = 1; w.enrich = true; if (!changed.includes(w)) changed.push(w);
    }
    // 30 Dec 2026: the dialect sentence was still showing (the refresh above may never have run for it).
    // Remove known bad Wiktionary sentences directly, offline, and from weak spots too.
    const norm = t => ' ' + String(t || '').toLowerCase().replace(/[^\p{L}]+/gu, ' ').trim() + ' ';
    const bad = (App.packs.badSentences || []).map(norm);
    if (bad.length) {
      for (const w of App.state.words || []) {
        const keep = (w.examples || []).filter(e => e.src === 'mine' || !bad.some(b => norm(e.pl).includes(b)));
        if (keep.length !== (w.examples || []).length) { w.examples = keep; w.updated = Date.now(); if (!changed.includes(w)) changed.push(w); }
      }
      App.weak?.dropSentences?.(App.packs.badSentences);
    }
    // się verbs that came back from Wiktionary without a conjugation table: fetch again (once)
    for (const w of App.state.words || []) {
      if (/ się$/.test(w.lemma) && !(w.forms && Object.keys(w.forms).length) && !w.enrich && !w.sieRetry) {
        w.enrich = true; w.sieRetry = true; if (!changed.includes(w)) changed.push(w);
      }
    }
    if (changed.length) { await App.store.putMany(changed); await App.reload(); }
  }
  App.repeatGap = 2 * 60 * 60 * 1000; // second round of new words opens 2 h after you met them
  App.state = { words: [], settings: App.store.settings() };
  const $ = s => document.querySelector(s);

  App.reload = async () => {
    App.state.words = await App.store.all();
    App.state.settings = App.store.settings();
  };

  App.route = () => {
    const h = (location.hash || '#today').slice(1);
    document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', h === a.dataset.tab || (h.startsWith('w-') && a.dataset.tab === 'words') || (h === 'packs' && a.dataset.tab === 'add')));
    if (h.startsWith('w-')) App.views.wordDetail(h.slice(2));
    else ({ add: App.views.add, grammar: App.gram.view, packs: App.views.packs, words: App.views.words, settings: App.views.more }[h] || App.views.today)();
    $('#view').scrollTop = 0; window.scrollTo(0, 0);
    App.views.header();
  };

  let toastTimer;
  App.toast = msg => {
    const t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 2600);
  };

  /* in-page confirm dialog (window.confirm is unreliable in installed apps) */
  App.confirm = (msg, onYes) => {
    const d = document.createElement('div');
    d.className = 'modal';
    d.innerHTML = `<div class="sheet" role="alertdialog" aria-modal="true"><p>${App.util.esc(msg)}</p>
      <div class="row two"><button class="btn" data-n>Cancel</button><button class="btn danger" data-y>Delete</button></div></div>`;
    document.body.append(d);
    d.querySelector('[data-n]').onclick = () => d.remove();
    d.querySelector('[data-y]').onclick = () => { d.remove(); onYes(); };
    d.querySelector('[data-n]').focus();
  };

  /* fill in (or refresh) a word from Wiktionary, keeping your own meanings, tags, sentence and progress */
  App.enrich = async (w, interactive) => {
    try {
      const r = await App.wiktionary.lookup(w.lemma);
      // pack words keep their exact word (so "drobne" doesn't turn into the adjective "drobny")
      const strict = w.source === 'pack';
      const fits = x => (!w.pos || w.pos === 'Phrase' || x.pos === w.pos) && (!strict || x.lemma === w.lemma);
      let e = r.entries.find(fits) || (strict ? null : r.entries[0]);
      if (!e && / się$/.test(w.lemma)) { // no page at all for the "się" form: build the entry from the plain verb
        const base = await App.wiktionary.lookup(w.lemma.replace(/ się$/, '')).catch(() => null);
        const b = base && base.entries.find(x => x.pos === 'Verb');
        if (b) e = { ...b, lemma: w.lemma, examples: [], meanings: w.meanings.length ? w.meanings : b.meanings };
      }
      const droppedEx = r.entries.flatMap(x => x.droppedExamples || []).map(t => t.trim());
      if (droppedEx.length) w.examples = (w.examples || []).filter(x => x.src || !droppedEx.includes((x.pl || '').trim()));
      if (!e) {
        if (interactive) App.toast('Not found on Wiktionary');
        if (w.pending) { w.pending = false; w.source = 'manual'; }
        w.enrich = false; await App.store.put(w);
        return false;
      }
      // "przeziębić się": Wiktionary keeps the conjugation table under the verb without "się"
      if (/ się$/.test(w.lemma) && !(e.forms && Object.keys(e.forms).length)) {
        const base = await App.wiktionary.lookup(w.lemma.replace(/ się$/, '')).catch(() => null);
        const b = base && base.entries.find(x => x.pos === 'Verb' && x.forms && Object.keys(x.forms).length);
        if (b) { e.forms = b.forms; e.aspect = e.aspect || b.aspect; e.related = Object.keys(e.related || {}).length ? e.related : b.related; }
      }
      const own = (w.examples || []).filter(x => x.src); // pack + AI sentences stay
      Object.assign(w, {
        lemma: e.lemma, pos: w.pos === 'Phrase' ? w.pos : e.pos, gender: e.gender, aspect: e.aspect, related: e.related, forms: e.forms,
        examples: [...own, ...e.examples.filter(x => !own.some(o => o.pl === x.pl))], allMeanings: e.meanings,
        source: strict ? 'pack' : 'wiktionary', pending: false, enrich: false, wikt: true,
        meanings: (w.meanings.length && w.meanings.some(m => !(e.droppedMeanings || []).includes(m))) ? w.meanings.filter(m => !(e.droppedMeanings || []).includes(m)) : e.meanings.slice(0, 3)
      });
      await App.store.put(w); await App.reload();
      if (interactive) App.toast('Updated from Wiktionary');
      return true;
    } catch (err) {
      if (interactive) App.toast(navigator.onLine ? 'Lookup failed, try again later' : 'You are offline');
      return false;
    }
  };

  /* start the optional AI helper in the background; never blocks anything */
  let kickTimer;
  App.aiKick = () => {
    clearTimeout(kickTimer);
    kickTimer = setTimeout(async () => {
      if (!App.ai.automatic()) return;
      const r = await App.ai.runQueue();
      if (r.done && !document.body.classList.contains('studying')) {
        App.toast(`AI helper improved ${r.done} word${r.done === 1 ? '' : 's'}`);
        if (!/^#(add|settings)/.test(location.hash)) App.route();
      }
    }, 800);
  };

  async function fillPending() {
    if (!navigator.onLine) return;
    const pending = App.state.words.filter(w => w.pending);
    const packs = App.state.words.filter(w => w.enrich && !w.pending).slice(0, 30); // gentle on Wiktionary: 30 per app start
    if (!pending.length && !packs.length) return;
    let n = 0;
    for (const w of pending) if (await App.enrich(w)) n++;
    for (const w of packs) { await App.enrich(w); await new Promise(r => setTimeout(r, 150)); }
    if (n) { App.toast(`Filled in ${n} word${n > 1 ? 's' : ''} saved offline`); if (!document.body.classList.contains('studying')) App.route(); }
  }
  async function background() { await fillPending(); App.aiKick(); }

  function netStatus() { $('#net').hidden = navigator.onLine; }

  /* Polish letter keys + listen buttons inside screens */
  document.addEventListener('click', e => {
    const k = e.target.closest('[data-letter]');
    if (k) {
      const input = document.getElementById(k.closest('.letters').dataset.target);
      if (input && !input.disabled) {
        const s = input.selectionStart ?? input.value.length, en = input.selectionEnd ?? s;
        input.value = input.value.slice(0, s) + k.dataset.letter + input.value.slice(en);
        input.focus(); input.setSelectionRange(s + 1, s + 1);
      }
      e.preventDefault(); return;
    }
    const sp = e.target.closest('#view [data-say]');
    if (sp) { e.preventDefault(); App.speech.say(sp.dataset.say); }
  });
  // keep the keyboard open when tapping letter keys on phones
  ['mousedown', 'touchstart'].forEach(t => document.addEventListener(t, e => {
    if (e.target.closest('[data-letter]')) { e.preventDefault(); if (t === 'touchstart') e.target.closest('[data-letter]').click(); }
  }, { passive: false }));

  window.addEventListener('hashchange', App.route);
  window.addEventListener('online', () => { netStatus(); background(); });
  window.addEventListener('offline', netStatus);

  (async function init() {
    netStatus();
    try { await App.reload(); await updatePackSentences(); }
    catch (e) { $('#view').innerHTML = '<p class="card">This browser blocked storage (private mode?). Words cannot be saved here.</p>'; return; }
    App.route();
    App.store.persist();
    background();
    App.sync.now(); // optional: only does something when sync is connected
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      try {
        const hadController = !!navigator.serviceWorker.controller;
        const reg = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
        // iPhone home-screen apps are often resumed, not restarted: check for a new version each time the app comes back
        document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
        let reloading = false;
        const reloadWhenSafe = () => {
          if (reloading) return;
          if (document.body.classList.contains('studying')) { setTimeout(reloadWhenSafe, 2000); return; } // never mid-session
          reloading = true; location.reload();
        };
        navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) { App.toast && App.toast('Updating to the new version…'); reloadWhenSafe(); } });
      } catch (e) { /* offline install unavailable here */ }
    }
  })();
})(self.App = self.App || {});
