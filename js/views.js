/* views.js — the screens: Today, Add, Words, Word detail, More (settings/backup/bulk add).
   Each view is a function that fills #view. */
(function (App) {
  const { esc, cap, uid } = App.util;
  const G = App.grammar, S = App.srs;
  const $ = (sel, root = document) => root.querySelector(sel);
  const view = () => $('#view');
  const PL_LETTERS = ['ą', 'ć', 'ę', 'ł', 'ń', 'ó', 'ś', 'ź', 'ż'];

  const speakBtn = text => `<button class="icon speak" data-say="${esc(text)}" aria-label="Listen"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"/></svg></button>`;
  const letters = target => `<div class="letters" data-target="${target}">${PL_LETTERS.map(l => `<button type="button" class="key" data-letter="${l}">${l}</button>`).join('')}</div>`;
  const pill = w => `<span class="pill lv${w.srs.level}" title="Mastery">${w.srs.introduced ? S.mastery(w.srs) + '%' : 'new'}</span>`;
  const meta = w => [w.pos, G.genderName(w.gender), G.aspectCode(w) ? G.aspectName(G.aspectCode(w)) : ''].filter(Boolean).map(esc).join(' · ');

  /* ---------- TODAY ---------- */
  const DAYNAME = () => new Date().toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' });
  const checkIcon = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>';

  /* weak spots: the kinds of exercise you get wrong most (cases, tenses, aspect, grammar lessons) */
  function weakHtml() {
    const top = App.weak ? App.weak.top(3) : [];
    if (!top.length) return '';
    return `<section class="card weak">
        <div><b>Weak spots</b>
        <p class="sub">What you've been getting wrong lately. Practise the ones you missed plus a few fresh ones of the same kind. Doesn't change your schedule.</p></div>
        <ul class="weaklist">${top.map(t => `<li><span><b>${esc(t.label)}</b><small>${esc(t.sub || '')} · ${t.count} to fix</small></span><button class="btn tiny" data-weak="${esc(t.key)}">Practise</button></li>`).join('')}</ul>
      </section>`;
  }

  function today() {
    const all = App.state.words, words = all.filter(w => !w.kind), st = App.state.settings;
    const studyable = all.filter(w => !w.pending && w.meanings.length);
    const { due, fresh } = S.todayQueue(studyable, st);
    const mastered = words.filter(w => w.srs.level >= S.MAX_LEVEL).length;
    const learning = words.filter(w => w.srs.introduced && w.srs.level < S.MAX_LEVEL).length;
    const pending = words.filter(w => w.pending).length;
    const grammar = all.filter(w => w.kind).length;
    const tags = [...new Set(words.flatMap(w => w.tags))];
    const total = due.length + fresh.length;
    const day0 = App.util.startOfDay(), D = App.util.DAY;
    const tomorrow = studyable.filter(w => w.srs.introduced && w.srs.due >= day0 + D && w.srs.due < day0 + 2 * D).length;
    const week = studyable.filter(w => w.srs.introduced && w.srs.due >= day0 + D && w.srs.due < day0 + 8 * D).length;
    const now = Date.now(), GAP = App.repeatGap;
    const repeat = studyable.filter(w => w.srs.introducedAt && !w.srs.repeatDone && now - w.srs.introducedAt < 3 * D);
    const repeatReady = repeat.filter(w => now - w.srs.introducedAt >= GAP);
    const readyAt = repeat.length && !repeatReady.length ? new Date(Math.min(...repeat.map(w => w.srs.introducedAt)) + GAP).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
    const log = App.log.summary(), goal = st.dailyGoal || 20, pct = Math.min(100, Math.round(log.today / goal * 100));

    if (!all.length) {
      view().innerHTML = `
        <section class="hero welcome">
          <p class="kicker">${DAYNAME()}</p>
          <h2>Witaj! Let's build your Polish, one day at a time.</h2>
          <p>Słówka gives you a few new words every day and brings each one back just before you'd forget it.</p>
          <ol class="how">
            <li><b>Pick a word pack</b> (everyday B1, B2, work, your tutor lessons) or add words you meet in Krok po kroku and on the street.</li>
            <li><b>Practise about 15 minutes a day.</b> New words arrive ${st.newPerDay} at a time, so it never piles up.</li>
            <li><b>Add grammar</b> from your tutor lessons in the Grammar tab: it joins the same daily practice.</li>
          </ol>
          <a class="btn primary big" href="#packs">Choose a word pack</a>
          <a class="btn big" href="#add">Add my own word</a>
        </section>`;
      return;
    }

    view().innerHTML = `
      <section class="hero">
        <p class="kicker">${DAYNAME()}</p>
        ${total ? `
          <div class="count"><strong>${total}</strong><span>to practise today</span></div>
          <p class="sub">${due.length} review${due.length === 1 ? '' : 's'} · ${fresh.length} new · about ${Math.max(1, Math.round(total * 0.4))} min</p>
          <button class="btn primary big" id="start">Start</button>` : `
          <div class="done-today">${checkIcon}<div><h2>Wszystko zrobione!</h2>
          <p class="sub">Today's practice is done.${tomorrow ? ` Tomorrow: ${tomorrow} review${tomorrow === 1 ? '' : 's'}.` : ''}</p></div></div>
          ${words.some(w => w.srs.introduced) ? '<button class="btn big" id="extra">Practise a few more anyway</button>' : '<a class="btn big" href="#packs">Add more words</a>'}`}
        <div class="goalbar" title="Daily goal">
          <span>Today ${log.today}/${goal} answers${log.today >= goal ? ' · goal reached' : ''}</span>
          <div class="bar"><i style="width:${pct}%"></i></div>
        </div>
      </section>
      ${repeat.length ? `<section class="card repeat">
        <div><b>Second round</b>
        <p class="sub">${repeat.length} new word${repeat.length === 1 ? '' : 's'} from ${repeat.every(w => w.srs.introducedOn === day0) ? 'today' : 'your last session'}. Going through them again a few hours later makes them stick. It doesn't change your review schedule.${readyAt ? ` Best from ${readyAt}.` : ''}</p></div>
        <button class="btn ${readyAt ? '' : 'primary'} big" id="repeat">${readyAt ? 'Do it now anyway' : 'Start second round'}</button>
      </section>` : ''}
      ${weakHtml()}
      <section class="stats">
        <a href="#words"><strong>${words.length}</strong><span>words</span></a>
        <a href="#words"><strong>${learning}</strong><span>learning</span></a>
        <a href="#words"><strong>${mastered}</strong><span>mastered</span></a>
        <a href="#grammar"><strong>${grammar}</strong><span>grammar</span></a>
      </section>
      ${week ? `<p class="sub center">Coming up: ${tomorrow} tomorrow · ${week} in the next 7 days</p>` : ''}
      ${App.ai.enabled() && App.ai.waiting(words).length ? `<p class="note">${App.ai.waiting(words).length} word${App.ai.waiting(words).length > 1 ? 's' : ''} waiting for the AI helper. ${App.ai.automatic() ? (navigator.onLine ? 'Working on it in the background.' : 'They will be done when you are online.') : '<a href="#settings">Copy the request</a>'}</p>` : ''}
      ${pending ? `<p class="note">${pending} word${pending > 1 ? 's' : ''} saved offline will be filled in when you're back online.</p>` : ''}
      ${words.length ? `<details class="card practice"${st.openPractice ? ' open' : ''}>
        <summary><span><b>Extra practice</b><small>Pick a skill. Doesn't change your schedule.</small></span></summary>
        <label class="field"><span>Words</span>
          <select id="pTag"><option value="">All words</option>${tags.map(t => `<option>${esc(t)}</option>`).join('')}</select></label>
        <div class="skills">
          <button class="skill" data-practice="flash"><b>Flashcards</b><small>see it, recall it</small></button>
          <button class="skill" data-practice="cloze"><b>Sentences</b><small>fill in the gap</small></button>
          <button class="skill" data-practice="type"><b>Spelling</b><small>type the Polish</small></button>
          <button class="skill" data-practice="drill"><b>Forms</b><small>cases, persons, aspect</small></button>
          <button class="skill" data-practice="listen"><b>Listening</b><small>hear and write</small></button>
          <button class="skill" data-practice="speak"><b>Speaking</b><small>say it out loud</small></button>
          <button class="skill" data-practice="make"><b>Your sentences</b><small>write your own</small></button>
        </div>
      </details>` : ''}`;
    $('#start')?.addEventListener('click', () => App.study.start([...due, ...fresh], { graded: true }));
    view().querySelectorAll('[data-weak]').forEach(b => b.addEventListener('click', () => App.weak.practise(b.dataset.weak)));
    $('#repeat')?.addEventListener('click', () => App.study.start(App.util.shuffle(repeatReady.length ? repeatReady : repeat), { graded: false, repeat: true }));
    $('#extra')?.addEventListener('click', () => {
      const soon = studyable.filter(w => w.srs.introduced).sort((a, b) => a.srs.due - b.srs.due).slice(0, 10);
      App.study.start(soon, { graded: true });
    });
    $('.practice')?.addEventListener('toggle', e => { st.openPractice = e.target.open; App.store.saveSettings(st, { fromSync: true }); });
    view().querySelectorAll('[data-practice]').forEach(b => b.addEventListener('click', () => {
      const tag = $('#pTag').value;
      const list = words.filter(w => !w.pending && w.meanings.length && (!tag || w.tags.includes(tag)));
      App.study.start(App.util.shuffle(list.filter(w => b.dataset.practice !== 'make' || !w.kind)).slice(0, b.dataset.practice === 'make' ? 5 : st.sessionSize), { graded: false, type: b.dataset.practice });
    }));
  }

  /* streak shown in the header on every screen */
  function header() {
    const s = App.log.summary(), el = document.getElementById('streak');
    if (!el) return;
    el.hidden = !s.streak;
    el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 01-10 0c0-2.2 1.2-3.7 2.3-4.6.2 1.6 1 2.6 2 3 .3-3.1.1-5.8.7-8.4z"/></svg>${s.streak}`;
    el.title = `${s.streak}-day streak`;
  }

  /* ---------- ADD ---------- */
  let draft = null; // { result, entryIndex }

  function add(prefill) {
    const st = App.state.settings;
    view().innerHTML = `
      <section class="card">
        <h2>Add a word</h2>
        <form id="lookForm" class="lookup" autocomplete="off">
          <input id="q" name="q" lang="pl" placeholder="e.g. umieć" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(prefill || '')}">
          <button class="btn primary" type="submit">Look up</button>
        </form>
        ${letters('q')}
        <p class="sub">Type it however you saw it: “umiem” finds “umieć”, and missing Polish letters are fixed.</p>
      </section>
      <a class="card packlink" href="#packs"><b>Browse word packs</b><span>${App.packs.total} words and phrases: B1, B2, work (aviation) and my tutor lessons</span></a>
      <div id="result"></div>`;
    $('#lookForm').addEventListener('submit', e => { e.preventDefault(); lookup($('#q').value); });
    if (prefill) lookup(prefill); else setTimeout(() => $('#q').focus(), 50);
  }

  async function lookup(q) {
    q = q.trim(); if (!q) return;
    const box = $('#result');
    box.innerHTML = `<p class="loading">Looking up <b>${esc(q)}</b>…</p>`;
    let r;
    try { r = await App.wiktionary.lookup(q); }
    catch (e) {
      box.innerHTML = `<section class="card"><h3>${navigator.onLine ? 'Lookup failed' : 'You are offline'}</h3>
        <p>Save <b>${esc(q)}</b> now and the details will be filled in automatically when you're back online.</p>
        ${tagPicker()}
        <button class="btn primary" id="savePending">Save for later</button></section>`;
      bindTags(box);
      $('#savePending').addEventListener('click', async () => {
        await App.store.put(newWord({ lemma: q, pending: true, tags: chosenTags(box) }));
        App.toast('Saved. It will be filled in when online.'); await App.reload(); add();
      });
      return;
    }
    if (!r.entries.length) {
      box.innerHTML = `<section class="card"><h3>Not found on Wiktionary</h3>
        ${r.suggestions.length ? `<p>Did you mean:</p><div class="row wrap">${r.suggestions.map(s => `<button class="btn" data-sug="${esc(s)}">${esc(s)}</button>`).join('')}</div>` : ''}
        <p class="sub">Or add it yourself:</p>
        <div class="row wrap">${App.ai.enabled() ? `<button class="btn primary" id="aiSave">Save and let AI fill it in</button>` : ''}
        <button class="btn" id="manual">Add “${esc(q)}” manually</button></div>
        ${App.ai.enabled() ? `<p class="sub">${App.ai.automatic() ? 'The AI fills in the meaning and sentences now if online, or later when it can.' : 'It will be in the copy &amp; paste request under More → AI helper.'} Until then, the word isn't studied.</p>` : ''}</section>`;
      box.querySelectorAll('[data-sug]').forEach(b => b.addEventListener('click', () => { $('#q').value = b.dataset.sug; lookup(b.dataset.sug); }));
      $('#manual').addEventListener('click', () => edit(newWord({ lemma: q, source: 'manual' }), true));
      $('#aiSave')?.addEventListener('click', async () => {
        await App.store.put(newWord({ lemma: q, source: 'ai', tags: lastTags || [] }));
        await App.reload(); App.toast(`Saved “${q}”. The AI will fill it in.`); App.aiKick(); add();
      });
      return;
    }
    draft = { result: r, entryIndex: 0 };
    renderDraft();
  }

  function renderDraft() {
    const { result: r, entryIndex } = draft;
    const e = r.entries[entryIndex];
    const exists = App.state.words.find(w => w.lemma === e.lemma && w.pos === e.pos);
    const tmp = { ...e, srs: S.fresh() };
    const kf = G.keyForms(tmp), p = G.partners(tmp);
    const notes = [];
    if (r.correctedFrom) notes.push(`Corrected “${esc(r.correctedFrom)}” → <b>${esc(e.lemma)}</b>`);
    if (r.redirectedFrom) notes.push(`<b>${esc(r.redirectedFrom.word)}</b> is ${r.redirectedFrom.desc === 'a form' ? 'a form' : 'the ' + esc(r.redirectedFrom.desc)} of <b>${esc(e.lemma)}</b>. Saving the base word lets you practise all its forms.`);
    $('#result').innerHTML = `
      <section class="card wordcard">
        ${notes.map(n => `<p class="note">${n}</p>`).join('')}
        ${r.entries.length > 1 ? `<div class="row wrap seg">${r.entries.map((x, i) => `<button class="chip ${i === entryIndex ? 'on' : ''}" data-entry="${i}">${esc(x.pos)}${r.entries.filter((y, j) => j < i && y.pos === x.pos).length ? ' ' + (r.entries.filter((y, j) => j < i && y.pos === x.pos).length + 1) : ''}</button>`).join('')}</div>` : ''}
        <div class="head"><h2 lang="pl">${esc(e.lemma)}</h2>${speakBtn(e.lemma)}</div>
        <p class="meta">${meta(tmp)}</p>
        ${p.words.length ? `<p class="meta">${p.label}: <b lang="pl">${esc(p.words.join(', '))}</b></p>` : (G.isVerb(tmp) && e.aspect === 'impf' ? '<p class="meta">No perfective partner listed.</p>' : '')}
        <fieldset class="meanings"><legend>Meanings to keep</legend>
          ${e.meanings.map((m, i) => `<label class="check"><input type="checkbox" value="${i}" ${i < 3 ? 'checked' : ''}><span>${esc(m)}</span></label>`).join('')}
          <label class="field"><span>Your own meaning (optional, shown first)</span><input id="own" placeholder="e.g. to know how to"></label>
        </fieldset>
        ${kf.length ? `<dl class="forms">${kf.map(([k, v]) => `<dt>${esc(k)}</dt><dd lang="pl">${esc(v)}</dd>`).join('')}</dl>` : ''}
        <label class="field"><span>Sentence where you saw it (optional, used for fill-in practice)</span>
          <textarea id="sent" lang="pl" rows="2" placeholder="Umiem mówić po polsku."></textarea></label>
        <label class="field"><span>Its translation (optional)</span><input id="sentEn" placeholder="I can speak Polish."></label>
        ${tagPicker()}
        ${exists ? `<p class="warn">“${esc(e.lemma)}” is already in your words. <a href="#w-${exists.id}">Open it</a></p>` : ''}
        <button class="btn primary big" id="save">${exists ? 'Add again anyway' : 'Save word'}</button>
        <p class="credit">From Wiktionary, CC BY-SA 4.0</p>
      </section>`;
    const box = $('#result');
    bindTags(box);
    box.querySelectorAll('[data-entry]').forEach(b => b.addEventListener('click', () => { draft.entryIndex = +b.dataset.entry; renderDraft(); }));
    $('#save').addEventListener('click', async () => {
      const chosen = [...box.querySelectorAll('.meanings input[type=checkbox]:checked')].map(c => e.meanings[+c.value]);
      const own = $('#own').value.trim();
      const w = newWord({
        lemma: e.lemma, pos: e.pos, gender: e.gender, aspect: e.aspect, related: e.related, forms: e.forms,
        examples: e.examples, meanings: own ? [own, ...chosen] : (chosen.length ? chosen : e.meanings.slice(0, 1)),
        allMeanings: e.meanings, tags: chosenTags(box), source: 'wiktionary',
        sentence: $('#sent').value.trim() ? { pl: $('#sent').value.trim(), en: $('#sentEn').value.trim() } : null
      });
      await App.store.put(w);
      rememberTags(w.tags);
      await App.reload();
      App.toast(`Saved “${w.lemma}”`);
      App.aiKick();
      add();
    });
  }

  function newWord(o) {
    return Object.assign({ id: uid(), created: Date.now(), lemma: '', pos: '', gender: '', aspect: '', related: {}, forms: {}, examples: [], meanings: [], tags: [], srs: S.fresh() }, o);
  }

  /* ---- tags ---- */
  let lastTags = null;
  function tagPicker(selected) {
    const known = App.state.settings.tagsKnown || [];
    const sel = selected || lastTags || [];
    const all = [...new Set([...known, ...sel])];
    return `<div class="field tags"><span>Tags</span><div class="row wrap">
      ${all.map(t => `<button type="button" class="chip ${sel.includes(t) ? 'on' : ''}" data-tag="${esc(t)}">${esc(t)}</button>`).join('')}
      <input class="newtag" placeholder="+ tag, e.g. Lekcja 4"></div></div>`;
  }
  function bindTags(root) {
    root.querySelectorAll('.tags [data-tag]').forEach(b => b.addEventListener('click', () => b.classList.toggle('on')));
    const inp = root.querySelector('.newtag');
    inp?.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || !inp.value.trim()) return;
      e.preventDefault();
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip on'; b.dataset.tag = inp.value.trim(); b.textContent = inp.value.trim();
      b.addEventListener('click', () => b.classList.toggle('on'));
      inp.before(b); inp.value = '';
    });
  }
  function chosenTags(root) {
    const t = [...root.querySelectorAll('.tags .chip.on')].map(b => b.dataset.tag);
    const typed = root.querySelector('.newtag')?.value.trim();
    if (typed) t.push(typed);
    lastTags = t;
    return [...new Set(t)];
  }
  function rememberTags(tags) {
    const st = App.state.settings;
    st.tagsKnown = [...new Set([...(st.tagsKnown || []), ...tags])];
    App.store.saveSettings(st);
  }

  /* ---------- WORDS ---------- */
  let wordsFilter = { q: '', tag: '', sort: 'recent' };
  function words() {
    const all = App.state.words.filter(w => !w.kind);
    const tags = [...new Set(all.flatMap(w => w.tags))].sort();
    view().innerHTML = `
      <section class="card">
        <div class="head"><h2>Your words</h2><span class="pill">${all.length}</span></div>
        <div class="searchrow"><input id="wq" type="search" placeholder="Search…" value="${esc(wordsFilter.q)}" lang="pl">
          <select id="ws" aria-label="Sort"><option value="recent">Newest</option><option value="az">A–Z</option><option value="weak">Weakest</option></select></div>
        <div class="row filters scrollx">
          <button class="chip ${!wordsFilter.tag ? 'on' : ''}" data-ft="">All</button>
          ${tags.map(t => `<button class="chip ${wordsFilter.tag === t ? 'on' : ''}" data-ft="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>
      </section>
      <ul class="list" id="wl"></ul>`;
    $('#ws').value = wordsFilter.sort;
    const draw = () => {
      const q = App.check.fold(wordsFilter.q);
      let list = all.filter(w => (!wordsFilter.tag || w.tags.includes(wordsFilter.tag)) &&
        (!q || App.check.fold(w.lemma).includes(q) || App.check.fold(w.meanings.join(' ')).includes(q)));
      list = list.sort(wordsFilter.sort === 'az' ? (a, b) => a.lemma.localeCompare(b.lemma, 'pl')
        : wordsFilter.sort === 'weak' ? (a, b) => a.srs.level - b.srs.level : (a, b) => b.created - a.created);
      $('#wl').innerHTML = list.length ? list.map(w => `<li><a href="#w-${w.id}">
        <span class="l" lang="pl">${esc(w.lemma)}${w.pending ? ' <em>(offline, pending)</em>' : (!w.meanings.length ? ' <em>(waiting for meaning)</em>' : '')}</span>
        <span class="g">${esc(App.exercises.gloss(w))}</span>${pill(w)}</a></li>`).join('')
        : `<li class="empty">${all.length ? 'No matches.' : 'No words yet. <a href="#add">Add one</a>.'}</li>`;
    };
    draw();
    $('#wq').addEventListener('input', e => { wordsFilter.q = e.target.value; draw(); });
    $('#ws').addEventListener('change', e => { wordsFilter.sort = e.target.value; draw(); });
    view().querySelectorAll('[data-ft]').forEach(b => b.addEventListener('click', () => { wordsFilter.tag = b.dataset.ft; words(); }));
  }

  /* ---------- WORD DETAIL ---------- */
  function wordDetail(id) {
    const w = App.state.words.find(x => x.id === id);
    if (w && w.kind === 'grammar') { location.hash = '#grammar'; return; }
    if (!w) { view().innerHTML = '<p class="card">Word not found. <a href="#words">Back to words</a></p>'; return; }
    const p = G.partners(w), kf = G.keyForms(w), tbl = G.tables(w);
    const due = w.srs.introduced ? new Date(w.srs.due).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';
    view().innerHTML = `
      <section class="card wordcard">
        <a class="back" href="#words">← Words</a>
        <div class="head"><h2 lang="pl">${esc(w.lemma)}</h2>${speakBtn(w.lemma)}${pill(w)}</div>
        <p class="meta">${meta(w)}</p>
        <ol class="defs">${w.meanings.map(m => `<li>${esc(m)}</li>`).join('')}</ol>
        ${w.meaningsSource === 'ai' ? '<p class="sub"><span class="badge">AI</span> meanings written by AI; check them if something looks odd.</p>' : ''}
        ${w.aiTip ? `<p class="tip"><b>Tip</b> ${esc(w.aiTip)} <span class="badge">AI</span></p>` : ''}
        ${w.sentence ? `<blockquote lang="pl">${App.wordInfo.html(w.sentence.pl)} ${speakBtn(w.sentence.pl)}${w.sentence.en ? `<small>${esc(w.sentence.en)}</small>` : ''}</blockquote>` : ''}
        ${w.tags.length ? `<p class="row wrap">${w.tags.map(t => `<span class="chip on small">${esc(t)}</span>`).join('')}</p>` : ''}
        <p class="sub">${w.srs.introduced ? `Next review: ${due} · seen ${w.srs.seen}× · ${w.srs.right} right` : 'Not studied yet'}</p>
        <div class="row two actions"><button class="btn primary" id="practise1">Practise</button><button class="btn" id="edit">Edit</button></div>
        <details class="more" ${App.state.settings.openMore ? 'open' : ''}>
          <summary><span><b>More info</b><small>${G.isVerb(w) ? 'aspect partner, conjugation, examples' : G.isNoun(w) ? 'gender, cases, examples' : G.isAdj(w) ? 'forms, examples' : 'examples, source'}</small></span></summary>
          ${G.isVerb(w) ? `<div class="aspect"><h4>Aspect</h4>
            <p><b>${esc(w.lemma)}</b> is ${esc(G.aspectName(G.aspectCode(w)) || 'not marked')}.</p>
            ${p.words.length ? `<p>${p.label} partner: ${p.words.map(x => `<b lang="pl">${esc(x)}</b> <button class="btn tiny" data-addword="${esc(x)}">${App.state.words.some(y => y.lemma === x) ? 'in your words' : '+ add'}</button>`).join(' ')}</p>
            <p class="sub">${G.aspectCode(w) === 'impf' ? 'Imperfective = ongoing, repeated or general actions (no real future form: <i>będę ' + esc(w.lemma) + '</i>).' : 'Perfective = one completed action or result; its "present" forms mean the future.'}</p>` : (G.aspectCode(w) === 'impf' ? '<p class="sub">No perfective partner is listed on Wiktionary.</p>' : '')}</div>` : ''}
          ${kf.length ? `<h4>Key forms</h4><dl class="forms">${kf.map(([k, v]) => `<dt>${esc(k)}</dt><dd lang="pl">${esc(v)}</dd>`).join('')}</dl>` : ''}
          ${tbl.map(t => `<h4>${esc(t.title)}</h4><div class="scroll"><table class="tbl">
            ${t.head.some(Boolean) ? `<thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}
            <tbody>${t.rows.map(r => `<tr><th>${esc(r[0])}</th>${r.slice(1).map(c => `<td lang="pl">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}
          ${w.formsSource === 'ai' ? '<p class="sub"><span class="badge">AI</span> These forms were written by AI because Wiktionary had none.</p>' : ''}
          ${w.examples.length ? `<h4>Examples</h4><ul class="ex">${w.examples.map(x => `<li lang="pl">${App.wordInfo.html(x.pl)} ${x.src === 'ai' ? '<span class="badge">AI</span>' : ''} ${speakBtn(x.pl)}<small>${esc(x.en)}</small></li>`).join('')}</ul>` : ''}
          ${App.ai.automatic() ? '<button class="btn tiny" id="aiMore">+ 3 new AI sentences</button>' : ''}
          ${w.allMeanings && w.allMeanings.length > w.meanings.length ? `<h4>All dictionary meanings</h4><ol class="defs small">${w.allMeanings.map(m => `<li>${esc(m)}</li>`).join('')}</ol>` : ''}
          ${w.source === 'wiktionary' || w.wikt ? `<p class="credit">Source: <a href="https://en.wiktionary.org/wiki/${encodeURIComponent(w.lemma)}#Polish" target="_blank" rel="noopener">Wiktionary</a>, CC BY-SA 4.0</p>` : ''}
        </details>
        <div class="row wrap quiet">
          <button class="link" id="refetch">Refresh from Wiktionary</button>
          <button class="link danger" id="del">Delete word</button>
        </div>
      </section>`;
    $('#edit').addEventListener('click', () => edit(w));
    $('#aiMore')?.addEventListener('click', async e => {
      e.target.disabled = true; e.target.textContent = 'Writing sentences…';
      try { const n = await App.ai.moreSentences(w, 3); App.toast(n ? `Added ${n} new item${n === 1 ? '' : 's'}` : 'No usable sentences this time'); }
      catch (err) { App.toast(err.message === 'offline' ? 'You are offline' : err.message); }
      wordDetail(id);
    });
    $('#practise1').addEventListener('click', () => App.study.start([w], { graded: false }));
    $('#refetch').addEventListener('click', () => App.enrich(w, true).then(() => wordDetail(id)));
    $('#del').addEventListener('click', () => App.confirm(`Delete “${w.lemma}”?`, async () => { await App.store.remove(w.id); await App.reload(); location.hash = '#words'; }));
    view().querySelectorAll('[data-addword]').forEach(b => b.addEventListener('click', () => { location.hash = '#add'; setTimeout(() => add(b.dataset.addword), 0); }));
    $('.more').addEventListener('toggle', e => { App.state.settings.openMore = e.target.open; App.store.saveSettings(App.state.settings); });
  }

  /* ---------- EDIT ---------- */
  function edit(w, isNew) {
    view().innerHTML = `
      <section class="card">
        <h2>${isNew ? 'Add manually' : 'Edit'} <span lang="pl">${esc(w.lemma)}</span></h2>
        <label class="field"><span>Polish word</span><input id="eL" lang="pl" value="${esc(w.lemma)}" autocapitalize="off"></label>
        ${letters('eL')}
        <label class="field"><span>Part of speech</span><select id="eP">
          ${['', 'Noun', 'Verb', 'Adjective', 'Adverb', 'Phrase', 'Pronoun', 'Preposition', 'Conjunction', 'Numeral', 'Other'].map(p => `<option ${w.pos === p ? 'selected' : ''}>${p}</option>`).join('')}</select></label>
        <label class="field"><span>Meanings, one per line (first one is used in practice)</span><textarea id="eM" rows="4">${esc(w.meanings.join('\n'))}</textarea></label>
        <label class="field"><span>Sentence where you saw it</span><textarea id="eS" lang="pl" rows="2">${esc(w.sentence?.pl || '')}</textarea></label>
        <label class="field"><span>Its translation</span><input id="eT" value="${esc(w.sentence?.en || '')}"></label>
        <label class="field"><span>Note</span><textarea id="eN" rows="2">${esc(w.note || '')}</textarea></label>
        ${tagPicker(w.tags)}
        <div class="row"><button class="btn primary" id="eSave">Save</button><a class="btn" href="${isNew ? '#add' : '#w-' + w.id}">Cancel</a></div>
      </section>`;
    const root = view();
    bindTags(root);
    $('#eSave').addEventListener('click', async () => {
      w.lemma = $('#eL').value.trim() || w.lemma;
      w.pos = $('#eP').value;
      w.meanings = $('#eM').value.split('\n').map(s => s.trim()).filter(Boolean);
      w.sentence = $('#eS').value.trim() ? { pl: $('#eS').value.trim(), en: $('#eT').value.trim() } : null;
      w.note = $('#eN').value.trim();
      w.tags = chosenTags(root);
      if (!w.meanings.length) { App.toast('Add at least one meaning'); return; }
      await App.store.put(w); rememberTags(w.tags); await App.reload();
      location.hash = '#w-' + w.id;
    });
  }

  /* ---------- MORE: settings, bulk add, backup ---------- */
  /* ---------- MORE: grouped, collapsible sections with a one-line status each ---------- */
  const openSects = new Set(['study']);
  const unwrap = html => html.replace(/^\s*<section class="card" id="(\w+)">\s*<h2>[\s\S]*?<\/h2>/, '<div id="$1">').replace(/<\/section>\s*$/, '</div>');
  function sect(id, title, status, inner) {
    return `<details class="card sect" data-sect="${id}" ${openSects.has(id) ? 'open' : ''}>
      <summary><span class="t">${title}</span><span class="st">${status}</span></summary>${inner}</details>`;
  }
  function more() {
    const st = App.state.settings, sc = App.sync.cfg(), ai = App.ai.cfg();
    const syncStatus = !App.sync.enabled() ? 'Off' : sc.lastError ? '⚠ problem' : 'On';
    const aiStatus = ai.provider === 'none' || !ai.provider ? 'Off' : ((App.ai.PRESETS[ai.preset] || {}).label || 'On').split(' (')[0];
    view().innerHTML = `
      <h2 class="pagetitle">More</h2>
      ${sect('study', 'Study settings', `${st.newPerDay} new words/day`, `
        <label class="field"><span>New words per day: <b id="npdv">${st.newPerDay}</b></span>
          <input type="range" id="npd" min="0" max="40" step="1" value="${st.newPerDay}"></label>
        <label class="field"><span>New grammar sentences per day: <b id="ngdv">${st.newGrammarPerDay ?? 5}</b></span>
          <input type="range" id="ngd" min="0" max="20" step="1" value="${st.newGrammarPerDay ?? 5}"></label>
        <label class="field"><span>Daily goal: <b id="goalv">${st.dailyGoal || 20}</b> answers</span>
          <input type="range" id="goal" min="5" max="100" step="5" value="${st.dailyGoal || 20}"></label>
        <label class="check"><input type="checkbox" id="cw" ${st.clozeWord === 'show' ? 'checked' : ''}><span>Show the dictionary word under fill-in sentences straight away. Off (recommended) = you see the English, and <b>Hint</b> shows the word.</span></label>
        <label class="check"><input type="checkbox" id="mk" ${st.makeSentences !== false ? 'checked' : ''}><span>Ask me to write my own sentence once for each new word (and now and then in reviews).</span></label>
        <label class="check"><input type="checkbox" id="alm" ${st.almostCounts ? 'checked' : ''}><span>Missing Polish letters (umiec → umieć) still move the word up a level. Off = it stays at the same level.</span></label>
        <label class="field"><span>Voice</span><select id="voice"><option value="">Automatic (first Polish voice)</option><option value="system" ${st.voice === 'system' ? 'selected' : ''}>System default</option>${App.speech.voices().map(v => `<option value="${esc(v.voiceURI)}" ${st.voice === v.voiceURI ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>
        <div class="row wrap"><button class="btn tiny" id="vTest" type="button">Test voice</button><span class="sub">${App.speech.voices().length ? '' : 'No Polish voice found yet. Close and reopen the app.'}</span></div>
        <label class="check"><input type="checkbox" id="spa" ${st.speakAnswers !== false ? 'checked' : ''}><span>Play the Polish word or sentence after each answer</span></label>
        <label class="check"><input type="checkbox" id="asp" ${st.autoSpeak ? 'checked' : ''}><span>Also play each new word when it first appears</span></label>
        <label class="check"><input type="checkbox" id="lis" ${st.listening !== false ? 'checked' : ''}><span>Listening exercises (hear a sentence, write the missing word)</span></label>
        <label class="check"><input type="checkbox" id="spk" ${st.speaking !== false ? 'checked' : ''}><span>Speaking exercises (say a sentence aloud, then compare)</span></label>`)}
      ${sect('sync', 'Sync phone &amp; iPad', syncStatus, unwrap(App.sync.card()))}
      ${sect('ai', 'AI helper', esc(aiStatus), unwrap(aiCard()))}
      ${sect('bulk', 'Add many words', 'paste a list', `
        <p class="sub">Best on a computer. One word per line. Optional meaning after “=”, e.g. <i>umieć = to know how to</i>.</p>
        <textarea id="bulk" rows="6" lang="pl" placeholder="umieć&#10;sklep&#10;ulica = street"></textarea>
        ${tagPicker()}
        <button class="btn primary" id="bulkGo">Look up and add</button>
        <div id="bulkLog" class="log"></div>`)}
      ${sect('backup', 'Backup', 'export / import', `
        <p class="sub">Save a copy of all your words and progress as a file (keep it in iCloud Drive or email it to yourself). Importing merges with what's here.</p>
        <div class="row wrap"><button class="btn" id="exp">Export backup</button>
          <label class="btn">Import backup<input type="file" id="imp" accept=".json,application/json" hidden></label></div>`)}
      ${sect('install', 'Install on your phone', '', `
        <p><b>iPhone / iPad:</b> open this page in Safari → Share → <i>Add to Home Screen</i>.<br><b>Android:</b> Chrome menu ⋮ → <i>Install app</i>.</p>
        <p class="sub">After that it opens like an app and works offline. Looking up new words needs internet; offline words are saved and filled in later.</p>`)}
      ${sect('about', 'About', 'v' + App.VERSION, `
        <p class="sub">Słówka v${App.VERSION}. Word data from <a href="https://en.wiktionary.org" target="_blank" rel="noopener">Wiktionary</a> (CC BY-SA 4.0). No account, no tracking; everything stays on your device unless you switch on sync.</p>
        <button class="btn danger" id="wipe">Delete all words</button>`)}`;
    view().querySelectorAll('.sect').forEach(d => d.addEventListener('toggle', () => { d.open ? openSects.add(d.dataset.sect) : openSects.delete(d.dataset.sect); }));
    const save = () => App.store.saveSettings(st);
    $('#npd').addEventListener('input', e => { st.newPerDay = +e.target.value; $('#npdv').textContent = st.newPerDay; save(); });
    $('#ngd').addEventListener('input', e => { st.newGrammarPerDay = +e.target.value; $('#ngdv').textContent = st.newGrammarPerDay; save(); });
    $('#cw').addEventListener('change', e => { st.clozeWord = e.target.checked ? 'show' : 'hint'; save(); });
    $('#mk').addEventListener('change', e => { st.makeSentences = e.target.checked; save(); });
    $('#alm').addEventListener('change', e => { st.almostCounts = e.target.checked; save(); });
    $('#voice').addEventListener('change', e => { st.voice = e.target.value; save(); App.speech.resetBroken(); App.speech.say('Dzień dobry, jak się masz?'); });
    $('#vTest').addEventListener('click', () => { App.speech.resetBroken(); App.speech.say('Dzień dobry, jak się masz?'); });
    $('#spa').addEventListener('change', e => { st.speakAnswers = e.target.checked; save(); });
    $('#asp').addEventListener('change', e => { st.autoSpeak = e.target.checked; save(); });
    $('#lis').addEventListener('change', e => { st.listening = e.target.checked; save(); });
    $('#spk').addEventListener('change', e => { st.speaking = e.target.checked; save(); });
    $('#goal').addEventListener('input', e => { st.dailyGoal = +e.target.value; $('#goalv').textContent = st.dailyGoal; save(); });
    bindAi();
    App.sync.bindCard();
    bindTags(view());
    $('#bulkGo').addEventListener('click', bulkAdd);
    $('#exp').addEventListener('click', async () => {
      const blob = new Blob([await App.store.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'slowka-backup-' + new Date().toLocaleDateString('sv-SE') + '.json';
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });
    $('#imp').addEventListener('change', async e => {
      const file = e.target.files[0]; if (!file) return;
      try { const n = await App.store.importJSON(await file.text()); await App.reload(); App.toast(`Imported ${n} word${n === 1 ? '' : 's'}`); }
      catch (err) { App.toast(err.message); }
    });
    $('#wipe').addEventListener('click', () => App.confirm('Delete ALL words? Export a backup first if unsure.', async () => { await App.store.clear(); await App.reload(); App.toast('All words deleted'); }));
  }

  /* ---------- WORD PACKS ---------- */
  let packLevel = 'B1';
  const LEVELS = { B1: 'B1 everyday', B2: 'B2 next step', Work: 'Work: aviation', Tutor: 'From my tutor' };
  const levelTag = p => p.level === 'Work' ? 'Work' : p.level === 'Tutor' ? 'Tutor' : p.level + ' pack';
  function packs() {
    const have = new Set(App.state.words.map(w => w.lemma));
    const shown = App.packs.list.filter(p => p.level === packLevel);
    view().innerHTML = `
      <section class="card">
        <a class="back" href="#add">← Add</a>
        <h2>Word packs</h2>
        <p class="sub">${App.packs.total} words and phrases beyond A1/A2, each with a natural example sentence. Add a whole theme or tick the words you want. Wiktionary fills in forms and aspect partners when you're online.</p>
        <div class="row seg scrollx">${Object.entries(LEVELS).map(([k, l]) => {
          const n = App.packs.list.filter(p => p.level === k).reduce((a, p) => a + p.items.length, 0);
          return `<button class="chip ${k === packLevel ? 'on' : ''}" data-level="${k}">${esc(l)} · ${n}</button>`;
        }).join('')}</div>
        ${packLevel === 'Tutor' ? '<p class="sub">Words from my tutor lessons: składać, the doctor, police &amp; theft, travel, flat-hunting, the 9/11 text and the base. Grammar from those lessons is in the <a href="#grammar">Grammar</a> tab.</p>' : ''}
        ${packLevel === 'Work' ? '<p class="sub">Technical terms for military aviation engineering (ITWL). Check unit-specific usage with colleagues; you can edit any card.</p>' : ''}
      </section>
      ${shown.map(p => {
        const left = p.items.filter(i => !have.has(i[0])).length;
        return `<section class="card pack" data-pack="${p.id}">
          <div class="head"><h3>${esc(p.title)}</h3><span class="pill ${left ? '' : 'lv5'}">${p.items.length - left}/${p.items.length}</span></div>
          <p class="sub">${esc(p.desc)}</p>
          <div class="meter"><i style="width:${Math.round((p.items.length - left) / p.items.length * 100)}%"></i></div>
          <button class="btn ${left ? 'primary' : ''}" data-addpack="${p.id}" ${left ? '' : 'disabled'}>${left ? `Add ${left} word${left === 1 ? '' : 's'}` : '✓ All added'}</button>
          <details><summary>Choose words</summary>
            <ul class="picks">${p.items.map((it, i) => `<li><label class="check"><input type="checkbox" value="${i}" ${have.has(it[0]) ? 'checked disabled' : 'checked'}>
              <span><b lang="pl">${esc(it[0])}</b> ${speakBtn(it[0])}: ${esc(it[2])}<small lang="pl">${esc(it[3])} ${speakBtn(it[3])}</small></span></label></li>`).join('')}</ul>
            ${left ? `<button class="btn primary" data-addpack="${p.id}">Add ticked words</button>` : ''}
          </details>
        </section>`;
      }).join('')}`;
    view().querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => { packLevel = b.dataset.level; packs(); }));
    view().querySelectorAll('[data-addpack]').forEach(b => b.addEventListener('click', async () => {
      const p = App.packs.list.find(x => x.id === b.dataset.addpack);
      const box = b.closest('.pack');
      const picked = [...box.querySelectorAll('.picks input:checked:not(:disabled)')].map(c => p.items[+c.value]);
      const list = (picked.length || box.querySelector('details').open ? picked : p.items).filter(it => !have.has(it[0]));
      if (!list.length) { App.toast('Nothing selected'); return; }
      await App.store.putMany(list.map(([lemma, pos, meaning, pl, en, hit, more], i) => newWord({
        lemma, pos, meanings: [meaning], examples: [{ pl, en, hit, src: 'pack' }, ...(more || []).map(([pl, en, hit]) => ({ pl, en, hit, src: 'pack' })), ...((App.extraSentences || {})[lemma] || []).map(([pl, en, hit]) => ({ pl, en, hit, src: 'pack' }))], tags: [p.title, levelTag(p)],
        source: 'pack', enrich: true, created: Date.now() + i
      })));
      rememberTags([p.title, levelTag(p)]);
      await App.reload();
      App.toast(`Added ${list.length} word${list.length === 1 ? '' : 's'}. New words come in ${App.state.settings.newPerDay} a day.`);
      packs();
      App.aiKick && App.aiKick();
    }));
  }

  /* ---------- AI helper settings (optional) ---------- */
  function aiCard() {
    const c = App.ai.cfg(), P = App.ai.PRESETS;
    const wait = App.ai.waiting(App.state.words).length;
    const api = c.provider === 'openai' || c.provider === 'anthropic';
    return `<section class="card" id="aiCard">
      <h2>AI helper <span class="sub">(optional)</span></h2>
      <p class="sub">Fills in what Wiktionary lacks: example sentences for fill-in practice, a short usage tip, and meanings for words Wiktionary doesn't know. Results are saved on your phone, so they keep working offline. If the AI isn't set up or can't be reached, nothing breaks: words wait in a queue.</p>
      <label class="field"><span>Provider</span><select id="aiPreset">
        <option value="none">Off</option>
        ${Object.entries(P).map(([k, v]) => `<option value="${k}" ${c.preset === k ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}
      </select></label>
      <div id="aiApi" ${api ? '' : 'hidden'}>
        <label class="field" id="aiBaseF" ${c.provider === 'openai' ? '' : 'hidden'}><span>API address</span><input id="aiBase" value="${esc(c.baseUrl)}" placeholder="https://api.example.com/v1" autocapitalize="off"></label>
        <label class="field"><span>Model</span><input id="aiModel" value="${esc(c.model)}" autocapitalize="off" spellcheck="false"></label>
        <label class="field"><span>API key (stays on this device, never in backups)</span><input id="aiKey" type="password" value="${esc(c.key)}" autocomplete="off" autocapitalize="off"></label>
        <p class="sub" id="aiHelp">${presetHelp(c.preset)}</p>
        <label class="check"><input type="checkbox" id="aiAuto" ${c.auto ? 'checked' : ''}><span>Automatically help new words when online</span></label>
        <div class="row wrap"><button class="btn" id="aiTest">Test connection</button><button class="btn" id="aiRun" ${wait ? '' : 'disabled'}>Help ${wait} waiting word${wait === 1 ? '' : 's'} now</button></div>
        <p class="sub" id="aiStatus">${App.ai.lastError() ? 'Last problem: ' + esc(App.ai.lastError()) : ''}</p>
      </div>
      <div id="aiManual" ${c.provider === 'manual' ? '' : 'hidden'}>
        <p class="sub">1. Copy the request. 2. Paste it into any AI chat (Claude, ChatGPT, Gemini…). 3. Copy the whole answer and paste it below.</p>
        <p><b>${wait}</b> word${wait === 1 ? '' : 's'} waiting for help.</p>
        <div class="row wrap"><button class="btn" id="aiCopy" ${wait ? '' : 'disabled'}>Copy request (up to 10 words)</button></div>
        <textarea id="aiPromptBox" rows="4" hidden readonly></textarea>
        <label class="field"><span>Paste the AI's answer</span><textarea id="aiPaste" rows="4" placeholder='{"words":[…]}'></textarea></label>
        <button class="btn primary" id="aiImport">Add to my words</button>
      </div>
      <div id="aiCommon" ${c.provider !== 'none' ? '' : 'hidden'}>
        <div class="row wrap">
          <label class="field half"><span>Your level</span><select id="aiLevel">${['A1–A2', 'A2–B1', 'B1', 'B1–B2', 'B2'].map(l => `<option ${c.level === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
          <label class="field half"><span>Sentences per word</span><select id="aiPer">${[2, 3, 4, 5].map(n => `<option ${+c.perWord === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        </div>
      </div>
    </section>`;
  }

  function presetHelp(k) {
    return {
      openrouter: 'Free: create an account at openrouter.ai → Keys → Create key, paste it here. The model “openrouter/free” costs nothing (daily limits apply). You can type any other model name from openrouter.ai/models.',
      anthropic: 'Needs a paid API key from console.anthropic.com (separate from a Claude subscription). Very good Polish.',
      custom: 'Any service with an OpenAI-style API. Enter its address (ending in /v1), a model name and your key. A local Ollama works on a computer: http://localhost:11434/v1, no key.'
    }[k] || '';
  }

  function saveAi(patch) {
    const st = App.state.settings;
    st.ai = Object.assign(App.ai.cfg(), patch);
    App.store.saveSettings(st);
  }

  function bindAi() {
    const r = $('#aiCard'); if (!r) return;
    $('#aiPreset').addEventListener('change', e => {
      const k = e.target.value, p = App.ai.PRESETS[k];
      const cur = App.ai.cfg();
      saveAi(p ? { preset: k, provider: p.provider, baseUrl: p.baseUrl || (k === 'custom' ? cur.baseUrl : ''), model: p.model || (k === 'custom' ? cur.model : ''), key: k === cur.preset ? cur.key : '' }
        : { preset: 'none', provider: 'none' });
      more(); setTimeout(() => $('#aiCard')?.scrollIntoView({ block: 'start' }), 0);
    });
    const text = (id, key) => $(id)?.addEventListener('change', e => saveAi({ [key]: e.target.value.trim() }));
    text('#aiBase', 'baseUrl'); text('#aiModel', 'model'); text('#aiKey', 'key');
    $('#aiLevel')?.addEventListener('change', e => saveAi({ level: e.target.value }));
    $('#aiPer')?.addEventListener('change', e => saveAi({ perWord: +e.target.value }));
    $('#aiAuto')?.addEventListener('change', e => saveAi({ auto: e.target.checked }));
    const status = m => { const el = $('#aiStatus'); if (el) el.textContent = m; };
    $('#aiTest')?.addEventListener('click', async () => {
      ['#aiBase', '#aiModel', '#aiKey'].forEach(id => $(id) && $(id).dispatchEvent(new Event('change')));
      status('Testing…');
      try { await App.ai.test(); status('Connected. The AI helper is ready.'); }
      catch (e) { status(e.message === 'offline' ? 'You are offline.' : e.message); }
    });
    $('#aiRun')?.addEventListener('click', async e => {
      e.target.disabled = true; status('Working… you can keep using the app.');
      const res = await App.ai.runQueue({ limit: 200, force: true });
      status(res.error ? 'Stopped: ' + res.error : `Done: helped ${res.done} word${res.done === 1 ? '' : 's'}.`);
    });
    $('#aiCopy')?.addEventListener('click', async () => {
      const list = App.ai.waiting(App.state.words).slice(0, 10);
      const txt = App.ai.manualPrompt(list);
      const box = $('#aiPromptBox'); box.value = txt;
      try { await navigator.clipboard.writeText(txt); App.toast(`Copied a request for ${list.length} word${list.length === 1 ? '' : 's'}`); }
      catch { box.hidden = false; box.select(); App.toast('Select all and copy the text in the box'); }
    });
    $('#aiImport')?.addEventListener('click', async () => {
      try {
        const res = await App.ai.applyAnswer($('#aiPaste').value);
        App.toast(`Updated ${res.words} word${res.words === 1 ? '' : 's'} (${res.changes} additions)`);
        more(); setTimeout(() => $('#aiCard')?.scrollIntoView({ block: 'start' }), 0);
      } catch (e) { App.toast(e.message); }
    });
  }

  async function bulkAdd() {
    const lines = $('#bulk').value.split('\n').map(s => s.trim()).filter(Boolean);
    if (!lines.length) return;
    const tags = chosenTags(view()); rememberTags(tags);
    const log = $('#bulkLog'); log.innerHTML = '';
    const btn = $('#bulkGo'); btn.disabled = true;
    for (const [i, line] of lines.entries()) {
      const [word, own] = line.split('=').map(s => s.trim());
      const li = document.createElement('p'); li.textContent = `${i + 1}/${lines.length} ${word}…`; log.append(li);
      try {
        const r = await App.wiktionary.lookup(word);
        const e = r.entries[0];
        if (!e) {
          if (own) { await App.store.put(newWord({ lemma: word, meanings: [own], tags, source: 'manual' })); li.textContent = `✓ ${word} (your meaning only)`; }
          else li.textContent = `✗ ${word}: not found${r.suggestions.length ? ' (try: ' + r.suggestions.slice(0, 3).join(', ') + ')' : ''}`;
          continue;
        }
        await App.store.put(newWord({
          lemma: e.lemma, pos: e.pos, gender: e.gender, aspect: e.aspect, related: e.related, forms: e.forms, examples: e.examples,
          meanings: own ? [own, ...e.meanings.slice(0, 2)] : e.meanings.slice(0, 3), allMeanings: e.meanings, tags, source: 'wiktionary'
        }));
        li.textContent = `✓ ${e.lemma}${e.lemma !== word ? ' (from ' + word + ')' : ''}: ${App.exercises.gloss({ meanings: e.meanings })}`;
      } catch (err) {
        await App.store.put(newWord({ lemma: word, meanings: own ? [own] : [], pending: true, tags }));
        li.textContent = `… ${word}: saved, will be filled in when online`;
      }
    }
    btn.disabled = false;
    $('#bulk').value = '';
    await App.reload();
    App.aiKick();
  }

  App.views = { header, packs, today, add, words, wordDetail, edit, more, newWord, speakBtn, letters, meta };
})(self.App = self.App || {});
