/* sync.js — OPTIONAL sync between devices through a private (secret) GitHub gist.
   Each device keeps its full copy and works offline; when online, the app downloads the
   gist, merges it with what's on this device, saves the result locally and uploads it.
   Merge rules:
   - words: the most recently changed copy of each word wins (progress lives inside the word)
   - deletions: remembered, so a word deleted on one device disappears on the others
   - the same word added on two devices: the copy with more practice is kept
   - settings: the most recently changed settings win (API keys never leave the device)
   - streak: each device keeps its own study log; the app adds them up
   Nothing else in the app depends on this file. */
(function (App) {
  const API = 'https://api.github.com';
  const FILE = 'slowka-sync.json';
  const DESC = 'Słówka sync data (private). Managed by the app; please don’t edit.';
  const KEY = 'slowka.sync';

  const readJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || '') || d; } catch { return d; } };
  const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const cfg = () => readJSON(KEY, {});
  const saveCfg = patch => writeJSON(KEY, Object.assign(cfg(), patch));
  const enabled = () => !!cfg().token;

  /* ---------- GitHub API ---------- */
  async function gh(path, opts = {}) {
    const token = opts.token || cfg().token;
    const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 30000);
    let r;
    try {
      r = await fetch(API + path, {
        method: opts.method || 'GET', body: opts.body, cache: 'no-store', signal: ctl.signal,
        headers: Object.assign({ Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token },
          opts.body ? { 'Content-Type': 'application/json' } : {})
      });
    } catch (e) {
      throw new Error(e.name === 'AbortError' ? 'GitHub took too long to answer.' : 'Could not reach GitHub (offline?).');
    } finally { clearTimeout(timer); }
    if (r.status === 401) throw new Error('GitHub refused the key (wrong, expired or deleted). Make a new key and connect again.');
    if (r.status === 403 || r.status === 429) throw new Error('GitHub said no: the key needs the “gist” box ticked, or you hit a rate limit (try again later).');
    if (r.status === 404) { const e = new Error('Sync file not found on GitHub.'); e.status = 404; throw e; }
    if (!r.ok) throw new Error('GitHub error ' + r.status + '.');
    return r.status === 204 ? null : r.json();
  }

  /* ---------- compact storage: gzip + base64 keeps it well under GitHub's 1 MB per file ---------- */
  function toB64(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function fromB64(b64) {
    const s = atob(b64), out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  async function pack(obj) {
    const json = JSON.stringify(obj);
    if (!self.CompressionStream) return json;
    const stream = new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));
    return 'gz1:' + toB64(new Uint8Array(await new Response(stream).arrayBuffer()));
  }
  async function unpack(text) {
    if (!text) return null;
    if (text.startsWith('gz1:')) {
      if (!self.DecompressionStream) throw new Error('This browser is too old to read the sync data. Please update iOS / your browser.');
      const s = new Blob([fromB64(text.slice(4))]).stream().pipeThrough(new DecompressionStream('gzip'));
      return JSON.parse(await new Response(s).text());
    }
    return JSON.parse(text);
  }

  async function findGist() {
    for (let page = 1; page <= 10; page++) {
      const list = await gh(`/gists?per_page=100&page=${page}`);
      const g = list.find(x => x.files && x.files[FILE]);
      if (g) return g.id;
      if (list.length < 100) break;
    }
    return null;
  }
  async function readGist(id) {
    const g = await gh('/gists/' + id);
    const f = g.files && g.files[FILE];
    if (!f) return null;
    let content = f.content;
    if (f.truncated && f.raw_url) content = await (await fetch(f.raw_url, { cache: 'no-store' })).text();
    return unpack(content);
  }
  async function writeGist(id, data) {
    const content = await pack(data);
    if (id) { await gh('/gists/' + id, { method: 'PATCH', body: JSON.stringify({ files: { [FILE]: { content } } }) }); return id; }
    const g = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: DESC, public: false, files: { [FILE]: { content } } }) });
    return g.id;
  }

  /* ---------- merging (pure function, no side effects) ---------- */
  const wordKey = w => w.kind === 'grammar' ? 'g:' + w.gramKey : 'w:' + w.lemma + '|' + (w.pos || '');

  function merge(L, R, now = Date.now()) {
    R = R || {};
    const deleted = Object.assign({}, R.deleted || {});
    for (const [id, t] of Object.entries(L.deleted || {})) deleted[id] = Math.max(deleted[id] || 0, t);

    const map = new Map();
    for (const w of [...(R.words || []), ...(L.words || [])]) {
      const cur = map.get(w.id);
      if (!cur || (w.updated || 0) > (cur.updated || 0)) map.set(w.id, w);
    }
    for (const [id, w] of map) if (deleted[id] && deleted[id] >= (w.updated || 0)) map.delete(id);

    // the same word or grammar sentence added separately on two devices → keep the more practised copy
    const seen = new Map();
    for (const w of [...map.values()].sort((a, b) => (a.created || 0) - (b.created || 0))) {
      if (w.pending) continue;
      const k = wordKey(w), prev = seen.get(k);
      if (!prev) { seen.set(k, w); continue; }
      const keep = ((w.srs && w.srs.seen) || 0) > ((prev.srs && prev.srs.seen) || 0) ? w : prev;
      const drop = keep === w ? prev : w;
      map.delete(drop.id); deleted[drop.id] = now; seen.set(k, keep);
    }

    const rNewer = (R.settingsUpdated || 0) > (L.settingsUpdated || 0);
    const settings = rNewer ? R.settings : L.settings;
    const logs = Object.assign({}, R.logs || {}, L.logs || {});
    return {
      app: 'slowka', format: 1, words: [...map.values()], deleted,
      settings, settingsUpdated: Math.max(R.settingsUpdated || 0, L.settingsUpdated || 0), logs
    };
  }

  /* fingerprint to tell whether anything differs (ignores order) */
  function fingerprint(d) {
    if (!d) return '';
    const words = (d.words || []).map(w => w.id + ':' + (w.updated || 0)).sort().join(',');
    const del = Object.keys(d.deleted || {}).sort().join(',');
    return [words, del, d.settingsUpdated || 0, JSON.stringify(d.logs || {})].join('|');
  }

  /* ---------- one sync round ---------- */
  let running = null, timer = null;

  async function localSnapshot() {
    const st = App.store.settings();
    const settings = Object.assign({}, st);
    if (settings.ai) settings.ai = Object.assign({}, settings.ai, { key: '' }); // keys stay on this device
    return {
      words: await App.store.all(), deleted: App.store.deleted(), settings,
      settingsUpdated: st.settingsUpdated || 0, logs: { [App.store.deviceId()]: App.log.own() }
    };
  }

  async function applyLocally(merged, local) {
    const localById = new Map(local.words.map(w => [w.id, w]));
    const mergedIds = new Set(merged.words.map(w => w.id));
    const toPut = merged.words.filter(w => { const l = localById.get(w.id); return !l || (l.updated || 0) !== (w.updated || 0); });
    const toDelete = local.words.filter(w => !mergedIds.has(w.id)).map(w => w.id);
    if (toPut.length || toDelete.length) await App.store.applyRemote(toPut, toDelete);
    App.store.setDeleted(merged.deleted);
    if ((merged.settingsUpdated || 0) > (local.settingsUpdated || 0) && merged.settings) {
      const mine = App.store.settings();
      const s = Object.assign({}, merged.settings);
      if (s.ai) s.ai = Object.assign({}, s.ai, { key: (mine.ai && mine.ai.key) || '' });
      s.settingsUpdated = merged.settingsUpdated;
      App.store.saveSettings(s, { fromSync: true });
    }
    const others = Object.assign({}, merged.logs); delete others[App.store.deviceId()];
    App.log.setOthers(others);
    return toPut.length + toDelete.length;
  }

  async function run() {
    const c = cfg();
    if (!c.token) return { skipped: 'off' };
    if (!navigator.onLine) return { skipped: 'offline' };
    const local = await localSnapshot();
    let id = c.gistId, remote = null;
    if (id) {
      try { remote = await readGist(id); }
      catch (e) { if (e.status === 404) id = null; else throw e; } // gist was deleted on GitHub: make a new one
    }
    if (!id) { id = await findGist(); if (id) remote = await readGist(id); }
    const merged = merge(local, remote);
    const changedHere = await applyLocally(merged, local);
    if (!id || fingerprint(merged) !== fingerprint(remote)) id = await writeGist(id, merged);
    saveCfg({ gistId: id, lastSync: Date.now(), lastError: '' });
    if (changedHere) {
      await App.reload();
      if (!document.body.classList.contains('studying') && /^(#today|#words|#grammar|#settings|)$/.test(location.hash)) App.route();
    }
    return { changedHere, words: merged.words.length };
  }

  /* runs one round at a time; errors are stored and shown in More → Sync */
  function now() {
    if (!enabled()) return Promise.resolve({ skipped: 'off' });
    if (running) return running.then(() => now());
    running = run()
      .catch(e => { saveCfg({ lastError: e.message }); return { error: e.message }; })
      .finally(() => { running = null; refreshCard(); });
    return running;
  }

  /* called after every change: waits a few seconds so many quick changes become one upload */
  function soon(delay = 5000) {
    if (!enabled()) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (document.body.classList.contains('studying')) return soon(15000); // after the session
      now();
    }, delay);
  }

  async function connect(token) {
    token = String(token || '').trim();
    if (!token) throw new Error('Paste your GitHub key first.');
    const user = await gh('/user', { token });
    saveCfg({ token, user: user.login, gistId: '', lastError: '' });
    const r = await now();
    if (r.error) throw new Error(r.error);
    return user.login;
  }

  function disconnect() { try { localStorage.removeItem(KEY); } catch { } clearTimeout(timer); }

  /* ---------- the card in More ---------- */
  function ago(t) {
    if (!t) return 'never';
    const s = Math.round((Date.now() - t) / 1000);
    if (s < 60) return 'just now';
    if (s < 3600) return Math.round(s / 60) + ' min ago';
    if (s < 86400) return Math.round(s / 3600) + ' h ago';
    return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }

  function card() {
    const c = cfg(), esc = App.util.esc;
    if (!c.token) return `<section class="card" id="syncCard">
      <h2>Sync between devices <span class="sub">(optional)</span></h2>
      <p class="sub">Keeps your words, progress, streak and settings the same on your phone and iPad, through a private file in your free GitHub account. Each device still works offline and syncs when it's back online.</p>
      <ol class="steps">
        <li>On GitHub, open <a href="https://github.com/settings/tokens/new?scopes=gist&description=Slowka%20sync" target="_blank" rel="noopener">New personal access token (classic)</a>. The link ticks <b>gist</b> for you; leave everything else unticked.</li>
        <li>Set <b>Expiration</b> to “No expiration” (or a date, and make a new key then). Click <b>Generate token</b> and copy it (it starts with <code>ghp_</code>).</li>
        <li>Paste it below and tap <b>Connect</b>. Do the same on your other device (same key, or make a second one).</li>
      </ol>
      <label class="field"><span>GitHub key</span><input id="syncKey" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ghp_…"></label>
      <button class="btn primary" id="syncConnect">Connect</button>
      <p class="sub" id="syncMsg"></p>
      <p class="sub">The key can only read and write your gists (small text files), nothing else in your account. It stays on this device and is never put in backup files.</p>
    </section>`;
    return `<section class="card" id="syncCard">
      <h2>Sync between devices</h2>
      <p>Connected to GitHub as <b>${esc(c.user || '')}</b>.</p>
      <p class="sub" id="syncStatus">${c.lastError ? '⚠ ' + esc(c.lastError) : 'Last synced: ' + ago(c.lastSync)}</p>
      <p class="sub">Syncs automatically when the app opens, after study sessions and after changes, whenever you're online.</p>
      <div class="row wrap"><button class="btn primary" id="syncNow">Sync now</button><button class="btn danger" id="syncOff">Disconnect</button></div>
    </section>`;
  }

  function bindCard() {
    const root = document.getElementById('syncCard'); if (!root) return;
    const msg = t => { const el = document.getElementById('syncMsg') || document.getElementById('syncStatus'); if (el) el.textContent = t; };
    document.getElementById('syncConnect')?.addEventListener('click', async e => {
      e.target.disabled = true; msg('Connecting…');
      try { const login = await connect(document.getElementById('syncKey').value); App.toast('Sync on: connected as ' + login); App.route(); }
      catch (err) { disconnect(); msg(err.message); e.target.disabled = false; }
    });
    document.getElementById('syncNow')?.addEventListener('click', async e => {
      e.target.disabled = true; msg('Syncing…');
      const r = await now();
      msg(r.error ? '⚠ ' + r.error : r.skipped === 'offline' ? 'You are offline; it will sync later.' : 'Synced just now · ' + r.words + ' items');
      e.target.disabled = false;
    });
    document.getElementById('syncOff')?.addEventListener('click', () => App.confirm('Stop syncing on this device? Your words stay here; the file on GitHub is kept.', () => { disconnect(); App.route(); }));
  }

  function refreshCard() {
    const el = document.getElementById('syncStatus'), c = cfg();
    if (el) el.textContent = c.lastError ? '⚠ ' + c.lastError : 'Last synced: ' + ago(c.lastSync);
  }

  // upload pending changes when the app goes to the background (best effort)
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer) { clearTimeout(timer); timer = null; now(); } });
  window.addEventListener('online', () => soon(1000));

  App.sync = { enabled, now, soon, connect, disconnect, card, bindCard, merge, fingerprint, pack, unpack, cfg };
})(self.App = self.App || {});
