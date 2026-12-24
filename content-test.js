/* Questions kept for each topic's test, so the test doesn't repeat the practice. Same format as the drills: kind|question|answer (right one first)|why|wrong forms|English */
const TESTQ = {
'a1-1': `c|My ___ z Krakowa.|jesteśmy;jesteście;są|My goes with jesteśmy.||We’re from Krakow.
c|Czy wy ___ czas po pracy?|macie;mamy;mają|Wy goes with macie.||Do you (all) have time after work?
t|Pani Ewa ___ (mieć) dwa telefony.|ma|She: ma.|mam;masz;mają|Ms Ewa has two phones.
t|Ja ___ (być) nowa w tej firmie.|jestem|Ja goes with jestem.|jesteś;jest;są|I’m new at this company.
c|You introduce yourself. What do you say?|Nazywam się Adam Lis.;Nazywa się Adam Lis.;Nazywasz się Adam Lis.|Nazywam się is the ja form.||My name is Adam Lis.
t|Oni ___ (mieć) biuro w centrum.|mają|Oni: mają.|ma;macie;mamy|They have an office in the centre.`,
'a1-2': `c|My ___ na ulicy Długiej.|mieszkamy;mieszkacie;mieszkają|My ends in -my.||We live on Długa Street.
t|Czy ty ___ (rozumieć) to pytanie?|rozumiesz|Ty ends in -sz.|rozumiem;rozumie;rozumieją|Do you understand this question?
t|Moja siostra ___ (pracować) w banku.|pracuje|Pracować: ona pracuje.|pracuję;pracujesz;pracują|My sister works in a bank.
c|Co wy ___ w sobotę?|robicie;robimy;robią|Wy ends in -cie.||What are you (all) doing on Saturday?
t|Oni ___ (mieszkać) na trzecim piętrze.|mieszkają|Oni: mieszkają.|mieszka;mieszkamy;mieszkacie|They live on the third floor.
c|Which form goes with “on”?|robi;robię;robisz|On robi, with no extra ending.||he does`,
'a1-3': `t|Ty ___ (móc) zapłacić kartą.|możesz|Móc: mogę, możesz.|mogę;może;możecie|You can pay by card.
c|Oni ___ do Warszawy pociągiem.|jadą;idą;jedzą|By train: jechać, oni jadą.||They’re going to Warsaw by train.
t|Ja ___ (wiedzieć), gdzie jest apteka.|wiem|Wiedzieć: wiem, wiesz.|wie;wiesz;wiedzą|I know where the pharmacy is.
c|Rano zawsze ___ kawę. (ja)|piję;pije;piją|Ja piję, with -ę.||I always drink coffee in the morning.
t|Czy ty ___ (chcieć) usiąść?|chcesz|Chcieć: chcę, chcesz.|chcę;chce;chcą|Do you want to sit down?
c|Po “muszę” the next verb is…|the infinitive: muszę iść;the ja form: muszę idę;the past form: muszę szedłem|Two verbs: the second stays in the infinitive.||I have to go`,
'a1-4': `c|To jest ___ mieszkanie.|drogie;drogi;droga|Mieszkanie is neuter: -e.||This is an expensive flat.
c|___ lampa jest ładna.|Ta;Ten;To|Lampa is feminine: ta.||This lamp is pretty.
t|Mam ___ komputer. (nowy)|nowy|Komputer is masculine and not a person.|nowa;nowe;nowego|I have a new computer.
c|Which word is masculine?|telefon;ulica;okno|A consonant ending is usually masculine.||telephone
t|To są ___ samochody. (drogi)|drogie|Plural of things: drogie.|drogi;droga;drodzy|These are expensive cars.
c|To jest dobr__ książka.|dobra;dobry;dobre|Książka is feminine: -a.||This is a good book.`,
'a1-5': `t|Codziennie czytam ___. (gazeta)|gazetę|Czytać takes the accusative: -ę.|gazeta;gazetą;gazecie|I read the newspaper every day.
c|Mamy od maja ___.|nowego szefa;nowy szef;nowym szefem|A man in the accusative: nowego szefa.||We’ve had a new boss since May.
c|Kupuję ___.|świeży chleb;świeżego chleb;świeżym chlebem|A masculine thing doesn’t change.||I’m buying fresh bread.
t|Poproszę ___ wodę. (zimna)|zimną|The feminine adjective ends in -ą.|zimna;zimnej;zimne|Cold water, please.
c|Bardzo lubię ___ na rogu.|tę restaurację;ta restauracja;tej restauracji|Lubić takes the accusative.||I really like this restaurant on the corner.
c|Which verb takes the accusative?|mieć;szukać;pomagać|Mam samochód. Szukać takes the genitive.||to have`,
'a1-6': `c|Oni nie mają ___.|samochodu;samochód;samochodem|Nie mam takes the genitive.||They don’t have a car.
t|Idę do ___. (szkoła)|szkoły|Do plus genitive: szkoły.|szkoła;szkołę;szkole|I’m going to school.
c|Moja szefowa jest z ___.|Warszawy;Warszawa;Warszawie|Z (from) takes the genitive.||My boss is from Warsaw.
c|Nie lubię ___.|zimnej kawy;zimną kawę;zimna kawa|After nie the accusative becomes the genitive.||I don’t like cold coffee.
c|Poproszę kilo ___.|sera;ser;serem|After a quantity: genitive.||A kilo of cheese, please.
c|To jest biuro ___.|mojego szefa;mój szef;moim szefem|Whose office: genitive.||This is my boss’s office.`,
'a1-7': `c|Mój ojciec jest ___.|lekarzem;lekarz;lekarza|A job after jest: instrumental.||My father is a doctor.
t|Wracam do domu ___. (autobus)|autobusem|How you travel: instrumental, -em.|autobus;autobusu;autobusie|I’m going home by bus.
c|Mieszkam w ___.|Krakowie;Kraków;Krakowa|Where: w plus locative.||I live in Krakow.
c|Rozmawiamy o ___.|pracy;pracę;pracą|O takes the locative.||We’re talking about work.
c|Piję herbatę z ___.|cukrem;cukru;cukier|Z (with) takes the instrumental.||I drink tea with sugar.
c|Dzieci są w ___.|szkole;szkoła;szkołę|Szkoła, w szkole.||The children are at school.`,
'a1-8': `c|To jest ___ żona.|moja;mój;moje|Żona is feminine: moja.||This is my wife.
c|___ nazywa się twój brat?|Jak;Co;Kto|Jak się nazywa…?||What’s your brother’s name?
t|To są ___ rodzice. (my: our)|nasi|Our, for people including men: nasi.|nasze;nasz;nasza|These are our parents.
c|___ to jest? — To mój wujek.|Kto;Co;Gdzie|Asking about a person: kto.||Who is this? It’s my uncle.
c|___ masz lat?|Ile;Jak;Kiedy|Ile masz lat? is How old are you?||How old are you?
c|To jest Ania, a to ___ mąż.|jej;jego;ich|Her: jej, and it never changes.||This is Ania, and this is her husband.`,
'a1-9': `c|Bilet kosztuje dwa ___.|złote;złotych;złoty|2, 3, 4: złote.||The ticket costs two zlotys.
c|Mam trzydzieści pięć ___.|lat;lata;rok|After 35: lat.||I’m thirty-five.
t|Write the number: 40|czterdzieści|Cztery, czterdzieści.|cztery;czternaście;czterysta|forty
c|Jest 15:30. It is…|wpół do czwartej;wpół do trzeciej;kwadrans po trzeciej|Half to four: wpół do czwartej.||half past three
c|Pracuję od ósmej ___ szesnastej.|do;na;w|From… to…: od… do…||I work from eight to four.
c|Which day comes after “wtorek”?|środa;czwartek;poniedziałek|Wtorek is Tuesday, środa is Wednesday.||Wednesday`,
'a1-10': `c|A woman says: Wczoraj ___ w kinie.|byłam;byłem;była|A woman: byłam.||I was at the cinema yesterday.
t|Jutro my ___ odpoczywać. (future)|będziemy|My będziemy plus infinitive.|będę;będzie;będą|We’ll be resting tomorrow.
c|Rodzice ___ w sobotę w domu. (past)|byli;były;był|A group with a man: byli.||My parents were at home on Saturday.
t|Anna ___ (robić) zakupy wczoraj.|robiła|She: -ła.|robił;robiłam;robiły|Anna did the shopping yesterday.
c|A man says: Rano ___ śniadanie.|jadłem;jadłam;jadł|A man: jadłem.||I ate breakfast in the morning.
c|Co ___ robić w weekend? (ty)|będziesz;będzie;będą|Ty będziesz.||What will you be doing at the weekend?`,
'a1-11': `c|Which word has the “ny” sound of canyon?|koń;kot;kino|Ń is the soft ny sound.||horse
c|Where is the stress in “telefon”?|te-LE-fon;TE-le-fon;te-le-FON|Stress falls on the second-last syllable.||telefon: telephone
c|How does the end of “sad” sound?|t;d;z|D at the end of a word sounds like t.||sad: orchard
c|Which word has the hard “sh” sound?|szef;cena;zupa|Sz is the hard sh.||boss
c|Which letters sound like “oo” in book?|ó and u;o and u;y and i|Ó and u sound the same.
c|“Czas” starts like…|church;shop;cats|Cz is the hard ch.||czas: time`,
'a1-12': `c|Ona pochodzi z ___.|Francji;Francja;Francję|Z plus genitive: Francji.||She comes from France.
c|John jest z Anglii. John jest ___.|Anglikiem;Angielką;Anglik|Jest plus instrumental, a man: Anglikiem.||John is from England. John is English.
t|Mówię po ___. (Polish)|polsku|Languages: po polsku.|polski;polskiego;polska|I speak Polish.
c|A woman from Ukraine is…|Ukrainka;Ukrainiec;ukraiński|The woman form ends in -ka.||a Ukrainian woman
c|Skąd jesteś?|Z Indii.;W Indiach.;Do Indii.|Skąd asks where from.||Where are you from? From India.
c|Czy mówisz ___?|po angielsku;angielski;w angielskim|Mówić plus po angielsku.||Do you speak English?`,
'a1-13': `c|“Proszę powtórzyć” means…|Please repeat.;Please write.;Please sit down.|Powtórzyć is to repeat.
c|Your teacher says “Otwórzcie książki”. You…|open your books;close your books;buy the books|Otwórzcie is open, to a group.
c|You don’t know a word. You ask:|Co to znaczy?;Która godzina?;Kto to jest?|Co to znaczy? is What does it mean?||What does it mean?
c|Nie rozumiem ___.|tego słowa;to słowo;tym słowem|After nie: genitive.||I don’t understand this word.
c|You want the teacher to speak more slowly:|Proszę mówić wolniej.;Proszę mówić głośniej.;Proszę nie mówić.|Wolniej is more slowly.||Please speak more slowly.
c|“Zadanie domowe” is…|homework;a housework list;a home address|You do it after class.`,
'a1-14': `c|Lampa stoi na ___.|biurku;biurko;biurka|Na (where) takes the locative.||The lamp is on the desk.
c|Samochód stoi przed ___.|domem;domu;dom|Przed (where) takes the instrumental.||The car is in front of the house.
c|Gdzie jest ręcznik?|W łazience.;Do łazienki.;Z łazienki.|Gdzie asks where: w plus locative.||Where is the towel? In the bathroom.
c|Kot śpi obok ___.|sofy;sofa;sofą|Obok takes the genitive.||The cat is sleeping next to the sofa.
c|Gotujemy w ___.|kuchni;kuchnia;kuchnią|W plus locative: kuchni.||We cook in the kitchen.
c|Obraz wisi ___ łóżkiem.|nad;na;w|Above: nad plus instrumental.||The picture hangs above the bed.`,
'a1-15': `c|Ile ___ ta czapka?|kosztuje;kosztują;kosztować|One thing: kosztuje.||How much is this hat?
c|___ mi się ten płaszcz.|Podoba;Podobają;Podobam|One thing: podoba mi się.||I like this coat.
c|Moja siostra szuka ___.|czarnych butów;czarne buty;czarnymi butami|Szukać takes the genitive.||My sister is looking for black shoes.
c|You want to try something on:|Czy mogę przymierzyć?;Czy mogę zapłacić?;Czy mogę wyjść?|Przymierzyć is to try on.||Can I try it on?
c|Te sukienki są ___.|ładne;ładna;ładny|Plural of things: ładne.||These dresses are pretty.
c|The jacket is too small. You ask:|Czy jest większy rozmiar?;Czy jest mniejszy rozmiar?;Czy jest inny kolor?|Większy is bigger.||Is there a bigger size?`,
'a1-16': `c|Po pracy idę do ___.|biblioteki;bibliotekę;bibliotece|Where to: do plus genitive.||After work I’m going to the library.
c|Przepraszam, jak ___ do muzeum?|dojść;wyjść;przyjść|Jak dojść do…? asks the way.||Excuse me, how do I get to the museum?
c|Proszę skręcić w ___.|prawo;prawy;prawa|Turn right: skręcić w prawo.||Please turn right.
c|Jestem w ___.|banku;bank;bankiem|Where: w plus locative.||I’m at the bank.
c|Spotkajmy się przed ___.|dworcem;dworca;dworzec|In front of: przed plus instrumental.||Let’s meet in front of the station.
c|“Daleko” is the opposite of…|blisko;prosto;szybko|Daleko is far, blisko is near.||near`,
'a1-17': `c|Boli mnie ___.|głowa;głowę;głowy|What hurts is the subject: nominative.||My head hurts.
c|Bolą mnie ___.|nogi;noga;nogę|Bolą goes with a plural.||My legs hurt.
c|Mój syn ma od wczoraj ___.|gorączkę;gorączka;gorączki|Mieć takes the accusative.||My son has had a fever since yesterday.
c|“Dwoje oczu” is about your…|eyes;ears;hands|Oko, oczy: eyes.
c|How do you say “I feel ill”?|Źle się czuję.;Źle mnie czuje.;Jestem źle.|Czuć się: czuję się źle.||I feel ill.
c|Widzę ___, a słyszę uszami.|oczami;oczy;oczu|With what: instrumental.||I see with my eyes and hear with my ears.`,
'a1-18': `c|Dziś jest ___.|zimno;zimny;zimna|Weather after jest: the adverb.||It’s cold today.
c|To był ___ dzień.|słoneczny;słonecznie;słońce|Dzień needs an adjective.||It was a sunny day.
c|Zimą często pada ___.|śnieg;słońce;wiatr|Śnieg is snow.||It often snows in winter.
c|“Latem” means…|in summer;in winter;in autumn|Lato is summer.
c|Wieje silny ___.|wiatr;deszcz;śnieg|Wiatr is wind, and wind blows.||A strong wind is blowing.
c|Jaka jest pogoda?|Jest pochmurno.;Jest piątek.;Jest druga.|Pochmurno is cloudy.||What’s the weather like? It’s cloudy.`,
'a1-19': `c|Gram w ___.|piłkę nożną;piłce nożnej;piłką nożną|Grać w plus accusative for games.||I play football.
c|Ona gra na ___.|gitarze;gitarę;gitarą|Grać na plus locative for instruments.||She plays the guitar.
c|Mój brat interesuje się ___.|filmem;film;filmu|Interesować się plus instrumental.||My brother is interested in film.
c|W piątki chodzimy ___ basen.|na;do;w|Na basen.||On Fridays we go to the swimming pool.
c|Lubię ___ książki.|czytać;czytam;czyta|Lubię plus infinitive.||I like reading books.
c|“Wolny czas” is…|free time;slow time;a free ticket|Wolny here means free.`,
'a1-20': `c|A colleague has a birthday. You say:|Wszystkiego najlepszego!;Smacznego!;Wesołych Świąt!|All the best.||All the best!
c|Before an exam you say to a friend:|Powodzenia!;Na zdrowie!;Smacznego!|Powodzenia is good luck.||Good luck!
c|Życzymy wam ___!|sukcesów;sukcesy;sukcesami|Życzyć takes the genitive.||We wish you every success!
c|Sylwester is on…|31 December;24 December;1 November|Sylwester is New Year’s Eve.
c|Somebody says “Wesołych Świąt!” You answer:|Nawzajem!;Proszę!;Nie szkodzi!|Nawzajem is the same to you.||The same to you!
c|Daję mamie ___.|prezent;prezentu;prezentem|What you give: accusative.||I’m giving my mum a present.`,
'a1-21': `c|Dzwonię do ___.|koleżanki;koleżankę;koleżanką|Dzwonić do plus genitive.||I’m calling a friend.
c|Rozmawiam z ___.|klientem;klienta;klientowi|Z (with) takes the instrumental.||I’m talking to a client.
c|Czekamy na twoją ___.|odpowiedź;odpowiedzi;odpowiedzią|Czekać na plus accusative.||We’re waiting for your answer.
c|You answer the phone in Poland with:|Halo, słucham?;Smacznego!;Na razie!|Słucham? is the usual answer.||Hello?
c|Wysyłam ___.|wiadomość;wiadomościami;wiadomością|Wysyłać takes the accusative.||I’m sending a message.
c|“Hasło” on a website is a…|password;button;username|Hasło is a password.`,
'a1-22': `c|Czy znasz Marka? Tak, znam ___.|go;jego;mu|Accusative of on after a verb: go.||Do you know Marek? Yes, I know him.
c|Ten prezent jest dla ___.|niej;ją;jej|After a preposition: niej.||This present is for her.
c|Idę do kina z ___.|nim;niego;on|Z (with) takes nim.||I’m going to the cinema with him.
c|Nie ma ___ w domu. (oni)|ich;im;oni|Nie ma takes the genitive: ich.||They’re not at home.
c|Mam coś dla ___. (ty)|ciebie;cię;tobą|After a preposition: ciebie.||I have something for you.
c|Chodź z ___! (my)|nami;nas;nam|Z nami is with us.||Come with us!`,
'a1-23': `c|To są ___ sąsiedzi.|nasi;nasze;nasz|A group with a man: nasi.||These are our neighbours.
c|___ kobiety pracują w szpitalu.|Te;Ci;Ta|Women only: te.||These women work in a hospital.
c|Which is the plural of “kolega”?|koledzy;kolegi;kolegowie|G changes to dz: koledzy.||friends, colleagues
c|Ci ___ są z Hiszpanii.|studenci;studenty;studentki|Ci goes with a group with a man: studenci.||These students are from Spain.
c|To są ___ filmy.|dobre;dobrzy;dobra|Things: dobre.||These are good films.
c|Nasi lekarze są ___.|mili;miłe;miły|Men, plural: mili.||Our doctors are nice.`,
'a2-1': `c|A woman says: Nie ___ czasu.|miałam;miałem;miała|A woman: miałam.||I didn’t have time.
t|Oni ___ (iść) przez park wczoraj wieczorem.|szli|Iść: szedł, szła, szli.|szły;szedł;szliśmy|They were walking through the park yesterday evening.
c|A man says: Nie ___ znaleźć kluczy.|mogłem;mogłam;mógł|A man: mogłem.||I couldn’t find the keys.
t|Dziewczyny ___ (mieć) dobry pomysł. (past)|miały|Women only: miały.|mieli;miała;miałyśmy|The girls had a good idea.
c|Tomek ___ do domu o dziesiątej.|szedł;szła;szło|On szedł.||Tomek was walking home at ten.
c|A man and a woman: Wczoraj ___ na koncercie. (my)|byliśmy;byłyśmy;byli|A mixed group: byliśmy.||We were at a concert yesterday.`,
'a2-2': `c|Wczoraj ___ cały dom i teraz jest czysto.|posprzątałam;sprzątałam;sprzątam|A finished result: perfective.||I cleaned the whole house yesterday and now it’s clean.
c|Codziennie ___ obiad o drugiej.|jem;zjem;zjadłem|A habit: imperfective.||I eat dinner at two every day.
t|perfective of czytać|przeczytać|Czytać, przeczytać.|czytać;poczytam;czytałem|to read (to the end)
c|Kiedy ___ list, zadzwonił telefon.|pisałem;napisałem;napiszę|In the middle of writing: imperfective.||While I was writing a letter, the phone rang.
c|Which one is perfective?|kupić;kupować;brać|Kupić is one finished purchase.||to buy (once)
c|Czy już ___ rachunek?|zapłaciłeś;płaciłeś;płacisz|Już asks about a result.||Have you paid the bill yet?`,
'a2-3': `c|Jutro ___ do lekarza. (ja)|pójdę;poszłam;pójść|Pójść gives the future: pójdę.||I’ll go to the doctor tomorrow.
t|My ___ (zrobić) kolację wieczorem.|zrobimy|Zrobić: my zrobimy.|zrobię;zrobicie;zrobią|We’ll make dinner in the evening.
c|Za rok ___ mówić po polsku lepiej. (ja)|będę;zrobię;byłam|Będę plus imperfective infinitive.||In a year I’ll speak Polish better.
c|Which one is wrong?|będę kupić;kupię;będę kupować|Będę never goes with a perfective verb.
c|O której oni ___ jutro?|przyjdą;przyszli;przychodzić|Future of przyjść: przyjdą.||What time will they come tomorrow?
c|Ty ___ mi w sobotę?|pomożesz;pomogłeś;pomóc|Pomóc: pomożesz.||Will you help me on Saturday?`,
'a2-4': `c|Jest ___ zimno. (ja)|mi;mnie;ja|Feelings: dative mi.||I’m cold.
c|Pomagam ___ w nauce.|bratu;brata;bratem|Pomagać takes the dative.||I help my brother with his studies.
c|Czy podoba ___ się ten film? (ty)|ci;cię;ty|Dative: ci.||Do you like this film?
c|Kupiłam prezent ___.|mamie;mamę;mamą|To whom: dative mamie.||I bought a present for my mum.
c|Dziękuję ___ za pomoc. (pan)|panu;pana;pan|Dziękować takes the dative: panu.||Thank you for your help, sir.
c|Jest nam ___.|smutno;smutny;smutni|Dative plus adverb: smutno.||We feel sad.`,
'a2-5': `c|Kupiłem pięć ___.|jabłek;jabłka;jabłko|From five: genitive plural.||I bought five apples.
c|Poproszę dwa ___.|bilety;biletów;bilet|2, 3, 4: nominative plural.||Two tickets, please.
c|W tym mieście jest dużo ___.|parków;parki;parkami|Dużo takes the genitive plural.||There are a lot of parks in this city.
c|W biurze nie ma ___.|krzeseł;krzesła;krzesłami|Nie ma plus genitive plural: krzeseł.||There are no chairs in the office.
c|Ile ___ tu pracuje?|osób;osoby;osobami|Ile takes the genitive plural.||How many people work here?
c|Poproszę butelkę ___.|wody;wodę;woda|After a container: genitive.||A bottle of water, please.`,
'a2-6': `c|Moja torba jest ___ niż twoja.|większa;największa;duża|Comparative before niż.||My bag is bigger than yours.
c|To jest ___ hotel w mieście.|najdroższy;droższy;drogi|The top of a group: naj-.||This is the most expensive hotel in the city.
c|Anna jest wyższa ___ Ewa.|niż;jak;od|Comparative plus niż plus nominative.||Anna is taller than Ewa.
c|Jestem starszy od ___.|brata;brat;bratem|Od plus genitive.||I’m older than my brother.
c|“Gorszy” is the comparative of…|zły;dobry;mały|Zły, gorszy, najgorszy.||bad
c|Ten test był ___ niż poprzedni.|łatwiejszy;najłatwiejszy;łatwo|Łatwy, łatwiejszy.||This test was easier than the last one.`,
'a2-7': `c|Pociąg z Gdańska właśnie ___.|przyjechał;przyszedł;poszedł|By vehicle, arrive: przyjechać.||The train from Gdańsk has just arrived.
c|Szef ___ z biura godzinę temu, pieszo.|wyszedł;wjechał;wszedł|Out on foot: wyjść.||The boss left the office an hour ago, on foot.
c|Proszę ___ na drugą stronę ulicy.|przejść;odejść;zejść|Across: prze-.||Please cross to the other side of the street.
c|Kiedy ___ do Polski? (ty, by car)|przyjechałeś;wyszedłeś;wszedłeś|Arrive: przyjechać.||When did you come to Poland?
c|Autobus ___ z przystanku, spóźniliśmy się.|odjechał;przyjechał;wjechał|Away: od-.||The bus has left the stop, we were too late.
c|___ do pokoju i usiadł.|Wszedł;Wyszedł;Odszedł|In: wejść.||He came into the room and sat down.`,
'a2-8': `c|To a friend: ___ tę tabletkę!|Weź;Weźcie;Wziąć|Ty command of wziąć: weź.||Take this tablet!
c|To a patient (pani): Niech pani ___ dużo wody.|pije;pij;pić|Niech pani plus the ona form.||Drink a lot of water, madam.
c|Nie ___ tyle! (ty, palić)|pal;zapal;palisz|After nie: imperfective command.||Don’t smoke so much!
c|Powinieneś ___ do lekarza.|iść;idziesz;idź|Powinieneś plus infinitive.||You should go to the doctor.
c|Od wczoraj ___ mnie gardło.|boli;bolą;bolę|One thing hurts: boli.||I’ve had a sore throat since yesterday.
c|To a group: ___ cicho!|Bądźcie;Bądź;Być|Wy command: bądźcie.||Be quiet!`,
'a2-9': `c|A man says politely: ___ zapytać o godziny pracy.|Chciałbym;Chciałabym;Chciałby|A man: chciałbym.||I’d like to ask about the working hours.
c|To a woman: Czy ___ mi pani pomóc?|mogłaby;mógłby;mogłabym|Pani: mogłaby.||Could you help me, madam?
c|Muszę ___ ten formularz.|wypełnić;wypełniam;wypełnij|Muszę plus infinitive.||I have to fill in this form.
c|A woman says: ___ umówić się na wtorek.|Chciałabym;Chciałbym;Chciałaby|A woman: chciałabym.||I’d like to make an appointment for Tuesday.
c|Szukam ___ w biurze.|pracy;pracę;pracą|Szukać takes the genitive.||I’m looking for an office job.
c|You ask a man at the counter to wait, very politely:|Czy mógłby pan poczekać?;Czekaj!;Niech pan czeka!|Mógłby pan is a polite request.||Could you wait, sir?`,
'a2-10': `c|To jest sąsiad, ___ ma dwa psy.|który;która;którego|Subject, masculine: który.||This is the neighbour who has two dogs.
c|Mieszkanie, w ___ mieszkam, jest małe.|którym;które;którego|W plus locative, neuter: którym.||The flat I live in is small.
c|Słyszałam, ___ szukasz pracy.|że;żeby;czy|A fact or opinion: że.||I heard you’re looking for a job.
c|Nie wiem, ___ sklep jest otwarty.|czy;że;żeby|Whether: czy.||I don’t know if the shop is open.
c|Kobieta, ___ poznałem, jest lekarką.|którą;która;której|Object, feminine: którą.||The woman I met is a doctor.
c|Zostałem w domu, ___ byłem chory.|bo;więc;ale|Bo gives the reason.||I stayed at home because I was ill.`,
'a2-11': `c|On mówi po polsku bardzo ___.|dobrze;dobry;dobra|How he speaks: adverb.||He speaks Polish very well.
c|Dziś czuję się ___ niż wczoraj.|lepiej;lepszy;dobrze|Dobrze, lepiej.||I feel better today than yesterday.
c|Pociąg jedzie ___ niż autobus.|szybciej;szybszy;szybko|Adverb comparative: szybciej.||The train goes faster than the bus.
c|Musisz pracować ___, bo jesteś zmęczony.|mniej;mało;mniejszy|Mało, mniej.||You have to work less because you’re tired.
c|Kto ___ śpiewa w waszej grupie?|najlepiej;najlepszy;lepszy|Superlative adverb: najlepiej.||Who sings best in your group?
t|comparative of późno|później|Późno, później.|późniejszy;najpóźniej;późny|later`,
'a2-12': `c|W pokoju są ___ kobiety.|dwie;dwa;dwoje|Women: dwie.||There are two women in the room.
c|Mam troje ___.|dzieci;dzieciom;dziećmi|Troje takes the genitive: dzieci.||I have three children.
c|Na spotkaniu było pięciu ___.|mężczyzn;mężczyźni;mężczyznami|Pięciu plus genitive plural.||There were five men at the meeting.
c|Dwóch kolegów ___ na nas.|czeka;czekają;czekamy|With dwóch the verb is singular.||Two colleagues are waiting for us.
c|Trzy autobusy ___ na przystanku.|stoją;stoi;stoję|2, 3, 4 things: plural verb.||Three buses are standing at the stop.
c|Sześć osób ___ w tym dziale. (present)|pracuje;pracują;pracujemy|From five: singular verb.||Six people work in this department.`,
'a2-13': `c|You call your friend Kasia:|Kasiu!;Kasia!;Kasię!|Soft names end in -u: Kasiu.||Kasia!
c|You call Tomek:|Tomku!;Tomkiem!;Tomka!|Tomek, Tomku.||Tomek!
c|You call a doctor (man):|Panie doktorze!;Pan doktor!;Pana doktora!|Vocative: panie doktorze.||Doctor!
c|A card starts:|Droga Aniu!;Droga Ania!;Drogą Anię!|Vocative after droga: Aniu.||Dear Ania,
c|A card to friends ends with:|Ściskam mocno;Z poważaniem;Do wiadomości|Ściskam is hugs.||Big hugs
c|“Pozdrowienia z gór” means…|Greetings from the mountains;Good luck in the mountains;See you in the mountains|Pozdrowienia is greetings.`,
'a2-14': `c|Ania rozmawia ze ___ mężem.|swoim;swój;swojego|Her own, instrumental: swoim.||Ania is talking to her husband.
c|___ dzwonił do ciebie rano.|Ktoś;Nikt;Kogoś|Somebody: ktoś.||Somebody called you this morning.
c|Nie widziałem dziś ___ z biura.|nikogo;nikt;ktoś|Nie goes with nikogo.||I haven’t seen anyone from the office today.
c|Kup ___ coś ładnego. (for yourself)|sobie;siebie;sobą|Dative of się: sobie.||Buy yourself something nice.
c|Nigdy ___ byłem w Gdańsku.|nie;już;się|Nigdy needs nie as well.||I’ve never been to Gdańsk.
c|Czy masz ___ do picia?|coś;ktoś;gdzieś|Something: coś.||Do you have anything to drink?`,
'a2-15': `c|Córka uczy się teraz ___.|historii;historię;historia|Uczyć się takes the genitive.||My daughter is learning history now.
c|Syn chodzi do ___.|liceum;liceów;licea|Liceum doesn’t change in the singular.||My son goes to secondary school.
c|Studiuję ___.|prawo;prawa;prawem|Studiować takes the accusative.||I’m studying law.
c|Jutro muszę ___ egzamin. (sit it, not yet pass)|zdawać;zdać się;zadać|Zdawać is to take an exam.||I have to take an exam tomorrow.
c|“Zdałam!” means…|I passed!;I failed!;I’m late!|Zdać is to pass.
c|Children start with…|przedszkole;liceum;studia|Przedszkole is before school.||nursery school`,
'a2-16': `c|Poproszę kawę bez ___.|cukru;cukrem;cukier|Bez takes the genitive.||Coffee without sugar, please.
c|To jest zupa z ___. (made of)|pomidorów;pomidorami;pomidory|Made of: z plus genitive.||This is tomato soup.
c|Lubię pizzę z ___.|serem;sera;ser|With: z plus instrumental.||I like pizza with cheese.
c|You want to pay in a restaurant:|Poproszę rachunek.;Poproszę kartę dań.;Dziękuję, nie.|Rachunek is the bill.||The bill, please.
c|Which one do you cut with?|nóż;łyżka;talerz|Nóż is a knife.||knife
c|“Smażyć” means…|to fry;to boil;to bake|Smażyć is to fry.`,
'a2-17': `c|Chcę wysłać ___ list polecony.|ten;tego;temu|Wysłać takes the accusative.||I want to send this registered letter.
c|You need cash. You go to the…|bankomat;poczekalnia;paczkomat|Bankomat is a cash machine.||cash machine
c|Proszę ___ tutaj. (sign)|podpisać;zapisać się;przepisać|Podpisać is to sign.||Please sign here.
c|A man collects a parcel: ___ odebrać paczkę.|Przyszedłem;Przyszłam;Przyszedł|A man: przyszedłem.||I’ve come to collect a parcel.
c|Chcę ___ pieniądze z konta.|wypłacić;wpłacić;zapłacić|Take out: wypłacić.||I want to take money out of my account.
c|Naprawa ___ dwa dni.|potrwa;zapłaci;zacznie|Potrwać is to last.||The repair will take two days.`,
'a2-18': `c|Mieszkam w jednym z ___.|dużych miast;duże miasta;dużymi miastami|Jeden z plus genitive plural.||I live in one of the big cities.
c|Spacerujemy po ___.|lesie;lasem;las|Po plus locative: lesie.||We’re walking in the forest.
c|Rozmawiałem z ___.|miłymi ludźmi;miłych ludzi;miłym ludziom|Z plus instrumental: ludźmi.||I talked to nice people.
c|Warto ___ Stare Miasto.|zwiedzić;zwiedza;zwiedził|Warto plus infinitive.||The Old Town is worth visiting.
c|Spacerowaliśmy ___ rzeki.|wzdłuż;między;pod|Along: wzdłuż plus genitive.||We walked along the river.
c|Na wsi jest ___ niż w mieście.|ciszej;cicho;najcichszy|Comparative before niż.||It’s quieter in the country than in the city.`,
'a2-19': `c|Codziennie ___ zęby po śniadaniu. (ja)|myję;myję się;myje|With an object, no się.||I brush my teeth every day after breakfast.
c|O której zwykle ___? (ty)|wstajesz;wstajesz się;wstaje|Wstawać has no się.||What time do you usually get up?
c|Muszę ___ odpocząć.|trochę;trochą;troszek|Trochę is a little.||I have to rest a little.
c|Dzieci ___ same. (dress)|ubierają się;ubierają;ubiera się|Themselves: ubierać się.||The children get dressed by themselves.
c|Rzuciłem ___.|palenie;palić;palę|Rzucić plus noun: give up smoking.||I’ve quit smoking.
c|“Kłaść się” is close to…|iść spać;wstawać;ubierać się|Kłaść się is to go to bed.||to go to bed`,
'a2-20': `c|Zapraszam ___ na urodziny. (ty)|cię;ci;ty|Zapraszać takes the accusative.||I’m inviting you to my birthday party.
c|You must refuse politely:|Bardzo mi przykro, ale nie mogę.;Nie i koniec.;Pasuje mi.|Przykro mi softens a no.||I’m very sorry, but I can’t.
c|Może ___ się w sobotę?|spotkamy;spotkać;spotkaliśmy|Może plus a future form suggests.||Maybe we’ll meet on Saturday?
c|O której się ___? (my)|umawiamy;umawiam;umówić|We arrange: umawiamy się.||What time are we meeting?
c|“Nie ma sprawy” means…|No problem.;It’s not here.;It’s not my business.|A friendly answer.
c|Przyjdę, ___ skończę wcześniej pracę.|jeśli;żeby;albo|If: jeśli.||I’ll come if I finish work earlier.`,
'a2-21': `c|Mój brat ma ___.|ciemne włosy;ciemnych włosów;ciemnymi włosami|Mieć takes the accusative.||My brother has dark hair.
c|Ona jest bardzo ___, zawsze mówi prawdę.|szczera;leniwa;nieśmiała|Szczera is honest.||She’s very honest, she always tells the truth.
c|Mężczyzna w ___ to mój szef.|okularach;okulary;okularami|W plus locative: okularach.||The man in glasses is my boss.
c|On zawsze się spóźnia. On nie jest ___.|punktualny;wesoły;wysoki|Punktualny is on time.||He’s always late. He isn’t punctual.
c|Do kogo jesteś ___?|podobny;podobać;podoba|Podobny do is similar to.||Who do you look like?
c|“Ma około czterdziestu lat” is about…|age;height;weight|Czterdzieści lat is forty years.`,
'a2-22': `c|Jutro ___ słońce.|będzie świecić;świeciło;świecić|Future: będzie plus infinitive.||The sun will shine tomorrow.
c|Temperatura ___ do zera.|spadnie;spaść;spadł|Future of spaść: spadnie.||The temperature will drop to zero.
c|W lesie trzeba uważać na ___.|kleszcze;kleszczami;kleszczom|Uważać na plus accusative.||You have to watch out for ticks in the forest.
c|“Burza” often comes with…|lightning;fog;frost|Burza is a storm.
c|Wczoraj cały dzień ___ śnieg.|padał;spadnie;padała|Śnieg is masculine: padał.||It snowed all day yesterday.
c|Na północy będzie ___ niż na południu.|chłodniej;chłodny;chłodno|Comparative before niż.||It will be cooler in the north than in the south.`,
'b1-1': `c|Gdybym ___ więcej czasu, uczyłbym się włoskiego.|miał;mam;mieć|Gdybym plus past form.||If I had more time, I’d learn Italian.
c|Jeśli ___ jutro czas, zadzwonię.|będę miała;miałabym;gdybym miała|A real plan: jeśli plus future.||If I have time tomorrow, I’ll call.
c|Na twoim miejscu ___ z szefem. (a man speaks)|porozmawiałbym;porozmawiałem;porozmawiam|Advice: conditional.||In your place, I’d talk to the boss.
c|Gdyby padało, ___ w domu. (my)|zostalibyśmy;zostaliśmy;zostaniemy|Unreal result: -by.||If it were raining, we’d stay at home.
c|Co byś ___, gdybyś wygrała milion?|zrobiła;robisz;zrobisz|Byś plus past form.||What would you do if you won a million?
c|A woman says: ___ cię, gdybym wiedziała.|Uprzedziłabym;Uprzedziłam;Uprzedzę|Unreal: conditional.||I would have warned you if I’d known.`,
'b1-2': `c|Firma pomaga ___.|młodym rodzicom;młodych rodziców;młodymi rodzicami|Pomagać plus dative plural.||The company helps young parents.
c|Rozmawialiśmy o ___.|ważnych sprawach;ważne sprawy;ważnym sprawom|O plus locative plural.||We talked about important matters.
c|Zarządza ___.|dużymi projektami;dużych projektów;dużym projektom|Zarządzać takes the instrumental.||He or she manages big projects.
c|Zaprosiliśmy ___.|nowych sąsiadów;nowi sąsiedzi;nowym sąsiadom|People, accusative plural like the genitive.||We invited the new neighbours.
c|Brakuje nam ___.|dobrych specjalistów;dobrzy specjaliści;dobrymi specjalistami|Brakuje takes the genitive.||We’re short of good specialists.
c|Spotkałam się z ___.|dawnymi znajomymi;dawnych znajomych;dawnym znajomym|Z plus instrumental plural.||I met up with some old friends.`,
'b1-3': `c|To film, o ___ wszyscy mówią.|którym;który;którego|O plus locative: którym.||This is the film everyone is talking about.
c|Ludzie, z ___ pracuję, są pomocni.|którymi;których;którzy|Z plus instrumental plural.||The people I work with are helpful.
c|Firma, dla ___ pracuję, jest mała.|której;którą;która|Dla plus genitive, feminine.||The company I work for is small.
c|Klient, ___ wysłałam ofertę, nie odpisał.|któremu;którego;którym|To whom: dative.||The client I sent the offer to hasn’t replied.
c|Koledzy, ___ mi pomogli, już wyszli.|którzy;które;których|Men, subject: którzy.||The colleagues who helped me have already left.
c|To jest coś, ___ nie rozumiem.|czego;co;czym|Nie rozumieć takes the genitive: czego.||This is something I don’t understand.`,
'b1-4': `c|Było zimno. ___ poszliśmy na spacer.|Mimo to;Dlatego;Ponieważ|Contrast: mimo to.||It was cold. Even so, we went for a walk.
c|Nie przyszedł ___ choroby.|z powodu;dzięki;mimo|A bad cause: z powodu.||He didn’t come because of illness.
c|Nie pojechaliśmy, ___ zepsuł się samochód.|ponieważ;dlatego;mimo że|A reason: ponieważ.||We didn’t go because the car broke down.
c|Lot odwołano, ___ musieliśmy zmienić plany.|w związku z czym;chociaż;ponieważ|Result: w związku z czym.||The flight was cancelled, so we had to change our plans.
c|Kurs jest drogi, ___ bardzo dobry.|ale;więc;bo|Contrast: ale.||The course is expensive but very good.
c|___ pomocy sąsiada zdążyliśmy na pociąg.|Dzięki;Z powodu;Mimo|A good cause: dzięki plus dative.||Thanks to our neighbour’s help, we caught the train.`,
'b1-5': `c|Zawsze ___ okno na noc. (ja)|zamykam;zamknę;zamknęłam|A habit: imperfective.||I always close the window for the night.
c|Nagle ktoś ___ drzwi.|otworzył;otwierał;otwiera|A sudden single action: perfective.||Suddenly somebody opened the door.
c|Skończyłam ___ raport.|pisać;napisać;napisałam|After skończyć: imperfective infinitive.||I’ve finished writing the report.
c|Nie zapomnij ___ rachunku!|zapłacić;płaciłeś;zapłać|One result: perfective infinitive.||Don’t forget to pay the bill!
c|Przez dwie godziny ___ na pociąg.|czekaliśmy;poczekaliśmy;zaczekamy|How long: imperfective.||We waited two hours for the train.
t|perfective of pokazywać|pokazać|Pokazywać, pokazać.|pokażę;wskazywać;ukazywać|to show (once)`,
'b1-6': `c|Samochód zepsuł się i nie ___ do domu na czas. (my)|dojechaliśmy;wyjechaliśmy;objechaliśmy|Reach: do-.||The car broke down and we didn’t get home on time.
c|Musimy ___ korek inną drogą.|objechać;wjechać;zajechać się|Around: ob-.||We have to go round the traffic jam another way.
c|Kelner ___ do naszego stolika.|podszedł;odszedł;przeszedł|Up to: pod-.||The waiter came up to our table.
c|Po drodze ___ do apteki. (a man speaks)|zaszedłem;wyszedłem;odszedłem|Drop in: za-.||I dropped in at the pharmacy on the way.
c|Zgubiono mój bagaż. Chcę ___ reklamację.|złożyć;położyć;założyć|Złożyć reklamację is the fixed phrase.||My luggage has been lost. I want to make a complaint.
c|Lot jest ___ o dwie godziny.|opóźniony;opóźnił;opóźnienie|Passive adjective: opóźniony.||The flight is two hours late.`,
'b1-7': `c|Ona dba o ___.|zdrowie;zdrowia;zdrowiem|Dbać o plus accusative.||She takes care of her health.
c|Zależy mi ___ tej pracy.|na;o;w|Zależeć na plus locative.||This job matters to me.
c|Przyzwyczaiłem się ___ hałasu.|do;na;z|Przyzwyczaić się do plus genitive.||I’ve got used to the noise.
c|Boję się ___.|egzaminu;egzamin;egzaminem|Bać się takes the genitive.||I’m afraid of the exam.
c|Zrezygnowałam ___ kursu.|z;od;o|Zrezygnować z plus genitive.||I gave up the course.
c|Martwię się ___ syna.|o;na;za|Martwić się o plus accusative.||I worry about my son.`,
'b1-8': `c|„Mieszkam w Łodzi.” → Powiedział, że ___ w Łodzi.|mieszka;mieszkam;mieszkać|The tense stays: że mieszka.||“I live in Łódź.” He said that he lived in Łódź.
c|„Czy masz psa?” → Zapytała, ___ mam psa.|czy;że;żeby|A yes or no question: czy.||“Do you have a dog?” She asked if I had a dog.
c|„Poczekaj!” → Poprosiła mnie, ___ poczekał.|żebym;żeby;że|A request to me: żebym.||“Wait!” She asked me to wait.
c|„Gdzie pracujesz?” → Zapytał, gdzie ___.|pracuję;pracujesz;pracować|The person changes to ja.||“Where do you work?” He asked where I worked.
c|„Kupimy dom.” → Powiedzieli, że ___ dom.|kupią;kupimy;kupili|We becomes they, future stays.||“We’ll buy a house.” They said that they would buy a house.
c|Lekarz ___ mi odpoczywać.|kazał;powiedział, że;zapytał|Kazać plus infinitive.||The doctor told me to rest.`,
'b1-9': `c|Ten most ___ w 1910 roku.|zbudowano;zbudował;zbudowany|Impersonal past: -no.||This bridge was built in 1910.
c|Tu ___ palić.|nie wolno;nie musi;nie da|Not allowed: nie wolno.||You’re not allowed to smoke here.
c|Książka ___ napisana przez lekarkę.|została;zostało;został|Książka is feminine: została.||The book was written by a doctor.
c|Jak ___ to słowo?|się pisze;pisze;jest pisać|Impersonal się: jak się pisze.||How do you spell this word?
c|W sklepie ___ tylko gotówkę.|przyjmuje się;przyjmują się;przyjęty|Impersonal się plus singular verb.||The shop only takes cash.
c|„Drzwi otwarto” means…|The doors were opened.;Open the doors!;The doors are opening.|-to is an impersonal past.`,
'b1-10': `c|A formal email starts:|Szanowni Państwo,;Cześć wszystkim!;Kochani!|Formal: Szanowni Państwo.||Dear Sir or Madam,
c|How do you close an email to an office?|Z poważaniem;Buziaki;Na razie|Formal: Z poważaniem.||Yours faithfully
c|Piszę w sprawie ___.|ogłoszenia;ogłoszenie;ogłoszeniem|W sprawie plus genitive.||I’m writing about the advertisement.
c|Proszę o ___ kopii umowy.|przesłanie;przesłać;przesyłam|Prosić o plus a noun.||Please send me a copy of the contract.
c|W załączniku ___ CV.|przesyłam;przesyłanie;przesłany|I send: przesyłam.||I’m sending my CV as an attachment.
c|Z góry ___ za odpowiedź.|dziękuję;dzięki;dziękować|Fixed phrase: z góry dziękuję.||Thank you in advance for your reply.`,
'b1-11': `c|You didn’t hear. You say:|Czy mogłaby pani powtórzyć?;Czy mogę powtórzyć?;Proszę się nie powtarzać.|Ask the other person to repeat.||Could you repeat that, madam?
c|Proszę chwilę ___.|zaczekać;zaczekaj;zaczekam|Proszę plus infinitive.||Please wait a moment.
c|Chciałbym ___ się na wizytę.|umówić;mówić;omówić|Umówić się is to make an appointment.||I’d like to make an appointment.
c|Czy może pan ___ wiadomość?|przekazać;pokazać;kazać|Przekazać is to pass on.||Could you pass on a message, sir?
c|Halo, ___ Adam Nowak.|mówi;mówię;mówić|Mówi Adam Nowak: this is Adam Nowak speaking.||Hello, this is Adam Nowak speaking.
c|Oddzwonię do pani ___ godzinę.|za;na;po|In an hour: za godzinę.||I’ll call you back in an hour, madam.`,
'b1-12': `c|Na ___ planie stoi stary samochód.|pierwszym;pierwszy;pierwszego|Na pierwszym planie is in the foreground.||There’s an old car in the foreground.
c|Zdjęcie ___ rodzinę przy stole.|przedstawia;przedstawi się;widzi|Przedstawiać is to show.||The photo shows a family at a table.
c|Kobieta ___ prawej stronie się uśmiecha.|po;w;do|Po prawej stronie.||The woman on the right is smiling.
c|Mężczyzna wygląda ___ zmęczonego.|na;jak;za|Wyglądać na plus accusative.||The man looks tired.
c|Możliwe, ___ czekają na autobus.|że;żeby;czy|Guessing: możliwe, że.||It’s possible that they’re waiting for a bus.
c|Na ___ widać dwie osoby.|zdjęciu;zdjęcie;zdjęcia|Na plus locative: na zdjęciu.||You can see two people in the photo.`,
'b1-13': `c|Na ___ chciałabym powiedzieć o historii.|początku;początek;początkiem|Na początku is at the beginning.||At the beginning I’d like to say something about the history.
c|Przejdę teraz ___ drugiego punktu.|do;na;w|Przejść do plus genitive.||Now I’ll move on to the second point.
c|Podsumowując, uważam, ___ warto.|że;żeby;czy|An opinion: że.||To sum up, I think it’s worth it.
c|You give a second reason. You start with:|Po drugie…;Podsumowując…;Na początku…|Po pierwsze, po drugie.||Secondly…
c|Czy mają państwo ___ pytania?|jakieś;jakiś;jakaś|Plural of things: jakieś pytania.||Do you have any questions?
c|Jeśli chodzi ___ koszty, są niskie.|o;na;za|Jeśli chodzi o: as for.||As for the costs, they’re low.`,
'b1-14': `c|You partly agree:|Masz trochę racji, ale…;Absolutnie nie!;Dokładnie tak!|Trochę racji is partly right.||You’re partly right, but…
c|Nie zgadzam się ___ tobą.|z;na;do|Zgadzać się z plus instrumental.||I don’t agree with you.
c|Moim ___ to dobry pomysł.|zdaniem;zdanie;zdania|Moim zdaniem: in my opinion.||In my opinion, it’s a good idea.
c|Zgodziłam się ___ tę propozycję.|na;z;o|Agree to something: zgodzić się na.||I agreed to this proposal.
c|You suggest a compromise:|Może spotkajmy się w połowie drogi.;Nie zmienię zdania.;To bez sensu.|Halfway is a compromise.||Maybe we can meet halfway.
c|Co ___ o tym? (ty)|sądzisz;sądzi;sądzić|Co sądzisz? asks for an opinion.||What do you think about it?`,
'b1-15': `c|Pracuję na ___ etatu.|pół;połowa;połowie|Pół etatu is half-time.||I work half-time.
c|Jestem ___ za obsługę klientów.|odpowiedzialna;odpowiedzialność;odpowiadać|Odpowiedzialny za.||I’m responsible for customer service.
c|Złożyłem ___.|wypowiedzenie;wypowiedź;powiedzenie|Wypowiedzenie is notice to quit.||I’ve handed in my notice.
c|Ubiegam się o ___ kierownika.|stanowisko;stanowiska;stanowiskiem|Ubiegać się o plus accusative.||I’m applying for the position of manager.
c|Mam pięć lat ___.|doświadczenia;doświadczenie;doświadczeniem|Lat plus genitive.||I have five years’ experience.
c|“Nadgodziny” are…|overtime;office hours;holidays|Nad plus godziny: extra hours.`,
'b1-16': `c|Jestem ___ na orzechy.|uczulona;uczulenie;uczula|Uczulony na is allergic to.||I’m allergic to nuts.
c|Proszę ___ ten syrop trzy razy dziennie.|przyjmować;przyjąć się;przyjęcie|Repeated: imperfective.||Please take this syrup three times a day.
c|Lekarz wypisał mi ___.|receptę;recepcję;przepis|Recepta is a prescription.||The doctor wrote me a prescription.
c|Od dwóch dni ___ gorączkę. (ja)|mam;miałem;będę mieć|Od… up to now: present tense.||I’ve had a fever for two days.
c|Powinnam więcej się ___.|ruszać;ruszam;ruch|Powinnam plus infinitive.||I should move more.
c|“Zwolnienie lekarskie” is a paper for your…|employer;pharmacist;landlord|It shows you are off sick.`,
'b1-17': `c|Powinniśmy ___ wodę.|oszczędzać;oszczędzanie;oszczędzamy|Powinniśmy plus infinitive.||We should save water.
c|Ochrona ___ jest ważna.|środowiska;środowisko;środowiskiem|After a noun: genitive.||Protecting the environment is important.
c|Zamiast ___ śmieci, segregujmy je.|wyrzucać;wyrzucamy;wyrzucił|Zamiast plus infinitive.||Instead of throwing rubbish away, let’s sort it.
c|Zanieczyszczenie ___ szkodzi zdrowiu.|powietrza;powietrze;powietrzem|Genitive: powietrza.||Air pollution is bad for your health.
c|“Odnawialne źródła energii” include…|wind and sun;coal and gas;petrol|Odnawialne is renewable.
c|Im mniej plastiku, ___ lepiej.|tym;to;niż|Im… tym…: the… the…||The less plastic, the better.`,
'b1-18': `c|Nie mam ___ do internetu.|dostępu;dostęp;dostępem|Nie mam takes the genitive.||I don’t have access to the internet.
c|Uzależnił się ___ telefonu.|od;do;z|Uzależnić się od plus genitive.||He became addicted to his phone.
c|Młodzi ludzie spędzają dużo czasu ___ komputerem.|przed;nad;pod|Przed komputerem.||Young people spend a lot of time in front of the computer.
c|“Fałszywe wiadomości” are…|fake news;late news;private messages|Fałszywy is false.
c|Moim zdaniem ma to ___ zalet niż wad.|więcej;wiele;najwięcej|Comparative before niż.||In my opinion, it has more advantages than disadvantages.
c|Aplikacja przestała ___.|działać;działa;zadziałać|Przestać plus imperfective.||The app has stopped working.`,
'b1-19': `c|Film ___ mi się bardzo podobał.|naprawdę;prawda;prawdziwy|An adverb: naprawdę.||I really liked the film very much.
c|Akcja ___ się w Gdańsku.|dzieje;działa;robi|Akcja dzieje się is fixed.||The story takes place in Gdańsk.
c|Polecam ten serial ___.|wszystkim;wszystkich;wszyscy|Polecać plus dative.||I recommend this series to everyone.
c|Książka jest o ___ matki i córki.|relacji;relację;relacją|O plus locative.||The book is about the relationship between a mother and a daughter.
c|Bilety na koncert są już ___.|wyprzedane;wyprzedaż;sprzedawać|Wyprzedane is sold out.||The concert tickets are already sold out.
c|Główna aktorka ___ świetnie.|zagrała;zagrał;zagrało|Aktorka is feminine.||The main actress was great.`,
'b1-20': `c|Muszę złożyć ___ o kartę pobytu.|wniosek;wynik;wypadek|Wniosek is an application.||I have to submit an application for a residence card.
c|Mój wniosek został ___.|rozpatrzony;rozpatrzyć;rozpatrzył|Został plus passive form.||My application has been processed.
c|Brakuje jednego ___.|dokumentu;dokument;dokumentem|Brakuje takes the genitive.||One document is missing.
c|Do kiedy mam ___ zdjęcia?|dostarczyć;dostarczam;dostarczenie|Mam plus infinitive: I am supposed to.||By when do I have to provide the photos?
c|Kartę odbiera się w ___.|urzędzie;urząd;urzędem|W plus locative: urzędzie.||You collect the card at the office.
c|“Termin ważności” is the…|expiry date;opening time;birth date|Ważny here means valid.`,
'b1-21': `c|Marek ożenił się z ___.|Ewą;Ewę;Ewy|Ożenić się z plus instrumental, for a man.||Marek married Ewa.
c|Ewa ___ za mąż w maju.|wyszła;ożeniła się;wzięła|A woman: wyjść za mąż.||Ewa got married in May.
c|Ufam ___.|przyjaciółce;przyjaciółkę;przyjaciółką|Ufać takes the dative.||I trust my friend.
c|Pogodziliśmy się po ___.|kłótni;kłótnia;kłótnię|Po plus locative.||We made up after the argument.
c|Poznali się na ___.|studiach;studia;studiów|Na plus locative: na studiach.||They met at university.
c|Wspieramy się ___.|nawzajem;razem z;sami|Nawzajem is each other.||We support each other.`,
'b1-22': `c|Chciałbym ___ mieszkanie na rok. (as a tenant)|wynająć;pożyczyć;sprzedać|Wynająć is to rent.||I’d like to rent a flat for a year.
c|Kaucja ___ dwa tysiące złotych.|wynosi;nosi;kosztują|Amounts: wynosi.||The deposit is two thousand zlotys.
c|Kran ___, trzeba wezwać hydraulika.|cieknie;płynie się;pada|Ciec is to leak.||The tap is leaking, we need to call a plumber.
c|Umowa jest ważna ___ końca roku.|do;na;za|Until: do plus genitive.||The contract is valid until the end of the year.
c|Proszę o obniżenie ___.|czynszu;czynsz;czynszem|After a noun: genitive.||I’d like to ask for a lower rent.
c|Właściciel obiecał, ___ naprawi piec.|że;żeby;czy|A promise: że.||The owner promised to repair the boiler.`,
'b1-23': `c|Spotkanie jest ___ maja.|piątego;piąty;pięć|Dates: genitive ordinal.||The meeting is on the fifth of May.
c|Urodziłam się w ___ dziewięćdziesiątym roku.|tysiąc dziewięćset;tysięcznym dziewięćsetnym;tysiąca dziewięciuset|Only the last parts of a year change.||I was born in 1990.
c|Pracuję tu od ___ lat.|pięciu;pięć;pięcioma|Od plus genitive: pięciu.||I’ve worked here for five years.
c|Rozmawiałem z ___ klientami.|trzema;trzech;trzem|Instrumental: trzema.||I talked to three clients.
c|Przyjdę ___ dwie godziny.|za;po;przed|In two hours: za plus accusative.||I’ll come in two hours.
c|Czytałam o ___ nowych przepisach.|dwóch;dwa;dwoma|O plus locative: dwóch.||I read about two new regulations.`
};
