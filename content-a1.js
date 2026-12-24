/* A1 units. Word lines: Polish|English|example (optional).
   Drill lines: c|prompt|right;wrong;wrong|why   t|prompt|answer / other answer|why   o|English|Polish sentence / other order|why */
window.UNITS = window.UNITS || [];
UNITS.push(
{id:'a1-1',lv:'A1',t:'Introducing yourself',goal:'Say who you are, where you are from and what you speak.',
rule:['The verb ending already shows the person, so you can drop ja, ty and the rest: <b>jestem</b> means “I am”.','Use <b>ty</b> with friends. Use <b>pan</b> (to a man) or <b>pani</b> (to a woman) with strangers and officials, with the he/she verb form.','Polish “has” years: <b>Mam trzydzieści lat</b>.'],
tab:[['','być (be)','mieć (have)'],['ja','jestem','mam'],['ty','jesteś','masz'],['on, ona','jest','ma'],['my','jesteśmy','mamy'],['wy','jesteście','macie'],['oni, one','są','mają']],
w:`dzień dobry|good day, hello
cześć|hi (informal)|Cześć, jak się masz?|Hi, how are you?
dobry wieczór|good evening
do widzenia|goodbye
dobranoc|good night
proszę|please; here you are|Proszę kawę.|A coffee, please.
dziękuję|thank you
przepraszam|sorry; excuse me|Przepraszam, gdzie jest dworzec?|Excuse me, where is the station?
miło mi|nice to meet you
imię|first name|Jak masz na imię?|What’s your name?
nazwisko|surname
Nazywam się…|My name is…
Skąd jesteś?|Where are you from?
Mieszkam w Krakowie.|I live in Krakow.
Nie rozumiem.|I don’t understand.
Proszę powtórzyć.|Please repeat.
Proszę mówić wolniej.|Please speak more slowly.
Jak to jest po polsku?|What is this in Polish?
Co słychać?|How are things?
trochę|a little|Mówię trochę po polsku.|I speak a little Polish.`,
d:`c|Ja ___ z Krakowa.|jestem;jest;są|Ja goes with jestem.||I’m from Krakow.
c|My ___ w domu.|jesteśmy;jesteście;są|My (we) goes with jesteśmy.||We’re at home.
c|Oni ___ małe mieszkanie.|mają;macie;ma|Oni (they) goes with mają.||They have a small flat.
c|How do you say “I am 30 years old”?|Mam trzydzieści lat.;Jestem trzydzieści lat.;Mam trzydzieści lata.|Polish uses mieć (have) for age, and lat after 30.||I’m thirty years old.
c|You ask an older woman if she has time.|Czy pani ma czas?;Czy pani masz czas?;Czy masz czas?|Pani takes the he/she form: ma.||Do you have time, madam?
c|Mówię ___.|po polsku;polski;w polsku|With mówić, a language is po + -u.||I speak Polish.
t|Ty ___ (być) bardzo miły.|jesteś|Ty goes with jesteś.|jestem;jest;są|You’re very nice.
t|Czy wy ___ (mieć) czas?|macie|Wy (you, plural) goes with macie.|mam;masz;mają|Do you (all) have time?
t|Nasi klienci ___ (być) z Warszawy.|są|Several people are “they”: są.|jest;jesteś;jesteśmy|Our clients are from Warsaw.
t|Jak ___ na imię? (informal: What is your name?)|masz|Literally “How do you have for a name?”: masz.|mam;ma;macie|What’s your name?
o|I live in Krakow and I am learning Polish.|Mieszkam w Krakowie i uczę się polskiego|Uczyć się takes the genitive: polskiego.
o|I speak English and a little Polish.|Mówię po angielsku i trochę po polsku|Languages after mówić: po angielsku, po polsku.`},

{id:'a1-2',lv:'A1',t:'Present tense patterns',goal:'Talk about what you do every day with regular verbs.',
rule:['Polish verbs follow four main patterns. Learn the <b>ja</b> and <b>ty</b> forms and you can work out the rest.','Verbs ending in <b>-ować</b> change to <b>-uję, -ujesz</b>: kupować, kupuję.'],
tab:[['','mieszkać','rozumieć','robić','pracować'],['ja','mieszkam','rozumiem','robię','pracuję'],['ty','mieszkasz','rozumiesz','robisz','pracujesz'],['on, ona','mieszka','rozumie','robi','pracuje'],['my','mieszkamy','rozumiemy','robimy','pracujemy'],['wy','mieszkacie','rozumiecie','robicie','pracujecie'],['oni, one','mieszkają','rozumieją','robią','pracują']],
w:`mieszkać|to live (somewhere)|Mieszkam w centrum.|I live in the centre.
pracować|to work|Pracuję w biurze.|I work in an office.
robić|to do, to make|Co robisz?|What are you doing?
rozumieć|to understand|Nie rozumiem.|I don’t understand.
mówić|to speak, to say|Mówisz po polsku?|Do you speak Polish?
lubić|to like|Lubię muzykę.|I like music.
czytać|to read|Czytam książkę.|I’m reading a book.
słuchać|to listen|Słucham muzyki.|I’m listening to music.
oglądać|to watch|Oglądamy film.|We’re watching a film.
znać|to know (a person or place)|Znam Annę.|I know Anna.
grać|to play|Gram w tenisa.|I play tennis.
kupować|to buy|Kupuję chleb.|I’m buying bread.
gotować|to cook|Często gotuję.|I often cook.
uczyć się|to learn|Uczę się polskiego.|I’m learning Polish.
dzwonić|to call, to phone|Dzwonię do mamy.|I’m calling my mum.
potrzebować|to need|Potrzebuję pomocy.|I need help.
codziennie|every day
często|often
czasami|sometimes
rzadko|rarely
zawsze|always`,
d:`t|Ja ___ (pracować) w szpitalu.|pracuję|-ować becomes -uję.|pracuje;pracujesz;pracują|I work in a hospital.
t|My często ___ (gotować) w domu.|gotujemy|-ować becomes -ujemy for we.|gotuję;gotujecie;gotują|We often cook at home.
t|Oni ___ (mówić) po angielsku.|mówią|Mówić follows robić: oni robią, oni mówią.|mówię;mówi;mówimy|They speak English.
t|Czy ty ___ (lubić) swoją pracę?|lubisz|Lubić follows robić: ty robisz, ty lubisz.|lubię;lubi;lubią|Do you like your job?
t|Szefowa ___ (czytać) mój raport.|czyta|Czytać follows mieszkać: ona mieszka, ona czyta.|czytam;czytasz;czytają|The boss is reading my report.
t|Wy ___ (kupować) bilety.|kupujecie|-ować becomes -ujecie for you (plural).|kupujemy;kupujesz;kupują|You (all) are buying tickets.
t|Ja ___ się polskiego. (uczyć)|uczę|After cz the ja ending is -ę: uczę się.|uczy;uczą;uczysz|I’m learning Polish.
c|Turyści ___ zdjęcia Wawelu.|oglądają;ogląda;oglądamy|Turyści (tourists) are “they”: oglądają.||The tourists are looking at photos of Wawel.
c|Ty ___ się polskiego.|uczysz;uczisz;uczesz|After cz the ending has y: uczysz.||You’re learning Polish.
c|___ dobrego dentystę w centrum. (I know)|Znam;Wiem;Umiem|Znać is for people and places.||I know a good dentist in the centre.
c|My nie ___ tego słowa.|rozumiemy;rozumimy;rozumieją|My form: rozumiemy.||We don’t understand this word.
o|We often watch films at home.|Często oglądamy filmy w domu / W domu często oglądamy filmy / Filmy często oglądamy w domu|The adverb often usually stands before the verb.`},

{id:'a1-3',lv:'A1',t:'Want, can, must and go',goal:'Use the most common irregular verbs with a second verb.',
rule:['When two verbs stand together, the second stays in the infinitive: <b>Chcę kupić bilet</b>.','<b>Iść</b> is on foot, <b>jechać</b> is by vehicle. For regular trips use <b>chodzić</b> and <b>jeździć</b>.','<b>Można</b> (it is allowed) and <b>trzeba</b> (it is necessary) need no person.'],
tab:[['','ja','ty','oni'],['chcieć (want)','chcę','chcesz','chcą'],['móc (can)','mogę','możesz','mogą'],['musieć (must)','muszę','musisz','muszą'],['iść (go on foot)','idę','idziesz','idą'],['jechać (go by vehicle)','jadę','jedziesz','jadą'],['wiedzieć (know)','wiem','wiesz','wiedzą'],['jeść (eat)','jem','jesz','jedzą'],['pić (drink)','piję','pijesz','piją']],
w:`chcieć|to want|Chcę kawę.|I want a coffee.
móc|can, to be able to|Czy mogę zapłacić kartą?|Can I pay by card?
musieć|must, to have to|Muszę iść.|I have to go.
iść|to go on foot (now)|Idę do sklepu.|I’m going to the shop.
jechać|to go by vehicle (now)|Jadę do pracy.|I’m going to work.
chodzić|to go on foot (regularly)|Chodzę do szkoły.|I go to school.
jeździć|to go by vehicle (regularly)|Jeżdżę tramwajem.|I travel by tram.
wiedzieć|to know (a fact)|Nie wiem.|I don’t know.
umieć|to know how to|Umiem pływać.|I can swim.
jeść|to eat|Jem śniadanie.|I’m eating breakfast.
pić|to drink|Piję herbatę.|I’m drinking tea.
pisać|to write|Piszę e-mail.|I’m writing an email.
spać|to sleep|Dziecko śpi.|The child is sleeping.
brać|to take|Biorę lekarstwo.|I’m taking medicine.
widzieć|to see|Widzę tramwaj.|I can see a tram.
można|it is allowed, one can|Czy tu można palić?|Can you smoke here?
trzeba|it is necessary|Trzeba kupić bilet.|You need to buy a ticket.
teraz|now
razem|together`,
d:`t|Ja ___ (chcieć) kupić bilet.|chcę|Chcieć: chcę, chcesz, chcą.|chce;chcą;chcesz|I want to buy a ticket.
t|Czy ty ___ (móc) mi pomóc?|możesz|Móc: mogę, możesz, mogą.|mogę;może;mogą|Can you help me?
t|Oni ___ (musieć) pracować w sobotę.|muszą|Musieć: muszę, musisz, muszą.|muszę;musi;musimy|They have to work on Saturday.
t|Ja ___ (jeść) lunch w biurze.|jem|Jeść: jem, jesz, jedzą.|je;jesz;jedzą|I’m eating lunch at the office.
t|Goście ___ (pić) wino.|piją|Pić: piję, pijesz, piją.|piję;pije;pijemy|The guests are drinking wine.
t|Gdzie ty teraz ___ (iść)?|idziesz|Iść: idę, idziesz, idą.|idę;idzie;idą|Where are you going now?
c|Codziennie ___ do pracy tramwajem.|jeżdżę;jadę;idę|Every day and by vehicle: jeździć, so jeżdżę.||I go to work by tram every day.
c|Nie ___, gdzie jest bank.|wiem;znam;umiem|A fact needs wiedzieć: wiem.||I don’t know where the bank is.
c|Ona ___ dobrze pływać.|umie;wie;zna|A skill needs umieć.||She can swim well.
c|Muszę ___ do lekarza.|iść;idę;idzie|The second verb stays in the infinitive.||I have to go to the doctor.
c|Czy tu ___ płacić kartą?|można;może się;mogę się|Można means “is it possible, is it allowed”.||Can you pay by card here?
o|I have to buy a ticket.|Muszę kupić bilet|Muszę plus infinitive.`},

{id:'a1-4',lv:'A1',t:'Gender and adjectives',goal:'Match adjectives to nouns, in singular and plural.',
rule:['Consonant ending: masculine (<b>nowy dom</b>). Ending -a: feminine (<b>nowa książka</b>). Ending -o, -e, -ę, -um: neuter (<b>nowe okno</b>).','After k and g use <b>-i</b> and <b>-ie</b>: drogi, droga, drogie.','In the plural, things, animals and women take <b>te</b> and <b>-e</b>: te nowe domy.'],
tab:[['','this','new','expensive'],['masculine','ten dom','nowy','drogi'],['feminine','ta książka','nowa','droga'],['neuter','to okno','nowe','drogie'],['plural (not men)','te domy','nowe','drogie']],
w:`duży|big|To jest duży dom.|This is a big house.
mały|small
dobry|good|To dobry film.|It’s a good film.
zły|bad; angry
nowy|new
stary|old
młody|young
ładny|pretty, nice
drogi|expensive; dear|Ta kurtka jest droga.|This jacket is expensive.
tani|cheap
wysoki|tall, high
niski|short, low
łatwy|easy
trudny|difficult
czerwony|red
niebieski|blue
zielony|green
żółty|yellow
biały|white
czarny|black
koszula|shirt
spodnie|trousers|Te spodnie są drogie.|These trousers are expensive.
kurtka|jacket
buty|shoes`,
d:`c|To jest ___ umowa.|nowa;nowy;nowe|Umowa (contract) ends in -a, so it is feminine.||This is a new contract.
c|To jest ___ okno.|duże;duży;duża|Okno ends in -o, so it is neuter.||This is a big window.
c|To jest ___ samochód.|drogi;drogy;droga|Masculine, and after g the ending is -i.||This is an expensive car.
c|___ biuro jest na drugim piętrze.|To;Ta;Ten|Biuro ends in -o, so it is neuter.||This office is on the second floor.
c|To jest mój ___ kolega.|dobry;dobra;dobre|Kolega ends in -a but it means a man, so it is masculine.||This is my good friend.
c|To była zimna ___.|noc;dzień;wieczór|Zimna is feminine, and noc is feminine although it ends in a consonant.||It was a cold night.
t|Ta koszula jest ___. (white)|biała|Koszula is feminine.|biały;białe;białą|This shirt is white.
t|To światło jest ___. (red)|czerwone|Światło (light) is neuter.|czerwony;czerwona;czerwoną|This light is red.
t|Te buty są ___. (expensive)|drogie|Plural things take -e, and after g it is -ie.|drogi;droga;drogą|These shoes are expensive.
t|plural: bilet → dwa ___|bilety|Most masculine nouns add -y.|biletów;bilet;bilecie|two tickets
t|plural: paczka → dwie ___|paczki|After k the plural is -i.|paczek;paczka;paczkę|two parcels
t|plural: okno → dwa ___|okna|Neuter nouns take -a.|okien;okno;oknie|two windows
o|This new jacket is very expensive.|Ta nowa kurtka jest bardzo droga|All the words that describe kurtka are feminine.`},

{id:'a1-5',lv:'A1',t:'Food and the accusative',goal:'Order food and say what you like, have and buy.',
rule:['The object of <b>mam, lubię, jem, piję, kupuję, widzę, poproszę</b> goes into the accusative.','Feminine -a becomes <b>-ę</b>, and its adjective ends in <b>-ą</b>: dobrą kawę.','Masculine things and neuter nouns do not change. Masculine people and animals take <b>-a</b>: mam brata, mam psa.'],
tab:[['Nominative','Accusative'],['dobra kawa','dobrą kawę'],['nowy dom','nowy dom'],['dobry student','dobrego studenta'],['duże okno','duże okno'],['te książki','te książki']],
w:`chleb|bread|Kupuję chleb.|I’m buying bread.
bułka|bread roll
masło|butter
ser|cheese
jajko|egg
mięso|meat
kurczak|chicken
ryba|fish
warzywa|vegetables
owoce|fruit
jabłko|apple
ziemniak|potato
zupa|soup|Poproszę zupę.|The soup, please.
woda|water
kawa|coffee
herbata|tea
mleko|milk
sok|juice
śniadanie|breakfast
obiad|main meal of the day
kolacja|supper
rachunek|bill|Poproszę rachunek.|The bill, please.
smaczny|tasty|Ta zupa jest smaczna.|This soup is tasty.`,
d:`t|Poproszę ___. (faktura: invoice)|fakturę|Feminine -a becomes -ę.|faktura;fakturą;fakturze|I’d like an invoice, please.
t|Lubię ___. (ryba)|rybę|Lubię takes the accusative.|ryba;rybą;rybie|I like fish.
t|Mam ___. (brat)|brata|A masculine person takes -a.|brat;bratem;bratu|I have a brother.
t|Mam nowego ___. (szef)|szefa|A masculine person takes -a.|szef;szefem;szefowi|I have a new boss.
t|Kupuję ___. (bilet)|bilet|A masculine thing does not change.|biletu;biletem;bilecie|I’m buying a ticket.
t|Piję ___ herbatę. (zielona)|zieloną|The feminine adjective ends in -ą.|zielona;zielonej;zielone|I’m drinking green tea.
c|Jem ___.|zupę;zupa;zupą|One soup as an object: zupę.||I’m eating soup.
c|Widzę ___.|dobrego studenta;dobry student;dobrym studentem|A masculine person takes -ego and -a.||I see a good student.
c|Poproszę ___.|zimne mleko;zimną mleko;zimnego mleko|Neuter does not change.||Cold milk, please.
c|Znam ___.|tę ulicę;ta ulica;tej ulicy|Znać takes the accusative: tę ulicę.||I know this street.
o|A coffee with milk and a cheesecake, please.|Poproszę kawę z mlekiem i sernik / Poproszę sernik i kawę z mlekiem|Kawę is accusative. Z (with) takes the instrumental: mlekiem.
o|I like green tea.|Lubię zieloną herbatę|Adjective -ą, noun -ę.`},

{id:'a1-6',lv:'A1',t:'The genitive: no, to, from',goal:'Say what you don’t have, where you are going and where you come from.',
rule:['Use the genitive after <b>nie</b> + a verb that normally takes the accusative, and after <b>nie ma</b>: Nie mam czasu. Nie ma mleka.','Use it after <b>do, z (from), od, dla, bez, obok, blisko, u</b> and after quantities: <b>dużo, mało, kilo</b>.','<b>Szukam, słucham, potrzebuję, uczę się</b> also take the genitive.'],
tab:[['','Nominative','Genitive'],['people, animals','dobry student','dobrego studenta'],['things (-u or -a)','nowy dom, chleb','nowego domu, chleba'],['feminine','dobra kawa','dobrej kawy'],['after k, g','Polska','Polski'],['neuter','duże okno','dużego okna']],
w:`do|to (a place)|Idę do domu.|I’m going home.
z|from; with|Jestem z Indii.|I’m from India.
bez|without|Kawa bez cukru.|Coffee without sugar.
dla|for|To jest dla ciebie.|This is for you.
obok|next to|Obok banku jest apteka.|There’s a pharmacy next to the bank.
blisko|near|Mieszkam blisko parku.|I live near the park.
daleko|far
dużo|a lot, many|Mam dużo pracy.|I have a lot of work.
mało|little, few
szukać|to look for|Szukam apteki.|I’m looking for a pharmacy.
sklep|shop
apteka|pharmacy
szpital|hospital
ulica|street
dworzec|station
przystanek|bus or tram stop
urząd|public office
kościół|church
cukier|sugar
sól|salt
pomoc|help|Potrzebuję pomocy.|I need help.
wszystko|everything`,
d:`t|Nie mam ___. (czas)|czasu|A negated object goes into the genitive.|czas;czasem;czasie|I don’t have time.
t|Idę do ___. (przychodnia: health centre)|przychodni|Do takes the genitive; after a soft consonant the ending is -i.|przychodnia;przychodnię;przychodnią|I’m going to the health centre.
t|Dzisiaj nie ma ___. (prąd: electricity)|prądu|Nie ma takes the genitive.|prąd;prądem;prądzie|There’s no electricity today.
t|Zupa bez ___. (mięso: meat)|mięsa|Bez takes the genitive.|mięso;mięsem;mięsie|Soup without meat.
t|Jestem z ___. (Polska)|Polski|Z (from) takes the genitive; after k the ending is -i.|Polska;Polskę;Polsce|I’m from Poland.
t|To prezent dla ___. (siostra)|siostry|Dla takes the genitive.|siostra;siostrę;siostrą|This is a present for my sister.
t|Szukam ___. (praca)|pracy|Szukać takes the genitive.|praca;pracę;pracą|I’m looking for a job.
c|Nie znam ___.|tej ulicy;tę ulicę;ta ulica|After nie the object is genitive.||I don’t know this street.
c|Słucham ___.|muzyki;muzykę;muzyka|Słuchać takes the genitive.||I’m listening to music.
c|Mieszkam blisko ___.|dworca;dworzec;dworcu|Blisko takes the genitive: dworca.||I live near the station.
c|Nigdy ___.|nie palę papierosów;palę papierosy;nie palę papierosy|Nigdy also needs nie, and then the genitive.||I never smoke cigarettes.
o|There is a pharmacy next to the bank.|Obok banku jest apteka / Apteka jest obok banku|Obok takes the genitive: banku.
o|I don’t have time today.|Dzisiaj nie mam czasu / Nie mam dzisiaj czasu / Nie mam czasu dzisiaj|Nie mam plus genitive.`},

{id:'a1-7',lv:'A1',t:'Jobs, transport and places',goal:'Say what someone is, how you travel and where you are.',
rule:['Instrumental after <b>jestem</b> + noun, after <b>z</b> (with) and for transport: Jestem studentką. Jadę autobusem.','Locative after <b>w, na, o, przy, po</b>: w domu, na poczcie, o Polsce.','After <b>to jest</b> use the nominative: To jest student.'],
tab:[['','Instrumental','Locative'],['student','studentem','(o) studencie'],['dom','domem','(w) domu'],['Kraków','Krakowem','(w) Krakowie'],['kawa','kawą','(o) kawie'],['szkoła','szkołą','(w) szkole'],['okno','oknem','(przy) oknie']],
w:`nauczyciel / nauczycielka|teacher (man / woman)
lekarz / lekarka|doctor (man / woman)
kierowca|driver
sprzedawca / sprzedawczyni|shop assistant (man / woman)
inżynier|engineer
kucharz / kucharka|cook (man / woman)
biuro|office|Pracuję w biurze.|I work in an office.
praca|work, job|Jestem w pracy.|I’m at work.
autobus|bus|Jadę autobusem.|I’m going by bus.
tramwaj|tram
pociąg|train
samochód|car
rower|bicycle|Jeżdżę rowerem.|I travel by bike.
samolot|plane
pieszo|on foot|Idę pieszo.|I’m going on foot.
bilet|ticket
poczta|post office|Jestem na poczcie.|I’m at the post office.
kuchnia|kitchen; cuisine
łazienka|bathroom
pokój|room
stół|table
łóżko|bed`,
d:`t|Jestem ___. (student)|studentem|A noun after być takes the instrumental.|student;studenta;studencie|I’m a student.
t|Ona jest ___. (kierowniczka: manager)|kierowniczką|Feminine instrumental ends in -ą.|kierowniczka;kierowniczkę;kierowniczki|She’s a manager.
t|Jadę do pracy ___. (tramwaj)|tramwajem|Transport takes the instrumental, with no z.|tramwaj;tramwaju;tramwajowi|I go to work by tram.
t|Mieszkanie z ___. (ogródek: small garden)|ogródkiem|After k the ending is -iem.|ogródek;ogródka;ogródku|A flat with a small garden.
t|Mieszkam w ___. (Kraków)|Krakowie|W takes the locative.|Kraków;Krakowa;Krakowem|I live in Krakow.
t|Czekam w ___. (recepcja)|recepcji|Locative of recepcja is recepcji.|recepcja;recepcję;recepcją|I’m waiting at reception.
t|Jestem w ___. (dom)|domu|Dom has the irregular locative domu.|dom;domem;domy|I’m at home.
c|To jest ___.|nauczyciel;nauczycielem;nauczyciela|After “to jest” use the nominative.||This is a teacher.
c|Jadę ___.|autobusem;z autobusem;autobus|Transport needs no z.||I’m going by bus.
c|Spotykam się z ___.|kolegami;kolegów;koledzy|Z (with) takes the instrumental; plural ends in -ami.||I’m meeting my friends.
c|Szef jest na ___.|spotkaniu;spotkanie;spotkania|Location after na takes the locative.||The boss is in a meeting.
c|Idę na ___.|pocztę;poczcie;poczty|Movement after na takes the accusative.||I’m going to the post office.
o|My husband is an engineer.|Mój mąż jest inżynierem|Jest plus instrumental.`},

{id:'a1-8',lv:'A1',t:'Family, questions and “my”',goal:'Ask questions and talk about your family.',
rule:['Put <b>czy</b> at the front for a yes/no question. Word order stays the same.','<b>Mój, twój, nasz, wasz</b> change with the noun. <b>Jego, jej, ich</b> never change.','Double negatives are correct: <b>Nikt nie wie. Nic nie rozumiem.</b>'],
tab:[['','masculine','feminine','neuter','plural (not men)'],['my','mój','moja','moje','moje'],['your','twój','twoja','twoje','twoje'],['our','nasz','nasza','nasze','nasze'],['your (plural)','wasz','wasza','wasze','wasze']],
w:`rodzina|family
rodzice|parents
mama|mum
tata|dad
brat|brother
siostra|sister
syn|son
córka|daughter
mąż|husband
żona|wife
dziecko|child
babcia|grandma
dziadek|grandpa
kto|who
co|what
gdzie|where
dokąd|where to
kiedy|when
dlaczego|why
który|which|Który autobus jedzie do centrum?|Which bus goes to the centre?
ile|how much, how many|Ile to kosztuje?|How much does it cost?
nikt|nobody|Nikt nie wie.|Nobody knows.
nic|nothing|Nic nie rozumiem.|I don’t understand anything.`,
d:`c|To jest ___ wizytówka.|moja;mój;moje|Wizytówka (business card) is feminine.||This is my business card.
c|To jest ___ nowe mieszkanie.|nasze;nasz;nasza|Mieszkanie is neuter.||This is our new flat.
c|Jak ma na imię ___ mama? (his)|jego;jej;swój|Jego (his) never changes.||What’s his mum’s name?
c|___ idziesz? Do sklepu.|Dokąd;Gdzie;Skąd|Dokąd asks where to.||Where are you going? To the shop.
c|___ jesteś? Z Indii.|Skąd;Dokąd;Kiedy|Skąd asks where from.||Where are you from? From India.
c|___ to kosztuje?|Ile;Jak;Który|Ile asks how much.||How much does it cost?
c|Nikt ___.|nie wie;wie;nie wiem|Nikt needs a second negative and the he/she form.||Nobody knows.
c|___ uczysz się polskiego? Bo mieszkam w Polsce.|Dlaczego;Kiedy;Co|The answer starts with bo (because).||Why are you learning Polish? Because I live in Poland.
t|___ to jest? To jest mój brat. (who)|Kto|Kto asks about a person.|Co;Gdzie;Jaki|Who is this? This is my brother.
t|To jest ___ żona. (my)|moja|Żona is feminine.|mój;moje;moją|This is my wife.
t|___ masz czas w sobotę? (yes/no question word)|Czy|Czy opens a yes/no question.|Co;Kto;Ile|Do you have time on Saturday?
o|Do you have brothers and sisters?|Czy masz rodzeństwo|Rodzeństwo means brothers and sisters.
o|Where does your brother work?|Gdzie pracuje twój brat / Gdzie twój brat pracuje|Question word first.`},

{id:'a1-9',lv:'A1',t:'Numbers, time and dates',goal:'Say prices, ages, times and dates.',
rule:['1: singular. 2, 3, 4 (and 22–24, 32–34): plural. 5–21, 25–31: genitive plural. So <b>1 złoty, 2 złote, 5 złotych</b>.','“At” a time is <b>o</b> + -ej: o ósmej.','<b>Wpół do ósmej</b> is 7:30: it names the next hour.','Dates use the genitive: dwudziesty drugi <b>grudnia</b>.'],
tab:[['Number','money','years','coffee'],['1','1 złoty','1 rok','jedna kawa'],['2, 3, 4','2 złote','3 lata','dwie kawy'],['5 to 21','5 złotych','20 lat','pięć kaw']],
w:`jedenaście|eleven
piętnaście|fifteen
dziewiętnaście|nineteen
dwadzieścia|twenty
czterdzieści|forty
pięćdziesiąt|fifty
sto|a hundred
dwieście|two hundred
tysiąc|a thousand
godzina|hour|Która jest godzina?|What time is it?
poniedziałek|Monday
wtorek|Tuesday|We wtorek mam lekcję.|I have a lesson on Tuesday.
środa|Wednesday|W środę pracuję.|I work on Wednesday.
czwartek|Thursday
piątek|Friday
sobota|Saturday
niedziela|Sunday
dzisiaj|today
jutro|tomorrow
wczoraj|yesterday
rano|in the morning
wieczorem|in the evening
styczeń|January|W styczniu zaczynam kurs.|I start a course in January.`,
d:`c|To kosztuje pięć ___.|złotych;złote;złoty|From 5 use the genitive plural.||It costs five zlotys.
c|Mam dwadzieścia trzy ___.|lata;lat;rok|Numbers ending in 2, 3, 4 (except 12, 13, 14) take lata.||I’m twenty-three.
c|Ona ma dwanaście ___.|lat;lata;roku|12 belongs to the 5–21 group.||She’s twelve.
c|Lekcja jest o ___.|ósmej;osiem;ósma|“At” takes the ordinal with -ej.||The lesson is at eight.
c|Wpół do dziewiątej is…|8:30;9:30;9:00|Half way to nine is 8:30.||half past eight
c|Za kwadrans szósta is…|5:45;6:15;6:45|A quarter before six.||a quarter to six
c|Poproszę dwie ___.|kopie;kopii;kopia|2, 3, 4 take the plural: dwie kopie.||Two copies, please.
t|Write the number: 16|szesnaście|6 is sześć, 16 is szesnaście.|sześć;sześćdziesiąt;siedemnaście|sixteen
t|Write the number: 90|dziewięćdziesiąt|9 is dziewięć plus -dziesiąt.|dziewiętnaście;dziewięćset;osiemdziesiąt|ninety
t|Spotkanie jest w ___. (środa)|środę|On a day: w plus accusative.|środa;środy;środzie|The meeting is on Wednesday.
t|Dzisiaj jest piąty ___. (maj)|maja|Dates use the genitive of the month.|maj;majem;maju|Today is the fifth of May.
t|Kurs zaczyna się w ___. (styczeń)|styczniu|In a month: w plus locative.|styczeń;stycznia;styczniem|The course starts in January.
o|I work from eight to four.|Pracuję od ósmej do czwartej / Od ósmej do czwartej pracuję|Od and do both take -ej.`},

{id:'a1-10',lv:'A1',t:'Yesterday and tomorrow',goal:'Say what you did yesterday and will do tomorrow.',
rule:['Past: drop -ć and add an ending. A man says <b>byłem, robiłem</b>. A woman says <b>byłam, robiłam</b>.','Future: <b>będę</b> + infinitive for something in progress or repeated: Jutro będę pracować.'],
tab:[['','man','woman','future of być'],['ja','byłem','byłam','będę'],['ty','byłeś','byłaś','będziesz'],['on / ona','był','była','będzie'],['my','byliśmy','byłyśmy','będziemy'],['wy','byliście','byłyście','będziecie'],['oni / one','byli','były','będą']],
w:`wstawać|to get up|Wstaję o siódmej.|I get up at seven.
myć się|to wash
ubierać się|to get dressed
wracać|to return|Wracam do domu.|I’m going back home.
odpoczywać|to rest
sprzątać|to clean
robić zakupy|to do the shopping
spotykać się|to meet up|Spotykam się z kolegą.|I’m meeting a friend.
spacerować|to go for a walk
pływać|to swim
podróżować|to travel
ciepło|warm (weather)|Jest ciepło.|It’s warm.
zimno|cold (weather)|Zimno mi.|I’m cold.
pada deszcz|it is raining
pada śnieg|it is snowing
świeci słońce|the sun is shining
wiosna|spring
lato|summer|Latem jest gorąco.|It’s hot in summer.
jesień|autumn
zima|winter
w zeszłym tygodniu|last week
w przyszłym roku|next year`,
d:`t|A woman says: Wczoraj ___ (być) w domu.|byłam|A woman uses -łam.|byłem;jestem;być|I was at home yesterday.
t|A man says: Wczoraj ___ (pracować).|pracowałem|A man uses -łem.|pracowałam;pracuję;pracować|I worked yesterday.
t|Koleżanka z biura ___ (dzwonić) wczoraj.|dzwoniła|Ona ends in -ła.|dzwonił;dzwoniłam;dzwoniły|A colleague from the office called yesterday.
t|Kurier ___ (dzwonić) wczoraj o piątej.|dzwonił|On ends in -ł.|dzwoniła;dzwoniłem;dzwonili|The courier called yesterday at five.
t|Jutro ja ___ pracować. (future)|będę|Będę plus infinitive.|będzie;będą;będziesz|I’ll be working tomorrow.
t|W styczniu my ___ uczyć się polskiego. (future)|będziemy|My goes with będziemy.|będę;będziecie;będą|In January we’ll be learning Polish.
c|Obie lekarki ___ na urlopie.|były;byli;była|A group of women uses -ły.||Both doctors were on leave.
c|Państwo Nowak ___ na wakacjach w Grecji.|byli;były;był|A group with a man uses -li.||Mr and Mrs Nowak were on holiday in Greece.
c|Wczoraj ___ zimno.|było;jest;będzie|Wczoraj needs the past: było.||It was cold yesterday.
c|Jutro ___ gotować obiad.|będziesz;byłeś;jesteś|Future of być plus infinitive.||Tomorrow you’ll be cooking dinner.
c|A woman says “I did the shopping”.|Robiłam zakupy.;Robiłem zakupy.;Robiła zakupy.|Ja for a woman: -łam.||I did the shopping.
o|Tomorrow I will be working at home.|Jutro będę pracować w domu / Będę jutro pracować w domu / Jutro będę w domu pracować|Będę plus infinitive.`}
);
