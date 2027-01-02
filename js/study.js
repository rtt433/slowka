/* study.js — runs a study session in the full-screen #study panel.
   opts.graded: true updates the schedule; opts.type forces one exercise type (free practice). */
(function (App) {
  const { esc } = App.util;
  const G = App.grammar, X = App.exercises;
  const $ = (s, r = document) => r.querySelector(s);
  let S = null; // session state
  const playIcon = '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM16 8.5a5 5 0 010 7"/></svg>';

  function start(words, opts = {}) {
    words = words.filter(w => !w.pending && w.meanings.length);
    if (!words.length) { App.toast('No words to practise here yet'); return; }
    const queue = opts.items ? opts.items.filter(i => words.some(w => w.id === i.id)) : words.map(w => ({ id: w.id })); // items: ready-made exercises (weak spots)
    S = { byId: new Map(words.map(w => [w.id, w])), queue, opts, done: 0, answered: 0, learned: 0, right: 0, missed: new Set(), repeated: new Set(), total: queue.length, current: null, history: [] };
    $('#study').hidden = false;
    document.body.classList.add('studying');
    next();
  }

  function close() {
    $('#study').hidden = true;
    document.body.classList.remove('studying');
    if (self.speechSynthesis) speechSynthesis.cancel();
    S = null;
    App.reload().then(App.route).then(() => App.aiKick && App.aiKick());
  }

  const word = id => App.state.words.find(w => w.id === id) || (S && S.byId.get(id));
  const pool = () => App.state.words.filter(w => !w.pending && w.meanings.length && !w.kind);

  function next() {
    const item = S.queue.shift();
    if (!item) return summary();
    const w = word(item.id);
    if (!w) return next();
    let ex;
    if (item.ex) ex = { ...item.ex, word: w };
    else if (S.opts.type) {
      const map = { flash: ['flash-pl', 'flash-en'], cloze: ['cloze'], drill: ['drill', 'aspect', 'choose', 'mixup'], type: ['type'], listen: ['listen'], speak: ['speak'], make: ['make'] }[S.opts.type];
      for (const t of App.util.shuffle(map)) { ex = X.make(t, w, pool()); if (ex) break; }
      if (!ex) ex = X.make('flash-pl', w, pool()); // word has no sentence/forms: fall back to a flashcard
    } else if (!S.opts.graded) {
      ex = X.forWord(w, pool(), { noIntro: true, makeOk: makeAllowed() && !S.opts.weak });
    } else {
      ex = X.forWord(w, pool(), { noIntro: item.noIntro, makeOk: makeAllowed() });
    }
    if (ex && ex.type === 'make' && !S.opts.type) { S.makes = (S.makes || 0) + 1; S.lastMake = S.done; }
    S.current = { item, ex, w, attempts: 0 };
    render();
  }

  /* "Make your own sentence": up to 4 per session, never close together (at least 3 other exercises between) */
  const makeAllowed = () => (S.makes || 0) < 4 && (S.lastMake == null || S.done - S.lastMake >= 4);

  function frame(inner) {
    const left = S.finished ? 0 : S.queue.length + 1;
    const pct = Math.round((S.done / Math.max(1, S.done + left)) * 100);
    $('#study').innerHTML = `
      <div class="shead">
        <button class="icon" id="sClose" aria-label="End session"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <span class="sub">${S.done}/${S.done + left}</span>
        ${S.history.length && !S.finished ? `<button class="icon" id="sHist" aria-label="Answers so far" title="Answers so far"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4M12 7v5l3 2"/></svg></button>` : ''}
      </div>
      <div class="sbody">${inner}</div>`;
    $('#sClose').addEventListener('click', () => (S.done && !S.finished ? summary() : close()));
    $('#sHist')?.addEventListener('click', openHistory);
    $('#study').querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); App.speech.say(b.dataset.say); }));
  }

  const keyFormsHtml = w => {
    const t = G.cardTable(w);
    if (t) {
      const rows = t.rows.filter(r => r[1] || r[2]);
      if (rows.length) {
        const cols = t.head.length ? t.head.length : 2;
        return `<table class="mini">${t.head.length ? `<thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}
          <tbody>${rows.map(r => `<tr><th>${r[0]}</th>${r.slice(1, cols).map(c => `<td lang="pl">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
          ${(t.note || []).map(n => `<p class="sub">${esc(n)}</p>`).join('')}`;
      }
    }
    const kf = G.keyForms(w);
    return kf.length ? `<dl class="forms">${kf.map(([k, v]) => `<dt>${esc(k)}</dt><dd lang="pl">${esc(v)}</dd>`).join('')}</dl>` : '';
  };
  const backHtml = w => `
    <div class="head center"><h2 lang="pl">${esc(w.lemma)}</h2>${App.views.speakBtn(w.lemma)}</div>
    <p class="meta center">${App.views.meta(w)}</p>
    ${aspectLine(w).replace('class="sub aspectline"', 'class="sub aspectline center"')}
    <ol class="defs">${w.meanings.map(m => `<li>${esc(m)}</li>`).join('')}</ol>
    ${keyFormsHtml(w)}
    ${exampleHtml(w)}`;
  const exampleHtml = w => {
    const e = (w.sentence && w.sentence.pl) ? w.sentence : w.examples[0];
    return e && e.pl ? `<p class="example" lang="pl">${App.wordInfo.html(e.pl)} ${App.views.speakBtn(e.pl)}${e.en ? `<small class="en">${esc(e.en)}</small>` : ''}</p>` : '';
  };

  /* the word in brackets tells you WHICH word to use, so you can put it in the right form.
     If the gap needs exactly the dictionary form (e.g. the phrase "nad morzem"), that would give the
     answer away: show the English meaning instead (only if the sentence has no translation). */
  /* verbs: which aspect, e.g. "imperfective" (empty when unknown) */
  const ASPECT = { impf: 'imperfective', pf: 'perfective', both: 'both aspects' };
  const aspectOf = w => G.isVerb(w) ? (ASPECT[G.aspectCode(w)] || '') : '';

  /* after the answer: "boleć is imperfective · perfective: zaboleć" */
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  function aspectLine(w) {
    const a = aspectOf(w);
    if (!a) return '';
    const p = G.partners(w);
    const code = G.aspectCode(w), other = code === 'impf' ? 'perfective' : code === 'pf' ? 'imperfective' : '';
    const partner = p.words.length
      ? `<br>${cap(other)} partner: ${p.words.map(x => `<b lang="pl">${esc(x)}</b> ${App.views.speakBtn(x)}`).join(' / ')}`
      : other ? `<br>No ${other} partner` : '';
    return `<p class="sub aspectline"><b lang="pl">${esc(w.lemma)}</b> is ${a}.${partner}</p>`;
  }

  /* the word in brackets tells you WHICH word to put in the right form. By default it stays hidden
     (like Clozemaster): you get the English sentence, and Hint reveals the word first. Setting: More → Study settings. */
  const showWordUpfront = () => App.state.settings.clozeWord === 'show';
  /* "(noun · accusative plural)": the word itself stays hidden until Hint, so you have to recall it.
     Without an English line you get the meaning instead of "noun". */
  /* did you type one of your other words (or one of its forms) instead of this one? */
  function mixedWith(val, w) {
    const k = t => App.check.fold(App.check.normalize(t)); // ignore missing Polish letters
    const v = k(val);
    if (!v || v.length < 3 || w.kind) return null;
    if (k(w.lemma) === v || Object.values(w.forms || {}).some(fs => fs.some(f => k(f) === v))) return null; // a form of the right word
    return App.state.words.find(x => x.id !== w.id && !x.kind && x.lemma !== w.lemma &&
      (k(x.lemma) === v || Object.values(x.forms || {}).some(fs => fs.some(f => k(f) === v)))) || null;
  }
  function drillInfo(ex, w, showWord) {
    const h = String(ex.hint || '');
    const form = h.startsWith(w.lemma + ' · ') ? h.slice(w.lemma.length + 3) : h === w.lemma ? '' : h;
    const what = showWord ? w.lemma : ex.en ? (G.isVerb(w) ? 'verb' : G.isNoun(w) ? 'noun' : G.isAdj(w) ? 'adjective' : String(w.pos || 'word').toLowerCase()) : X.gloss(w);
    return [what, form, aspectOf(w), ex.who].filter(Boolean).join(' · ');
  }
  function clozeHint(ex, w) {
    const same = ex.answers.some(a => App.check.normalize(a) === App.check.normalize(w.lemma));
    const a = aspectOf(w);
    if (showWordUpfront() && !same) return `<p class="sub center" id="baseWord">(${esc([w.lemma, a, ex.who].filter(Boolean).join(' · '))})</p>`;
    const info = [ex.en ? '' : X.gloss(w), a ? 'verb · ' + a : '', ex.who].filter(Boolean).join(' · ');
    return `<p class="sub center" id="baseWord">${info ? '(' + esc(info) + ')' : ''}</p>`;
  }

  function render() {
    const { ex, w } = S.current;
    if (ex.type === 'flash') return renderFlash(ex, w);
    if (ex.type === 'mc') return renderMC(ex, w);
    if (ex.type === 'speak') return renderSpeak(ex, w);
    if (ex.type === 'make') return renderMake(ex, w);
    return renderTyped(ex, w);
  }

  /* ---- flashcard (also the first meeting with a new word) ---- */
  function renderFlash(ex, w) {
    if (ex.intro) {
      frame(`<p class="kicker center">New word</p><div class="flash open">${backHtml(w)}</div>
        <button class="btn primary big" id="ok">Got it, test me later</button>`);
      if (App.state.settings.autoSpeak) App.speech.say(w.lemma);
      $('#ok').addEventListener('click', async () => {
        if (S.opts.graded) {
          w.srs.introduced = true; w.srs.introducedOn = App.util.startOfDay(); w.srs.introducedAt = Date.now(); w.srs.due = Date.now();
          await App.store.put(w);
          S.queue.splice(Math.min(S.queue.length, 2), 0, { id: w.id, noIntro: true });
          S.total++;
        }
        S.learned++; S.done++; next();
      });
      return;
    }
    const front = ex.front === 'pl'
      ? `<div class="head center"><h2 lang="pl">${esc(w.lemma)}</h2>${App.views.speakBtn(w.lemma)}</div>`
      : `<h2 class="center prompt">${esc(X.gloss(w))}</h2><p class="sub center">${esc(w.pos || '')}</p>`;
    frame(`<p class="kicker center">${ex.front === 'pl' ? 'What does it mean?' : 'Say it in Polish'}</p>
      <div class="flash" id="flip" role="button" tabindex="0">${front}<span class="sub">Tap to show</span></div>`);
    $('#flip').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#flip').click(); } });
    $('#flip').addEventListener('click', () => {
      frame(`<div class="flash open">${backHtml(w)}</div>
        <div class="row two"><button class="btn big bad" id="no">Didn't know</button><button class="btn big good" id="yes">Knew it</button></div>`);
      if (App.state.settings.autoSpeak) App.speech.say(w.lemma);
      $('#no').addEventListener('click', () => answer(false));
      $('#yes').addEventListener('click', () => answer(true));
    });
  }

  /* ---- multiple choice ---- */
  function renderMC(ex, w) {
    frame(`<p class="kicker center">${ex.dir === 'pl-en' ? 'Choose the meaning' : 'Choose the Polish word'}</p>
      <div class="head center"><h2 class="prompt" ${ex.dir === 'pl-en' ? 'lang="pl"' : ''}>${esc(ex.prompt)}</h2>${ex.dir === 'pl-en' ? App.views.speakBtn(ex.prompt) : ''}</div>
      <div class="options">${ex.options.map((o, i) => `<button class="opt" data-o="${i}" ${ex.dir === 'en-pl' ? 'lang="pl"' : ''}><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`);
    const btns = [...$('#study').querySelectorAll('.opt')];
    const choose = b => {
      if (S.current.locked) return; S.current.locked = true;
      const ok = ex.options[+b.dataset.o] === ex.correct;
      S.current.typed = ex.options[+b.dataset.o];
      btns.forEach(x => { if (ex.options[+x.dataset.o] === ex.correct) x.classList.add('good'); x.disabled = true; });
      if (!ok) b.classList.add('bad');
      feedback(ok ? 'right' : 'wrong', ex.correct, '');
    };
    btns.forEach(b => b.addEventListener('click', () => choose(b)));
    S.current.keys = e => { const n = +e.key; if (n >= 1 && n <= btns.length) choose(btns[n - 1]); };
  }

  /* ---- typed answers: type / cloze / drill ---- */
  function renderTyped(ex, w) {
    let top = '';
    if (ex.type === 'type') top = `<p class="kicker center">Write it in Polish</p><h2 class="center prompt">${esc(ex.prompt)}</h2>
      <p class="sub center">${esc([w.pos, G.genderShort(w.gender), aspectOf(w)].filter(Boolean).join(' · '))}</p>`;
    else if (ex.type === 'cloze') top = `<p class="kicker center">Fill in the missing word</p>
      <p class="sentence" lang="pl">${esc(ex.before)}<span class="blank">____</span>${esc(ex.after)}</p>
      ${ex.en ? `<p class="sub center">${esc(ex.en)}</p>` : ''}${clozeHint(ex, w)}`;
    else if (ex.type === 'listen') top = `<p class="kicker center">Listen and write the missing word</p>
      <div class="center"><button class="btn big play" id="play" type="button">${playIcon} Play sentence</button></div>
      <p class="sentence masked" id="masked" lang="pl"><span class="m">${esc(ex.before)}</span><span class="blank">____</span><span class="m">${esc(ex.after)}</span></p>
      ${aspectOf(w) ? `<p class="sub center">(${esc(['verb', aspectOf(w), ex.who].filter(Boolean).join(' · '))})</p>` : ''}
      ${ex.en ? `<p class="sub center" id="listenEn" hidden><i>${esc(ex.en)}</i></p>` : ''}
      <div class="row center"><button class="btn tiny" id="showText" type="button">Show the text</button><button class="btn tiny" id="slow" type="button">Slower</button></div>`;
    else if (ex.type === 'gram') {
      const L = App.lessons.list.find(l => l.id === ex.lesson);
      top = `<p class="kicker center">Grammar · ${esc(L ? L.title : '')}</p>
      <p class="sentence" lang="pl">${esc(ex.before)}<span class="blank">____</span>${esc(ex.after)}</p>
      <p class="sub center">(${esc(ex.hint)})</p>${ex.en ? `<p class="sub center"><i>${esc(ex.en)}</i></p>` : ''}`;
    }
    else if (ex.kind === 'aspect') top = `<p class="kicker center">Give the aspect partner</p>
      <p class="sentence" lang="pl">${esc(ex.before)} <span class="blank">____</span></p><p class="sub center">${esc(ex.hint)} · ${esc(X.gloss(w))}</p>`;
    else top = `<p class="kicker center">Put it in the right form</p>
      <p class="sentence" lang="pl">${ex.exact ? `${esc(ex.before)}<span class="blank">____</span>${esc(ex.after)}` : `${esc(ex.before)} <span class="blank">____</span> ${esc(ex.after)}`}</p>
      <p class="sub center" id="baseWord">(${esc(drillInfo(ex, w, showWordUpfront()))})</p>${ex.en ? `<p class="sub center"><i>${esc(ex.en)}</i></p>` : ''}`;
    frame(`${top}
      <form id="ansF" class="answer" autocomplete="off">
        <input id="ans" lang="pl" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Your answer">
        <button class="btn primary" type="submit">Check</button>
      </form>
      ${App.views.letters('ans')}
      <div class="row center"><button class="btn tiny" id="hint" type="button">Hint</button><button class="btn tiny" id="idk" type="button">I don't know</button></div>`);
    const input = $('#ans');
    setTimeout(() => input.focus(), 60);
    let hints = 0;
    const isDrill = ex.type === 'drill' && ex.kind !== 'aspect';
    const wordHidden = !showWordUpfront() && (isDrill || (ex.type === 'cloze' && !ex.answers.some(a => App.check.normalize(a) === App.check.normalize(w.lemma))));
    $('#hint').addEventListener('click', () => {
      if (wordHidden && !S.current.wordShown) { // step 1: which word? (no penalty)
        S.current.wordShown = true;
        const a = aspectOf(w);
        $('#baseWord').textContent = isDrill ? `(${drillInfo(ex, w, true)})` : `(${[w.lemma, a, ex.who].filter(Boolean).join(' · ')})`;
        $('#hint').textContent = 'More hint';
        input.focus(); return;
      }
      const a = ex.answers[0]; hints++;
      input.value = a.slice(0, Math.min(a.length - 1, hints)); input.focus();
      S.current.hinted = true;
    });
    $('#idk').addEventListener('click', () => submit(true));
    if (ex.type === 'listen') {
      const full = ex.before + ex.answers[0] + ex.after;
      const play = rate => App.speech.say(full, rate);
      $('#play').addEventListener('click', () => { play(); input.focus(); });
      $('#slow').addEventListener('click', () => { play(0.6); input.focus(); });
      $('#showText').addEventListener('click', e => { $('#masked').classList.remove('masked'); if ($('#listenEn')) $('#listenEn').hidden = false; e.target.disabled = true; input.focus(); });
      setTimeout(() => play(), 250);
    }
    $('#ansF').addEventListener('submit', e => { e.preventDefault(); submit(false); });
    function submit(gaveUp) {
      if (S.current.locked) return;
      const val = input.value;
      S.current.typed = gaveUp ? '' : val;
      if (!gaveUp && !val.trim()) { input.focus(); return; }
      S.current.locked = true;
      input.disabled = true;
      const r = gaveUp ? { result: 'wrong', expected: ex.answers[0] } : App.check.check(val, ex.answers);
      let outcome = r.result === 'exact' ? 'right' : r.result;
      if (outcome === 'right' && S.current.hinted) outcome = 'almost';
      if (App.weak) App.weak.note(ex, w, r.result !== 'wrong' && !S.current.hinted && !gaveUp ? 'right' : outcome === 'wrong' ? 'wrong' : '', r.expected);
      const mixed = outcome === 'wrong' && !gaveUp ? mixedWith(val, w) : null; // typed another word of yours?
      if (mixed && App.weak) App.weak.noteMix(ex, w, mixed);
      let detail = r.result === 'almost' ? `Watch the Polish letters: <b lang="pl">${App.check.diffHtml(val, r.expected)}</b>` :
        (outcome === 'almost' ? 'Your answer was right, but you used Hint, so it counts as “almost”.' : '');
      const explain = ex.why ? `<span class="why">${esc(ex.why)}</span>` :
        (r.result === 'wrong' && ex.kind !== 'aspect' && ex.type !== 'type' ? App.explain.html(ex, w, gaveUp ? '' : val, r.expected) : '');
      if (ex.type === 'drill' && ex.kind !== 'aspect' && App.check.normalize(r.expected) === App.check.normalize(w.lemma)) {
        const lab = ex.tag ? App.grammar.tagLabel(ex.tag) : (String(ex.hint || '').split('·')[1] || '').replace(/\(.*$/, '').trim();
        detail += `<span class="why">Here the ${esc(lab || 'form')} looks the same as the dictionary form <b lang="pl">${esc(w.lemma)}</b>.</span>`;
      }
      if (mixed) detail += `<span class="why">You wrote <b lang="pl">${esc(mixed.lemma)}</b> (${esc(X.gloss(mixed))}). That's a different word. Here it's <b lang="pl">${esc(w.lemma)}</b> = ${esc(X.gloss(w))}. These two are now on your Weak spots list.</span>
        ${ex.pl ? `<span class="why">Does your word fit this sentence too? <button class="btn tiny" id="fitsToo" type="button">My answer fits too</button></span>` : ''}`;
      S.current.fits = mixed && ex.pl ? { val: val.trim(), pl: ex.pl } : null;
      if (ex.alt) detail += `<span class="why"><b lang="pl">${esc(ex.answers[0])}</b> (${esc(ex.who)}) · <b lang="pl">${esc(ex.alt)}</b> (${esc(ex.whoAlt)}). Both are accepted.</span>`;
      const done = ex.type === 'cloze' || ex.type === 'listen' || ex.type === 'gram' || (ex.type === 'drill' && ex.exact) ? ex.before + r.expected + ex.after
        : ex.type === 'drill' && ex.kind !== 'aspect' ? [ex.before, r.expected, ex.after].filter(Boolean).join(' ').replace(/\s+([!?.,])/g, '$1') : '';
      feedback(outcome, r.expected, explain + detail, done, ex.en);
    }
  }

  /* ---- make your own sentence: no AI, you check it against examples ---- */
  function renderMake(ex, w) {
    const a = aspectOf(w);
    const examples = (w.examples || []).filter(e => e.pl).slice(0, 3);
    frame(`<p class="kicker center">Make your own sentence</p>
      <div class="head center"><h2 class="prompt" lang="pl">${esc(w.lemma)}</h2>${App.views.speakBtn(w.lemma)}</div>
      <p class="sub center">${esc(X.gloss(w))}${a ? ' · ' + esc(a) : ''}</p>
      <p class="center">Write a sentence with <b lang="pl">${esc(w.lemma)}</b> about <b>${esc(ex.topic)}</b>.</p>
      ${ex.target ? `<p class="sub center">Try it ${esc(ex.target)}.</p>` : ''}
      <form id="makeF" autocomplete="off">
        <textarea id="mine" lang="pl" rows="3" autocapitalize="sentences" spellcheck="false" placeholder="Twoje zdanie…">${esc(ex.draft || '')}</textarea>
        ${App.views.letters('mine')}
        <div class="row two"><button type="button" class="btn" id="mkHelp">Show examples first</button><button class="btn primary" type="submit">Done</button></div>
      </form>
      <div id="mkOut"></div>`);
    const ta = $('#mine');
    setTimeout(() => ta.focus(), 50);
    const exHtml = () => examples.length ? `<p class="sub">Example sentences:</p>${examples.map(e => `<p lang="pl">${App.wordInfo.html(e.pl)} ${App.views.speakBtn(e.pl)}${e.en ? `<small class="en">${esc(e.en)}</small>` : ''}</p>`).join('')}` : '';
    $('#mkHelp').addEventListener('click', () => { $('#mkOut').innerHTML = `<div class="feedback">${exHtml()}</div>`; $('#mkHelp').remove(); bindSay(); ta.focus(); });
    function bindSay() { $('#mkOut').querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); App.speech.say(b.dataset.say); })); }
    $('#makeF').addEventListener('submit', e => {
      e.preventDefault();
      const mine = ta.value.trim().replace(/\s+/g, ' ');
      if (!mine) { ta.focus(); return; }
      let used = X.findUse(w, mine), text = mine;
      // Polish letters: fix from the known forms, or ask once (a misspelled sentence must not become a fill-in answer)
      const PL = /[ąćęłńóśźż]/i, f = t => App.check.fold(App.check.normalize(t));
      let spellOk = true;
      if (used && !PL.test(used) && PL.test(w.lemma.replace(/ się$/, ''))) {
        const right = Object.values(w.forms || {}).flat().find(x => f(x) === f(used) && PL.test(x));
        if (right) { const fixed = /^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(used) ? right[0].toUpperCase() + right.slice(1) : right; text = mine.replace(used, fixed); used = fixed; }
        else if (!S.current.warned) {
          S.current.warned = true;
          $('#mkOut').innerHTML = `<p class="why">Missing Polish letters? <b lang="pl">${esc(w.lemma)}</b> has them. Fix <b lang="pl">${esc(used)}</b> and press Done again, or press Done to continue without saving.</p>`;
          ta.focus(); return;
        } else spellOk = false;
      }
      ta.readOnly = true; ta.value = text; $('#makeF .row')?.remove();
      const issues = App.sentenceCheck ? App.sentenceCheck.check(text) : [], parts = App.sentenceCheck ? App.sentenceCheck.breakdown(text) : [];
      $('#mkOut').innerHTML = `<div class="feedback">
        <p lang="pl"><b>${esc(text)}</b> ${App.views.speakBtn(text)}</p>
        ${text !== mine ? `<p class="sub">Spelling fixed: <b lang="pl">${esc(used)}</b></p>` : ''}
        <p class="sub">${used ? `✓ You used <b lang="pl">${esc(w.lemma)}</b>${used.toLowerCase() !== w.lemma.toLowerCase() ? ` (as <b lang="pl">${esc(used)}</b>)` : ''}.` : `I couldn't find <b lang="pl">${esc(w.lemma)}</b> in your sentence. Did you use it?`}</p>
        ${issues.length ? `<div class="mkissues"><p><b>Check these (${issues.length}):</b></p>${issues.map(x => `<p><s lang="pl">${esc(x.bad)}</s> → <b lang="pl">${esc(x.fix)}</b><br><small>${esc(x.why)}</small></p>`).join('')}</div>`
          : `<p class="sub">✓ No common mistakes found. (The app checks a list of typical mistakes, not everything.)</p>`}
        ${parts.length ? `<details class="mkparts"><summary>Word by word</summary>${parts.map(p => `<p><b lang="pl">${esc(p.word)}</b>${p.info.lemma.toLowerCase() !== p.word.toLowerCase() ? ` → <span lang="pl">${esc(p.info.lemma)}</span>` : ''}${p.info.form ? ` · <span class="sub">${esc(p.info.form)}</span>` : ''} <small class="sub">${esc(p.info.meaning || '')}</small></p>`).join('')}</details>` : ''}
        <p class="sub">Compare with the examples: same kind of words around it? Right ending? Listen to yours.</p>
        ${exHtml()}
        <div id="mkAi" class="mkai">${App.ai && App.ai.automatic() ? `<button class="btn" id="mkAiBtn" type="button">✨ Check with AI</button>` : `<button class="btn" id="mkCopy" type="button">Copy for Claude</button><small class="sub"> Paste it into the Claude app to get it checked. For a check right here, set up the AI helper (More → AI helper).</small>`}</div>
        <button class="btn" id="mkEdit" type="button">Edit my sentence</button>
        <div class="row two"><button class="btn big bad" id="mkNo">Not sure</button><button class="btn big good" id="mkYes">${used && spellOk ? (issues.length ? 'Save anyway' : 'Looks right, save it') : 'Looks right'}</button></div>
        <p class="sub">${used && spellOk ? 'Saved sentences come back in your fill-in exercises.' : "This one won't be saved for fill-ins."}</p></div>`;
      bindSay();
      $('#mkEdit').addEventListener('click', () => { ex.draft = text; S.current.warned = false; renderMake(ex, w); }); // fix it and check again
      let aiEnglish = '';
      const copyForClaude = async () => {
        const t = App.ai.checkManual(text, w, ex.target);
        try { await navigator.clipboard.writeText(t); App.toast('Copied: paste it into the Claude app'); } catch (e) { prompt('Copy this:', t); }
      };
      $('#mkCopy')?.addEventListener('click', copyForClaude);
      const bindAi = () => $('#mkAiBtn')?.addEventListener('click', async () => {
        const box = $('#mkAi');
        if (!navigator.onLine) { box.innerHTML = '<p class="sub">You are offline: the AI check needs internet.</p>'; return; }
        const stopper = new AbortController(), t0 = Date.now();
        box.innerHTML = '<p class="sub"><span id="mkAiMsg">Checking…</span> <span id="mkAiSec"></span></p><button class="btn tiny" id="mkAiStop" type="button">Stop</button>';
        const tick = setInterval(() => { const el = $('#mkAiSec'); if (el) el.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; else clearInterval(tick); }, 1000);
        $('#mkAiStop').addEventListener('click', () => stopper.abort());
        try {
          const r = await App.ai.checkSentence(text, w, ex.target, { signal: stopper.signal, onRetry: () => { const p = $('#mkAiMsg'); if (p) p.textContent = 'Checking… (those free models are busy, trying two others)'; } });
          clearInterval(tick);
          const fixed = r.corrected && r.corrected !== text ? r.corrected : '';
          const best = r.better && r.better !== (fixed || text) ? r.better : '';
          aiEnglish = r.english;
          box.innerHTML = `<div class="${r.grammarOk && !fixed ? 'aiok' : 'aifix'}">
            <p><b>1. Grammar: ${r.grammarOk && !fixed ? '✓ correct' : 'needs a fix'}</b></p>
            ${fixed ? `<p lang="pl"><b>${esc(fixed)}</b> ${App.views.speakBtn(fixed)}</p>` : ''}
            ${r.grammarNotes.map(n => `<p><small>${esc(n)}</small></p>`).join('')}</div>
            <div class="${r.naturalOk && !best ? 'aiok' : 'aifix'}">
            <p><b>2. Natural: ${r.naturalOk && !best ? '✓ sounds natural' : 'a Pole would rather say'}</b></p>
            ${best ? `<p lang="pl"><b>${esc(best)}</b> ${App.views.speakBtn(best)}</p>` : ''}
            ${r.naturalNotes.map(n => `<p><small>${esc(n)}</small></p>`).join('')}</div>
            ${r.english ? `<p class="sub"><i>${esc(r.english)}</i></p>` : ''}
            ${fixed ? `<button class="btn" id="mkUseFix" type="button">Use the corrected sentence</button>` : ''}
            ${best ? `<button class="btn" id="mkUseBest" type="button">Use the natural version</button>` : ''}
            <p class="sub"><small>AI can be wrong too. If in doubt, ask your tutor.</small></p>`;
          box.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); App.speech.say(b.dataset.say); }));
          const use = t => () => { ex.draft = t; ex.aiEnglish = r.english; S.current.warned = false; renderMake(ex, w); };
          $('#mkUseFix')?.addEventListener('click', use(fixed));
          $('#mkUseBest')?.addEventListener('click', use(best));
        } catch (e) {
          clearInterval(tick);
          box.innerHTML = `<p class="sub">${e.message === 'Stopped.' ? 'Stopped.' : `The AI check didn't work: ${esc(e.message || e)}`}</p>
            <div class="row wrap"><button class="btn" id="mkAiAgain" type="button">Try again</button><button class="btn" id="mkCopy2" type="button">Copy for Claude</button></div>`;
          $('#mkAiAgain').addEventListener('click', () => { box.innerHTML = '<button class="btn" id="mkAiBtn" type="button">✨ Check with AI</button>'; bindAi(); $('#mkAiBtn').click(); });
          $('#mkCopy2').addEventListener('click', copyForClaude);
        }
      });
      bindAi();
      S.current.typed = text; S.current.fb = { expected: '', sentence: text, en: '' };
      const done = async ok => {
        const latest = (await App.store.get(w.id)) || w;
        latest.made = (latest.made || 0) + 1; w.made = latest.made;
        if (ok && used && spellOk && !(latest.examples || []).some(x => x.pl === text)) {
          latest.examples = [...(latest.examples || []), { pl: text, en: aiEnglish || (ex.aiEnglish && ex.draft === text ? ex.aiEnglish : ''), hit: used, src: 'mine' }];
          w.examples = latest.examples;
        }
        latest.updated = Date.now();
        await App.store.put(latest);
        answer(ok ? true : 'almost');
      };
      $('#mkYes').addEventListener('click', () => done(true));
      $('#mkNo').addEventListener('click', () => done(false));
    });
  }

  /* ---- speaking: say it aloud, then compare ---- */
  function renderSpeak(ex, w) {
    const full = ex.before + ex.answers[0] + ex.after;
    frame(`<p class="kicker center">Say it out loud in Polish</p>
      <h2 class="center prompt">${esc(ex.en)}</h2>
      <p class="sub center">Use: <b lang="pl">${esc(w.lemma)}</b>. Speak first, then check.</p>
      <button class="btn primary big" id="reveal">Show the Polish</button>`);
    $('#reveal').addEventListener('click', () => {
      frame(`<p class="kicker center">Compare with what you said</p>
        <p class="sub center">${esc(ex.en)}</p>
        <p class="sentence" lang="pl">${App.wordInfo.html(ex.before)}<b>${App.wordInfo.html(ex.answers[0])}</b>${App.wordInfo.html(ex.after)}</p>
        ${localStorage.getItem('slowka.twTapped') ? '' : '<p class="tiphint center">Tap any word to see what it means.</p>'}
        ${App.explain.html(ex, w, '') ? `<p class="sub">${App.explain.html(ex, w, '')}</p>` : ''}
        <div class="center"><button class="btn play" id="again" type="button">${playIcon} Listen and repeat</button></div>
        <div class="row two"><button class="btn big bad" id="no">Not quite</button><button class="btn big good" id="yes">I said it right</button></div>`);
      App.speech.say(full);
      $('#again').addEventListener('click', () => App.speech.say(full));
      $('#no').addEventListener('click', () => answer(false));
      $('#yes').addEventListener('click', () => answer(true));
    });
  }

  /* ---- result panel ---- */
  function feedback(outcome, expected, detail, fullSentence, en) {
    const { w } = S.current;
    S.current.fb = { expected, sentence: fullSentence || '', en: en || '' };
    const title = { right: 'Dobrze!', almost: 'Prawie! Almost', wrong: 'Not quite' }[outcome];
    const panel = document.createElement('div');
    panel.className = 'feedback ' + outcome;
    panel.innerHTML = `
      <h3>${title}</h3>
      ${outcome !== 'right' ? `<p>Answer: <b lang="pl">${esc(expected)}</b> ${App.views.speakBtn(expected)}</p>` : ''}
      ${detail ? `<p>${detail}</p>` : ''}
      ${fullSentence ? `<p lang="pl" class="sub">${App.wordInfo.html(fullSentence)} ${App.views.speakBtn(fullSentence)}${en ? `<small class="en">${esc(en)}</small>` : ''}</p>
      ${localStorage.getItem('slowka.twTapped') ? '' : '<p class="tiphint">Tap any word to see what it means.</p>'}` : ''}
      ${w.kind === 'grammar' ? '' : `<p class="sub"><b lang="pl">${esc(w.lemma)}</b> ${App.views.speakBtn(w.lemma)}: ${esc(X.gloss(w))}</p>`}
      ${w.kind === 'grammar' ? '' : aspectLine(w)}
      ${!fullSentence && w.kind !== 'grammar' && S.current.ex.type !== 'drill' ? exampleHtml(w).replace('class="example"', 'class="sub"') : ''}
      <button class="btn primary big" id="cont">Continue</button>
      ${outcome !== 'right' ? '<div class="override"><button type="button" id="override">I was right (typo)</button></div>' : ''}`;
    $('#study .sbody').append(panel);
    panel.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); App.speech.say(b.dataset.say); }));
    if (App.state.settings.speakAnswers !== false) { // play the Polish right away (for multiple choice that's the word, not the English option)
      const ex = S.current.ex;
      App.speech.say(fullSentence || (ex.dir ? w.lemma : expected));
    }
    let go = () => answer(outcome === 'right' ? true : outcome === 'almost' ? 'almost' : false);
    $('#cont').addEventListener('click', () => go());
    // you knew it (a typo, a mis-tap): count it as right
    $('#override')?.addEventListener('click', () => {
      if (App.weak) App.weak.note(S.current.ex, w, 'right'); // takes it off Weak spots again
      panel.className = 'feedback right'; panel.querySelector('h3').textContent = 'OK, counted as right';
      $('#override').closest('.override').remove(); $('#fitsToo')?.closest('.why')?.remove();
      go = () => answer(true);
    });
    // another of your words that also fits: count it as right and accept it next time
    $('#fitsToo')?.addEventListener('click', async () => {
      const f = S.current.fits; if (!f) return;
      const ex = S.current.ex;
      if (App.weak) App.weak.note(ex, w, 'right'); // takes it off Weak spots again
      const latest = (await App.store.get(w.id)) || w;
      const e = (latest.examples || []).find(x => x.pl === f.pl);
      if (e) { e.alts = [...new Set([...(e.alts || []), f.val])]; latest.updated = Date.now(); await App.store.put(latest); w.examples = latest.examples; }
      panel.className = 'feedback right'; panel.querySelector('h3').textContent = 'Dobrze! Both fit';
      $('#fitsToo').closest('.why').innerHTML = `OK: <b lang="pl">${esc(f.val)}</b> is accepted here from now on. It counts as right.`;
      $('#override')?.closest('.override')?.remove();
      go = () => answer(true);
    });
    setTimeout(() => $('#cont')?.focus(), 30);
    panel.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }

  async function answer(ok) {
    const { w } = S.current;
    if (S.current.answered) return;
    S.current.answered = true;
    const outcome = ok === 'almost' ? 'almost' : ok ? 'right' : 'wrong';
    S.done++; S.answered++;
    S.history.push(historyEntry(outcome));
    App.log.add();
    if (outcome !== 'wrong') S.right++; else S.missed.add(w.id);
    if (S.opts.graded) {
      const latest = (await App.store.get(w.id)) || w; // don't overwrite changes made meanwhile (e.g. AI sentences)
      latest.srs = App.srs.grade(latest.srs, outcome, App.state.settings);
      w.srs = latest.srs;
      await App.store.put(latest);
    }
    if (S.opts.repeat && !S.repeated.has(w.id)) { // second round: doesn't move the schedule, just ticks the word off
      S.repeated.add(w.id);
      const latest = (await App.store.get(w.id)) || w;
      latest.srs.repeatDone = true; w.srs.repeatDone = true;
      await App.store.put(latest);
    }
    if (outcome === 'wrong') S.queue.splice(Math.min(S.queue.length, 3), 0, S.current.item.ex ? { id: w.id, ex: S.current.item.ex } : { id: w.id, noIntro: true });
    next();
  }

  /* ---- answers so far: to check words you mix up, mid-session or at the end ---- */
  function historyEntry(outcome) {
    const { w, ex, fb = {}, typed = '' } = S.current;
    const isGram = w.kind === 'grammar';
    return {
      outcome, lemma: isGram ? '' : w.lemma, gloss: isGram ? (ex.hint || '') : X.gloss(w), wid: w.id,
      sentence: fb.sentence || '', en: fb.en || '', expected: ex.dir === 'en-pl' || !fb.expected ? '' : fb.expected,
      typed: outcome === 'right' ? '' : typed, mc: ex.dir || '', type: ex.type
    };
  }
  function historyList() {
    const mark = { right: '✓', almost: '≈', wrong: '✗' };
    return `<ol class="hist" reversed>${[...S.history].reverse().map(h => `<li class="${h.outcome}">
      <span class="mk" aria-label="${h.outcome}">${mark[h.outcome]}</span>
      <div>
        ${h.lemma ? `<p><b lang="pl">${esc(h.lemma)}</b> ${App.views.speakBtn(h.lemma)} <span class="sub">${esc(h.gloss)}</span></p>` : `<p class="sub">${esc(h.gloss)}</p>`}
        ${h.sentence ? `<p lang="pl">${App.wordInfo.html(h.sentence)} ${App.views.speakBtn(h.sentence)}</p>${h.en ? `<p class="sub"><i>${esc(h.en)}</i></p>` : ''}` : ''}
        ${h.outcome !== 'right' && h.typed ? `<p class="sub">You answered: <s lang="pl">${esc(h.typed)}</s>${h.expected && h.expected !== h.lemma ? ` → <b lang="pl">${esc(h.expected)}</b>` : ''}</p>` : ''}
      </div></li>`).join('')}</ol>`;
  }
  function openHistory() {
    if ($('#histView')) return;
    const v = document.createElement('div');
    v.id = 'histView'; v.className = 'histview';
    v.innerHTML = `<div class="shead"><button class="icon" id="hBack" aria-label="Back to the exercise"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
      <b>Answers so far</b><span class="sub">${S.history.length}</span></div>
      <div class="sbody">${historyList()}<button class="btn primary big" id="hBack2">Back to the exercise</button></div>`;
    $('#study').append(v);
    v.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); App.speech.say(b.dataset.say); }));
    $('#hBack').addEventListener('click', closeHistory); $('#hBack2').addEventListener('click', closeHistory);
  }
  function closeHistory() { $('#histView')?.remove(); setTimeout(() => ($('#ans') || $('#cont'))?.focus(), 30); }

  function summary() {
    const missed = [...S.missed].map(word).filter(Boolean);
    S.finished = true; S.queue = [];
    const pct = S.answered ? Math.round(S.right / S.answered * 100) : 100;
    const at = new Date(Date.now() + App.repeatGap).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const learned = S.learned ? `<p class="sub center">+ ${S.learned} new word${S.learned === 1 ? '' : 's'} learned</p>
      <p class="note center">Second round: go through these ${S.learned} words again from ${at} (this evening is perfect). It'll be waiting on the Today screen.</p>` : '';
    frame(`<div class="done">
      <p class="kicker center">Session finished</p>
      <h2 class="center">${pct >= 80 ? 'Świetnie!' : pct >= 50 ? 'Dobra robota!' : 'Ćwiczenie czyni mistrza.'}</h2>
      ${S.answered ? `<p class="center big-num">${S.right}<span>/${S.answered}</span></p>
      <p class="sub center">answers right</p>` : ''}
      ${learned}
      ${missed.length ? `<h4>To look at again</h4><ul class="list">${missed.map(w => w.kind === 'grammar' ? `<li><a href="#grammar" data-close><span class="l" lang="pl">${esc(w.gram.before + w.gram.answers[0] + w.gram.after)}</span><span class="g">${esc(w.lemma)}</span></a></li>` : `<li><a href="#w-${w.id}" data-close><span class="l" lang="pl">${esc(w.lemma)}</span><span class="g">${esc(X.gloss(w))}</span></a></li>`).join('')}</ul>` : ''}
      ${S.history.length ? `<details class="histbox"><summary>All your answers (${S.history.length})</summary>${historyList()}</details>` : ''}
      <button class="btn primary big" id="fin">Done</button></div>`);
    $('#fin').addEventListener('click', close);
    $('#study').querySelectorAll('.histbox [data-say]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); App.speech.say(b.dataset.say); }));
    $('#study').querySelectorAll('[data-close]').forEach(a => a.addEventListener('click', close));
    S.queue = [];
  }

  document.addEventListener('keydown', e => {
    if (!S || $('#study').hidden) return;
    if (e.key === 'Escape') { if ($('#histView')) { closeHistory(); return; } $('#sClose')?.click(); return; }
    if (e.key === 'Enter' && $('#cont') && !['ans', 'cont'].includes(document.activeElement?.id)) { e.preventDefault(); $('#cont').click(); return; }
    if (S.current?.keys && !S.current.locked) S.current.keys(e);
  });

  App.study = { start, close };
})(self.App = self.App || {});
