/* grammar-lessons.js — grammar topics from my tutor's worksheets (+ key B1 points).
   Each lesson: rules (short lines shown on the Grammar tab) and items (gap-fill cards).
   Item: [text before gap, answer(s) separated by "|", text after gap, hint, English, why]
   Cards created from items go into the same daily review queue as words. */
(function (App) {
  const LESSONS = [
    {
      id: 'g-skladac', title: 'Składać / złożyć', level: 'A2–B1',
      intro: 'One verb, eight meanings. Imperfective składać = process or routine; perfective złożyć = done, with a result.',
      rules: [
        'Assemble: Składam szafę. · Fold: Składam ubrania, kartkę na pół.',
        'Submit: Składam wniosek (o + acc.), reklamację, skargę, podanie.',
        'Offer: Składam życzenia / gratulacje / kondolencje (z okazji + gen.).',
        'Ceremonial: składać przysięgę, hołd, zeznania. · Sign: złożyć podpis = podpisać.',
        'składać się z + gen. = consist of (imperfective only: no “złożyć się z”).',
        'składać się na + acc. = chip in: Składamy się na prezent.',
        'złożę, złożysz, złoży… = future (perfective has no present).',
        'Family: kłaść/położyć (put), odkładać/odłożyć (save, postpone), zakładać/założyć (put on, found), rozkładać/rozłożyć (unfold).'
      ],
      items: [
        ['Polska ', 'składa się', ' z szesnastu województw.', 'składać (się) · consist of', 'Poland consists of 16 provinces.', 'składać się z + genitive. Only imperfective in this meaning.'],
        ['Muszę ', 'złożyć', ' reklamację w sklepie.', 'składać / złożyć', 'I have to make a complaint at the shop.', 'muszę + one specific action → perfective infinitive.'],
        ['Dzieci ', 'składają', ' klocki Lego.', 'składać / złożyć · right now', 'The children are putting Lego together.', 'A process in progress → imperfective; oni → -ają.'],
        ['Proszę tutaj ', 'złożyć', ' podpis.', 'składać / złożyć · sign', 'Please sign here.', 'Proszę + perfective infinitive = polite one-off request. złożyć podpis = podpisać.'],
        ['Wczoraj ', 'złożyłem|złożyłam', ' dokumenty w urzędzie.', 'składać / złożyć · ja · yesterday', 'Yesterday I submitted the documents at the office.', '“wczoraj” + finished result (the documents are there) → perfective past.'],
        ['Teraz ', 'składam', ' meble w salonie.', 'składać / złożyć · ja · now', "I'm assembling furniture in the living room now.", '“teraz” → process → imperfective present.'],
        ['Codziennie ', 'składam', ' ubrania po praniu.', 'składać / złożyć · ja · every day', 'Every day I fold the clothes after the wash.', '“codziennie” → routine → imperfective.'],
        ['Wszyscy ', 'złożyliśmy się', ' na prezent dla dowódcy.', 'składać się na · my · past', 'We all chipped in for a present for the commander.', 'składać się na = chip in. One finished action → perfective; my → -liśmy.'],
        ['Chciałbym ', 'złożyć', ' panu gratulacje z okazji awansu.', 'składać / złożyć · offer', "I'd like to congratulate you on your promotion.", 'składać gratulacje = offer congratulations; one occasion → perfective. z okazji + gen.'],
        ['Nasza jednostka składa się z dwunastu ', 'żołnierzy', '.', 'żołnierz · genitive plural', 'Our unit consists of twelve soldiers.', 'z + genitive; after dwunastu the noun is genitive plural.'],
        ['W każdą niedzielę moja żona ', 'składa', ' pranie.', 'składać / złożyć · ona · every Sunday', 'Every Sunday my wife folds the laundry.', '“w każdą niedzielę” = routine → imperfective.'],
        ['Jutro ', 'złożę', ' wniosek o wizę.', 'składać / złożyć · ja · tomorrow', "Tomorrow I'll submit the visa application.", 'One future action with a result → perfective “present” form = future. wniosek o + acc.'],
        ['Odkładam pieniądze ', 'na', ' nowy samochód.', 'preposition · saving for', "I'm saving money for a new car.", 'odkładać na + accusative = save for.'],
        ['Kiedy przeprowadzałem się z Florydy, koledzy ', 'złożyli się', ' na prezent dla mnie.', 'składać się na · oni (men) · past', 'When I was moving from Florida, my colleagues chipped in for a present for me.', 'koledzy (men) → -li. One finished collection → perfective.']
      ]
    },
    {
      id: 'g-aspect', title: 'Aspect: process or result?', level: 'B1',
      intro: 'Almost every verb has an imperfective (process, routine) and a perfective (one completed action, result) partner.',
      rules: [
        'Imperfective signals: codziennie, zawsze, często, zwykle, teraz, długo, przez dwie godziny, w trakcie.',
        'Perfective signals: już, wreszcie, w końcu, nagle, jutro (one time), do końca, za chwilę.',
        'muszę / chcę / mogę + perfective for one specific task (Muszę złożyć wniosek).',
        'Perfective present form = future: napiszę (I will write). Imperfective future: będę pisać / pisał.',
        'Background (ndk.) interrupted by an event (dk.): Kiedy piłem kawę, zadzwonił dowódca.',
        'Pairs by prefix (pisać → napisać), suffix (sprawdzać → sprawdzić, pokazywać → pokazać) or different root (brać → wziąć, mówić → powiedzieć, oglądać → obejrzeć).'
      ],
      items: [
        ['Wczoraj długo ', 'oglądałam|oglądałem', ' wyniki testów.', 'oglądać / obejrzeć · ja · past', 'Yesterday I spent a long time looking at the test results.', '“długo” → process → imperfective.'],
        ['Marek już ', 'napisał', ' pierwszą część raportu.', 'pisać / napisać · on · past', 'Marek has already written the first part of the report.', '“już” → result → perfective.'],
        ['Co tydzień ', 'sprawdzamy', ' anteny.', 'sprawdzać / sprawdzić · my', 'We check the antennas every week.', '“co tydzień” → routine → imperfective.'],
        ['Jutro ', 'przygotuję', ' raport i wyślę go dowódcy.', 'przygotowywać / przygotować · ja · future', "Tomorrow I'll prepare the report and send it to the commander.", 'One future action with a result → perfective future.'],
        ['Kiedy ', 'piłem|piłam', ' kawę, zadzwonił dowódca.', 'pić / wypić · ja · past', 'While I was drinking coffee, the commander called.', 'Background action interrupted by a single event → imperfective.'],
        ['Nowy żołnierz ', 'przyszedł', ' wczoraj.', 'przychodzić / przyjść · on · past', 'The new soldier arrived yesterday.', 'One completed event → perfective.'],
        ['Codziennie ', 'robię', ' kawę dla zespołu.', 'robić / zrobić · ja', 'Every day I make coffee for the team.', '“codziennie” → imperfective.'],
        ['Przed jedenastą musimy ', 'wyjaśnić', ' technikom nowe procedury.', 'wyjaśniać / wyjaśnić', 'Before eleven we have to explain the new procedures to the technicians.', 'musimy + one task with a deadline → perfective.'],
        ['Lekarz ', 'zbadał', ' Marka.', 'badać → perfective · past', 'The doctor examined Marek.', 'badać ↔ zbadać (prefix z-). Perfective has no present, so use the past.'],
        ['Lekarz ', 'wypisywał', ' receptę.', 'wypisać → imperfective · past', 'The doctor was writing out the prescription.', 'The partner of wypisać is wypisywać, not pisać (the prefix wy- stays).'],
        ['Marek ', 'poszedł', ' do przychodni.', 'iść → perfective · past', 'Marek went to the clinic.', 'iść ↔ pójść (different root): poszedł.'],
        ['W przyszłym tygodniu ', 'będziemy testować|będziemy testowali|będziemy testowały', ' nowe oprogramowanie.', 'testować / przetestować · my · future process', "Next week we'll be testing the new software.", 'Ongoing future activity → będę/będziemy + imperfective.'],
        ['Nie mógł ', 'znaleźć', ' portfela.', 'szukać / znaleźć · could not find', "He couldn't find his wallet.", 'móc + perfective for one result; negation → genitive (portfela).']
      ]
    },
    {
      id: 'g-motion', title: 'Verbs of motion', level: 'B1',
      intro: 'Polish splits “go” by walking vs riding and one trip vs routine. Prefixes add direction.',
      rules: [
        'On foot: iść (one way, now) · chodzić (routine, back and forth) · pójść (one trip, done/future).',
        'By vehicle: jechać · jeździć · pojechać. By plane: lecieć · latać · polecieć.',
        'Skill or habit → jeździć / chodzić: Umiem jeździć na nartach.',
        'Prefixes: przy- arrive, od- depart, wy- leave, w- enter, prze- through, do- reach, z- get off / pull over.',
        'Transport: wsiąść do pociągu, wysiąść z pociągu, przesiąść się w Łodzi (w + loc.).'
      ],
      items: [
        ['Codziennie ', 'jeżdżę', ' do pracy samochodem.', 'jechać / jeździć / pojechać · ja', 'Every day I drive to work.', 'Routine → jeździć. Watch the spelling: jeździć → jeżdżę.'],
        ['Teraz ', 'jadę', ' ulicą Puławską.', 'jechać / jeździć / pojechać · ja', "I'm driving along Puławska Street right now.", 'Now, one direction → jechać.'],
        ['Wczoraj Marek ', 'jechał', ' za szybko i dostał mandat.', 'jechać / jeździć / pojechać · on · past', 'Yesterday Marek was driving too fast and got a fine.', 'One specific drive (background to the fine) → jechał.'],
        ['W Polsce często ', 'jeździmy', ' pociągiem.', 'jechać / jeździć / pojechać · my', 'In Poland we often travel by train.', '“często” → repeated → jeździć.'],
        ['Jutro ', 'pojadę|jadę', ' do Krakowa na weekend.', 'jechać / jeździć / pojechać · ja · tomorrow', "Tomorrow I'm going to Kraków for the weekend.", 'One future trip → pojadę (jadę is also fine for a fixed plan).'],
        ['Czy umiesz ', 'jeździć', ' na rowerze?', 'jechać / jeździć · skill', 'Can you ride a bike?', 'Skill → jeździć.'],
        ['Teraz ', 'idę', ' do sklepu, wrócę za chwilę.', 'iść / chodzić · ja · on foot', "I'm going to the shop now, I'll be back in a moment.", 'Now, on foot, one direction → iść.'],
        ['Codziennie ', 'chodzę', ' na spacer z psem.', 'iść / chodzić · ja · on foot', 'Every day I go for a walk with the dog.', 'Routine on foot → chodzić.'],
        ['Musi pan ', 'przesiąść się', ' w Łodzi.', 'change trains', 'You have to change in Łódź.', 'przesiąść się w + locative (w Łodzi).'],
        ['Musi pan ', 'wsiąść', ' do pociągu Intercity.', 'get on', 'You have to get on the Intercity train.', 'wsiąść do + genitive · wysiąść z + genitive.'],
        ['Następny pociąg ', 'odjeżdża', ' za dwie godziny.', 'departs', 'The next train leaves in two hours.', 'od- = away: odjeżdżać (train departs).'],
        ['Jak ', 'dojechać', ' do Dworca Centralnego?', 'get to (by vehicle)', 'How do I get to Warsaw Central Station?', 'do- = reach: dojechać do + gen.'],
        ['Kierowca ', 'zjechał', ' na pobocze.', 'pull over · past', 'The driver pulled over to the side of the road.', 'z- = off: zjechać na pobocze.']
      ]
    },
    {
      id: 'g-participles', title: 'Gerunds & -ąc / -wszy', level: 'B1–B2',
      intro: 'Verbal nouns (-nie, -cie) work like English “-ing” nouns. Adverbial participles join two actions by the same person.',
      rules: [
        'Verbal noun: czytać → czytanie, pływać → pływanie, zrobić → zrobienie, pić → picie. Declines like a neuter noun: po zrobieniu, zakaz palenia.',
        '-ąc (from imperfective) = while doing: take the oni form + c: czytają → czytając, jadą → jadąc.',
        '-wszy / -łszy (from perfective) = having done: zrobił → zrobiwszy, kupił → kupiwszy, przyszedł → przyszedłszy.',
        'Both actions must have the same subject.',
        '-wszy forms are bookish; in speech say: Kiedy przyszedł… / Po zrobieniu…'
      ],
      items: [
        ['Lubię ', 'czytanie', ' książek.', 'czytać → verbal noun', 'I like reading books.', 'czytać → czytanie (-nie). Object after a verbal noun is genitive: książek.'],
        ['', 'Pływanie', ' to moje hobby.', 'pływać → verbal noun', 'Swimming is my hobby.', 'pływać → pływanie.'],
        ['Zakaz ', 'palenia', '!', 'palić → verbal noun · genitive', 'No smoking!', 'palenie → genitive after zakaz: palenia.'],
        ['Po ', 'zrobieniu', ' badania lekarz wypisał receptę.', 'zrobić → verbal noun · after', 'After doing the examination, the doctor wrote a prescription.', 'zrobienie → po + locative: po zrobieniu.'],
        ['', 'Słuchając', ' muzyki, sprzątam mieszkanie.', 'słuchać · while', 'I clean the flat while listening to music.', 'słuchają → słuchając (same time, same subject).'],
        ['', 'Jadąc', ' do pracy, słucham podcastów.', 'jechać · while', 'While driving to work, I listen to podcasts.', 'jadą → jadąc.'],
        ['Lekarz bada Marka, ', 'widząc', ', że jest zmęczony.', 'widzieć · while', 'The doctor examines Marek, seeing that he is tired.', 'widzą → widząc.'],
        ['', 'Pijąc', ' kawę, czytam wiadomości.', 'pić · while', 'I read the news while drinking coffee.', 'piją → pijąc.'],
        ['', 'Przyszedłszy', ' do gabinetu, Marek siada na krześle.', 'przyjść · having done', 'Having come into the office, Marek sits down on a chair.', 'przyszedł → przyszedłszy (consonant before -ł → -łszy).'],
        ['', 'Zrobiwszy', ' badanie, lekarz wypisuje receptę.', 'zrobić · having done', 'Having done the examination, the doctor writes the prescription.', 'zrobił → zrobiwszy: first one action, then the other.'],
        ['Marek wraca do domu, ', 'kupiwszy', ' leki.', 'kupić · having done', 'Marek goes home, having bought the medicine.', 'kupił → kupiwszy.'],
        ['', 'Odpocząwszy', ' dwa dni, Marek czuje się lepiej.', 'odpocząć · having done', 'Having rested for two days, Marek feels better.', 'odpoczął → odpocząwszy.']
      ]
    },
    {
      id: 'g-passive', title: 'Passive voice', level: 'B1–B2',
      intro: 'być + participle = process or state; zostać + perfective participle = one result. Rare in speech, common in news and official texts.',
      rules: [
        'być + imperfective participle: Marek jest badany przez lekarza.',
        'zostać + perfective participle: Recepta została wypisana. Lot został odwołany.',
        'Doer: przez + accusative (przez lekarza).',
        'Participle agrees: badany (m.), wypisana (f.), wypisane (n.), kupowane (pl.).',
        'Watch out: pita (from pić, drink) ≠ pyta (from pytać, ask).'
      ],
      items: [
        ['Marek jest ', 'badany', ' przez lekarza.', 'badać · passive', 'Marek is being examined by the doctor.', 'być + imperfective participle; Marek (m.) → -ny.'],
        ['Recepta ', 'została', ' wypisana.', 'zostać · past · one result', 'The prescription was written out.', 'zostać + perfective participle; recepta (f.) → została.'],
        ['Recepta jest ', 'wypisywana', ' przez lekarza.', 'wypisywać · process', 'The prescription is being written by the doctor.', 'Process → imperfective participle wypisywana (wypisana = already done).'],
        ['Leki są ', 'kupowane', ' przez Marka.', 'kupować · plural', 'The medicines are being bought by Marek.', 'leki (pl., non-personal) → -ne.'],
        ['Lot został ', 'odwołany', '.', 'odwołać', 'The flight has been cancelled.', 'zostać + perfective participle; lot (m.) → -ny.'],
        ['Dom został ', 'zbudowany', ' w 1920 roku.', 'zbudować', 'The house was built in 1920.', 'zostać + perfective participle.'],
        ['Woda jest ', 'pita', ' przez Marka.', 'pić · passive', 'The water is drunk by Marek.', 'pić → pity/pita. Not “pyta” (pytać = ask)! Poles would usually say: Marek pije dużo wody.'],
        ['', 'Wprowadzono', ' nowe zasady bezpieczeństwa.', 'wprowadzić · impersonal past', 'New security rules were introduced.', 'The -no/-to form = impersonal “it was done”: wprowadzono, zrobiono, zamknięto.']
      ]
    },
    {
      id: 'g-cases', title: 'Cases after verbs & prepositions', level: 'A2–B1',
      intro: 'Learn each verb or preposition together with the case it takes (rekcja).',
      rules: [
        'Genitive: do, z (from), od, bez, dla, u, około, podczas · szukać, bać się, słuchać, potrzebować, uczyć się, brakować · after negation: nie mam czasu.',
        'Dative (komu? czemu?): dawać, pomagać, dziękować, zapobiegać · przyjaciołom, szefowi.',
        'Accusative: mieć, widzieć, kupić · na (purpose), przez, za (płacić za), o (wniosek o), w + days (we wtorek).',
        'Instrumental: z (with), przed, za, nad, pod, między · być + noun: Jestem żołnierzem.',
        'Locative: w, na (where?), o (talk about), po (after), przy.'
      ],
      items: [
        ['Lubię słuchać ', 'muzyki', ' klasycznej.', 'muzyka · słuchać + ?', 'I like listening to classical music.', 'słuchać + genitive: muzyka → muzyki.'],
        ['Marek boi się ', 'gorączki', '.', 'gorączka · bać się + ?', 'Marek is afraid of a fever.', 'bać się + genitive.'],
        ['Szukam ', 'portfela', '.', 'portfel · szukać + ?', "I'm looking for my wallet.", 'szukać + genitive.'],
        ['Nie mam ', 'dowodu osobistego', '.', 'dowód osobisty · negation', "I don't have my ID card.", 'Negation → genitive: dowód osobisty → dowodu osobistego.'],
        ['Nie mógł znaleźć ', 'karty bankowej', '.', 'karta bankowa · negation', "He couldn't find his bank card.", 'Negation → genitive (feminine -y / -ej).'],
        ['Lekarz mówi o ', 'badaniach', '.', 'badania · o + ?', 'The doctor talks about the tests.', 'mówić o + locative; plural -ach.'],
        ['Marek wraca do domu z ', 'lekami', '.', 'leki · z (with) + ?', 'Marek comes home with the medicine.', 'z = with → instrumental; plural -ami.'],
        ['Co miesiąc składam dokumenty ', 'szefowi', '.', 'szef · to whom?', 'Every month I hand in documents to my boss.', 'To a person → dative (komu?): szefowi. To an institution: do urzędu.'],
        ['Armia nie zapłaci ', 'za', ' bagaż podręczny.', 'preposition · pay for', "The army won't pay for carry-on baggage.", 'płacić / zapłacić za + accusative.'],
        ['Złożył wniosek ', 'o', ' paszport.', 'preposition · apply for', 'He applied for a passport.', 'wniosek o + accusative.'],
        ['Przepraszamy ', 'za', ' opóźnienie.', 'preposition · sorry for', 'We apologise for the delay.', 'przepraszać za + accusative.'],
        ['Po trzydziestu ', 'minutach', ' dostał SMS-a.', 'minuty · po (after) + ?', 'After thirty minutes he got a text.', 'po = after → locative: minutach.'],
        ['Szczepienia zapobiegają ', 'chorobom', '.', 'choroby · zapobiegać + ?', 'Vaccinations prevent diseases.', 'zapobiegać + dative; plural -om.'],
        ['Dziękuję ', 'przyjaciołom', ' za pomoc.', 'przyjaciele · to whom?', 'I thank my friends for their help.', 'dziękować + dative; plural -om: przyjaciołom, kolegom, żołnierzom.'],
        ['Musisz zadzwonić ', 'na', ' policję!', 'preposition · call the police', 'You have to call the police!', 'dzwonić / zadzwonić na policję (na + accusative) · do kogoś (to a person).']
      ]
    },
    {
      id: 'g-dates', title: 'Dates & time', level: 'A2–B1',
      intro: 'When? → ordinal in the genitive + month in the genitive. Days and months take small letters.',
      rules: [
        'Kiedy? jedenastego września (genitive) · Jaki jest dzisiaj dzień? jedenasty września (nominative).',
        'Months (gen.): stycznia, lutego, marca, kwietnia, maja, czerwca, lipca, sierpnia, września, października, listopada, grudnia.',
        'Days: w poniedziałek, we wtorek, w środę, w czwartek, w piątek, w sobotę, w niedzielę (w + acc.).',
        'Last / next: w zeszłą sobotę, w zeszłym tygodniu · w przyszłą sobotę, w przyszłym tygodniu.',
        'Year: w 2001 roku = w dwa tysiące pierwszym roku (only the last numbers are ordinal).',
        'Time: o jedenastej (o + locative ordinal). Genitive of time: ostatniej nocy.'
      ],
      items: [
        ['To się stało ', 'jedenastego', ' września.', '11 · when?', 'It happened on 11 September.', 'When? → ordinal in the genitive: jedenastego.'],
        ['Dzisiaj jest ', 'trzydziesty pierwszy', ' sierpnia.', '31 · what date is it?', 'Today is the 31st of August.', 'Naming the date → nominative ordinal: trzydziesty pierwszy.'],
        ['Urodziłem się ', 'piątego', ' marca.', '5 · when?', 'I was born on 5 March.', 'When? → genitive: piątego.'],
        ['', 'We', ' wtorek pojechaliśmy do Gettysburga.', 'on Tuesday', 'On Tuesday we drove to Gettysburg.', 'w + accusative for days; “we” before w- (we wtorek).'],
        ['W ', 'zeszłą', ' sobotę zrobiłem kiszoną kapustę.', 'last Saturday', 'Last Saturday I made sauerkraut.', 'w zeszłą sobotę (accusative, feminine).'],
        ['W ', 'przyszłym', ' tygodniu jadę do Krakowa.', 'next week', "Next week I'm going to Kraków.", 'w przyszłym tygodniu (locative) = next week, from now. “W następnym tygodniu” = the following week, after some other time (e.g. a trip).'],
        ['Spotkanie jest o ', 'jedenastej', '.', '11:00', 'The meeting is at eleven.', 'o + locative ordinal (feminine, godzina understood).'],
        ['Wydarzyło się to w dwa tysiące ', 'pierwszym', ' roku.', '2001 · in', 'It happened in 2001.', 'w + locative; only the last number is an ordinal: pierwszym.'],
        ['Ostatniej ', 'nocy', ' dwóch przyjaciół wypiło dużo piwa.', 'last night', 'Last night two friends drank a lot of beer.', 'Genitive of time: ostatniej nocy.'],
        ['Polska odzyskała niepodległość jedenastego ', 'listopada', ' 1918 roku.', 'November · when?', 'Poland regained independence on 11 November 1918.', 'Month in the genitive: listopad → listopada.']
      ]
    },
    {
      id: 'g-traps', title: 'Everyday traps', level: 'A2–B1',
      intro: 'The mistakes that came up most in my lessons.',
      rules: [
        'być + noun → instrumental: Jestem żołnierzem. (but: To jest tragedia.)',
        'swój when the owner is the subject: Dostał SMS-a od swojej dziewczyny.',
        'Polite form to strangers: pan / pani / państwo + 3rd person: Czy może pan…?',
        'dwóch / pięciu + genitive + verb in neuter singular: Dwóch przyjaciół wypiło…',
        'który agrees with the noun: mieszkanie, które… · dom, który… · ulica, która…',
        'Easy to confuse: zginać / zginąć (bend / die) · zastrzec / zastrzelić (block / shoot) · sprawca / sprawa · szkolenie / trening · wpadać / wypadać · kiedyś / kiedykolwiek.',
        'Commas always before że, bo, ponieważ, kiedy, który, gdzie, żeby, jeśli, chociaż, mimo że, zanim (not before i, oraz, lub, albo).'
      ],
      items: [
        ['Jestem ', 'żołnierzem', '.', 'żołnierz · być + ?', "I'm a soldier.", 'być + noun → instrumental.'],
        ['Warszawa jest ', 'stolicą', ' Polski.', 'stolica · być + ?', 'Warsaw is the capital of Poland.', 'być + noun → instrumental: stolicą.'],
        ['9/11 było wielką ', 'tragedią', '.', 'tragedia · być + ?', '9/11 was a great tragedy.', 'być + noun → instrumental (but “To jest tragedia” uses the nominative).'],
        ['Dostał SMS-a od ', 'swojej', ' dziewczyny.', 'his own girlfriend', 'He got a text from his (own) girlfriend.', 'The owner is the subject → swój. “Od jego dziewczyny” = someone else’s girlfriend.'],
        ['Zapomniałem ', 'swojego', ' telefonu.', 'my own phone', 'I forgot my phone.', 'Owner = subject → swój. zapomnieć + genitive in standard Polish: swojego telefonu.'],
        ['Czy może ', 'pan', ' to powtórzyć?', 'polite · to a man', 'Could you repeat that?', 'Polite form: pan + 3rd person verb (może).'],
        ['Czy mają ', 'państwo', ' wcześniejszy lot?', 'polite · to a company / group', 'Do you have an earlier flight?', 'państwo + 3rd person plural (mają).'],
        ['Muszę ', 'zastrzec', ' kartę bankową.', 'block (not shoot!)', 'I have to block my bank card.', 'zastrzec kartę = block a card. zastrzelić = to shoot dead!'],
        ['Nie ', 'zginaj', ' tej kartki!', 'zginać · command', "Don't bend this sheet!", 'zginać = bend (zginaj!). zginąć = die / go missing.'],
        ['Dwóch moich przyjaciół ', 'wypiło', ' dużo piwa.', 'wypić · past', 'Two of my friends drank a lot of beer.', 'dwóch + genitive → verb in 3rd person singular neuter (-ło).'],
        ['Szukamy mieszkania, ', 'które', ' ma trzy pokoje.', 'which (mieszkanie)', "We're looking for a flat that has three rooms.", 'mieszkanie is neuter → które.'],
        ['Na ', 'początku', ' Stany Zjednoczone składały się z trzynastu stanów.', 'at the beginning', 'At the beginning the United States consisted of thirteen states.', 'na początku = at the beginning (porządek = order).'],
        ['', 'Kiedyś', ' byłem z przyjaciółmi w Kolorado.', 'once, some time ago', 'Once I was in Colorado with friends.', 'kiedyś = once / some time ago; kiedykolwiek = ever / whenever.'],
        ['Mam jutro ', 'szkolenie', ' z pierwszej pomocy.', 'training course', 'Tomorrow I have a first-aid training course.', 'szkolenie = (professional) training; trening = sports training.']
      ]
    },
    {
      id: 'g-agree', title: 'Jest potrzebna: adjectives that agree', level: 'B1',
      intro: 'In “Umowa jest potrzebna” the adjective does the describing after być, and it must match the noun: gender and number.',
      rules: [
        'Singular: masculine -y/-i (potrzebny, drogi) · feminine -a (potrzebna) · neuter -e (potrzebne).',
        'Plural, a group with at least one man: -i, often with a sound change: gotowy → gotowi, zadowolony → zadowoleni, zmęczony → zmęczeni.',
        'Plural, everything else (women, things, animals): -e: Dokumenty są gotowe. Kobiety są zmęczone.',
        'ja / ty / pan / pani: match the real person: Jestem gotowy (man) / gotowa (woman). Jest pani pewna?',
        'Word order is free: Umowa jest potrzebna = Potrzebna jest umowa. The ending still follows the noun.',
        'Who needs it goes in the dative: Potrzebna mi jest pomoc. Co ci jest potrzebne?',
        'Past: była potrzebna · był gotowy · było zamknięte · byli zmęczeni (men) · były zamknięte (others).',
        'Watch the noun: kolega, mężczyzna = masculine; muzeum = neuter; drzwi, okulary, pieniądze = always plural; -ość nouns = feminine.',
        'Some take a case: zadowolony z + gen. · podobny do + gen. · pełny + gen. · świadomy + gen. · zainteresowany + ins. · odpowiedzialny / wdzięczny za + acc.'
      ],
      items: [
        ['Do wynajmu mieszkania ', 'potrzebna', ' jest umowa.', 'potrzebny · umowa', 'A contract is needed to rent a flat.', 'umowa is feminine singular → -a.'],
        ['Czy ten formularz jest ', 'potrzebny', '?', 'potrzebny · formularz', 'Is this form needed?', 'formularz is masculine → -y.'],
        ['Do paszportu ', 'potrzebne', ' są dwa zdjęcia.', 'potrzebny · zdjęcia', 'Two photos are needed for a passport.', 'zdjęcia = plural, not men → -e.'],
        ['W firmie ', 'potrzebni', ' są nowi informatycy.', 'potrzebny · informatycy', 'The company needs new IT specialists.', 'A group of men → potrzebny becomes potrzebni.'],
        ['Czy to zaświadczenie jest ', 'konieczne', '?', 'konieczny · zaświadczenie', 'Is this certificate necessary?', 'Nouns ending in -nie / -cie are neuter → -e.'],
        ['Kochanie, jesteś ', 'gotowa', '?', 'gotowy · to a woman', 'Darling, are you ready?', 'With ja / ty the adjective matches the person: a woman → -a.'],
        ['Żołnierze są ', 'gotowi', ' do akcji.', 'gotowy · żołnierze', 'The soldiers are ready for action.', 'Men in the plural: gotowy → gotowi.'],
        ['Przepraszam, czy to miejsce jest ', 'wolne', '?', 'wolny · miejsce', 'Excuse me, is this seat free?', 'miejsce is neuter → -e.'],
        ['Apteka jest już ', 'zamknięta', '.', 'zamknięty · apteka', 'The pharmacy is already closed.', 'apteka is feminine → -a.'],
        ['Drzwi są ', 'otwarte', '.', 'otwarty · drzwi', 'The door is open.', 'drzwi is always plural (and not men) → -e, with są.'],
        ['Moja wiza jest ', 'ważna', ' do marca.', 'ważny · wiza', 'My visa is valid until March.', 'wiza is feminine → -a.'],
        ['Klienci byli bardzo ', 'zadowoleni', ' z obsługi.', 'zadowolony · klienci', 'The customers were very pleased with the service.', 'Men / mixed plural: zadowolony → zadowoleni. zadowolony z + genitive.'],
        ['Mój kolega jest dziś ', 'chory', '.', 'chory · kolega', 'My colleague is ill today.', 'kolega ends in -a but is a man → masculine form.'],
        ['Winda znowu jest ', 'zepsuta', '.', 'zepsuty · winda', 'The lift is broken again.', 'winda is feminine → -a.'],
        ['Muzeum jest w poniedziałki ', 'zamknięte', '.', 'zamknięty · muzeum', 'The museum is closed on Mondays.', 'muzeum is neuter → -e.'],
        ['Moje okulary są ', 'zepsute', '.', 'zepsuty · okulary', 'My glasses are broken.', 'okulary is always plural → -e.'],
        ['Jesteśmy ci bardzo ', 'wdzięczni', ' za pomoc.', 'wdzięczny · my (mixed group)', "We're very grateful to you for your help.", 'my with at least one man → -i. wdzięczny komuś (dat.) za coś (acc.).'],
        ['Kto jest ', 'odpowiedzialny', ' za ten projekt?', 'odpowiedzialny · kto', 'Who is responsible for this project?', 'kto takes the masculine form. odpowiedzialny za + accusative.'],
        ['Wczoraj pociąg był ', 'spóźniony', ' o godzinę.', 'spóźniony · pociąg', 'Yesterday the train was an hour late.', 'pociąg is masculine → był … -y.'],
        ['', 'Wymagana', ' jest znajomość języka polskiego.', 'wymagany · znajomość', 'Knowledge of Polish is required.', 'Nouns in -ość are feminine → -a, even when the adjective comes first.'],
        ['Sala była ', 'pełna', ' ludzi.', 'pełny · sala', 'The hall was full of people.', 'sala is feminine → -a. pełny + genitive (ludzi).'],
        ['Czy jest pan ', 'zainteresowany', ' naszą ofertą?', 'zainteresowany · pan', 'Are you interested in our offer, sir?', 'pan → masculine. zainteresowany + instrumental (naszą ofertą).'],
        ['Córka jest bardzo ', 'podobna', ' do taty.', 'podobny · córka', 'The daughter looks a lot like her dad.', 'córka → -a. podobny do + genitive.'],
        ['Nie jestem ', 'pewny|pewien|pewna', ', czy zdążę.', 'pewny · ja', "I'm not sure if I'll make it.", 'ja → your own gender: pewny or pewien (man), pewna (woman).'],
        ['Potrzebna ', 'mi', ' jest twoja pomoc.', 'ja → who needs it?', 'I need your help.', 'The person who needs something goes in the dative: mi, ci, mu, jej, nam.'],
        ['Wszystkie sklepy były ', 'zamknięte', '.', 'zamknięty · sklepy · past', 'All the shops were closed.', 'sklepy = things, plural → były … -e.'],
        ['Goście byli ', 'zmęczeni', ' po podróży.', 'zmęczony · goście', 'The guests were tired after the journey.', 'Mixed group of people → byli … zmęczeni (ony → eni).']
      ]
    }
  ];

  App.lessons = { list: LESSONS, total: LESSONS.reduce((n, l) => n + l.items.length, 0) };
})(self.App = self.App || {});
