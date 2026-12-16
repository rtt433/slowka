/* store.js — saves words on this device (IndexedDB) + settings (localStorage).
   All reads/writes go through here, so a sync module can be added later in one place. */
(function (App) {
  const DB_NAME = 'slowka', STORE = 'words', VERSION = 1;
  const SCHEMA = 1; // bump + migrate() when the word format changes
  let dbp = null;

  function open() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      const r = indexedDB.open(DB_NAME, VERSION);
      r.onupgradeneeded = () => {
        const db = r.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    return dbp;
  }

  async function tx(mode, fn) {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction(STORE, mode);
      const s = t.objectStore(STORE);
      const out = fn(s);
      t.oncomplete = () => res(out && 'result' in out ? out.result : out);
      t.onerror = () => rej(t.error);
    });
  }

  function migrate(w) {
    w.schema = SCHEMA;
    w.srs = Object.assign(App.srs.fresh(), w.srs);
    w.tags = w.tags || [];
    w.meanings = w.meanings || [];
    w.examples = w.examples || [];
    w.forms = w.forms || {};
    w.related = w.related || {};
    return w;
  }

  const all = async () => (await tx('readonly', s => s.getAll())).map(migrate);
  const get = async id => { const w = await tx('readonly', s => s.get(id)); return w ? migrate(w) : null; };
  /* every change tells the sync module (if switched on) that there is something to upload */
  let quiet = false;
  const changed = () => { if (!quiet && App.sync) App.sync.soon(); };

  /* deleted word ids are remembered so a deletion reaches your other devices too */
  const readJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || '') || d; } catch { return d; } };
  const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const deleted = () => readJSON('slowka.deleted', {});
  const setDeleted = d => writeJSON('slowka.deleted', d);
  function markDeleted(ids) { const d = deleted(), t = Date.now(); ids.forEach(id => { d[id] = t; }); setDeleted(d); }

  const put = async w => { w.updated = Date.now(); const r = await tx('readwrite', s => s.put(migrate(w))); changed(); return r; };
  const remove = async id => { markDeleted([id]); await tx('readwrite', s => s.delete(id)); changed(); };
  const clear = async () => { markDeleted((await tx('readonly', s => s.getAllKeys()))); await tx('readwrite', s => s.clear()); changed(); };

  /* used by sync: write/delete without stamping times or triggering another sync */
  async function applyRemote(putList, deleteIds) {
    quiet = true;
    try {
      const db = await open();
      await new Promise((res, rej) => {
        const t = db.transaction(STORE, 'readwrite'), s = t.objectStore(STORE);
        putList.forEach(w => s.put(migrate(w)));
        deleteIds.forEach(id => s.delete(id));
        t.oncomplete = res; t.onerror = () => rej(t.error);
      });
    } finally { quiet = false; }
  }

  async function putMany(list) {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction(STORE, 'readwrite');
      list.forEach(w => { w.updated = w.updated || Date.now(); t.objectStore(STORE).put(migrate(w)); });
      t.oncomplete = res; t.onerror = () => rej(t.error);
    }).then(changed);
  }

  /* ---- settings ---- */
  const DEFAULTS = { newPerDay: 10, almostCounts: true, sessionSize: 30, autoSpeak: false, speakAnswers: true, tagsKnown: ['Krok po kroku', 'Street'] };
  function settings() {
    try { return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem('slowka.settings') || '{}')); }
    catch { return Object.assign({}, DEFAULTS); }
  }
  function saveSettings(s, opts = {}) {
    if (!opts.fromSync) s.settingsUpdated = Date.now();
    try { localStorage.setItem('slowka.settings', JSON.stringify(s)); } catch { }
    if (!opts.fromSync) changed();
  }
  /* a random id for this device, so each device's study log is kept apart and added up */
  function deviceId() {
    let id = localStorage.getItem('slowka.device');
    if (!id) { id = App.util.uid(); try { localStorage.setItem('slowka.device', id); } catch { } }
    return id;
  }

  /* ---- backup ---- */
  async function exportJSON() {
    const st = settings();
    if (st.ai) st.ai = { ...st.ai, key: '' }; // never put API keys in backup files
    return JSON.stringify({ app: 'slowka', schema: SCHEMA, exported: new Date().toISOString(), settings: st, words: await all() }, null, 1);
  }
  /* merge: keeps whichever copy of a word was updated most recently */
  async function importJSON(text) {
    const data = JSON.parse(text);
    if (!data || !Array.isArray(data.words)) throw new Error('This file is not a Słówka backup.');
    const mine = new Map((await all()).map(w => [w.id, w]));
    const incoming = data.words.filter(w => w && w.id && w.lemma && (!mine.has(w.id) || (w.updated || 0) > (mine.get(w.id).updated || 0)));
    await putMany(incoming);
    return incoming.length;
  }

  async function persist() { try { return await navigator.storage?.persist?.(); } catch { return false; } }

  /* ---- daily activity log (for streak + daily goal) ---- */
  const dayKey = (t = Date.now()) => new Date(t).toLocaleDateString('sv-SE'); // local YYYY-MM-DD
  function readLog() { try { return JSON.parse(localStorage.getItem('slowka.log') || '{}'); } catch { return {}; } }
  /* other devices' logs (filled in by sync), added to this device's own */
  const othersLog = () => readJSON('slowka.logOthers', {});
  function combined() {
    const out = { ...readLog() };
    Object.values(othersLog()).forEach(l => Object.entries(l || {}).forEach(([d, n]) => { out[d] = (out[d] || 0) + n; }));
    return out;
  }
  App.log = {
    add(n = 1) { const l = readLog(); const k = dayKey(); l[k] = (l[k] || 0) + n; writeJSON('slowka.log', l); changed(); },
    own: readLog,
    setOthers: o => writeJSON('slowka.logOthers', o),
    summary(now = Date.now()) {
      const l = combined(), today = l[dayKey(now)] || 0;
      let streak = 0, t = today ? now : now - App.util.DAY; // a streak isn't broken until today is over
      while (l[dayKey(t)] > 0) { streak++; t -= App.util.DAY; }
      return { today, streak };
    }
  };

  App.store = { all, get, put, putMany, remove, clear, settings, saveSettings, exportJSON, importJSON, persist, deleted, setDeleted, applyRemote, deviceId };
})(self.App = self.App || {});
