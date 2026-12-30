/* confusables.js — words that are easy to mix up, practised side by side.
   Group: [[words...], [[Polish, English, form in the sentence (other accepted answers after "|"), which word, why], ...]]
   Used for: the Grammar lesson "Words people mix up", a review exercise for words you know that are in a group,
   and (with weak.js) your own mix-ups: when you type another word of yours instead of the right one. */
(function (App) {
  const GROUPS = [
    [['właściwie', 'rzeczywiście', 'naprawdę'], [
      ['Właściwie nie wiem, co powiedzieć.', "Actually, I don't know what to say.", 'Właściwie', 'właściwie', 'właściwie = actually, to be honest: softens or corrects what you say.'],
      ['Rzeczywiście, masz rację.', "Indeed, you're right.", 'Rzeczywiście', 'rzeczywiście', 'rzeczywiście = indeed, that’s true: confirms what someone said or what you expected.'],
      ['Naprawdę? Nie wierzę!', "Really? I don't believe it!", 'Naprawdę', 'naprawdę', 'naprawdę = really?! (surprise) or truly (emphasis).'],
      ['Ten film jest naprawdę dobry.', 'This film is really good.', 'naprawdę', 'naprawdę', 'naprawdę + adjective = really/truly, for emphasis.']]],
    [['wiedzieć', 'znać', 'umieć'], [
      ['Nie wiem, gdzie on mieszka.', "I don't know where he lives.", 'wiem', 'wiedzieć', 'wiedzieć = know a fact. Comes before gdzie, że, co, kiedy…'],
      ['Znasz Marka?', 'Do you know Marek?', 'Znasz', 'znać', 'znać + a noun = know a person, place, book, language.'],
      ['Umiesz pływać?', 'Can you swim?', 'Umiesz', 'umieć', 'umieć + infinitive = know how to (a learned skill).'],
      ['Znam ten film.', 'I know this film.', 'Znam', 'znać', 'znać + a noun (ten film).'],
      ['Wiesz, że jutro nie ma szkoły?', "Do you know there's no school tomorrow?", 'Wiesz', 'wiedzieć', 'wiedzieć + że… (a fact).']]],
    [['móc', 'umieć', 'potrafić'], [
      ['Nie mogę dziś przyjść, mam spotkanie.', "I can't come today, I have a meeting.", 'mogę', 'móc', 'móc = can because circumstances allow it (time, permission, possibility).'],
      ['Czy mogę otworzyć okno?', 'May I open the window?', 'mogę', 'móc', 'Asking permission → móc.'],
      ['Mój syn umie już czytać.', 'My son can already read.', 'umie', 'umieć', 'umieć = a skill you learned (read, swim, drive).'],
      ['Potrafisz to naprawić sam?', 'Can you manage to fix it yourself?', 'Potrafisz', 'potrafić', 'potrafić = be capable of / manage something that takes effort or talent.']]],
    [['pytać', 'prosić'], [
      ['Zapytaj go, która jest godzina.', 'Ask him what time it is.', 'Zapytaj', 'pytać', 'pytać / zapytać = ask a question.'],
      ['Poprosiłem kelnera o rachunek.', 'I asked the waiter for the bill.', 'Poprosiłem|Poprosiłam', 'prosić', 'prosić / poprosić o + accusative = ask FOR something.'],
      ['Turyści często pytają o drogę.', 'Tourists often ask for directions.', 'pytają', 'pytać', 'pytać o drogę = ask the way: it is a question.'],
      ['Proszę o chwilę ciszy.', 'May I have a moment of silence.', 'Proszę', 'prosić', 'Proszę o… = I ask for… (a request).']]],
    [['mówić', 'rozmawiać'], [
      ['Wczoraj rozmawiałem z szefem o urlopie.', 'Yesterday I talked to my boss about my holiday.', 'rozmawiałem|rozmawiałam', 'rozmawiać', 'rozmawiać z kimś = have a conversation with someone.'],
      ['Mówisz po polsku?', 'Do you speak Polish?', 'Mówisz', 'mówić', 'mówić po polsku = speak a language; mówić = say/speak.'],
      ['On zawsze mówi prawdę.', 'He always tells the truth.', 'mówi', 'mówić', 'mówić prawdę = tell the truth (one person speaking).']]],
    [['reszta', 'drobne'], [
      ['Proszę, tu jest reszta.', "Here's your change.", 'reszta', 'reszta', 'reszta = the change you get back after paying (also: the rest).'],
      ['Masz drobne na parking?', 'Have you got any coins for the parking?', 'drobne', 'drobne', 'drobne = small change, the coins/small notes you have on you.'],
      ['Nie mam drobnych, tylko banknot.', 'I have no small change, only a banknote.', 'drobnych', 'drobne', 'Coins in your pocket → drobne (after nie: drobnych).'],
      ['Kasjerka nie wydała mi reszty.', "The cashier didn't give me my change.", 'reszty', 'reszta', 'Money returned to you → reszta (wydać resztę; with nie → genitive: reszty).']]],
    [['urząd', 'biuro'], [
      ['W urzędzie miasta złożyłem wniosek o dowód.', 'At the city hall I applied for an ID card.', 'urzędzie', 'urząd', 'urząd = a government/public office: city hall, tax office (urząd skarbowy), registry office.'],
      ['Pracuję w biurze na trzecim piętrze.', 'I work in an office on the third floor.', 'biurze', 'biuro', 'biuro = an ordinary office, the place where people work at desks (also: a travel agency, biuro podróży).'],
      ['Muszę zapłacić podatek w urzędzie skarbowym.', 'I have to pay the tax at the tax office.', 'urzędzie', 'urząd', 'Anything official from the state → urząd.'],
      ['Szef jest jeszcze w biurze.', 'The boss is still at the office.', 'biurze', 'biuro', 'Your workplace → biuro.']]],
    [['słuchać', 'słyszeć'], [
      ['W samochodzie słucham muzyki.', 'In the car I listen to music.', 'słucham', 'słuchać', 'słuchać + genitive = listen to (on purpose).'],
      ['Słyszysz ten hałas?', 'Do you hear that noise?', 'Słyszysz', 'słyszeć', 'słyszeć = hear (sound reaches you).']]],
    [['patrzeć', 'widzieć', 'oglądać'], [
      ['Wieczorem oglądamy mecz.', "In the evening we're watching the match.", 'oglądamy', 'oglądać', 'oglądać = watch (TV, a film, a match) or look through.'],
      ['Patrz na mnie!', 'Look at me!', 'Patrz', 'patrzeć', 'patrzeć na + accusative = look at (direct your eyes).'],
      ['Widzisz tamten dom?', 'Do you see that house over there?', 'Widzisz', 'widzieć', 'widzieć = see (perceive).']]],
    [['uczyć się', 'uczyć', 'studiować'], [
      ['Uczę się polskiego od roku.', "I've been learning Polish for a year.", 'Uczę', 'uczyć się', 'uczyć się + genitive = learn.'],
      ['Moja żona uczy matematyki w szkole.', 'My wife teaches maths at school.', 'uczy', 'uczyć', 'uczyć (kogoś) + genitive = teach (no się).'],
      ['Mój brat studiuje medycynę.', 'My brother is studying medicine.', 'studiuje', 'studiować', 'studiować = study at university (+ accusative).']]],
    [['zostać', 'zostawić'], [
      ['Zostawiłem telefon w samochodzie.', 'I left my phone in the car.', 'Zostawiłem|Zostawiłam', 'zostawić', 'zostawić coś = leave something somewhere.'],
      ['Dziś zostanę w domu.', "Today I'll stay at home.", 'zostanę', 'zostać', 'zostać = stay (also: become).']]],
    [['już', 'jeszcze'], [
      ['Jeszcze nie skończyłem.', "I haven't finished yet.", 'Jeszcze', 'jeszcze', 'jeszcze nie = not yet.'],
      ['Już jestem gotowy.', "I'm ready already.", 'Już', 'już', 'już = already.'],
      ['Już tam nie pracuję.', "I don't work there any more.", 'Już', 'już', 'już nie = no longer, not any more.'],
      ['Poproszę jeszcze jedną kawę.', "I'll have another coffee, please.", 'jeszcze', 'jeszcze', 'jeszcze jeden = one more.']]],
    [['tylko', 'dopiero'], [
      ['Mam tylko dziesięć złotych.', 'I only have ten złoty.', 'tylko', 'tylko', 'tylko = only, just (no more than).'],
      ['Wrócę dopiero w poniedziałek.', "I won't be back until Monday.", 'dopiero', 'dopiero', 'dopiero = only / not until: later (or fewer) than expected.'],
      ['Dopiero teraz to zrozumiałem.', 'Only now did I understand it.', 'Dopiero', 'dopiero', 'dopiero teraz = only now (it took a while).']]],
    [['iść', 'chodzić'], [
      ['Teraz idę do sklepu.', "I'm going to the shop now.", 'idę', 'iść', 'iść = go on foot, now, in one direction.'],
      ['Codziennie chodzę na siłownię.', 'I go to the gym every day.', 'chodzę', 'chodzić', 'chodzić = go regularly / back and forth (habit).']]],
    [['jechać', 'jeździć'], [
      ['Jutro jadę do Gdańska.', "Tomorrow I'm going to Gdańsk.", 'jadę', 'jechać', 'jechać = go by vehicle, one trip, one direction.'],
      ['W weekendy jeździmy na działkę.', 'At weekends we go to the allotment.', 'jeździmy', 'jeździć', 'jeździć = go by vehicle regularly (habit).']]],
    [['przyjść', 'przyjechać'], [
      ['Przyjdź do mnie po pracy.', 'Come to my place after work.', 'Przyjdź', 'przyjść', 'przyjść = come (on foot / within town).'],
      ['Babcia przyjedzie pociągiem z Krakowa.', 'Grandma is coming by train from Kraków.', 'przyjedzie', 'przyjechać', 'przyjechać = come by vehicle (pociągiem, autem).']]],
    [['kiedy', 'kiedyś'], [
      ['Kiedy wracasz?', 'When are you coming back?', 'Kiedy', 'kiedy', 'kiedy = when (question, or "when…" in a sentence).'],
      ['Kiedyś mieszkałem w Londynie.', 'I once lived in London.', 'Kiedyś', 'kiedyś', 'kiedyś = once, at some time (past or future).']]],
    [['bardzo', 'dużo'], [
      ['Ostatnio dużo pracuję.', "I've been working a lot lately.", 'dużo', 'dużo', 'dużo = a lot (amount): dużo pracować, dużo ludzi.'],
      ['Jestem bardzo zmęczony.', "I'm very tired.", 'bardzo', 'bardzo', 'bardzo + adjective/adverb = very.'],
      ['Bardzo cię lubię.', 'I like you a lot.', 'Bardzo', 'bardzo', 'With feelings (lubić, chcieć, kochać, dziękować) Polish uses bardzo.']]]
  ];

  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function gap(group, s) {
    const [pl, en, hit, word, why] = s, first = hit.split('|')[0];
    const m = pl.match(new RegExp('(^|[^\\p{L}])(' + escRe(first) + ')(?=$|[^\\p{L}])', 'u'));
    if (!m) return null;
    const i = m.index + m[1].length;
    return { before: pl.slice(0, i), after: pl.slice(i + first.length), answers: hit.split('|'), hint: group[0].join(' / '), en, why, target: word };
  }
  const index = {}; // word → group numbers
  GROUPS.forEach((g, n) => g[0].forEach(w => (index[w] = index[w] || []).push(n)));

  App.confusables = { list: GROUPS, index, gap };
  /* Before 30 Dec 2026 cards of this lesson were keyed by position, and new groups inserted in the middle
     moved them onto other sentences. Old order → position in today's list, by the date the card was made. */
  App.confusables.oldOrder = { t1: 1798368497000, t2: 1798475444000,
    L0: [...Array(20).keys(), ...Array.from({ length: 28 }, (_, i) => i + 28)],
    L1: [...Array(20).keys(), ...Array.from({ length: 32 }, (_, i) => i + 24)] };

  if (App.lessons) {
    const items = [];
    GROUPS.forEach(g => g[1].forEach(s => { const x = gap(g, s); if (x) items.push([x.before, x.answers.join('|'), x.after, x.hint, x.en, x.why, s[0]]); }));
    App.lessons.list.splice(3, 0, {
      id: 'g-confuse', title: 'Words people mix up', level: 'B1',
      intro: 'Each sentence gives you a few words that are easy to confuse. Pick the one that fits and put it in the right form. The explanation shows the difference.',
      rules: [
        'wiedzieć + a fact (że, gdzie…) · znać + a noun (a person, a place) · umieć + a skill (pływać).',
        'móc = circumstances allow · umieć = learned skill · potrafić = manage, be capable.',
        'pytać = ask a question · prosić o = ask for something.',
        'mówić = speak, say · rozmawiać z = talk with someone.',
        'iść / jechać = now, one trip · chodzić / jeździć = regularly.',
        'jeszcze nie = not yet · już nie = no longer · dopiero = not until.',
        'bardzo = very (and with lubić, chcieć) · dużo = a lot of.'
      ],
      items
    });
    App.lessons.total = App.lessons.list.reduce((n, l) => n + l.items.length, 0);
  }
})(self.App = self.App || {});
