/* check.js — comparing typed answers.
   Result: 'exact' | 'almost' (only Polish letters missing/wrong) | 'wrong' */
(function (App) {
  const FOLD = { 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z' };

  function normalize(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFC')
      .replace(/[.,!?;:"„”'()«»…–—-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function fold(s) {
    return normalize(s).replace(/[ąćęłńóśźż]/g, ch => FOLD[ch]);
  }

  /* answers: string or array of acceptable answers */
  function check(input, answers) {
    const list = (Array.isArray(answers) ? answers : [answers]).filter(Boolean);
    const n = normalize(input);
    if (!n) return { result: 'wrong', expected: list[0] || '' };
    for (const a of list) if (normalize(a) === n) return { result: 'exact', expected: a };
    const f = fold(input);
    for (const a of list) if (fold(a) === f) return { result: 'almost', expected: a };
    return { result: 'wrong', expected: list[0] || '' };
  }

  /* Marks which characters differ, for showing "umiec → umieć" */
  function diffHtml(input, expected) {
    const a = [...String(input).trim()], b = [...String(expected)];
    if (a.length !== b.length) return App.util.esc(expected);
    return b.map((ch, i) => ch.toLowerCase() === (a[i] || '').toLowerCase()
      ? App.util.esc(ch) : '<mark>' + App.util.esc(ch) + '</mark>').join('');
  }

  App.check = { normalize, fold, check, diffHtml };
})(self.App = self.App || {});
