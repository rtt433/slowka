/* packs.js — ready-made word packs, bundled so they work offline.
   Each item: [word, part of speech, English meaning, example sentence, its translation, form used in the sentence]
   Meanings and sentences are hand-written for A2→B1 learners; when online, Wiktionary adds
   forms, gender and aspect partners on top. To add a pack, add an object to PACKS. */
(function (App) {
  const PACKS = [
    {
      id: 'b1-shop', level: 'B1', title: 'Shops & money', desc: 'Paying, receipts, sales, returns',
      items: [
        ['paragon', 'Noun', 'receipt', 'Poproszę paragon.', 'The receipt, please.', 'paragon'],
        ['reszta', 'Noun', 'change (money you get back); the rest', 'Reszty nie trzeba.', 'Keep the change.', 'Reszty'],
        ['drobne', 'Noun', 'small change, coins (the money in your pocket)', 'Nie mam drobnych.', "I don't have any small change (coins).", 'drobnych'],
        ['gotówka', 'Noun', 'cash', 'Płacę gotówką.', "I'm paying in cash.", 'gotówką'],
        ['zbliżeniowo', 'Adverb', 'contactless (payment)', 'Mogę zapłacić zbliżeniowo?', 'Can I pay contactless?', 'zbliżeniowo'],
        ['przecena', 'Noun', 'price reduction, markdown', 'Te buty są na przecenie.', 'These shoes are reduced.', 'przecenie'],
        ['promocja', 'Noun', 'special offer', 'Jogurty są dziś w promocji.', 'Yogurts are on special offer today.', 'promocji'],
        ['wyprzedaż', 'Noun', 'sale, clearance', 'Po świętach zawsze jest wyprzedaż.', "There's always a sale after the holidays.", 'wyprzedaż'],
        ['reklamacja', 'Noun', 'complaint about a faulty product (return claim)', 'Chcę złożyć reklamację.', 'I want to make a complaint about this product.', 'reklamację'],
        ['zwrot', 'Noun', 'return; refund', 'Czy mogę dostać zwrot pieniędzy?', 'Can I get a refund?', 'zwrot'],
        ['kolejka', 'Noun', 'queue, line', 'Stoję w kolejce od pół godziny.', "I've been standing in the queue for half an hour.", 'kolejce'],
        ['kasa samoobsługowa', 'Phrase', 'self-checkout', 'Wolę płacić przy kasie samoobsługowej.', 'I prefer to pay at the self-checkout.', 'kasie samoobsługowej'],
        ['reklamówka', 'Noun', 'plastic bag (in a shop)', 'Potrzebuje pani reklamówki?', 'Do you need a bag?', 'reklamówki'],
        ['na wynos', 'Phrase', 'to go, takeaway', 'Poproszę kawę na wynos.', "A coffee to go, please.", 'na wynos'],
        ['rachunek', 'Noun', 'bill (restaurant); account', 'Poproszę rachunek.', 'The bill, please.', 'rachunek'],
        ['napiwek', 'Noun', 'tip (for service)', 'Zostawiliśmy napiwek kelnerce.', 'We left the waitress a tip.', 'napiwek'],
        ['wydawać', 'Verb', 'to spend (money); to issue', 'Za dużo wydaję na jedzenie.', 'I spend too much on food.', 'wydaję'],
        ['oszczędzać', 'Verb', 'to save (money)', 'Oszczędzam na wakacje.', "I'm saving for the holidays.", 'Oszczędzam'],
        ['przelew', 'Noun', 'bank transfer', 'Zrobię ci przelew wieczorem.', "I'll send you a transfer this evening.", 'przelew'],
        ['dostawa', 'Noun', 'delivery', 'Dostawa jest darmowa.', 'Delivery is free.', 'Dostawa'],
        ['paczkomat', 'Noun', 'parcel locker', 'Paczkomat jest obok sklepu.', 'The parcel locker is next to the shop.', 'Paczkomat'],
        ['odebrać', 'Verb', 'to pick up, collect', 'Jutro odbiorę paczkę z paczkomatu.', "Tomorrow I'll pick up the parcel from the parcel locker.", 'odbiorę'],
        ['nadać', 'Verb', 'to send, post (a parcel)', 'Nadam paczkę na poczcie.', "I'll send the parcel at the post office.", 'Nadam'],
        ['zamówić', 'Verb', 'to order', 'Zamówimy pizzę?', 'Shall we order pizza?', 'Zamówimy']
      ]
    },
    {
      id: 'b1-transport', level: 'B1', title: 'Getting around', desc: 'Trams, trains, tickets, delays',
      items: [
        ['przesiadka', 'Noun', 'change, transfer (between trains/buses)', 'Mam przesiadkę w Krakowie.', 'I have a change in Kraków.', 'przesiadkę'],
        ['przesiąść się', 'Verb', 'to change (trains/buses)', 'W Warszawie przesiądziemy się do innego pociągu.', "In Warsaw we'll change to another train.", 'przesiądziemy'],
        ['wysiadać', 'Verb', 'to get off (a vehicle)', 'Wysiadam na następnym przystanku.', "I'm getting off at the next stop.", 'Wysiadam'],
        ['przystanek na żądanie', 'Phrase', 'request stop', 'To jest przystanek na żądanie, trzeba nacisnąć przycisk.', "It's a request stop, you need to press the button.", 'przystanek na żądanie'],
        ['skasować', 'Verb', 'to validate (a ticket); to delete', 'Skasuj bilet zaraz po wejściu.', 'Validate your ticket right after you get on.', 'Skasuj'],
        ['bilet miesięczny', 'Phrase', 'monthly pass', 'Mam bilet miesięczny.', 'I have a monthly pass.', 'bilet miesięczny'],
        ['ulgowy', 'Adjective', 'reduced-fare, concession', 'Poproszę bilet ulgowy.', 'A reduced-fare ticket, please.', 'ulgowy'],
        ['opóźnienie', 'Noun', 'delay', 'Pociąg ma dwadzieścia minut opóźnienia.', 'The train is twenty minutes late.', 'opóźnienia'],
        ['korek', 'Noun', 'traffic jam; cork', 'Stoimy w korku.', "We're stuck in a traffic jam.", 'korku'],
        ['objazd', 'Noun', 'detour, diversion', 'Z powodu remontu jest objazd.', "There's a detour because of the roadworks.", 'objazd'],
        ['remont', 'Noun', 'renovation; roadworks', 'Sąsiedzi robią remont.', 'The neighbours are renovating.', 'remont'],
        ['utrudnienie', 'Noun', 'obstacle; (plural) disruptions', 'Na tej linii są dziś utrudnienia.', 'There are disruptions on this line today.', 'utrudnienia'],
        ['mandat', 'Noun', 'fine (penalty ticket)', 'Dostał mandat za brak biletu.', 'He got a fine for not having a ticket.', 'mandat'],
        ['zdążyć', 'Verb', 'to make it in time', 'Czy zdążymy na pociąg?', 'Will we make the train?', 'zdążymy'],
        ['dojechać', 'Verb', 'to get there, arrive (by vehicle)', 'O której dojedziesz?', 'What time will you get there?', 'dojedziesz'],
        ['spóźnić się', 'Verb', 'to be late', 'Przepraszam, spóźnię się o dziesięć minut.', "Sorry, I'll be ten minutes late.", 'spóźnię'],
        ['wybierać się', 'Verb', 'to be planning to go, be off to', 'W sobotę wybieram się do kina.', "On Saturday I'm going to the cinema.", 'wybieram']
      ]
    },
    {
      id: 'b1-home', level: 'B1', title: 'Home & offices', desc: 'Renting, bills, urząd, forms',
      items: [
        ['wynajmować', 'Verb', 'to rent', 'Wynajmuję mieszkanie na Mokotowie.', "I'm renting a flat in Mokotów.", 'Wynajmuję'],
        ['czynsz', 'Noun', 'rent (monthly charge)', 'Czynsz płacę do dziesiątego.', 'I pay the rent by the tenth.', 'Czynsz'],
        ['kaucja', 'Noun', 'deposit', 'Właściciel oddał mi kaucję.', 'The landlord gave me back the deposit.', 'kaucję'],
        ['umowa', 'Noun', 'contract, agreement', 'Musimy podpisać umowę najmu.', 'We need to sign the rental agreement.', 'umowę'],
        ['właściciel', 'Noun', 'owner, landlord', 'Zadzwonię do właściciela mieszkania.', "I'll call the owner of the flat.", 'właściciela'],
        ['ogłoszenie', 'Noun', 'advert, notice, announcement', 'Szukam mieszkania przez ogłoszenia w internecie.', "I'm looking for a flat through online ads.", 'ogłoszenia'],
        ['sąsiad', 'Noun', 'neighbour', 'Mój sąsiad jest bardzo głośny.', 'My neighbour is very loud.', 'sąsiad'],
        ['śmieci', 'Noun', 'rubbish, trash', 'Trzeba segregować śmieci.', 'You have to sort your rubbish.', 'śmieci'],
        ['awaria', 'Noun', 'breakdown, failure, outage', 'Mamy awarię prądu.', 'We have a power cut.', 'awarię'],
        ['urząd', 'Noun', 'government office (city hall, tax office)', 'Muszę iść do urzędu.', 'I have to go to the city hall (government office).', 'urzędu'],
        ['sprawa', 'Noun', 'matter, issue, errand', 'Mam do pana sprawę.', "I'd like to ask you about something.", 'sprawę'],
        ['załatwić', 'Verb', 'to sort out, get (something) done', 'Jutro załatwię kilka spraw w banku.', "Tomorrow I'll sort out a few things at the bank.", 'załatwię'],
        ['wniosek', 'Noun', 'application (form); conclusion', 'Trzeba złożyć wniosek online.', 'You have to submit the application online.', 'wniosek'],
        ['formularz', 'Noun', 'form (document)', 'Formularz jest dostępny na stronie urzędu.', 'The form is available on the office website.', 'Formularz'],
        ['wypełnić', 'Verb', 'to fill in, fill out', 'Czy wypełnił pan już ten formularz?', 'Have you filled in this form yet, sir?', 'wypełnił'],
        ['podpis', 'Noun', 'signature', 'Tu poproszę podpis.', 'Your signature here, please.', 'podpis'],
        ['termin', 'Noun', 'deadline; appointment slot', 'Jaki jest najbliższy wolny termin?', "What's the earliest available appointment?", 'termin'],
        ['zameldowanie', 'Noun', 'registration of address', 'Do zameldowania potrzebna jest umowa.', 'You need a contract to register your address.', 'zameldowania'],
        ['dowód osobisty', 'Phrase', 'ID card', 'Proszę pokazać dowód osobisty.', 'Please show your ID card.', 'dowód osobisty'],
        ['konto', 'Noun', '(bank) account', 'Mam konto w tym banku.', 'I have an account at this bank.', 'konto']
      ]
    },
    {
      id: 'b1-health', level: 'B1', title: 'Health', desc: 'Doctor, pharmacy, sick leave',
      items: [
        ['przychodnia', 'Noun', 'clinic, health centre', 'Przychodnia jest otwarta do osiemnastej.', 'The clinic is open until six.', 'Przychodnia'],
        ['wizyta', 'Noun', 'appointment; visit', 'Mam wizytę u dentysty w piątek.', 'I have a dentist appointment on Friday.', 'wizytę'],
        ['skierowanie', 'Noun', 'referral', 'Do specjalisty potrzebne jest skierowanie.', 'You need a referral to see a specialist.', 'skierowanie'],
        ['recepta', 'Noun', 'prescription', 'Lekarz wystawił mi receptę.', 'The doctor wrote me a prescription.', 'receptę'],
        ['zwolnienie lekarskie', 'Phrase', 'sick leave (doctor’s note)', 'Jestem na zwolnieniu lekarskim.', "I'm on sick leave.", 'zwolnieniu lekarskim'],
        ['ubezpieczenie', 'Noun', 'insurance', 'Czy ma pan ubezpieczenie?', 'Do you have insurance?', 'ubezpieczenie'],
        ['objaw', 'Noun', 'symptom', 'Jakie ma pani objawy?', 'What symptoms do you have?', 'objawy'],
        ['boleć', 'Verb', 'to hurt, ache', 'Boli mnie gardło.', 'My throat hurts.', 'Boli'],
        ['przeziębić się', 'Verb', 'to catch a cold', 'Dzieci przeziębiły się w przedszkolu.', 'The kids caught a cold at nursery.', 'przeziębiły'],
        ['odwołać', 'Verb', 'to cancel', 'Lekarz odwołał moją wizytę.', 'The doctor cancelled my appointment.', 'odwołał']
      ]
    },
    {
      id: 'b1-work', level: 'B1', title: 'Work & plans', desc: 'Meetings, calls, leave, arranging things',
      items: [
        ['spotkanie', 'Noun', 'meeting', 'Spotkanie przełożyliśmy na jutro.', 'We moved the meeting to tomorrow.', 'Spotkanie'],
        ['przełożyć', 'Verb', 'to postpone, reschedule; to translate', 'Szef przełożył spotkanie na piątek.', 'The boss moved the meeting to Friday.', 'przełożył'],
        ['dać znać', 'Phrase', 'to let (someone) know', 'Proszę dać znać, czy pan przyjdzie.', "Please let me know if you're coming.", 'dać znać'],
        ['oddzwonić', 'Verb', 'to call back', 'Oddzwonię za pięć minut.', "I'll call you back in five minutes.", 'Oddzwonię'],
        ['urlop', 'Noun', 'leave, holiday (from work)', 'Biorę urlop w sierpniu.', "I'm taking time off in August.", 'urlop'],
        ['wypłata', 'Noun', 'pay, payday; withdrawal', 'Wypłata jest dziesiątego.', 'Payday is on the tenth.', 'Wypłata'],
        ['zmiana', 'Noun', 'change; shift (at work)', 'Dziś mam nocną zmianę.', "Today I'm on the night shift.", 'zmianę'],
        ['szef', 'Noun', 'boss', 'Szef jest dziś w dobrym humorze.', 'The boss is in a good mood today.', 'Szef'],
        ['przyzwyczaić się', 'Verb', 'to get used to', 'Szybko przyzwyczaisz się do nowej pracy.', "You'll quickly get used to the new job.", 'przyzwyczaisz'],
        ['zdecydować się', 'Verb', 'to decide, make up one’s mind', 'W końcu zdecydowaliśmy się na mniejsze mieszkanie.', 'In the end we decided on a smaller flat.', 'zdecydowaliśmy'],
        ['polecać', 'Verb', 'to recommend', 'Co pan poleca?', 'What do you recommend?', 'poleca'],
        ['pożyczyć', 'Verb', 'to lend; to borrow', 'Pożyczysz mi długopis?', 'Will you lend me a pen?', 'Pożyczysz'],
        ['zapomnieć', 'Verb', 'to forget', 'Nie zapomnij parasola!', "Don't forget your umbrella!", 'zapomnij'],
        ['spróbować', 'Verb', 'to try, taste', 'Spróbuj tego sera!', 'Try this cheese!', 'Spróbuj'],
        ['udać się', 'Verb', 'to succeed, work out', 'Udało się!', 'It worked! / We made it!', 'Udało'],
        ['martwić się', 'Verb', 'to worry', 'Nie martw się, wszystko będzie dobrze.', "Don't worry, everything will be fine.", 'martw'],
        ['zgadzać się', 'Verb', 'to agree', 'Zgadzam się z tobą.', 'I agree with you.', 'Zgadzam'],
        ['wydawać się', 'Verb', 'to seem', 'Wydaje mi się, że to dobry pomysł.', 'It seems to me that it’s a good idea.', 'Wydaje']
      ]
    },
    {
      id: 'b1-talk', level: 'B1', title: 'Sounding natural', desc: 'Little words Poles use all the time',
      items: [
        ['właściwie', 'Adverb', 'actually, in fact', 'Właściwie to nie mam czasu.', "Actually, I don't have time.", 'Właściwie'],
        ['w sumie', 'Phrase', 'all in all; actually, come to think of it', 'W sumie masz rację.', "Come to think of it, you're right.", 'W sumie'],
        ['mieć rację', 'Phrase', 'to be right', 'Chyba masz rację.', "I think you're right.", 'masz rację'],
        ['raczej', 'Adverb', 'rather; probably (not)', 'Raczej nie przyjdę.', "I probably won't come.", 'Raczej'],
        ['chyba', 'Particle', 'probably, I think, I guess', 'Chyba będzie padać.', "I think it's going to rain.", 'Chyba'],
        ['przecież', 'Particle', 'after all, but (as you know)', 'Przecież to oczywiste!', "But that's obvious!", 'Przecież'],
        ['podobno', 'Adverb', 'apparently, reportedly', 'Podobno jutro spadnie śnieg.', "Apparently it's going to snow tomorrow.", 'Podobno'],
        ['jednak', 'Conjunction', 'however; after all (changed mind)', 'Miałem iść, ale jednak zostanę.', "I was going to go, but I'll stay after all.", 'jednak'],
        ['mimo że', 'Conjunction', 'even though', 'Poszliśmy na spacer, mimo że padało.', 'We went for a walk even though it was raining.', 'mimo że'],
        ['dlatego', 'Adverb', "that's why, therefore", 'Pada, dlatego zostajemy w domu.', "It's raining, that's why we're staying home.", 'dlatego'],
        ['zwłaszcza', 'Particle', 'especially', 'Lubię owoce, zwłaszcza truskawki.', 'I like fruit, especially strawberries.', 'zwłaszcza'],
        ['coraz', 'Adverb', 'more and more (with comparative)', 'Jest coraz zimniej.', "It's getting colder and colder.", 'coraz'],
        ['na pewno', 'Phrase', 'for sure, definitely', 'Na pewno zdążysz.', "You'll definitely make it.", 'Na pewno'],
        ['w razie czego', 'Phrase', 'just in case, if anything happens', 'W razie czego dzwoń.', 'Call if you need anything.', 'W razie czego'],
        ['nie ma sprawy', 'Phrase', 'no problem, sure', 'Dzięki za pomoc! – Nie ma sprawy.', 'Thanks for the help! – No problem.', 'Nie ma sprawy'],
        ['zależeć', 'Verb', 'to depend (on: od)', 'To zależy od pogody.', 'It depends on the weather.', 'zależy'],
        ['szkoda', 'Particle', '(it’s a) pity, shame', 'Szkoda, że nie możesz przyjść.', "It's a pity you can't come.", 'Szkoda'],
        ['nawzajem', 'Adverb', 'likewise, same to you', 'Wesołych świąt! – Dziękuję, nawzajem!', 'Merry Christmas! – Thanks, same to you!', 'nawzajem']
      ]
    }
  ];

  App.packs = { list: PACKS, total: PACKS.reduce((n, p) => n + p.items.length, 0) };
  /* Dec 2026: verb sentences rewritten to use real conjugated forms instead of the infinitive.
     Old sentence → [new sentence, translation, form used]; words added earlier are updated on start. */
  /* 27 Dec 2026: meanings made clearer. word → [old meaning, new meaning]; words added earlier are updated on start. */
  App.packs.meaningUpdates = {
    'drobne': ['small change, coins', 'small change, coins (the money in your pocket)'],
    'reszta': ['change (money back); the rest', 'change (money you get back); the rest'],
    'urząd': ['(public) office', 'government office (city hall, tax office)']
  };
  /* Wiktionary sentences that are not standard Polish: removed from saved words on start */
  // A saved sentence is removed if it CONTAINS one of these fragments (ignoring case and punctuation),
  // so small differences in the rest of the sentence don't stop it (v2.2.3 missed "jednę" vs "jedną").
  App.packs.badSentences = [
    'On ta dzieci ni ma' // Podhale dialect: "On ta dzieci ni ma, chyba jednę córkę." (chyba = "except")
  ];
  /* sentences where another common word fits the gap too: both are accepted */
  App.packs.altAnswers = {
    'Mam wizytę u dentysty w piątek.': ['termin']
  };
  App.packs.sentenceUpdates = {
    "Nie mam drobnych.": ["Nie mam drobnych.", "I don't have any small change (coins).", "drobnych"],
    // 28 Dec 2026: plural "you" (wy) marked in English; wydaliście (= wydać) replaced
    "Czy macie coś wegetariańskiego?": ["Czy macie coś wegetariańskiego?", "Do you (plural) have anything vegetarian?", "wegetariańskiego"],
    "Kiedy bierzecie ślub?": ["Kiedy bierzecie ślub?", "When are you two getting married?", "ślub"],
    "Wpadajcie do nas!": ["Wpadajcie do nas!", "Come over to our place! (to several people)", "Wpadajcie"],
    "Dziękujemy za waszą odwagę.": ["Dziękujemy za waszą odwagę.", "We thank you all for your courage.", "odwagę"],
    "Wybieracie się gdzieś na weekend?": ["Wybieracie się gdzieś na weekend?", "Are you (plural) going anywhere at the weekend?", "Wybieracie"],
    "Nie kłóćcie się!": ["Nie kłóćcie się!", "Don't argue! (to several people)", "kłóćcie"],
    "Życzymy wam wesołych świąt!": ["Życzymy wam wesołych świąt!", "We wish you all a merry Christmas!", "Życzymy"],
    "Odwiedźcie nas latem!": ["Odwiedźcie nas latem!", "Visit us in the summer! (to several people)", "Odwiedźcie"],
    "Kiedy się przeprowadzicie?": ["Kiedy się przeprowadzicie?", "When are you (plural) moving?", "przeprowadzicie"],
    "Wyprowadźcie samolot z hangaru.": ["Wyprowadźcie samolot z hangaru.", "Take the aircraft out of the hangar. (to several people)", "hangaru"],
    "Ile wydaliście na prezenty?": ["Ile wydajecie miesięcznie na czynsz?", "How much do you (plural) spend on rent a month?", "wydajecie"],
    "Aktywny wypoczynek to coś dla mnie.": ["Aktywny wypoczynek to coś dla mnie.", "Active leisure is my thing.", "wypoczynek"],
    "Muszę iść do urzędu.": ["Muszę iść do urzędu.", "I have to go to the city hall (government office).", "urzędu"],  // 26 Dec 2026: 5 sentences that were unnatural (checked all 1,162)
    "Taki scenariusz jest mało możliwy.": ["Czy możliwy jest wcześniejszy termin?", "Is an earlier date possible?", "możliwy"],
    "Przez mgłę wszystkie loty są spóźnione.": ["Przez korki obie koleżanki są spóźnione.", "Because of the traffic, both colleagues are late.", "spóźnione"],
    "Najadłem się za bardzo.": ["Ale się najadłem!", "I'm so full!", "najadłem"],
    "Zobaczymy, jak się okaże.": ["Jutro się okaże, kto miał rację.", "Tomorrow we'll see who was right.", "okaże"],
    "Problem jest z silnikiem.": ["Jest problem z silnikiem.", "There's a problem with the engine.", "silnikiem"],
    "Muszę odebrać paczkę z paczkomatu.": [
    "Jutro odbiorę paczkę z paczkomatu.",
    "Tomorrow I'll pick up the parcel from the parcel locker.",
    "odbiorę"
    ],
    "Tu musisz się przesiąść.": [
    "W Warszawie przesiądziemy się do innego pociągu.",
    "In Warsaw we'll change to another train.",
    "przesiądziemy"
    ],
    "Nie zapomnij skasować biletu!": [
    "Skasuj bilet zaraz po wejściu.",
    "Validate your ticket right after you get on.",
    "Skasuj"
    ],
    "Muszę załatwić kilka spraw w banku.": [
    "Jutro załatwię kilka spraw w banku.",
    "Tomorrow I'll sort out a few things at the bank.",
    "załatwię"
    ],
    "Proszę wypełnić ten formularz.": [
    "Czy wypełnił pan już ten formularz?",
    "Have you filled in this form yet, sir?",
    "wypełnił"
    ],
    "Uważaj, żeby się nie przeziębić.": [
    "Dzieci przeziębiły się w przedszkolu.",
    "The kids caught a cold at nursery.",
    "przeziębiły"
    ],
    "Muszę odwołać wizytę.": [
    "Lekarz odwołał moją wizytę.",
    "The doctor cancelled my appointment.",
    "odwołał"
    ],
    "Czy możemy przełożyć spotkanie?": [
    "Szef przełożył spotkanie na piątek.",
    "The boss moved the meeting to Friday.",
    "przełożył"
    ],
    "Trudno się do tego przyzwyczaić.": [
    "Szybko przyzwyczaisz się do nowej pracy.",
    "You'll quickly get used to the new job.",
    "przyzwyczaisz"
    ],
    "Musisz się zdecydować.": [
    "W końcu zdecydowaliśmy się na mniejsze mieszkanie.",
    "In the end we decided on a smaller flat.",
    "zdecydowaliśmy"
    ],
    "Możesz mi pożyczyć długopis?": [
    "Pożyczysz mi długopis?",
    "Will you lend me a pen?",
    "Pożyczysz"
    ],
    "Uważaj, żeby nie przypalić mleka.": [
    "Znowu przypaliłeś mleko!",
    "You burnt the milk again!",
    "przypaliłeś"
    ],
    "Chciałbym cię przeprosić.": [
    "Przeprosił ją za spóźnienie.",
    "He apologised to her for being late.",
    "Przeprosił"
    ],
    "Miło mi pana poznać.": [
    "Poznaliśmy się na studiach.",
    "We met at university.",
    "Poznaliśmy"
    ],
    "Po południu ma się rozpogodzić.": [
    "Po południu się rozpogodziło.",
    "In the afternoon it cleared up.",
    "rozpogodziło"
    ],
    "Lubię zwiedzać stare miasta.": [
    "W wakacje zwiedzamy stare miasta.",
    "On holiday we visit old towns.",
    "zwiedzamy"
    ],
    "Muszę wreszcie odpocząć.": [
    "W weekend wreszcie odpoczniemy.",
    "At the weekend we'll finally get some rest.",
    "odpoczniemy"
    ],
    "Muszę przyznać, że miałeś rację.": [
    "Przyznam, że miałeś rację.",
    "I'll admit you were right.",
    "Przyznam"
    ],
    "Chciałbym podkreślić, że to tylko propozycja.": [
    "Minister podkreślił, że to tylko propozycja.",
    "The minister stressed that it's only a proposal.",
    "podkreślił"
    ],
    "Muszę naprawić kran.": [
    "Hydraulik naprawił kran.",
    "The plumber fixed the tap.",
    "naprawił"
    ],
    "Trzeba wymienić żarówkę.": [
    "Tata wymienił żarówkę w kuchni.",
    "Dad changed the light bulb in the kitchen.",
    "wymienił"
    ],
    "Plan musi zatwierdzić dyrektor.": [
    "Dyrektor zatwierdził plan.",
    "The director approved the plan.",
    "zatwierdził"
    ],
    "Musimy ułożyć plan na jutro.": [
    "Ułożymy plan na jutro.",
    "We'll put together a plan for tomorrow.",
    "Ułożymy"
    ],
    "Chciałbym się umówić na wizytę.": [
    "Pacjent umówił się na wizytę na wtorek.",
    "The patient made an appointment for Tuesday.",
    "umówił"
    ],
    "Zostań w domu, żeby nie zarażać innych.": [
    "Chory kolega zaraża całe biuro.",
    "A sick colleague is infecting the whole office.",
    "zaraża"
    ],
    "Muszę zastrzec kartę.": [
    "Bank od razu zastrzegł moją kartę.",
    "The bank blocked my card straight away.",
    "zastrzegł"
    ],
    "Musi pan wsiąść do pociągu do Krakowa.": [
    "Wsiedliśmy do pociągu do Krakowa.",
    "We got on the train to Kraków.",
    "Wsiedliśmy"
    ],
    "Musi pan dopłacić sto złotych.": [
    "Dopłacę sto złotych.",
    "I'll pay an extra hundred złoty.",
    "Dopłacę"
    ],
    "Musimy wyjaśnić technikom nowe procedury.": [
    "Kierownik wyjaśnił technikom nowe procedury.",
    "The manager explained the new procedures to the technicians.",
    "wyjaśnił"
    ]
    };
})(self.App = self.App || {});
