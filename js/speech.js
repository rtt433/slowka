/* speech.js — reads Polish aloud with the phone's own voice (free, works offline
   when a Polish voice is installed: iPhone Settings → Accessibility → Spoken Content → Voices).
   iOS quirks handled here: the voice list can be stale after you download/switch a voice, and an
   "Enhanced" voice can stay silent in web apps. So we re-read the list every time, and if nothing
   starts within ~1.5 s we cancel and retry with the system's default Polish voice (lang only). */
(function (App) {
  const polish = () => ((self.speechSynthesis && speechSynthesis.getVoices()) || []).filter(v => /^pl/i.test(v.lang));
  let broken = new Set(); // voices that stayed silent this session

  function pickVoice() {
    const vs = polish().filter(v => !broken.has(v.voiceURI));
    const want = App.state?.settings?.voice;
    if (want === 'system') return null;
    return (want && vs.find(v => v.voiceURI === want)) || vs.find(v => v.localService) || vs[0] || null;
  }
  if (self.speechSynthesis) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; }

  /* iPhone silent switch: by default a web page's sound is "ambient" and the switch mutes it (headphones still work).
     Two ways to ask iOS for "media playback" instead, which ignores the switch:
     1. the Audio Session API (Safari 17+), 2. briefly playing a silent <audio> clip from a tap, the classic trick. */
  function playbackSession() { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { } }
  playbackSession();
  let silent = null;
  function silentWav() {
    const n = 2400, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, t) => [...t].forEach((c, i) => (b[o + i] = c.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
    b.fill(128, 44);
    return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
  }
  function unmute() {
    playbackSession();
    try {
      if (!silent) { silent = new Audio(silentWav()); silent.setAttribute('playsinline', ''); silent.preload = 'auto'; }
      silent.currentTime = 0;
      const p = silent.play(); if (p && p.catch) p.catch(() => { });
    } catch (e) { }
  }
  // the first tap of a visit unlocks media playback (once; replaying it before every sentence made speech stutter)
  ['touchend', 'click'].forEach(ev => document.addEventListener(ev, unmute, { capture: true, passive: true, once: true }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') playbackSession(); });

  let lastText = '', lastAt = 0;
  let current = 0; // id of the latest say(); older ones never trigger a fallback

  function speak(text, rate, voice, id, onFail) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pl-PL'; u.rate = rate;
    if (voice) u.voice = voice;
    let started = false;
    const fail = () => { if (!started && id === current && onFail) { started = true; onFail(); } };
    u.onstart = () => { started = true; };
    u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') fail(); };
    speechSynthesis.speak(u);
    // only give up on the chosen voice if nothing is playing at all (a slow start is fine)
    if (onFail) setTimeout(() => { if (!speechSynthesis.speaking) fail(); }, 2500);
  }

  function say(text, rate = 0.9) {
    if (!self.speechSynthesis || !text) return false;
    const now = Date.now();
    if (text === lastText && now - lastAt < 400) return true; // the same tap arriving twice: don't restart
    lastText = text; lastAt = now;
    const id = ++current;
    playbackSession();
    const busy = speechSynthesis.speaking || speechSynthesis.pending;
    if (busy) speechSynthesis.cancel();
    if (speechSynthesis.paused) speechSynthesis.resume(); // iOS can get stuck paused after the app was in the background
    const voice = pickVoice();
    const fallback = () => {
      if (voice) broken.add(voice.voiceURI);
      speechSynthesis.cancel();
      setTimeout(() => id === current && speak(text, rate, null, id, null), 50); // let iOS pick its default Polish voice
    };
    const go = () => id === current && speak(text, rate, voice, id, voice ? fallback : null);
    if (busy) setTimeout(go, 80); else go(); // iOS drops speak() right after cancel(), so only wait when we had to cancel
    return true;
  }

  App.speech = { say, available: () => !!self.speechSynthesis, voices: polish, resetBroken: () => { broken = new Set(); } };
})(self.App = self.App || {});
