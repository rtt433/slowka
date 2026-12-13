/* util.js — small shared helpers. Load first. */
(function (App) {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const DAY = 86400000;

  /* Start of the local day, so reviews become due in the morning, not at odd hours */
  function startOfDay(t = Date.now()) {
    const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime();
  }

  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }

  App.util = { esc, uid, shuffle, pick, DAY, startOfDay, cap };
})(self.App = self.App || {});
