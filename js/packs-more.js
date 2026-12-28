/* packs-more.js — extra packs: more B1 topics, B2 topics, and a work section
   (military aviation engineering, ITWL). Same format as packs.js:
   [word, part of speech, English meaning, example sentence, its translation, form used in the sentence] */
(function (App) {
  const MORE = [
    /* ---------------- B1 ---------------- */
    {
      id: 'b1-food', level: 'B1', title: 'Food & cooking', desc: 'Recipes, cooking verbs, eating out',
      items: [
        ['przepis', 'Noun', 'recipe; regulation, rule', 'Masz dobry przepis na pierogi?', 'Do you have a good recipe for pierogi?', 'przepis'],
        ['składnik', 'Noun', 'ingredient', 'Wszystkie składniki są w lodówce.', 'All the ingredients are in the fridge.', 'składniki'],
        ['pokroić', 'Verb', 'to cut, slice, chop', 'Pokrój cebulę w kostkę.', 'Dice the onion.', 'Pokrój'],
        ['smażyć', 'Verb', 'to fry', 'Smażę naleśniki na śniadanie.', "I'm frying pancakes for breakfast.", 'Smażę'],
        ['piec', 'Verb', 'to bake, roast', 'W niedzielę piekę ciasto.', "On Sunday I'm baking a cake.", 'piekę'],
        ['przyprawa', 'Noun', 'spice, seasoning', 'Ta zupa potrzebuje więcej przypraw.', 'This soup needs more seasoning.', 'przypraw'],
        ['doprawić', 'Verb', 'to season', 'Doprawię sos solą i pieprzem.', "I'll season the sauce with salt and pepper.", 'Doprawię'],
        ['przypalić', 'Verb', 'to burn (food)', 'Znowu przypaliłeś mleko!', 'You burnt the milk again!', 'przypaliłeś'],
        ['nieświeży', 'Adjective', 'not fresh, stale', 'Ten chleb jest już nieświeży.', 'This bread is already stale.', 'nieświeży'],
        ['przeterminowany', 'Adjective', 'past its use-by date, expired', 'Jogurt jest przeterminowany.', 'The yoghurt is past its date.', 'przeterminowany'],
        ['danie', 'Noun', 'dish, course', 'Jakie jest danie dnia?', "What's the dish of the day?", 'danie'],
        ['surówka', 'Noun', 'raw vegetable salad (side dish)', 'Do obiadu jest surówka z marchewki.', 'There’s carrot salad with lunch.', 'surówka'],
        ['ostry', 'Adjective', 'spicy; sharp', 'Czy to danie jest ostre?', 'Is this dish spicy?', 'ostre'],
        ['wegetariański', 'Adjective', 'vegetarian', 'Czy macie coś wegetariańskiego?', 'Do you (plural) have anything vegetarian?', 'wegetariańskiego'],
        ['najeść się', 'Verb', 'to eat one’s fill', 'Najedliśmy się do syta.', 'We ate our fill.', 'Najedliśmy'],
        ['resztki', 'Noun', 'leftovers', 'Na kolację zjemy resztki z obiadu.', "For dinner we'll eat the leftovers from lunch.", 'resztki'],
        ['zmywać', 'Verb', 'to do the dishes', 'Ty gotujesz, ja zmywam.', "You cook, I'll do the dishes.", 'zmywam'],
        ['smacznego', 'Interjection', 'enjoy your meal', 'Smacznego! – Dziękuję, nawzajem.', 'Enjoy your meal! – Thanks, you too.', 'Smacznego']
      ]
    },
    {
      id: 'b1-people', level: 'B1', title: 'People & feelings', desc: 'Moods, relationships, celebrations',
      items: [
        ['zdenerwowany', 'Adjective', 'nervous; annoyed', 'Jestem trochę zdenerwowany przed egzaminem.', "I'm a bit nervous before the exam.", 'zdenerwowany'],
        ['rozczarowany', 'Adjective', 'disappointed', 'Byliśmy rozczarowani tym filmem.', 'We were disappointed with this film.', 'rozczarowani'],
        ['zadowolony', 'Adjective', 'pleased, satisfied', 'Szef jest zadowolony z wyników.', 'The boss is pleased with the results.', 'zadowolony'],
        ['cierpliwy', 'Adjective', 'patient', 'Musisz być cierpliwy.', 'You have to be patient.', 'cierpliwy'],
        ['nieśmiały', 'Adjective', 'shy', 'Mój syn jest bardzo nieśmiały.', 'My son is very shy.', 'nieśmiały'],
        ['dogadywać się', 'Verb', 'to get along', 'Dobrze dogaduję się z kolegami z pracy.', 'I get along well with my colleagues.', 'dogaduję'],
        ['kłócić się', 'Verb', 'to argue, quarrel', 'Oni ciągle się kłócą.', 'They argue all the time.', 'kłócą'],
        ['przeprosić', 'Verb', 'to apologise', 'Przeprosił ją za spóźnienie.', 'He apologised to her for being late.', 'Przeprosił'],
        ['tęsknić', 'Verb', 'to miss (someone: za + instr.)', 'Tęsknię za rodziną.', 'I miss my family.', 'Tęsknię'],
        ['obrażać się', 'Verb', 'to take offence, sulk', 'Nie obrażaj się, to był żart.', "Don't be offended, it was a joke.", 'obrażaj'],
        ['zaufanie', 'Noun', 'trust', 'Zaufanie jest najważniejsze.', 'Trust is the most important thing.', 'Zaufanie'],
        ['znajomy', 'Noun', 'acquaintance, friend', 'To mój dobry znajomy z pracy.', "He's a good friend of mine from work.", 'znajomy'],
        ['związek', 'Noun', 'relationship; connection; union', 'Są w związku od dwóch lat.', "They've been in a relationship for two years.", 'związku'],
        ['ślub', 'Noun', 'wedding', 'Kiedy bierzecie ślub?', 'When are you two getting married?', 'ślub'],
        ['imieniny', 'Noun', 'name day', 'W sobotę obchodzę imieniny.', "On Saturday I'm celebrating my name day.", 'imieniny'],
        ['życzyć', 'Verb', 'to wish', 'Życzę ci wszystkiego najlepszego!', 'I wish you all the best!', 'Życzę'],
        ['zaprosić', 'Verb', 'to invite', 'Zaprosiliśmy sąsiadów na kolację.', 'We invited the neighbours for dinner.', 'Zaprosiliśmy'],
        ['odwiedzić', 'Verb', 'to visit', 'W weekend odwiedzę rodziców.', "At the weekend I'll visit my parents.", 'odwiedzę'],
        ['poznać', 'Verb', 'to meet (for the first time); get to know', 'Poznaliśmy się na studiach.', 'We met at university.', 'Poznaliśmy']
      ]
    },
    {
      id: 'b1-weather', level: 'B1', title: 'Weather & free time', desc: 'Forecasts, trips, the działka',
      items: [
        ['prognoza pogody', 'Phrase', 'weather forecast', 'Według prognozy pogody jutro będzie padać.', "According to the forecast it'll rain tomorrow.", 'prognozy pogody'],
        ['burza', 'Noun', 'thunderstorm, storm', 'W nocy była burza.', 'There was a storm in the night.', 'burza'],
        ['ulewa', 'Noun', 'downpour', 'Złapała nas ulewa.', 'We got caught in a downpour.', 'ulewa'],
        ['mróz', 'Noun', 'frost, freezing weather', 'Dziś jest dziesięć stopni mrozu.', "It's minus ten today.", 'mrozu'],
        ['ślisko', 'Adverb', 'slippery', 'Uważaj, na chodniku jest ślisko.', 'Careful, the pavement is slippery.', 'ślisko'],
        ['duszno', 'Adverb', 'stuffy, muggy', 'W autobusie jest strasznie duszno.', "It's terribly stuffy on the bus.", 'duszno'],
        ['rozpogodzić się', 'Verb', 'to clear up (weather)', 'Po południu się rozpogodziło.', 'In the afternoon it cleared up.', 'rozpogodziło'],
        ['wycieczka', 'Noun', 'trip, excursion', 'W maju jedziemy na wycieczkę w góry.', "In May we're going on a trip to the mountains.", 'wycieczkę'],
        ['działka', 'Noun', 'allotment, garden plot; plot of land', 'Latem spędzamy weekendy na działce.', 'In summer we spend weekends at the allotment.', 'działce'],
        ['grzybobranie', 'Noun', 'mushroom picking', 'Jesienią chodzimy na grzybobranie.', 'In autumn we go mushroom picking.', 'grzybobranie'],
        ['nad morzem', 'Phrase', 'at the seaside', 'Wakacje spędzamy nad morzem.', 'We spend the holidays at the seaside.', 'nad morzem'],
        ['nocleg', 'Noun', 'accommodation (for the night)', 'Szukamy noclegu w Zakopanem.', "We're looking for a place to stay in Zakopane.", 'noclegu'],
        ['zwiedzać', 'Verb', 'to sightsee, tour', 'W wakacje zwiedzamy stare miasta.', 'On holiday we visit old towns.', 'zwiedzamy'],
        ['odpocząć', 'Verb', 'to rest, relax', 'W weekend wreszcie odpoczniemy.', "At the weekend we'll finally get some rest.", 'odpoczniemy'],
        ['wypoczynek', 'Noun', 'rest, leisure', 'Aktywny wypoczynek to coś dla mnie.', 'Active leisure is my thing.', 'wypoczynek'],
        ['trening', 'Noun', 'workout, training session', 'Mam trening trzy razy w tygodniu.', 'I train three times a week.', 'trening']
      ]
    },

    /* ---------------- B2 ---------------- */
    {
      id: 'b2-news', level: 'B2', title: 'News & society', desc: 'Understanding the news and official texts',
      items: [
        ['wybory', 'Noun', 'election(s)', 'Wybory odbędą się w październiku.', 'The election will take place in October.', 'Wybory'],
        ['rząd', 'Noun', 'government; row', 'Rząd zapowiedział nowe przepisy.', 'The government announced new regulations.', 'Rząd'],
        ['ustawa', 'Noun', 'act, statute (law)', 'Sejm przyjął nową ustawę.', 'Parliament passed a new act.', 'ustawę'],
        ['podatek', 'Noun', 'tax', 'Podatki znowu wzrosły.', 'Taxes have gone up again.', 'Podatki'],
        ['inflacja', 'Noun', 'inflation', 'Inflacja spadła w ostatnim kwartale.', 'Inflation fell in the last quarter.', 'Inflacja'],
        ['wynagrodzenie', 'Noun', 'pay, remuneration', 'Średnie wynagrodzenie rośnie.', 'The average salary is rising.', 'wynagrodzenie'],
        ['bezrobocie', 'Noun', 'unemployment', 'Bezrobocie jest na niskim poziomie.', 'Unemployment is at a low level.', 'Bezrobocie'],
        ['zjawisko', 'Noun', 'phenomenon', 'To zjawisko jest coraz częstsze.', 'This phenomenon is increasingly common.', 'zjawisko'],
        ['skutek', 'Noun', 'effect, consequence', 'Skutki tej decyzji będą odczuwalne przez lata.', 'The effects of this decision will be felt for years.', 'Skutki'],
        ['przyczyna', 'Noun', 'cause, reason', 'Przyczyna wypadku nie jest jeszcze znana.', 'The cause of the accident is not yet known.', 'Przyczyna'],
        ['dotyczyć', 'Verb', 'to concern, apply to (+ gen.)', 'Zmiany dotyczą wszystkich pracowników.', 'The changes apply to all employees.', 'dotyczą'],
        ['wpływać', 'Verb', 'to influence, affect (na + acc.)', 'Pogoda wpływa na nasz nastrój.', 'Weather affects our mood.', 'wpływa'],
        ['zapobiegać', 'Verb', 'to prevent (+ dat.)', 'Szczepienia zapobiegają chorobom.', 'Vaccinations prevent diseases.', 'zapobiegają'],
        ['poprawić się', 'Verb', 'to improve, get better', 'Sytuacja znacznie się poprawiła.', 'The situation has improved considerably.', 'poprawiła'],
        ['pogorszyć się', 'Verb', 'to get worse', 'Stan pacjenta się pogorszył.', "The patient's condition got worse.", 'pogorszył'],
        ['według', 'Preposition', 'according to (+ gen.)', 'Według ekspertów ceny będą rosły.', 'According to experts, prices will keep rising.', 'Według'],
        ['natomiast', 'Conjunction', 'whereas, while; however', 'Ja lubię kawę, natomiast żona woli herbatę.', 'I like coffee, whereas my wife prefers tea.', 'natomiast'],
        ['ponadto', 'Adverb', 'moreover, furthermore', 'Ponadto należy dołączyć zaświadczenie.', 'Moreover, a certificate must be attached.', 'Ponadto'],
        ['zaświadczenie', 'Noun', 'certificate, official confirmation', 'Potrzebuję zaświadczenia o zarobkach.', 'I need a certificate of earnings.', 'zaświadczenia'],
        ['ze względu na', 'Phrase', 'due to, because of (+ acc.)', 'Ze względu na pogodę lot został odwołany.', 'Because of the weather, the flight was cancelled.', 'Ze względu na']
      ]
    },
    {
      id: 'b2-opinion', level: 'B2', title: 'Opinions & discussion', desc: 'Arguing, agreeing, linking ideas',
      items: [
        ['uważać', 'Verb', 'to think, consider; to be careful', 'Uważam, że to dobry pomysł.', 'I think it’s a good idea.', 'Uważam'],
        ['moim zdaniem', 'Phrase', 'in my opinion', 'Moim zdaniem to przesada.', "In my opinion that's going too far.", 'Moim zdaniem'],
        ['z jednej strony', 'Phrase', 'on the one hand (z drugiej strony: on the other)', 'Z jednej strony to drogie, z drugiej – bardzo wygodne.', "On the one hand it's expensive, on the other – very convenient.", 'Z jednej strony'],
        ['wątpić', 'Verb', 'to doubt', 'Wątpię, żeby zdążyli na czas.', "I doubt they'll make it in time.", 'Wątpię'],
        ['przekonać', 'Verb', 'to convince', 'Przekonałeś mnie.', "You've convinced me.", 'Przekonałeś'],
        ['twierdzić', 'Verb', 'to claim, maintain', 'On twierdzi, że nic nie wiedział.', "He claims he didn't know anything.", 'twierdzi'],
        ['zaleta', 'Noun', 'advantage, strength', 'Największą zaletą tego mieszkania jest lokalizacja.', 'The biggest advantage of this flat is the location.', 'zaletą'],
        ['wada', 'Noun', 'disadvantage, flaw', 'Każde rozwiązanie ma swoje wady.', 'Every solution has its drawbacks.', 'wady'],
        ['rozwiązanie', 'Noun', 'solution', 'Musimy znaleźć inne rozwiązanie.', 'We need to find another solution.', 'rozwiązanie'],
        ['przesada', 'Noun', 'exaggeration, overkill', 'Bez przesady!', "Come on, don't overdo it!", 'przesady'],
        ['bez wątpienia', 'Phrase', 'without a doubt', 'To bez wątpienia najlepszy wybór.', "It's without a doubt the best choice.", 'bez wątpienia'],
        ['przyznać', 'Verb', 'to admit; to award', 'Przyznam, że miałeś rację.', "I'll admit you were right.", 'Przyznam'],
        ['podkreślić', 'Verb', 'to emphasise, stress', 'Minister podkreślił, że to tylko propozycja.', "The minister stressed that it's only a proposal.", 'podkreślił'],
        ['propozycja', 'Noun', 'proposal, suggestion, offer', 'Mam propozycję.', 'I have a suggestion.', 'propozycję'],
        ['zwrócić uwagę', 'Phrase', 'to pay attention (na); to point out', 'Zwróć uwagę na szczegóły.', 'Pay attention to the details.', 'Zwróć uwagę'],
        ['w gruncie rzeczy', 'Phrase', 'basically, essentially', 'W gruncie rzeczy chodzi o pieniądze.', "Basically, it's about money.", 'W gruncie rzeczy'],
        ['chodzi o', 'Phrase', "it's about…, the point is…", 'O co chodzi?', "What's it about? / What's the matter?", 'chodzi'],
        ['skoro', 'Conjunction', 'since (given that)', 'Skoro nie masz czasu, zrobię to sam.', "Since you don't have time, I'll do it myself.", 'Skoro'],
        ['chociaż', 'Conjunction', 'although; at least', 'Chociaż było zimno, poszliśmy na spacer.', 'Although it was cold, we went for a walk.', 'Chociaż']
      ]
    },
    {
      id: 'b2-office', level: 'B2', title: 'Professional Polish', desc: 'Tasks, reports, formal emails',
      items: [
        ['zadanie', 'Noun', 'task, assignment', 'Każdy dostał swoje zadanie.', 'Everyone got their own task.', 'zadanie'],
        ['odpowiedzialny', 'Adjective', 'responsible (for: za)', 'Kto jest odpowiedzialny za ten projekt?', 'Who is responsible for this project?', 'odpowiedzialny'],
        ['przełożony', 'Noun', 'superior, supervisor', 'Muszę to uzgodnić z przełożonym.', 'I have to clear this with my superior.', 'przełożonym'],
        ['uzgodnić', 'Verb', 'to agree on, arrange', 'Uzgodnimy szczegóły jutro.', "We'll agree on the details tomorrow.", 'Uzgodnimy'],
        ['narada', 'Noun', 'briefing, (formal) meeting', 'Narada zaczyna się o dziewiątej.', 'The briefing starts at nine.', 'Narada'],
        ['sprawozdanie', 'Noun', 'report', 'Do piątku muszę oddać sprawozdanie.', 'I have to hand in the report by Friday.', 'sprawozdanie'],
        ['wymaganie', 'Noun', 'requirement', 'Projekt spełnia wszystkie wymagania.', 'The project meets all the requirements.', 'wymagania'],
        ['spełniać', 'Verb', 'to meet, fulfil (requirements)', 'Ten kandydat nie spełnia wymagań.', "This candidate doesn't meet the requirements.", 'spełnia'],
        ['doświadczenie', 'Noun', 'experience; experiment', 'Mam pięć lat doświadczenia w tej branży.', 'I have five years of experience in this field.', 'doświadczenia'],
        ['umiejętność', 'Noun', 'skill', 'Ta praca wymaga dobrych umiejętności technicznych.', 'This job requires good technical skills.', 'umiejętności'],
        ['delegacja', 'Noun', 'business trip; delegation', 'W przyszłym tygodniu jadę w delegację do Krakowa.', "Next week I'm going on a business trip to Kraków.", 'delegację'],
        ['nadgodziny', 'Noun', 'overtime', 'W tym miesiącu mam dużo nadgodzin.', 'This month I have a lot of overtime.', 'nadgodzin'],
        ['awans', 'Noun', 'promotion', 'Dostała awans na kierowniczkę.', 'She got promoted to manager.', 'awans'],
        ['kierownik', 'Noun', 'manager, head (of a team)', 'Kierownik działu jest na urlopie.', 'The head of department is on leave.', 'Kierownik'],
        ['dział', 'Noun', 'department, section', 'Pracuję w dziale technicznym.', 'I work in the technical department.', 'dziale'],
        ['biuro', 'Noun', 'office (a workplace with desks)', 'Nasze biuro jest na trzecim piętrze.', 'Our office is on the third floor.', 'biuro'],
        ['załącznik', 'Noun', 'attachment, appendix', 'Przesyłam dokument w załączniku.', "I'm sending the document as an attachment.", 'załączniku'],
        ['w nawiązaniu do', 'Phrase', 'further to, with reference to (formal)', 'W nawiązaniu do naszej rozmowy przesyłam ofertę.', 'Further to our conversation, I am sending the offer.', 'W nawiązaniu do'],
        ['uprzejmie', 'Adverb', 'kindly (formal requests)', 'Uprzejmie proszę o odpowiedź.', 'I kindly request a reply.', 'Uprzejmie'],
        ['z poważaniem', 'Phrase', 'yours sincerely (formal sign-off)', 'Z poważaniem, Jan Kowalski', 'Yours sincerely, Jan Kowalski', 'Z poważaniem']
      ]
    },
    {
      id: 'b2-home', level: 'B2', title: 'Home, repairs & moving', desc: 'When something breaks, and dealing with it',
      items: [
        ['naprawić', 'Verb', 'to repair, fix', 'Hydraulik naprawił kran.', 'The plumber fixed the tap.', 'naprawił'],
        ['hydraulik', 'Noun', 'plumber', 'Zadzwonię po hydraulika.', "I'll call a plumber.", 'hydraulika'],
        ['przeciekać', 'Verb', 'to leak', 'Dach przecieka.', 'The roof is leaking.', 'przecieka'],
        ['zepsuć się', 'Verb', 'to break down', 'Pralka się zepsuła.', 'The washing machine broke down.', 'zepsuła'],
        ['usterka', 'Noun', 'fault, defect', 'Trzeba zgłosić usterkę administratorowi.', 'The fault has to be reported to the building manager.', 'usterkę'],
        ['zgłosić', 'Verb', 'to report, notify', 'Zgłoszę to na policję.', "I'll report it to the police.", 'Zgłoszę'],
        ['wymienić', 'Verb', 'to replace; to exchange', 'Tata wymienił żarówkę w kuchni.', 'Dad changed the light bulb in the kitchen.', 'wymienił'],
        ['gwarancja', 'Noun', 'warranty, guarantee', 'Telefon jest jeszcze na gwarancji.', 'The phone is still under warranty.', 'gwarancji'],
        ['ogrzewanie', 'Noun', 'heating', 'Ogrzewanie nie działa od rana.', "The heating hasn't worked since the morning.", 'Ogrzewanie'],
        ['opłata', 'Noun', 'fee, charge; (pl.) bills', 'Opłaty za media są wliczone w czynsz.', 'Utility bills are included in the rent.', 'Opłaty'],
        ['wspólnota mieszkaniowa', 'Phrase', 'housing (owners’) association', 'Wspólnota mieszkaniowa planuje remont klatki.', 'The housing association is planning to renovate the stairwell.', 'Wspólnota mieszkaniowa'],
        ['klatka schodowa', 'Phrase', 'stairwell', 'Rowery stoją na klatce schodowej.', 'The bikes are in the stairwell.', 'klatce schodowej'],
        ['przeprowadzka', 'Noun', 'moving house, a move', 'Przeprowadzka zajęła nam cały weekend.', 'The move took us the whole weekend.', 'Przeprowadzka'],
        ['przeprowadzić się', 'Verb', 'to move (house)', 'W zeszłym roku przeprowadziliśmy się do Warszawy.', 'Last year we moved to Warsaw.', 'przeprowadziliśmy'],
        ['umeblowany', 'Adjective', 'furnished', 'Szukam umeblowanego mieszkania.', "I'm looking for a furnished flat.", 'umeblowanego'],
        ['odkurzać', 'Verb', 'to vacuum, hoover', 'Odkurzam w każdą sobotę.', 'I vacuum every Saturday.', 'Odkurzam']
      ]
    },

    /* ---------------- WORK: military aviation engineering (ITWL) ---------------- */
    {
      id: 'work-aviation', level: 'Work', title: 'Aviation engineering', desc: 'Aircraft, maintenance, testing (ITWL)',
      items: [
        ['statek powietrzny', 'Phrase', 'aircraft (formal/official term)', 'Każdy statek powietrzny musi przejść przegląd.', 'Every aircraft has to undergo an inspection.', 'statek powietrzny'],
        ['śmigłowiec', 'Noun', 'helicopter', 'Śmigłowiec wylądował na lotnisku.', 'The helicopter landed at the airfield.', 'Śmigłowiec'],
        ['myśliwiec', 'Noun', 'fighter (aircraft)', 'Myśliwiec przeleciał nad bazą.', 'The fighter flew over the base.', 'Myśliwiec'],
        ['bezzałogowy statek powietrzny', 'Phrase', 'unmanned aerial vehicle (UAV, drone)', 'Testujemy bezzałogowy statek powietrzny.', "We're testing an unmanned aerial vehicle.", 'bezzałogowy statek powietrzny'],
        ['płatowiec', 'Noun', 'airframe', 'Płatowiec nie ma żadnych uszkodzeń.', 'The airframe has no damage.', 'Płatowiec'],
        ['skrzydło', 'Noun', 'wing', 'Na lewym skrzydle wykryto pęknięcie.', 'A crack was found on the left wing.', 'skrzydle'],
        ['kadłub', 'Noun', 'fuselage; hull', 'Kadłub jest wykonany z kompozytów.', 'The fuselage is made of composites.', 'Kadłub'],
        ['silnik', 'Noun', 'engine', 'Silnik pracuje nierówno.', 'The engine is running unevenly.', 'Silnik'],
        ['napęd', 'Noun', 'propulsion, drive', 'Samolot ma napęd odrzutowy.', 'The aircraft has jet propulsion.', 'napęd'],
        ['podwozie', 'Noun', 'landing gear, undercarriage', 'Podwozie nie schowało się po starcie.', "The landing gear didn't retract after take-off.", 'Podwozie'],
        ['awionika', 'Noun', 'avionics', 'Zajmuję się awioniką.', 'I work on avionics.', 'awioniką'],
        ['układ hydrauliczny', 'Phrase', 'hydraulic system', 'Wykryto wyciek w układzie hydraulicznym.', 'A leak was found in the hydraulic system.', 'układzie hydraulicznym'],
        ['wyciek', 'Noun', 'leak', 'Pod samolotem jest wyciek oleju.', "There's an oil leak under the aircraft.", 'wyciek'],
        ['ciśnienie', 'Noun', 'pressure', 'Ciśnienie w układzie jest za niskie.', 'The pressure in the system is too low.', 'Ciśnienie'],
        ['paliwo', 'Noun', 'fuel', 'Sprawdź poziom paliwa.', 'Check the fuel level.', 'paliwa'],
        ['czujnik', 'Noun', 'sensor', 'Czujnik temperatury pokazuje błędne wartości.', 'The temperature sensor is showing incorrect values.', 'Czujnik'],
        ['oprogramowanie', 'Noun', 'software', 'Trzeba zaktualizować oprogramowanie.', 'The software needs updating.', 'oprogramowanie'],
        ['przegląd', 'Noun', 'inspection, check, service', 'Samolot jest na przeglądzie okresowym.', 'The aircraft is in for its periodic inspection.', 'przeglądzie'],
        ['obsługa techniczna', 'Phrase', 'maintenance', 'Obsługa techniczna trwa dwa dni.', 'The maintenance takes two days.', 'Obsługa techniczna'],
        ['uszkodzenie', 'Noun', 'damage, failure', 'Uszkodzenie wykryto podczas przeglądu.', 'The damage was detected during the inspection.', 'Uszkodzenie'],
        ['pęknięcie', 'Noun', 'crack, fracture', 'Pęknięcie ma długość trzech milimetrów.', 'The crack is three millimetres long.', 'Pęknięcie'],
        ['korozja', 'Noun', 'corrosion', 'Na połączeniu widać ślady korozji.', 'Signs of corrosion are visible on the joint.', 'korozji'],
        ['zmęczenie materiału', 'Phrase', 'material fatigue', 'Przyczyną było zmęczenie materiału.', 'The cause was material fatigue.', 'zmęczenie materiału'],
        ['wytrzymałość', 'Noun', 'strength (of materials), endurance', 'Badamy wytrzymałość kompozytów.', 'We test the strength of composites.', 'wytrzymałość'],
        ['kompozyt', 'Noun', 'composite (material)', 'Ten element jest z kompozytu węglowego.', 'This component is made of carbon composite.', 'kompozytu'],
        ['badania nieniszczące', 'Phrase', 'non-destructive testing (NDT)', 'Wykonujemy badania nieniszczące elementów konstrukcji.', 'We carry out non-destructive testing of structural components.', 'badania nieniszczące'],
        ['próba', 'Noun', 'test, trial; attempt', 'Próby w locie zaplanowano na czwartek.', 'Flight tests are scheduled for Thursday.', 'Próby'],
        ['naziemny', 'Adjective', 'ground (e.g. ground tests, ground equipment)', 'Przeprowadzono próby naziemne.', 'Ground tests were carried out.', 'naziemne'],
        ['stanowisko badawcze', 'Phrase', 'test bench, test rig', 'Silnik jest na stanowisku badawczym.', 'The engine is on the test bench.', 'stanowisku badawczym'],
        ['pomiar', 'Noun', 'measurement', 'Wyniki pomiarów są w normie.', 'The measurement results are within limits.', 'pomiarów'],
        ['dokumentacja techniczna', 'Phrase', 'technical documentation', 'Wszystko musi być zgodne z dokumentacją techniczną.', 'Everything must comply with the technical documentation.', 'dokumentacją techniczną'],
        ['rysunek techniczny', 'Phrase', 'technical drawing', 'Sprawdź wymiary na rysunku technicznym.', 'Check the dimensions on the technical drawing.', 'rysunku technicznym'],
        ['część zamienna', 'Phrase', 'spare part', 'Czekamy na części zamienne.', "We're waiting for spare parts.", 'części zamienne'],
        ['resurs', 'Noun', 'service life (hours/cycles before overhaul)', 'Przedłużyliśmy resurs śmigłowca.', "We extended the helicopter's service life.", 'resurs'],
        ['zdatność do lotu', 'Phrase', 'airworthiness', 'Odpowiadamy za utrzymanie zdatności do lotu.', 'We are responsible for maintaining airworthiness.', 'zdatności do lotu'],
        ['dopuszczenie do lotu', 'Phrase', 'clearance to fly, release to service', 'Samolot otrzymał dopuszczenie do lotu.', 'The aircraft has been cleared to fly.', 'dopuszczenie do lotu'],
        ['śruba', 'Noun', 'bolt, screw', 'Brakuje jednej śruby.', 'One bolt is missing.', 'śruby'],
        ['dokręcić', 'Verb', 'to tighten', 'Dokręć śrubę zgodnie z instrukcją.', 'Tighten the bolt according to the manual.', 'Dokręć'],
        ['łożysko', 'Noun', 'bearing', 'Łożysko trzeba wymienić.', 'The bearing needs replacing.', 'Łożysko'],
        ['smar', 'Noun', 'grease, lubricant', 'Nałóż cienką warstwę smaru.', 'Apply a thin layer of grease.', 'smaru']
      ]
    },
    {
      id: 'work-military', level: 'Work', title: 'Military workplace', desc: 'The institute, the unit, people and procedures',
      items: [
        ['instytut', 'Noun', 'institute', 'Pracuję w Instytucie Technicznym Wojsk Lotniczych.', 'I work at the Air Force Institute of Technology (ITWL).', 'Instytucie'],
        ['wojsko', 'Noun', 'the military, armed forces', 'Mój brat służy w wojsku.', 'My brother serves in the military.', 'wojsku'],
        ['lotnictwo', 'Noun', 'aviation; air force', 'Lotnictwo wojskowe to moja pasja.', 'Military aviation is my passion.', 'Lotnictwo'],
        ['wojskowy', 'Adjective', 'military', 'To jest lotnisko wojskowe.', 'This is a military airfield.', 'wojskowe'],
        ['jednostka', 'Noun', '(military) unit; unit of measure', 'Nasza jednostka współpracuje z instytutem.', 'Our unit cooperates with the institute.', 'jednostka'],
        ['żołnierz', 'Noun', 'soldier', 'W instytucie pracują żołnierze i cywile.', 'Both soldiers and civilians work at the institute.', 'żołnierze'],
        ['cywil', 'Noun', 'civilian', 'Jestem cywilem.', "I'm a civilian.", 'cywilem'],
        ['stopień', 'Noun', 'rank; degree; step', 'Jaki ma pan stopień?', "What's your rank?", 'stopień'],
        ['dowódca', 'Noun', 'commander', 'Dowódca zatwierdził plan.', 'The commander approved the plan.', 'Dowódca'],
        ['rozkaz', 'Noun', 'order (command)', 'To jest rozkaz.', "That's an order.", 'rozkaz'],
        ['ćwiczenia', 'Noun', '(military) exercise; (school) exercises', 'W przyszłym tygodniu są ćwiczenia na poligonie.', 'Next week there are exercises at the training ground.', 'ćwiczenia'],
        ['inżynier', 'Noun', 'engineer', 'Jestem inżynierem w dziale badań.', "I'm an engineer in the research department.", 'inżynierem'],
        ['przepustka', 'Noun', 'pass (entry permit); leave pass', 'Bez przepustki nie wejdziesz na teren jednostki.', "Without a pass you can't enter the unit's premises.", 'przepustki'],
        ['poświadczenie bezpieczeństwa', 'Phrase', 'security clearance', 'Do tej pracy potrzebne jest poświadczenie bezpieczeństwa.', 'This job requires security clearance.', 'poświadczenie bezpieczeństwa'],
        ['tajemnica', 'Noun', 'secret; confidentiality', 'To jest tajemnica służbowa.', "That's confidential (an official secret).", 'tajemnica'],
        ['zatwierdzić', 'Verb', 'to approve, sign off', 'Dyrektor zatwierdził plan.', 'The director approved the plan.', 'zatwierdził'],
        ['wdrożyć', 'Verb', 'to implement, introduce', 'Nowe procedury wdrożymy od stycznia.', "We'll implement the new procedures from January.", 'wdrożymy'],
        ['procedura', 'Noun', 'procedure', 'Postępuj zgodnie z procedurą.', 'Follow the procedure.', 'procedurą'],
        ['bezpieczeństwo lotów', 'Phrase', 'flight safety', 'Bezpieczeństwo lotów jest najważniejsze.', 'Flight safety comes first.', 'Bezpieczeństwo lotów'],
        ['załoga', 'Noun', 'crew', 'Załoga zgłosiła usterkę radaru.', 'The crew reported a radar fault.', 'Załoga'],
        ['pas startowy', 'Phrase', 'runway', 'Pas startowy jest zamknięty z powodu mgły.', 'The runway is closed because of fog.', 'Pas startowy'],
        ['start', 'Noun', 'take-off; start', 'Start opóźni się o godzinę.', 'Take-off will be delayed by an hour.', 'Start'],
        ['lądowanie', 'Noun', 'landing', 'Lądowanie przebiegło bez problemów.', 'The landing went without problems.', 'Lądowanie'],
        ['hangar', 'Noun', 'hangar', 'Samolot stoi w hangarze.', 'The aircraft is in the hangar.', 'hangarze'],
        ['szkolenie', 'Noun', 'training (course)', 'W poniedziałek mam szkolenie BHP.', 'On Monday I have health and safety training.', 'szkolenie']
      ]
    }
  ];

  App.packs.list.push(...MORE);
  App.packs.total = App.packs.list.reduce((n, p) => n + p.items.length, 0);
})(self.App = self.App || {});
