/* srs.js — spaced repetition, Clozemaster-style mastery levels.
   level 0 = new/just missed, 5 = mastered (100%).
   Correct answer → level+1 and next review after INTERVALS[level] days.
   Wrong answer → back to level 0, asked again in the same session. */
(function (App) {
  const { DAY, startOfDay } = App.util;

  const MAX_LEVEL = 5;
  // days until next review after reaching level i
  const INTERVALS = [0, 1, 3, 7, 21, 90];

  function fresh() {
    return { level: 0, due: 0, seen: 0, right: 0, wrong: 0, last: 0, introduced: false };
  }

  /* outcome: 'right' | 'almost' | 'wrong'; settings.almostCounts (default true) */
  function grade(srs, outcome, settings = {}, now = Date.now()) {
    const s = Object.assign(fresh(), srs);
    if (!s.introduced) s.introducedOn = startOfDay(now);
    s.seen++; s.last = now; s.introduced = true;
    const ok = outcome === 'right' || (outcome === 'almost' && settings.almostCounts !== false);
    if (ok) {
      s.right++;
      s.level = Math.min(MAX_LEVEL, s.level + 1);
      s.due = startOfDay(now) + INTERVALS[s.level] * DAY;
    } else if (outcome === 'almost') {
      // stays at the same level, comes back tomorrow
      s.due = startOfDay(now) + DAY;
    } else {
      s.wrong++;
      s.level = 0;
      s.due = now; // due again right away (re-asked in session)
    }
    return s;
  }

  const isDue = (srs, now = Date.now()) => srs.introduced && srs.due <= now;
  const isNew = srs => !srs.introduced;
  const mastery = srs => Math.round((srs.level / MAX_LEVEL) * 100);

  /* Builds today's list: due reviews first (most overdue first), then up to newPerDay new words */
  function todayQueue(words, settings, now = Date.now()) {
    const due = words.filter(w => isDue(w.srs, now)).sort((a, b) => a.srs.due - b.srs.due);
    // new words and new grammar sentences have separate daily limits, so grammar never crowds out words
    const pick = (list, limit) => {
      const today = list.filter(w => w.srs.introducedOn === startOfDay(now)).length;
      return list.filter(w => isNew(w.srs)).sort((a, b) => a.created - b.created).slice(0, Math.max(0, limit - today));
    };
    const fresh = [
      ...pick(words.filter(w => !w.kind), settings.newPerDay ?? 10),
      ...pick(words.filter(w => w.kind === 'grammar'), settings.newGrammarPerDay ?? 5)
    ];
    return { due, fresh: App.util.shuffle ? interleave(fresh) : fresh };
  }

  /* spread grammar cards between words instead of all at the end */
  function interleave(list) {
    const a = list.filter(w => !w.kind), g = list.filter(w => w.kind);
    if (!g.length || !a.length) return list;
    const out = [], step = Math.max(1, Math.round(a.length / g.length));
    a.forEach((w, i) => { out.push(w); if ((i + 1) % step === 0 && g.length) out.push(g.shift()); });
    return out.concat(g);
  }

  App.srs = { MAX_LEVEL, INTERVALS, fresh, grade, isDue, isNew, mastery, todayQueue };
})(self.App = self.App || {});
