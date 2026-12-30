/* aspect-pairs.js — imperfective / perfective pairs with sentences where only ONE aspect fits.
   Pair: [imperfective, perfective, meaning, sentences]
   Sentence: [Polish, English, form in the sentence (other accepted answers after "|"), 'i' or 'p', why]
   Used for: the "Aspect in context" grammar lesson, an aspect-choice exercise for verbs you know,
   and as a fallback for aspect labels when Wiktionary has no data. */
(function (App) {
  const ROUTINE = 'Repeated or habitual action → imperfective.';
  const PAIRS = [
    ['robić', 'zrobić', 'do, make', [
      ['Codziennie robię zakupy w Lidlu.', 'I do the shopping at Lidl every day.', 'robię', 'i', '“codziennie” = every day. ' + ROUTINE],
      ['Zrobiłem już zakupy, możemy jechać.', "I've already done the shopping, we can go.", 'Zrobiłem|Zrobiłam', 'p', '“już” + a finished result → perfective.']]],
    ['pisać', 'napisać', 'write', [
      ['Wczoraj przez trzy godziny pisałem raport.', 'Yesterday I spent three hours writing the report.', 'pisałem|pisałam', 'i', '“przez trzy godziny” = for how long. Duration → imperfective.'],
      ['W końcu napisałem raport i wysłałem go szefowi.', 'I finally wrote the report and sent it to the boss.', 'napisałem|napisałam', 'p', '“w końcu” = finally, it is finished → perfective.'],
      ['Zacząłem pisać pracę magisterską.', "I've started writing my master's thesis.", 'pisać', 'i', 'After zacząć / skończyć / przestać the infinitive is ALWAYS imperfective.']]],
    ['czytać', 'przeczytać', 'read', [
      ['Często czytam przed snem.', 'I often read before bed.', 'czytam', 'i', '“często” = often. ' + ROUTINE],
      ['Przeczytałam całą książkę w jeden weekend.', 'I read the whole book in one weekend.', 'Przeczytałam|Przeczytałem', 'p', '“całą książkę” = the whole thing, done → perfective.']]],
    ['jeść', 'zjeść', 'eat', [
      ['Kiedy zadzwoniłeś, jadłem obiad.', 'When you called, I was having lunch.', 'jadłem|jadłam', 'i', 'Background action that was in progress when something else happened → imperfective.'],
      ['Zjedz zupę, zanim wystygnie.', 'Eat your soup before it gets cold.', 'Zjedz', 'p', 'One specific action to finish → perfective imperative.']]],
    ['pić', 'wypić', 'drink', [
      ['Zwykle piję kawę bez cukru.', 'I usually drink coffee without sugar.', 'piję', 'i', '“zwykle” = usually. ' + ROUTINE],
      ['Wypiłem całą butelkę wody.', 'I drank the whole bottle of water.', 'Wypiłem|Wypiłam', 'p', '“całą butelkę” = all of it, finished → perfective.']]],
    ['kupować', 'kupić', 'buy', [
      ['Zawsze kupuję chleb w tej piekarni.', 'I always buy bread at this bakery.', 'kupuję', 'i', '“zawsze” = always. ' + ROUTINE],
      ['Wczoraj kupiłem nowy telefon.', 'Yesterday I bought a new phone.', 'kupiłem|kupiłam', 'p', 'One completed purchase with a result (you have the phone) → perfective.'],
      ['Nie musisz kupować chleba, mam w domu.', "You don't need to buy bread, I have some at home.", 'kupować', 'i', 'After “nie musisz / nie trzeba / nie warto” Polish uses the imperfective infinitive.']]],
    ['dzwonić', 'zadzwonić', 'call, phone', [
      ['Mama dzwoni do mnie co niedzielę.', 'Mum calls me every Sunday.', 'dzwoni', 'i', '“co niedzielę” = every Sunday. ' + ROUTINE],
      ['Zadzwonię do ciebie jutro po pracy.', "I'll call you tomorrow after work.", 'Zadzwonię', 'p', 'One future action → perfective. Its “present” form means future.']]],
    ['oglądać', 'obejrzeć', 'watch', [
      ['Wieczorami oglądamy seriale.', 'In the evenings we watch TV series.', 'oglądamy', 'i', '“wieczorami” = in the evenings (habit). ' + ROUTINE],
      ['Obejrzałeś już ten film?', 'Have you watched that film yet?', 'Obejrzałeś|Obejrzałaś', 'p', '“już” = already/yet: is it done? → perfective.']]],
    ['uczyć się', 'nauczyć się', 'learn', [
      ['Uczę się polskiego od dwóch lat.', "I've been learning Polish for two years.", 'Uczę', 'i', '“od dwóch lat” = for two years and still going → imperfective present.'],
      ['Wreszcie nauczyłem się wszystkich przypadków.', "I've finally learnt all the cases.", 'nauczyłem|nauczyłam', 'p', '“wreszcie” = at last: the result is there → perfective.']]],
    ['wracać', 'wrócić', 'come back', [
      ['Zwykle wracam z pracy o piątej.', 'I usually get back from work at five.', 'wracam', 'i', '“zwykle” = usually. ' + ROUTINE],
      ['Wrócę dziś późno.', "I'll be back late today.", 'Wrócę', 'p', 'One future event → perfective future.']]],
    ['otwierać', 'otworzyć', 'open', [
      ['Codziennie rano otwieram okno.', 'Every morning I open the window.', 'otwieram', 'i', '“codziennie rano” = every morning. ' + ROUTINE],
      ['Otwórz okno, proszę.', 'Open the window, please.', 'Otwórz', 'p', 'A one-off request → perfective imperative.']]],
    ['zamykać', 'zamknąć', 'close', [
      ['Nie zamykaj drzwi, zaraz wracam.', "Don't close the door, I'll be right back.", 'zamykaj', 'i', '“Don’t …!” (nie + imperative) is normally imperfective.'],
      ['Zamknąłeś drzwi na klucz?', 'Did you lock the door?', 'Zamknąłeś|Zamknęłaś', 'p', 'Is it done? One action with a result → perfective.']]],
    ['wysyłać', 'wysłać', 'send', [
      ['Co miesiąc wysyłamy raport do dowództwa.', 'Every month we send a report to command.', 'wysyłamy', 'i', '“co miesiąc” = every month. ' + ROUTINE],
      ['Wysłałem ci maila godzinę temu.', 'I sent you an email an hour ago.', 'Wysłałem|Wysłałam', 'p', 'One finished action at a point in time → perfective.']]],
    ['sprawdzać', 'sprawdzić', 'check', [
      ['Przed każdym lotem technicy sprawdzają podwozie.', 'Before every flight the technicians check the landing gear.', 'sprawdzają', 'i', '“przed każdym lotem” = before every flight. ' + ROUTINE],
      ['Sprawdź, czy wszystko działa.', 'Check that everything works.', 'Sprawdź', 'p', 'One specific task → perfective imperative.']]],
    ['naprawiać', 'naprawić', 'repair', [
      ['Mechanik naprawiał samochód przez cały dzień.', 'The mechanic was repairing the car all day.', 'naprawiał', 'i', '“przez cały dzień” = all day (duration, maybe not finished) → imperfective.'],
      ['Mechanik w końcu naprawił samochód.', 'The mechanic finally fixed the car.', 'naprawił', 'p', '“w końcu” = finally: it works now → perfective.']]],
    ['odpoczywać', 'odpocząć', 'rest', [
      ['W weekendy zawsze odpoczywam.', 'At weekends I always rest.', 'odpoczywam', 'i', '“w weekendy, zawsze” = routine → imperfective.'],
      ['Odpocznij chwilę, zanim pojedziesz dalej.', 'Rest a moment before you drive on.', 'Odpocznij', 'p', 'One short, complete rest → perfective imperative.']]],
    ['mówić', 'powiedzieć', 'speak, say', [
      ['Mówisz po angielsku?', 'Do you speak English?', 'Mówisz', 'i', 'Ability or general activity → imperfective (mówić). powiedzieć = say one specific thing.'],
      ['Powiedz mi prawdę.', 'Tell me the truth.', 'Powiedz', 'p', 'Say one specific thing → powiedzieć (perfective).']]],
    ['brać', 'wziąć', 'take', [
      ['Codziennie biorę witaminy.', 'I take vitamins every day.', 'biorę', 'i', '“codziennie” = every day. ' + ROUTINE],
      ['Weź parasol, będzie padać.', "Take an umbrella, it's going to rain.", 'Weź', 'p', 'One specific action → perfective imperative.']]],
    ['dawać', 'dać', 'give', [
      ['Babcia zawsze daje mi słoiki z ogórkami.', 'Grandma always gives me jars of pickles.', 'daje', 'i', '“zawsze” = always. ' + ROUTINE],
      ['Dam ci znać jutro.', "I'll let you know tomorrow.", 'Dam', 'p', 'One future action → perfective future (dać znać = let know).']]],
    ['pomagać', 'pomóc', 'help', [
      ['Często pomagam sąsiadce w zakupach.', 'I often help my neighbour with her shopping.', 'pomagam', 'i', '“często” = often. ' + ROUTINE],
      ['Pomóż mi z tą walizką.', 'Help me with this suitcase.', 'Pomóż', 'p', 'One specific bit of help, right now → perfective imperative.']]],
    ['spotykać się', 'spotkać się', 'meet', [
      ['Spotykamy się co piątek.', 'We meet every Friday.', 'Spotykamy', 'i', '“co piątek” = every Friday. ' + ROUTINE],
      ['Spotkajmy się jutro o szóstej.', "Let's meet tomorrow at six.", 'Spotkajmy', 'p', 'One meeting → perfective (spotkajmy = let’s meet).']]],
    ['zapominać', 'zapomnieć', 'forget', [
      ['Ciągle zapominam o urodzinach brata.', "I keep forgetting my brother's birthday.", 'zapominam', 'i', '“ciągle” = constantly. ' + ROUTINE],
      ['Zapomniałem portfela!', "I've forgotten my wallet!", 'Zapomniałem|Zapomniałam', 'p', 'One event with a result (no wallet now) → perfective.']]],
    ['wydawać', 'wydać', 'spend', [
      ['Co miesiąc wydajemy dużo na rachunki.', 'Every month we spend a lot on bills.', 'wydajemy', 'i', '“co miesiąc” = every month. ' + ROUTINE],
      ['Wydałem całą pensję w tydzień.', 'I spent my whole salary in a week.', 'Wydałem|Wydałam', 'p', '“całą pensję” = all of it, gone → perfective.']]],
    ['odbierać', 'odebrać', 'pick up, answer', [
      ['Zwykle odbieram dzieci ze szkoły o trzeciej.', 'I usually pick the kids up from school at three.', 'odbieram', 'i', '“zwykle” = usually. ' + ROUTINE],
      ['Odbierz telefon, ktoś dzwoni!', "Answer the phone, someone's calling!", 'Odbierz', 'p', 'One action right now → perfective imperative.']]],
    ['przygotowywać', 'przygotować', 'prepare', [
      ['Właśnie przygotowuję prezentację.', "I'm just preparing the presentation.", 'przygotowuję', 'i', '“właśnie” + present = in progress right now → imperfective.'],
      ['Przygotowałem już prezentację na jutro.', "I've already prepared the presentation for tomorrow.", 'Przygotowałem|Przygotowałam', 'p', '“już” = already done → perfective.']]],
    ['zgłaszać', 'zgłosić', 'report', [
      ['Piloci zawsze zgłaszają usterki technikom.', 'Pilots always report faults to the technicians.', 'zgłaszają', 'i', '“zawsze” = always. ' + ROUTINE],
      ['Zgłoś tę usterkę od razu.', 'Report this fault right away.', 'Zgłoś', 'p', 'One specific report, “od razu” = right away → perfective.']]],
    ['wymieniać', 'wymienić', 'replace, exchange', [
      ['Olej wymieniamy co dziesięć tysięcy kilometrów.', 'We change the oil every ten thousand kilometres.', 'wymieniamy', 'i', '“co dziesięć tysięcy km” = at regular intervals. ' + ROUTINE],
      ['Wczoraj wymieniłem opony na zimowe.', 'Yesterday I changed to winter tyres.', 'wymieniłem|wymieniłam', 'p', 'One finished job → perfective.']]],
    ['podpisywać', 'podpisać', 'sign', [
      ['Dyrektor podpisuje dokumenty w każdy poniedziałek.', 'The director signs documents every Monday.', 'podpisuje', 'i', '“w każdy poniedziałek” = every Monday. ' + ROUTINE],
      ['Podpisz tutaj, proszę.', 'Sign here, please.', 'Podpisz', 'p', 'A one-off request → perfective imperative.']]],
    ['zaczynać', 'zacząć', 'begin', [
      ['Zwykle zaczynam pracę o siódmej.', 'I usually start work at seven.', 'zaczynam', 'i', '“zwykle” = usually. ' + ROUTINE],
      ['Film już się zaczął.', 'The film has already started.', 'zaczął', 'p', '“już” = already happened → perfective.']]],
    ['kończyć', 'skończyć', 'finish', [
      ['Codziennie kończę pracę o czwartej.', 'Every day I finish work at four.', 'kończę', 'i', '“codziennie” = every day. ' + ROUTINE],
      ['Skończyłeś już raport?', 'Have you finished the report yet?', 'Skończyłeś|Skończyłaś', 'p', '“już” = is it done? → perfective.']]],
    ['przyjeżdżać', 'przyjechać', 'arrive', [
      ['Ten pociąg zawsze przyjeżdża z opóźnieniem.', 'This train always arrives late.', 'przyjeżdża', 'i', '“zawsze” = always. ' + ROUTINE],
      ['Przyjadę do was w sobotę.', "I'll come to see you (plural) on Saturday.", 'Przyjadę', 'p', 'One future trip → perfective future.']]],
    ['tłumaczyć', 'przetłumaczyć', 'translate', [
      ['Przez godzinę tłumaczyłem ten dokument.', 'I spent an hour translating this document.', 'tłumaczyłem|tłumaczyłam', 'i', '“przez godzinę” = for an hour. Duration → imperfective.'],
      ['Przetłumaczyłem cały dokument.', "I've translated the whole document.", 'Przetłumaczyłem|Przetłumaczyłam', 'p', '“cały dokument” = all of it, finished → perfective.']]],
    ['płacić', 'zapłacić', 'pay', [
      ['Zawsze płacę kartą.', 'I always pay by card.', 'płacę', 'i', '“zawsze” = always. ' + ROUTINE],
      ['Zapłaciłeś już rachunek za prąd?', 'Have you paid the electricity bill yet?', 'Zapłaciłeś|Zapłaciłaś', 'p', '“już” = is it done? → perfective.']]],
    ['gotować', 'ugotować', 'cook', [
      ['Kiedy przyszli goście, właśnie gotowałam obiad.', 'When the guests arrived, I was cooking lunch.', 'gotowałam|gotowałem', 'i', 'Action in progress when something else happened → imperfective.'],
      ['Ugotowałam zupę na cały tydzień.', 'I made soup for the whole week.', 'Ugotowałam|Ugotowałem', 'p', 'The soup is ready: a finished result → perfective.']]],
    ['budzić się', 'obudzić się', 'wake up', [
      ['Codziennie budzę się o szóstej.', 'Every day I wake up at six.', 'budzę', 'i', '“codziennie” = every day. ' + ROUTINE],
      ['Nagle obudziłem się w środku nocy.', 'Suddenly I woke up in the middle of the night.', 'obudziłem|obudziłam', 'p', '“nagle” = suddenly: one sudden event → perfective.']]],
    ['widzieć', 'zobaczyć', 'see', [
      ['Bez okularów nic nie widzę.', "I can't see anything without my glasses.", 'widzę', 'i', 'A state or ability → widzieć (imperfective).'],
      ['Nagle zobaczyłem starego kolegę.', 'Suddenly I saw an old friend.', 'zobaczyłem|zobaczyłam', 'p', '“nagle” = suddenly: one moment → zobaczyć (perfective).']]]
  ];

  /* lemma → { aspect: 'impf'|'pf', partner } */
  const index = {};
  PAIRS.forEach(([i, p]) => { index[i] = { aspect: 'impf', partner: p }; index[p] = { aspect: 'pf', partner: i }; });

  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  /* one sentence → gap-fill parts */
  function gap(pair, s) {
    const [impf, pf] = pair, [pl, en, hit, a, why] = s;
    const first = hit.split('|')[0];
    const m = pl.match(new RegExp('(^|[^\\p{L}])(' + escRe(first) + ')(?=$|[^\\p{L}])', 'u'));
    if (!m) return null;
    const i = m.index + m[1].length;
    return { before: pl.slice(0, i), after: pl.slice(i + first.length), answers: hit.split('|'), hint: `${impf} / ${pf}`, en, why, aspect: a };
  }

  App.aspectPairs = { list: PAIRS, index, gap };

  /* Grammar lesson built from the pairs (added to the Grammar tab) */
  if (App.lessons) {
    const items = [];
    PAIRS.forEach(pair => pair[3].forEach(s => { const g = gap(pair, s); if (g) items.push([g.before, g.answers.join('|'), g.after, g.hint, g.en, g.why, s[0]]); }));
    App.lessons.list.splice(2, 0, {
      id: 'g-aspect-ctx', title: 'Aspect in context', level: 'B1',
      intro: 'Each sentence gives you both verbs of a pair. Look for the signal word and choose: process/routine (imperfective) or one finished action (perfective). Then put it in the right form.',
      rules: [
        'Imperfective signals: codziennie, często, zawsze, zwykle, co tydzień, ciągle, przez (godzinę), od (dwóch lat), właśnie (+ present), kiedy… (background).',
        'Perfective signals: już, w końcu, wreszcie, nagle, cały/całą (the whole thing), od razu, one specific request (Proszę…, Zamknij…).',
        'Perfective verbs have no present: zadzwonię, wrócę, przyjadę = future.',
        'Always imperfective: after zacząć / skończyć / przestać, after nie musisz / nie trzeba, and usually in “Don’t …!” (Nie zamykaj!).',
        'Pairs: robić/zrobić, pisać/napisać, kupować/kupić, brać/wziąć, mówić/powiedzieć, widzieć/zobaczyć…'
      ],
      items
    });
    App.lessons.total = App.lessons.list.reduce((n, l) => n + l.items.length, 0);
  }
})(self.App = self.App || {});
