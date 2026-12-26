/* packs-predicative.js — adjectives that do the work of a verb: "Umowa jest potrzebna."
   Same format as packs.js, plus a 7th element: extra examples [[sentence, translation, form used], ...]
   so each word is practised in masculine, feminine, neuter and plural. Agreement drills are in the
   Grammar tab lesson "Jest potrzebna: adjectives that agree". */
(function (App) {
  const P = [
    {
      id: 'b1-predicative', level: 'B1', title: 'Jest potrzebna: describing words',
      desc: 'Needed, ready, busy, closed, valid… They change with the noun: potrzebny / potrzebna / potrzebne / potrzebni',
      items: [
        ['potrzebny', 'Adjective', 'needed, necessary', 'Do wynajmu potrzebna jest umowa.', 'To rent, a contract is needed.', 'potrzebna', [
          ['Czy ten dokument jest potrzebny?', 'Is this document needed?', 'potrzebny'],
          ['Potrzebne są dwa zdjęcia do paszportu.', 'Two photos are needed for the passport.', 'Potrzebne'],
          ['W firmie potrzebni są nowi pracownicy.', 'The company needs new workers.', 'potrzebni'],
          ['Czy coś jest ci potrzebne?', 'Do you need anything?', 'potrzebne']]],
        ['gotowy', 'Adjective', 'ready', 'Obiad jest gotowy!', 'Dinner is ready!', 'gotowy', [
          ['Jesteś gotowa? Wychodzimy.', "Are you ready? We're leaving. (to a woman)", 'gotowa'],
          ['Dokumenty są już gotowe do odbioru.', 'The documents are ready for collection.', 'gotowe'],
          ['Żołnierze są gotowi do wyjazdu.', 'The soldiers are ready to leave.', 'gotowi']]],
        ['zajęty', 'Adjective', 'busy; (of a seat, line) taken, engaged', 'Szef jest teraz zajęty.', 'The boss is busy right now.', 'zajęty', [
          ['Przepraszam, czy to miejsce jest zajęte?', 'Excuse me, is this seat taken?', 'zajęte'],
          ['Linia jest zajęta, zadzwoń później.', 'The line is busy, call later.', 'zajęta'],
          ['Wszyscy są dziś bardzo zajęci.', 'Everyone is very busy today.', 'zajęci']]],
        ['wolny', 'Adjective', 'free, available; slow', 'Czy ten stolik jest wolny?', 'Is this table free?', 'wolny', [
          ['W sobotę jestem wolna.', "I'm free on Saturday. (woman)", 'wolna'],
          ['Czy są jeszcze wolne pokoje?', 'Are there any rooms left?', 'wolne'],
          ['Piątek jest u nas dniem wolnym.', 'Friday is a day off for us.', 'wolnym']]],
        ['zadowolony', 'Adjective', 'pleased, satisfied (z + gen.)', 'Klient był bardzo zadowolony.', 'The customer was very pleased.', 'zadowolony', [
          ['Jestem zadowolona z nowej pracy.', "I'm happy with my new job. (woman)", 'zadowolona'],
          ['Dzieci były zadowolone z prezentów.', 'The children were pleased with their presents.', 'zadowolone'],
          ['Szefowie są zadowoleni z wyników.', 'The bosses are pleased with the results.', 'zadowoleni']]],
        ['zmęczony', 'Adjective', 'tired', 'Jestem dziś bardzo zmęczony.', "I'm very tired today. (man)", 'zmęczony', [
          ['Mama jest zmęczona po pracy.', 'Mum is tired after work.', 'zmęczona'],
          ['Wszyscy byli zmęczeni po podróży.', 'Everyone was tired after the journey.', 'zmęczeni'],
          ['Konie są zmęczone.', 'The horses are tired.', 'zmęczone']]],
        ['pewny', 'Adjective', 'sure, certain; reliable (also: pewien)', 'Nie jestem pewny, czy przyjdę.', "I'm not sure if I'll come. (man)", 'pewny', [
          ['Jesteś pewna?', 'Are you sure? (to a woman)', 'pewna'],
          ['Byliśmy pewni, że wygramy.', 'We were sure we would win.', 'pewni'],
          ['To jest pewne źródło informacji.', "It's a reliable source of information.", 'pewne']]],
        ['zamknięty', 'Adjective', 'closed, shut', 'Sklep jest zamknięty w niedzielę.', 'The shop is closed on Sunday.', 'zamknięty', [
          ['Apteka jest już zamknięta.', 'The pharmacy is already closed.', 'zamknięta'],
          ['Muzeum jest dziś zamknięte.', 'The museum is closed today.', 'zamknięte'],
          ['Wszystkie okna są zamknięte.', 'All the windows are shut.', 'zamknięte']]],
        ['otwarty', 'Adjective', 'open', 'Bank jest otwarty do siedemnastej.', 'The bank is open until five.', 'otwarty', [
          ['Czy poczta jest jeszcze otwarta?', 'Is the post office still open?', 'otwarta'],
          ['Drzwi są otwarte.', 'The door is open.', 'otwarte'],
          ['Okno było otwarte całą noc.', 'The window was open all night.', 'otwarte']]],
        ['ważny', 'Adjective', 'important; valid (of a document, ticket)', 'Ten paszport jest ważny do 2030 roku.', 'This passport is valid until 2030.', 'ważny', [
          ['Czy twoja wiza jest jeszcze ważna?', 'Is your visa still valid?', 'ważna'],
          ['To spotkanie jest bardzo ważne.', 'This meeting is very important.', 'ważne'],
          ['Bilety są ważne przez godzinę.', 'The tickets are valid for an hour.', 'ważne']]],
        ['możliwy', 'Adjective', 'possible', 'Czy to jest możliwe?', 'Is that possible?', 'możliwe', [
          ['Możliwa jest zmiana terminu.', 'A change of date is possible.', 'Możliwa'],
          ['Czy możliwy jest wcześniejszy termin?', 'Is an earlier date possible?', 'możliwy'],
          ['Wszystkie opcje są możliwe.', 'All the options are possible.', 'możliwe']]],
        ['konieczny', 'Adjective', 'necessary, essential', 'Konieczna jest wizyta u lekarza.', 'A visit to the doctor is necessary.', 'Konieczna', [
          ['Czy to jest naprawdę konieczne?', 'Is that really necessary?', 'konieczne'],
          ['Konieczny jest podpis kierownika.', "The manager's signature is required.", 'Konieczny'],
          ['Konieczne są dodatkowe badania.', 'Further tests are necessary.', 'Konieczne']]],
        ['dostępny', 'Adjective', 'available', 'Ten model jest dostępny w trzech kolorach.', 'This model is available in three colours.', 'dostępny', [
          ['Usługa jest dostępna przez internet.', 'The service is available online.', 'dostępna'],
          ['Bilety są już dostępne.', 'Tickets are now available.', 'dostępne'],
          ['Lekarz jest dostępny od poniedziałku.', 'The doctor is available from Monday.', 'dostępny']]],
        ['chory', 'Adjective', 'ill, sick', 'Mój syn jest chory.', 'My son is ill.', 'chory', [
          ['Szefowa jest chora i dziś nie przyjdzie.', "The boss (f) is ill and won't come in today.", 'chora'],
          ['Dzieci są chore od tygodnia.', 'The children have been ill for a week.', 'chore'],
          ['Mój kolega jest chory.', 'My colleague is ill.', 'chory']]],
        ['wdzięczny', 'Adjective', 'grateful (komuś za + acc.)', 'Jestem ci bardzo wdzięczny.', "I'm very grateful to you. (man)", 'wdzięczny', [
          ['Byłabym wdzięczna za szybką odpowiedź.', "I'd be grateful for a quick reply. (woman)", 'wdzięczna'],
          ['Jesteśmy wdzięczni za pomoc.', "We're grateful for the help.", 'wdzięczni']]],
        ['podobny', 'Adjective', 'similar (do + gen.); looking like', 'Jesteś podobny do ojca.', 'You look like your father.', 'podobny', [
          ['Córka jest podobna do mamy.', 'The daughter looks like her mum.', 'podobna'],
          ['Te dwa słowa są bardzo podobne.', 'These two words are very similar.', 'podobne']]],
        ['odpowiedzialny', 'Adjective', 'responsible (za + acc.)', 'Kto jest odpowiedzialny za ten projekt?', 'Who is responsible for this project?', 'odpowiedzialny', [
          ['Ona jest odpowiedzialna za bezpieczeństwo.', 'She is responsible for safety.', 'odpowiedzialna'],
          ['Rodzice są odpowiedzialni za dzieci.', 'Parents are responsible for their children.', 'odpowiedzialni']]],
        ['zainteresowany', 'Adjective', 'interested (+ instrumental)', 'Czy jest pan zainteresowany tą ofertą?', 'Are you interested in this offer, sir?', 'zainteresowany', [
          ['Jestem zainteresowana kursem wieczornym.', "I'm interested in the evening course. (woman)", 'zainteresowana'],
          ['Klienci są zainteresowani nowym modelem.', 'Customers are interested in the new model.', 'zainteresowani']]],
        ['obecny', 'Adjective', 'present (here); current', 'Czy wszyscy są obecni?', 'Is everyone here?', 'obecni', [
          ['Dyrektor nie był obecny na spotkaniu.', "The director wasn't at the meeting.", 'obecny'],
          ['Na konferencji była obecna prasa.', 'The press was present at the conference.', 'obecna']]],
        ['zepsuty', 'Adjective', 'broken (not working); spoiled (food)', 'Winda znowu jest zepsuta.', 'The lift is broken again.', 'zepsuta', [
          ['Mój telefon jest zepsuty.', 'My phone is broken.', 'zepsuty'],
          ['Te słuchawki są zepsute.', 'These headphones are broken.', 'zepsute'],
          ['Mleko jest zepsute.', 'The milk has gone off.', 'zepsute']]],
        ['spóźniony', 'Adjective', 'late, delayed', 'Pociąg jest spóźniony o dwadzieścia minut.', 'The train is twenty minutes late.', 'spóźniony', [
          ['Przepraszam, jestem spóźniona.', "Sorry, I'm late. (woman)", 'spóźniona'],
          ['Przez korki obie koleżanki są spóźnione.', 'Because of the traffic, both colleagues are late.', 'spóźnione']]],
        ['wymagany', 'Adjective', 'required', 'Wymagana jest znajomość języka angielskiego.', 'Knowledge of English is required.', 'Wymagana', [
          ['Czy wymagany jest paszport?', 'Is a passport required?', 'wymagany'],
          ['Wymagane są dwa dokumenty ze zdjęciem.', 'Two documents with a photo are required.', 'Wymagane']]],
        ['przekonany', 'Adjective', 'convinced, sure', 'Jestem przekonany, że to dobry pomysł.', "I'm convinced it's a good idea. (man)", 'przekonany', [
          ['Ona nie jest przekonana do tego planu.', "She isn't convinced about this plan.", 'przekonana'],
          ['Wszyscy byli przekonani, że wygra.', 'Everyone was sure he would win.', 'przekonani']]],
        ['świadomy', 'Adjective', 'aware (+ gen.)', 'Jestem świadomy ryzyka.', "I'm aware of the risk. (man)", 'świadomy', [
          ['Czy jest pani świadoma konsekwencji?', 'Are you aware of the consequences, madam?', 'świadoma'],
          ['Wszyscy są świadomi problemu.', 'Everyone is aware of the problem.', 'świadomi']]],
        ['pełny', 'Adjective', 'full (+ gen. = full of)', 'Autobus był pełny.', 'The bus was full.', 'pełny', [
          ['Sala jest pełna ludzi.', 'The hall is full of people.', 'pełna'],
          ['Wszystkie parkingi są pełne.', 'All the car parks are full.', 'pełne']]],
        ['pusty', 'Adjective', 'empty', 'Lodówka jest pusta.', 'The fridge is empty.', 'pusta', [
          ['W piątek po południu biuro jest puste.', 'On Friday afternoon the office is empty.', 'puste'],
          ['Ten słoik jest pusty.', 'This jar is empty.', 'pusty'],
          ['Ulice były zupełnie puste.', 'The streets were completely empty.', 'puste']]]
      ]
    }
  ];
  App.packs.list.push(...P);
  App.packs.total = App.packs.list.reduce((n, p) => n + p.items.length, 0);
})(self.App = self.App || {});
