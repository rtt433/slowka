/* speech.js — reads Polish aloud with the phone's own voice (free, works offline
   when a Polish voice is installed: iPhone Settings → Accessibility → Spoken Content → Voices). */
(function (App) {
  let voice = null;
  function pickVoice() {
    const vs = (self.speechSynthesis && speechSynthesis.getVoices()) || [];
    voice = vs.find(v => /^pl/i.test(v.lang) && v.localService) || vs.find(v => /^pl/i.test(v.lang)) || null;
  }
  if (self.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  function say(text, rate = 0.9) {
    if (!self.speechSynthesis || !text) return false;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pl-PL'; u.rate = rate;
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
    return true;
  }

  App.speech = { say, available: () => !!self.speechSynthesis };
})(self.App = self.App || {});
