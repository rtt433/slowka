/* packs-tutor.js — vocabulary from lessons with my tutor (Aug–Sep 2026).
   Same format as packs.js: [word, part of speech, English meaning, example sentence, translation, form used in the sentence]
   Many sentences come from (or are corrected versions of) the lesson worksheets. */
(function (App) {
  const TUTOR = [
    {
      id: 't-skladac', level: 'Tutor', title: 'Składać & friends', desc: 'Wishes, oaths, complaints, and the -kładać / -łożyć family',
      items: [
        ['składka', 'Noun', 'contribution, whip-round; membership fee; premium', 'Zrobiliśmy składkę na prezent.', 'We had a whip-round for a present.', 'składkę'],
        ['życzenia', 'Noun', 'wishes', 'Składam najlepsze życzenia!', 'Best wishes!', 'życzenia'],
        ['gratulacje', 'Noun', 'congratulations', 'Składamy gratulacje z okazji awansu.', 'Congratulations on your promotion.', 'gratulacje'],
        ['kondolencje', 'Noun', 'condolences', 'Składam kondolencje rodzinie.', 'I offer my condolences to the family.', 'kondolencje'],
        ['z okazji', 'Phrase', 'on the occasion of (+ gen.)', 'Z okazji urodzin dostałem rower.', 'I got a bike for my birthday.', 'Z okazji'],
        ['przysięga', 'Noun', 'oath', 'Żołnierze składają przysięgę.', 'The soldiers take the oath.', 'przysięgę'],
        ['hołd', 'Noun', 'tribute, homage', 'Składamy hołd bohaterom.', 'We pay tribute to the heroes.', 'hołd'],
        ['zeznania', 'Noun', 'testimony, statement (to police/court)', 'Podejrzany składa zeznania.', 'The suspect is giving a statement.', 'zeznania'],
        ['podanie', 'Noun', 'formal request, application letter', 'Napisałem podanie o urlop.', 'I wrote a request for leave.', 'podanie'],
        ['skarga', 'Noun', 'complaint (about a person or service; ≠ reklamacja)', 'Złożyłem skargę na obsługę.', 'I made a complaint about the service.', 'skargę'],
        ['kartka', 'Noun', 'sheet of paper; card', 'Złóż kartkę na pół.', 'Fold the sheet in half.', 'kartkę'],
        ['w całość', 'Phrase', 'into a whole', 'Łączymy części w całość.', 'We put the parts together into a whole.', 'w całość'],
        ['zginać', 'Verb', 'to bend (≠ zginąć, to die!)', 'Nie zginaj tej kartki!', "Don't bend this sheet!", 'zginaj'],
        ['zginąć', 'Verb', 'to die (violently); to go missing', 'Zginął mi klucz.', 'My key has gone missing.', 'Zginął'],
        ['położyć', 'Verb', 'to put, lay (impf. kłaść)', 'Połóż klucze na stole.', 'Put the keys on the table.', 'Połóż'],
        ['odkładać', 'Verb', 'to put aside; to save (money); to postpone', 'Odkładam pieniądze na nowy samochód.', "I'm saving money for a new car.", 'Odkładam'],
        ['założyć', 'Verb', 'to put on (clothes); to found; to assume', 'Załóż czapkę, jest zimno.', "Put a hat on, it's cold.", 'Załóż'],
        ['rozłożyć', 'Verb', 'to unfold; to set up (e.g. a tent)', 'Rozłożyliśmy namiot nad jeziorem.', 'We pitched the tent by the lake.', 'Rozłożyliśmy'],
        ['ułożyć', 'Verb', 'to arrange, put together (a plan, a puzzle)', 'Ułożymy plan na jutro.', "We'll put together a plan for tomorrow.", 'Ułożymy']
      ]
    },
    {
      id: 't-lekarz', level: 'Tutor', title: 'At the doctor’s', desc: 'Symptoms, the examination, the pharmacy',
      items: [
        ['kaszel', 'Noun', 'cough', 'Mam kaszel od tygodnia.', "I've had a cough for a week.", 'kaszel'],
        ['katar', 'Noun', 'runny nose', 'Dziecko ma katar.', 'The child has a runny nose.', 'katar'],
        ['gorączka', 'Noun', 'fever', 'Wczoraj wieczorem miałem gorączkę.', 'Yesterday evening I had a fever.', 'gorączkę'],
        ['dreszcze', 'Noun', 'chills, shivers', 'Mam dreszcze i boli mnie głowa.', 'I have chills and a headache.', 'dreszcze'],
        ['kręcić się w głowie', 'Phrase', 'to feel dizzy (kręci mi się w głowie)', 'Kręci mi się w głowie.', 'I feel dizzy.', 'Kręci'],
        ['co pana sprowadza', 'Phrase', 'what brings you here? (doctor to patient)', 'Dzień dobry, co pana sprowadza?', 'Hello, what brings you here?', 'co pana sprowadza'],
        ['umówić się', 'Verb', 'to make an appointment; to arrange to meet', 'Pacjent umówił się na wizytę na wtorek.', 'The patient made an appointment for Tuesday.', 'umówił'],
        ['poczekalnia', 'Noun', 'waiting room', 'W poczekalni siedzi kilka osób.', 'A few people are sitting in the waiting room.', 'poczekalni'],
        ['gabinet', 'Noun', "(doctor's) consulting room, office", 'Lekarz zaprasza do gabinetu.', 'The doctor invites you into the consulting room.', 'gabinetu'],
        ['badać', 'Verb', 'to examine (pf. zbadać)', 'Lekarz bada pacjenta.', 'The doctor is examining the patient.', 'bada'],
        ['osłuchać', 'Verb', 'to listen (with a stethoscope)', 'Osłucham pana.', "I'll listen to your chest.", 'Osłucham'],
        ['syrop', 'Noun', 'syrup', 'Lekarz przepisał syrop na kaszel.', 'The doctor prescribed cough syrup.', 'syrop'],
        ['bez recepty', 'Phrase', 'over the counter (no prescription)', 'Ten lek jest dostępny bez recepty.', 'This medicine is available over the counter.', 'bez recepty'],
        ['uczulony', 'Adjective', 'allergic (to: na + acc.)', 'Jestem uczulony na penicylinę.', "I'm allergic to penicillin.", 'uczulony'],
        ['wyzdrowieć', 'Verb', 'to recover, get better', 'Szybko wyzdrowiejesz.', "You'll get better quickly.", 'wyzdrowiejesz'],
        ['zarażać', 'Verb', 'to infect (others)', 'Chory kolega zaraża całe biuro.', 'A sick colleague is infecting the whole office.', 'zaraża'],
        ['pogotowie', 'Noun', 'ambulance (service), emergency service', 'Zadzwoń po pogotowie!', 'Call an ambulance!', 'pogotowie']
      ]
    },
    {
      id: 't-policja', level: 'Tutor', title: 'Police, theft & driving', desc: 'Reporting a theft, being pulled over',
      items: [
        ['kradzież', 'Noun', 'theft', 'Chciałabym zgłosić kradzież.', "I'd like to report a theft.", 'kradzież'],
        ['ukraść', 'Verb', 'to steal', 'Ktoś ukradł mi portfel.', 'Someone stole my wallet.', 'ukradł'],
        ['portfel', 'Noun', 'wallet', 'Nie mogę znaleźć portfela.', "I can't find my wallet.", 'portfela'],
        ['sprawca', 'Noun', 'perpetrator (≠ sprawa, matter)', 'Policja szuka sprawcy.', 'The police are looking for the perpetrator.', 'sprawcy'],
        ['posterunek', 'Noun', '(police) station', 'Poszła na posterunek policji.', 'She went to the police station.', 'posterunek'],
        ['protokół', 'Noun', 'official report, record', 'Proszę podpisać protokół.', 'Please sign the report.', 'protokół'],
        ['zastrzec', 'Verb', 'to block (a card); to reserve (a right) — ≠ zastrzelić, to shoot!', 'Bank od razu zastrzegł moją kartę.', 'The bank blocked my card straight away.', 'zastrzegł'],
        ['tłoczno', 'Adverb', 'crowded (było tłoczno; adj. zatłoczony)', 'W metrze było tłoczno.', 'It was crowded on the metro.', 'tłoczno'],
        ['brakować', 'Verb', 'to be missing, be lacking (+ gen.)', 'W torebce brakuje portfela.', 'The wallet is missing from the handbag.', 'brakuje'],
        ['zgubić', 'Verb', 'to lose', 'Zgubiłem klucze.', "I've lost my keys.", 'Zgubiłem'],
        ['wypaść', 'Verb', 'to fall out', 'Portfel wypadł mu z kieszeni.', 'His wallet fell out of his pocket.', 'wypadł'],
        ['zatrzymać', 'Verb', 'to stop (someone); to keep', 'Policjant zatrzymał kierowcę.', 'The police officer stopped the driver.', 'zatrzymał'],
        ['radiowóz', 'Noun', 'police car', 'Za nami jedzie radiowóz.', "There's a police car behind us.", 'radiowóz'],
        ['prawo jazdy', 'Phrase', 'driving licence', 'Proszę prawo jazdy.', 'Your driving licence, please.', 'prawo jazdy'],
        ['dowód rejestracyjny', 'Phrase', 'vehicle registration document', 'Dowód rejestracyjny jest w schowku.', 'The registration document is in the glovebox.', 'Dowód rejestracyjny'],
        ['ograniczenie prędkości', 'Phrase', 'speed limit', 'Tu jest ograniczenie prędkości do pięćdziesięciu.', 'The speed limit here is 50.', 'ograniczenie prędkości'],
        ['przekroczenie prędkości', 'Phrase', 'speeding', 'Dostałem mandat za przekroczenie prędkości.', 'I got a fine for speeding.', 'przekroczenie prędkości'],
        ['punkty karne', 'Phrase', 'penalty points', 'Za to są punkty karne.', 'You get penalty points for that.', 'punkty karne'],
        ['pobocze', 'Noun', 'roadside, hard shoulder', 'Kierowca zjechał na pobocze.', 'The driver pulled over to the side of the road.', 'pobocze'],
        ['spieszyć się', 'Verb', 'to be in a hurry', 'Przepraszam, spieszę się.', "Sorry, I'm in a hurry.", 'spieszę'],
        ['wykroczenie', 'Noun', '(minor) offence', 'To jest wykroczenie drogowe.', "That's a traffic offence.", 'wykroczenie']
      ]
    },
    {
      id: 't-podroze', level: 'Tutor', title: 'Trains & flights', desc: 'Delays, connections, the airport',
      items: [
        ['połączenie', 'Noun', 'connection; (travel) route', 'Czy jest bezpośrednie połączenie do Krakowa?', 'Is there a direct connection to Kraków?', 'połączenie'],
        ['bezpośredni', 'Adjective', 'direct', 'Wolę lot bezpośredni.', 'I prefer a direct flight.', 'bezpośredni'],
        ['odwołany', 'Adjective', 'cancelled', 'Lot został odwołany.', 'The flight has been cancelled.', 'odwołany'],
        ['peron', 'Noun', 'platform', 'Pociąg odjeżdża z peronu trzeciego.', 'The train leaves from platform three.', 'peronu'],
        ['tor', 'Noun', 'track', 'Pociąg wjeżdża na tor drugi.', 'The train is arriving on track two.', 'tor'],
        ['rozkład jazdy', 'Phrase', 'timetable', 'Sprawdź rozkład jazdy.', 'Check the timetable.', 'rozkład jazdy'],
        ['odjazd', 'Noun', 'departure (train, bus)', 'Do odjazdu zostało dziesięć minut.', 'Ten minutes left until departure.', 'odjazdu'],
        ['przylot', 'Noun', 'arrival (plane)', 'Przylot jest planowany na szesnastą.', 'Arrival is scheduled for 4 p.m.', 'Przylot'],
        ['bagaż podręczny', 'Phrase', 'carry-on baggage', 'Armia nie zapłaci za bagaż podręczny.', "The army won't pay for carry-on baggage.", 'bagaż podręczny'],
        ['karta pokładowa', 'Phrase', 'boarding pass', 'Proszę pokazać kartę pokładową.', 'Please show your boarding pass.', 'kartę pokładową'],
        ['miejscówka', 'Noun', 'seat reservation (train)', 'W Intercity miejscówka jest obowiązkowa.', 'Seat reservations are compulsory on Intercity.', 'miejscówka'],
        ['wsiąść', 'Verb', 'to get on / into (do + gen.)', 'Wsiedliśmy do pociągu do Krakowa.', 'We got on the train to Kraków.', 'Wsiedliśmy'],
        ['dopłacić', 'Verb', 'to pay extra', 'Dopłacę sto złotych.', "I'll pay an extra hundred złoty.", 'Dopłacę'],
        ['zniżka', 'Noun', 'discount', 'Czy jest zniżka dla wojska?', 'Is there a military discount?', 'zniżka'],
        ['taryfa', 'Noun', 'rate, tariff (e.g. taxi)', 'W nocy obowiązuje druga taryfa.', 'At night the second (night) rate applies.', 'taryfa'],
        ['zawyżać', 'Verb', 'to inflate (a price), overcharge', 'Taksówkarz zawyża cenę.', 'The taxi driver is overcharging.', 'zawyża']
      ]
    },
    {
      id: 't-mieszkanie', level: 'Tutor', title: 'Flat-hunting', desc: 'Listings, costs, appliances, settling in',
      items: [
        ['prowizja', 'Noun', "(agent's) commission, fee", 'Mieszkanie jest bez prowizji.', 'The flat has no agency fee.', 'prowizji'],
        ['kwota', 'Noun', 'amount, sum', 'Jaka jest całkowita kwota?', "What's the total amount?", 'kwota'],
        ['całkowity', 'Adjective', 'total, complete', 'Całkowity koszt jest wyższy, niż myślałem.', 'The total cost is higher than I thought.', 'Całkowity'],
        ['powierzchnia', 'Noun', '(floor) area; surface', 'Jaka jest powierzchnia mieszkania?', "What's the floor area of the flat?", 'powierzchnia'],
        ['aneks kuchenny', 'Phrase', 'kitchenette (open kitchen area)', 'Wolę salon z aneksem kuchennym.', 'I prefer a living room with a kitchenette.', 'aneksem kuchennym'],
        ['winda', 'Noun', 'lift, elevator', 'Blok ma windę.', 'The block has a lift.', 'windę'],
        ['podwórko', 'Noun', '(court)yard, backyard', 'Dzieci bawią się na podwórku.', 'The children are playing in the yard.', 'podwórku'],
        ['urządzenie', 'Noun', 'appliance, device', 'Mieszkanie ma wszystkie urządzenia, w tym zmywarkę.', 'The flat has all the appliances, including a dishwasher.', 'urządzenia'],
        ['zmywarka', 'Noun', 'dishwasher', 'Zmywarka jest zepsuta.', 'The dishwasher is broken.', 'Zmywarka'],
        ['magazyn', 'Noun', 'storage, warehouse', 'Oddaję meble do magazynu.', "I'm putting my furniture into storage.", 'magazynu'],
        ['okazać się', 'Verb', 'to turn out (okazało się, że… = it turned out that…)', 'Okazało się, że mieszkanie jest za małe.', 'It turned out the flat was too small.', 'Okazało'],
        ['najlepiej byłoby, gdyby', 'Phrase', 'ideally…, it would be best if…', 'Najlepiej byłoby, gdyby mieszkanie miało balkon.', 'Ideally, the flat would have a balcony.', 'Najlepiej byłoby, gdyby'],
        ['nieco', 'Adverb', 'somewhat, slightly (more formal than trochę)', 'To mieszkanie jest nieco droższe.', 'This flat is slightly more expensive.', 'nieco'],
        ['powyżej', 'Adverb', 'above, over', 'Ceny powyżej pięciu tysięcy są dla nas za wysokie.', 'Prices above five thousand are too high for us.', 'powyżej'],
        ['spadać', 'Verb', 'to fall (pf. spaść)', 'Ceny mieszkań spadają.', 'Flat prices are falling.', 'spadają'],
        ['wpadać', 'Verb', 'to drop by, come over (≠ wypadać, to fall out)', 'Wpadajcie do nas!', 'Come over to our place! (to several people)', 'Wpadajcie'],
        ['słoik', 'Noun', 'jar (also a joke for people who moved to Warsaw)', 'Mama dała mi słoiki z zupą.', 'Mum gave me jars of soup.', 'słoiki'],
        ['kisić', 'Verb', 'to pickle, ferment (pf. ukisić)', 'Kiszę kapustę w beczce.', "I'm fermenting cabbage in a barrel.", 'Kiszę']
      ]
    },
    {
      id: 't-911', level: 'Tutor', title: 'Reading: 9/11 text', desc: 'Events, emotions, remembrance',
      items: [
        ['wydarzyć się', 'Verb', 'to happen', 'Co się wydarzyło?', 'What happened?', 'wydarzyło'],
        ['cierpienie', 'Noun', 'suffering', 'Wojna przynosi ogromne cierpienie.', 'War brings enormous suffering.', 'cierpienie'],
        ['wstrząsnąć', 'Verb', 'to shake, shock', 'Ta wiadomość wstrząsnęła całym krajem.', 'The news shocked the whole country.', 'wstrząsnęła'],
        ['niepewność', 'Noun', 'uncertainty', 'Czuliśmy strach i niepewność.', 'We felt fear and uncertainty.', 'niepewność'],
        ['zagrożenie', 'Noun', 'threat, danger', 'Nie ma żadnego zagrożenia.', 'There is no threat.', 'zagrożenia'],
        ['ratownik', 'Noun', 'rescuer, paramedic, lifeguard', 'Ratownicy pracowali bez przerwy.', 'The rescuers worked non-stop.', 'Ratownicy'],
        ['strażak', 'Noun', 'firefighter', 'Strażacy ugasili pożar.', 'The firefighters put out the fire.', 'Strażacy'],
        ['poszkodowany', 'Noun', 'injured or affected person', 'Poszkodowanych zabrano do szpitala.', 'The injured were taken to hospital.', 'Poszkodowanych'],
        ['ofiara', 'Noun', 'victim', 'Oddajemy hołd ofiarom.', 'We pay tribute to the victims.', 'ofiarom'],
        ['odwaga', 'Noun', 'courage', 'Dziękujemy za waszą odwagę.', 'We thank you all for your courage.', 'odwagę'],
        ['wsparcie', 'Noun', 'support', 'Dziękuję za wsparcie.', 'Thank you for your support.', 'wsparcie'],
        ['jedność', 'Noun', 'unity', 'Jedność jest naszą siłą.', 'Unity is our strength.', 'Jedność'],
        ['uroczystość', 'Noun', 'ceremony', 'Uroczystość odbędzie się o dziesiątej.', 'The ceremony will take place at ten.', 'Uroczystość'],
        ['odbywać się', 'Verb', 'to take place', 'Co roku odbywają się uroczystości.', 'Ceremonies take place every year.', 'odbywają'],
        ['wspominać', 'Verb', 'to remember, recall; to mention', 'Często wspominam dzieciństwo.', 'I often think back to my childhood.', 'wspominam'],
        ['współpraca', 'Noun', 'cooperation', 'Dziękujemy za współpracę.', 'Thank you for your cooperation.', 'współpracę'],
        ['zasada', 'Noun', 'rule, principle', 'Armia ma swoje zasady.', 'The army has its rules.', 'zasady'],
        ['wprowadzić', 'Verb', 'to introduce (rules, changes)', 'Rząd wprowadził nowe zasady bezpieczeństwa.', 'The government introduced new security rules.', 'wprowadził']
      ]
    },
    {
      id: 't-baza', level: 'Tutor', title: 'A day at the base', desc: 'Words from the “Nowy dzień w bazie” dialogue',
      items: [
        ['baza', 'Noun', 'base', 'Pracuję w bazie lotniczej.', 'I work at an air base.', 'bazie'],
        ['dowództwo', 'Noun', 'command, headquarters', 'Raport wysłałem do dowództwa.', 'I sent the report to command.', 'dowództwa'],
        ['odprawa', 'Noun', 'briefing; check-in (airport)', 'Odprawa jest o ósmej.', 'The briefing is at eight.', 'Odprawa'],
        ['łączność', 'Noun', 'communications (military)', 'Straciliśmy łączność z bazą.', 'We lost communications with the base.', 'łączność'],
        ['sprzęt', 'Noun', 'equipment', 'Musimy sprawdzić sprzęt.', 'We need to check the equipment.', 'sprzęt'],
        ['podwładny', 'Noun', 'subordinate', 'Dowódca rozmawia z podwładnymi.', 'The commander is talking to his subordinates.', 'podwładnymi'],
        ['misja', 'Noun', 'mission', 'Misja trwała pół roku.', 'The mission lasted half a year.', 'Misja'],
        ['aktualizacja', 'Noun', 'update', 'Mamy zrobić aktualizację systemu.', "We're supposed to do a system update.", 'aktualizację'],
        ['antena', 'Noun', 'antenna', 'Technicy sprawdzili anteny.', 'The technicians checked the antennas.', 'anteny'],
        ['technik', 'Noun', 'technician', 'Spotkanie z technikami jest o jedenastej.', 'The meeting with the technicians is at eleven.', 'technikami'],
        ['wynik', 'Noun', 'result', 'Wyniki testów są dobre.', 'The test results are good.', 'Wyniki'],
        ['analiza danych', 'Phrase', 'data analysis', 'Możesz zrobić analizę danych?', 'Can you do the data analysis?', 'analizę danych'],
        ['dowiedzieć się', 'Verb', 'to find out, learn (information)', 'Dowiedziałem się o tym wczoraj.', 'I found out about it yesterday.', 'Dowiedziałem'],
        ['wyjaśnić', 'Verb', 'to explain (impf. wyjaśniać)', 'Kierownik wyjaśnił technikom nowe procedury.', 'The manager explained the new procedures to the technicians.', 'wyjaśnił'],
        ['norma', 'Noun', 'standard, norm (spełniać normy = meet standards)', 'Sprzęt spełnia normy.', 'The equipment meets the standards.', 'normy'],
        ['posiłek', 'Noun', 'meal', 'Armia płaci za posiłki.', 'The army pays for meals.', 'posiłki'],
        ['ciekawe, czy', 'Phrase', 'I wonder whether…', 'Ciekawe, czy pociąg przyjedzie na czas.', 'I wonder if the train will arrive on time.', 'Ciekawe, czy']
      ]
    }
  ];

  App.packs.list.push(...TUTOR);
  App.packs.total = App.packs.list.reduce((n, p) => n + p.items.length, 0);
})(self.App = self.App || {});
