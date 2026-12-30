/* grammar-view.js — the Grammar tab: lessons with rules, and gap-fill cards that join the daily reviews.
   A grammar card is stored like a word with kind: 'grammar' and the item in w.gram. */
(function (App) {
  const { esc } = App.util;
  const $ = (s, r = document) => r.querySelector(s);

  const isGrammar = w => w && w.kind === 'grammar';
  // generated lessons give each item a stable id (7th element); tutor lessons keep their position (only append there)
  const key = (lesson, i) => lesson.id + ':' + (lesson.items[i] && lesson.items[i][6] ? lesson.items[i][6] : i);

  function cardFor(lesson, item, i, n) {
    const [before, answers, after, hint, en, why] = item;
    return {
      id: App.util.uid(), kind: 'grammar', gramKey: key(lesson, i), created: Date.now() + n,
      lemma: lesson.title, pos: 'Grammar', meanings: [hint], tags: ['Grammar', lesson.title],
      source: 'grammar', examples: [], forms: {}, related: {},
      gram: { lesson: lesson.id, before, after, answers: answers.split('|'), hint, en, why },
      srs: App.srs.fresh()
    };
  }

  function cards(lessonId) {
    return App.state.words.filter(w => isGrammar(w) && w.gram.lesson === lessonId);
  }

  async function addLesson(lesson) {
    const have = new Set(App.state.words.filter(isGrammar).map(w => w.gramKey));
    const list = lesson.items.map((it, i) => have.has(key(lesson, i)) ? null : cardFor(lesson, it, i, i)).filter(Boolean);
    if (list.length) await App.store.putMany(list);
    await App.reload();
    return list.length;
  }

  function view() {
    const st = App.state.settings;
    document.getElementById('view').innerHTML = `
      <section class="card">
        <h2>Grammar</h2>
        <p class="sub">Topics from my tutor's lessons. Read the rules, then add the practice sentences: they join your daily reviews like words, and every answer shows why it's right.</p>
      </section>
      ${App.lessons.list.map(l => {
        const mine = cards(l.id);
        const added = mine.length;
        const avg = added ? Math.round(mine.reduce((a, w) => a + App.srs.mastery(w.srs), 0) / added) : 0;
        return `<section class="card lesson" data-lesson="${l.id}">
          <div class="head"><h3>${esc(l.title)}</h3><span class="pill">${esc(l.level)}</span></div>
          <p class="sub">${esc(l.intro)}</p>
          <details ${st.openLesson === l.id ? 'open' : ''}><summary>Read the rules</summary>
            <ul class="rules">${l.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>
          ${added ? `<div class="meter"><i style="width:${avg}%"></i></div><p class="sub">${added}/${l.items.length} sentences in your reviews · ${avg}% mastered</p>` : ''}
          <div class="row wrap">
            ${added < l.items.length ? `<button class="btn primary" data-addl="${l.id}">Add ${l.items.length - added} sentences</button>` : ''}
            <button class="btn" data-practl="${l.id}">Practise now</button>
          </div>
        </section>`;
      }).join('')}`;
    const root = document.getElementById('view');
    root.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => {
      if (d.open) { st.openLesson = d.closest('[data-lesson]').dataset.lesson; App.store.saveSettings(st); }
    }));
    root.querySelectorAll('[data-addl]').forEach(b => b.addEventListener('click', async () => {
      const l = App.lessons.list.find(x => x.id === b.dataset.addl);
      const n = await addLesson(l);
      App.toast(`Added ${n} sentences. ${App.state.settings.newGrammarPerDay ?? 5} new ones join your reviews each day.`);
      view();
    }));
    root.querySelectorAll('[data-practl]').forEach(b => b.addEventListener('click', async () => {
      const l = App.lessons.list.find(x => x.id === b.dataset.practl);
      // practising before adding: use temporary cards that aren't saved
      let list = cards(l.id);
      if (!list.length) list = l.items.map((it, i) => ({ ...cardFor(l, it, i, i), temp: true }));
      App.study.start(App.util.shuffle(list), { graded: false });
    }));
  }

  App.gram = { isGrammar, view, addLesson, cards };
})(self.App = self.App || {});
