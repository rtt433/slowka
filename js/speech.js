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
    if (onFail) setTimeout(fail, 1500);
  }

  function say(text, rate = 0.9) {
    if (!self.speechSynthesis || !text) return false;
    const id = ++current;
    speechSynthesis.cancel();
    if (speechSynthesis.paused) speechSynthesis.resume(); // iOS can get stuck paused after the app was in the background
    const voice = pickVoice();
    const fallback = () => {
      if (voice) broken.add(voice.voiceURI);
      speechSynthesis.cancel();
      setTimeout(() => id === current && speak(text, rate, null, id, null), 50); // let iOS pick its default Polish voice
    };
    setTimeout(() => id === current && speak(text, rate, voice, id, voice ? fallback : null), 30); // iOS drops speak() right after cancel()
    return true;
  }

  App.speech = { say, available: () => !!self.speechSynthesis, voices: polish, resetBroken: () => { broken = new Set(); } };
})(self.App = self.App || {});
