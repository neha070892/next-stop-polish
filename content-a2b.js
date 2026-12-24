/* More A2 units, added from the official A2 topic and grammar lists. */
UNITS.push(
{id:'a2-11',lv:'A2',sk:'Gender and adjectives',t:'Adverbs: how you do it',goal:'Say how, how well and how fast something happens.',
rule:['An adjective describes a noun (<b>dobry film</b>). An adverb describes a verb (<b>dobrze śpiewa</b>).','Most adverbs end in <b>-o</b> or <b>-e</b>: szybko, ładnie.','Comparative: <b>-ej</b>: szybciej, ładniej. Superlative: <b>naj-</b>: najszybciej.'],
tab:[['Adjective','Adverb','Comparative','Superlative'],['dobry','dobrze','lepiej','najlepiej'],['zły','źle','gorzej','najgorzej'],['duży','dużo','więcej','najwięcej'],['mały','mało','mniej','najmniej'],['szybki','szybko','szybciej','najszybciej'],['wolny','wolno','wolniej','najwolniej'],['wczesny','wcześnie','wcześniej','najwcześniej'],['późny','późno','później','najpóźniej'],['ładny','ładnie','ładniej','najładniej']],
w:`dobrze|well
źle|badly
lepiej|better (adverb)
gorzej|worse (adverb)
więcej|more
mniej|less
najwięcej|the most
szybciej|faster
wolniej|more slowly
wcześnie|early
wcześniej|earlier
późno|late
później|later
łatwo|easily
trudno|with difficulty; it’s hard|Trudno powiedzieć.|It’s hard to say.
ładnie|nicely
głośniej|louder
ciszej|more quietly
dokładnie|exactly, precisely
prawie|almost
zupełnie|completely
raczej|rather
naprawdę|really
szczególnie|especially
zwykle|usually
ciągle|constantly, still
zaraz|in a moment
natychmiast|immediately
stopniowo|gradually
coraz lepiej|better and better
jak najszybciej|as soon as possible
razem z|together with
osobno|separately
wspólnie|jointly
na szczęście|luckily
niestety|unfortunately`,
d:`c|Ona ___ mówi po polsku.|dobrze;dobra;dobry|A verb needs an adverb.||She speaks Polish well.
c|To jest ___ pytanie.|dobre;dobrze;dobra|A noun needs an adjective.||That’s a good question.
c|Dzisiaj czuję się ___ niż wczoraj.|lepiej;lepszy;dobrze|Comparative adverb of dobrze.||I feel better today than yesterday.
c|Proszę mówić ___.|głośniej;głośniejszy;głośny|Speaking is a verb: use the adverb.||Please speak louder.
c|Mój polski jest ___.|coraz lepszy;coraz lepiej;coraz dobry|Polski is a noun, so an adjective: lepszy.||My Polish is getting better and better.
c|Chcę to zrobić jak ___.|najszybciej;szybciej;szybki|Jak naj-… means as … as possible.||I want to do it as soon as possible.
t|adverb: szybki → ___|szybko|Many adverbs end in -o.|szybciej;szybka;szybkie|quickly
t|comparative adverb: źle → ___|gorzej|Irregular.|gorszy;lepiej;najgorzej|worse
t|comparative adverb: dużo → ___|więcej|Irregular.|większy;mniej;najwięcej|more
t|comparative adverb: późno → ___|później|Późno, później.|późny;wcześniej;najpóźniej|later
o|I would like to earn more and work less.|Chciałabym więcej zarabiać i mniej pracować / Chciałabym zarabiać więcej i pracować mniej|Więcej and mniej are comparative adverbs.
o|Could you speak more slowly? (to a man)|Czy mógłby pan mówić wolniej / Czy pan mógłby mówić wolniej|Wolno, wolniej.`},

{id:'a2-12',lv:'A2',sk:'Numbers, time and dates',t:'Counting people and things',goal:'Use the right number form for men, mixed groups and children.',
rule:['Two men: <b>dwaj bracia są</b> or <b>dwóch braci jest</b>. The second form is more common.','Five or more men: <b>pięciu studentów czeka</b>. The verb is singular.','Children and mixed couples often take a collective number: <b>dwoje dzieci, troje ludzi</b>.','Ordinals work like adjectives: <b>pierwszy, druga, trzecie</b>.'],
tab:[['','things','women','men','children'],['2','dwa domy','dwie kobiety','dwóch mężczyzn','dwoje dzieci'],['3','trzy domy','trzy kobiety','trzech mężczyzn','troje dzieci'],['4','cztery domy','cztery kobiety','czterech mężczyzn','czworo dzieci'],['5','pięć domów','pięć kobiet','pięciu mężczyzn','pięcioro dzieci']],
w:`liczba|number (amount)
numer|number (label)
cyfra|digit
połowa|half
pół|half (a)|pół godziny|half an hour
ćwierć|quarter
półtora|one and a half
dwoje|two (mixed, children)
troje|three (mixed, children)
czworo|four (mixed, children)
obaj|both (men)
obie|both (women)
pierwszy|first
drugi|second
trzeci|third
czwarty|fourth
piąty|fifth
dziesiąty|tenth
ostatni|last
tysiące|thousands
milion|million
procent|per cent
raz|once; one time
dwa razy|twice
kilkanaście|a dozen or so (11–19)
kilkadziesiąt|several dozen
większość|majority, most
mniejszość|minority
co najmniej|at least
około|about, around
ponad|over, more than
razem to będzie|altogether that’s
suma|sum, total
średnio|on average
podwójny|double
pojedynczy|single
rodzeństwo|brothers and sisters
wnuk / wnuczka|grandson / granddaughter`,
d:`c|Mam ___ dzieci.|dwoje;dwa;dwie|Children take the collective number.||I have two children.
c|Pięciu studentów ___ na egzamin.|czeka;czekają;czekamy|From 5 up the verb is singular.||Five students are waiting for the exam.
c|Mam ___ siostry.|dwie;dwa;dwoje|Women: dwie.||I have two sisters.
c|W biurze pracuje trzech ___.|mężczyzn;mężczyźni;mężczyzną|Trzech takes the genitive plural.||Three men work in the office.
c|Czekałem ___ godziny.|półtorej;półtora;pół|Półtorej with feminine nouns, półtora with masculine.||I waited for an hour and a half.
c|Mieszkam na ___ piętrze.|trzecim;trzeci;trzecie|Na plus locative: trzecim.||I live on the third floor.
t|2 bracia: ___ braci|dwóch / dwu|Men take dwóch plus genitive.|dwa;dwie;dwoma|two brothers
t|3 dzieci: ___ dzieci|troje|Collective number.|trzy;trzej;trzema|three children
t|5 kobiet: ___ kobiet|pięć|Women take the basic number from 5 up.|piąty;piąta;pięcioro|five women
t|Dzisiaj jest ___ stycznia. (1st)|pierwszy / pierwszego|Jest pierwszy stycznia, also said as pierwszego.|jeden;pierwsza;pierwszym|Today is the first of January.
t|To jest moja ___ wizyta. (2nd)|druga|Wizyta is feminine.|drugi;dwie;drugą|This is my second visit.
o|I have two brothers and three sisters.|Mam dwóch braci i trzy siostry / Mam trzy siostry i dwóch braci|Brothers take dwóch, sisters trzy.`},

{id:'a2-13',lv:'A2',sk:'Cases',t:'Calling people and writing cards',goal:'Address people correctly and write short messages.',
rule:['The vocative is for calling someone: <b>Aniu! Tomku! Panie doktorze! Pani Mario!</b>','Feminine: -a becomes <b>-o</b> (mamo!) and soft or pet names take <b>-u</b> (Kasiu!).','Masculine: <b>-e</b> (Panie Janie!) or <b>-u</b> after k, g, ch and soft consonants (Marku!).','In letters, <b>Ty, Ciebie, Pan, Pani</b> take a capital letter.'],
tab:[['Name','Calling'],['mama','mamo!'],['Ania','Aniu!'],['Marek','Marku!'],['pan Jan','panie Janie!'],['pani Maria','pani Mario!'],['doktor','panie doktorze!'],['państwo','proszę państwa!']],
w:`list|letter
kartka świąteczna|Christmas or Easter card
koperta|envelope
znaczek|stamp
nadawca|sender
odbiorca|recipient
Szanowny Panie!|Dear Sir,
Szanowna Pani!|Dear Madam,
Szanowni Państwo!|Dear Sir or Madam,
Drogi…|Dear… (to a man you know)
Droga…|Dear… (to a woman you know)
Kochany…|Dearest… (man)
Kochana…|Dearest… (woman)
Pozdrawiam|Regards
Serdecznie pozdrawiam|Kind regards
Z poważaniem|Yours faithfully
Całuję|Love (ending a message)
Ściskam|Hugs
Do zobaczenia|See you
Trzymaj się!|Take care!
Czekam na odpowiedź.|I look forward to your reply.
Dziękuję za wiadomość.|Thank you for your message.
Przepraszam, że tak późno odpisuję.|Sorry for replying so late.
odpisać|to write back
pozdrowienia|greetings
ogłoszenie|notice, advert
notatka|note
informacja|information
życzę ci|I wish you
zdrowia i szczęścia|health and happiness
mamo|Mum! (calling)
tato|Dad! (calling)
kochanie|darling
panie doktorze|doctor (addressing a man)
pani doktor|doctor (addressing a woman)`,
d:`t|Calling: mama → ___!|mamo|Feminine -a becomes -o.|mamą;mamy;mamie|Mum!
t|Calling: Kasia → ___!|Kasiu|Pet names take -u.|Kasię;Kasi;Kasią|Kasia!
t|Calling: Tomek → ___!|Tomku|The e disappears, and k takes -u.|Tomka;Tomkiem;Tomkowi|Tomek!
t|Calling: pan profesor → panie ___!|profesorze|R changes to rz plus e.|profesora;profesorem;profesorowi|Professor!
c|An email to a company starts…|Szanowni Państwo!;Kochani!;Cześć!|Szanowni Państwo is for people you don’t know.||Dear Sir or Madam,
c|A formal email ends…|Z poważaniem;Całuję;Pa!|Z poważaniem is the formal ending.||Yours faithfully
c|An email to a friend ends…|Pozdrawiam;Z poważaniem;Szanowny Panie|Pozdrawiam is friendly and neutral.||Best wishes
c|Dziękuję ___ wiadomość.|za;na;o|Dziękować za plus accusative.||Thank you for your message.
c|Życzę ci ___.|zdrowia;zdrowie;zdrowiu|Życzyć takes the genitive.||I wish you good health.
c|Życzę ___ szczęścia. (you, plural)|wam;was;wy|The person is in the dative.||I wish you all happiness.
o|Sorry for replying so late.|Przepraszam że tak późno odpisuję / Przepraszam że odpisuję tak późno|Przepraszam, że… with a comma in writing.
o|I look forward to your reply.|Czekam na Twoją odpowiedź / Na Twoją odpowiedź czekam|Czekać na plus accusative.`},

{id:'a2-14',lv:'A2',sk:'Cases',t:'One’s own, somebody, anything',goal:'Use swój, się, ktoś, coś and żaden.',
rule:['<b>Swój</b> means “one’s own” and points back to the subject: Anna lubi <b>swoją</b> pracę (her own).','<b>Jej</b> or <b>jego</b> then means somebody else’s: Anna lubi jej pracę (another woman’s).','<b>Sobie, siebie</b> mean oneself: Kupiłam sobie buty.','<b>-ś</b> means some (ktoś, coś, gdzieś). <b>-kolwiek</b> means any (ktokolwiek, cokolwiek).'],
tab:[['Case','oneself','somebody','nobody'],['Nominative','','ktoś','nikt'],['Accusative','siebie, się','kogoś','nikogo'],['Genitive','siebie','kogoś','nikogo'],['Dative','sobie','komuś','nikomu'],['Instrumental','sobą','kimś','nikim']],
w:`swój|one’s own
siebie|oneself
sobie|to oneself|Kup sobie kawę.|Buy yourself a coffee.
gdzieś|somewhere
kiedyś tam|some time or other
jakiś|some, a certain
któryś|one of them
ktokolwiek|anybody
cokolwiek|anything
gdziekolwiek|anywhere
żaden|none, not any
nigdzie|nowhere
nigdy|never
wszędzie|everywhere
zawsze i wszędzie|always and everywhere
własny|own|Mam własny pokój.|I have my own room.
wspólny|shared, common
obcy|foreign; strange
znajomy|acquaintance; familiar
pewien|a certain
pozostały|remaining
cały|whole
sam|alone; oneself; the very
nawzajem sobie|to one another
jeden drugiego|one another
nic nowego|nothing new
coś dobrego|something good
ktoś inny|somebody else
wszystko jedno|it’s all the same
cała reszta|all the rest`,
d:`c|Anna mieszka ze ___ siostrą. (her own)|swoją;jej;jego|Her own sister: swoją.||Anna lives with her sister.
c|To jest ___ siostra. (his)|jego;swoja;swój|Swój cannot stand with the subject.||This is his sister.
c|Nie znam tu ___.|nikogo;nikt;ktoś|Nie plus genitive of nikt.||I don’t know anyone here.
c|Czy ___ dzwonił?|ktoś;nikt;kogoś|Somebody in a question: ktoś.||Did anyone call?
c|Kupiłam ___ nowe buty.|sobie;siebie;się|For myself: dative sobie.||I bought myself new shoes.
c|Coś ___.|dobrego;dobre;dobry|Coś takes a genitive adjective.||Something good.
t|Lubię ___ pracę. (own)|swoją|Feminine accusative of swój.|swoja;swojej;swoje|I like my job.
t|Nie mam ___ czasu. (not any)|żadnego|Żaden in the genitive.|żaden;żadna;żadnym|I don’t have any time.
t|Nikt ___ wie, gdzie on jest.|nie|A second negative is needed.|się;by;też|Nobody knows where he is.
t|Zostawiłem klucze ___. (somewhere)|gdzieś|Gdzie plus -ś.|kiedyś;ktoś;nigdzie|I left the keys somewhere.
o|I never eat anything in the morning.|Nigdy nic nie jem rano / Rano nigdy nic nie jem / Nigdy rano nic nie jem|Nigdy, nic and nie stand together.
o|Does anybody have a question?|Czy ktoś ma pytanie|Ktoś in questions.`},

{id:'a2-15',lv:'A2',sk:'Past tense',t:'School and education',goal:'Talk about your schooling and what you are learning.',
rule:['Chodzić <b>do</b> szkoły, but studiować / być <b>na</b> uniwersytecie, <b>na</b> kursie.','Zdawać egzamin is to take an exam. <b>Zdać</b> egzamin is to pass it.','<b>Uczyć się</b> + genitive is for any learning. <b>Studiować</b> + accusative is for university.'],
tab:[['Polish school','Age'],['przedszkole','3 to 6'],['szkoła podstawowa','7 to 15'],['liceum (4 years)','15 to 19'],['technikum (5 years)','15 to 20'],['studia','from 19']],
w:`przedszkole|nursery school
liceum|academic secondary school
technikum|technical secondary school
uniwersytet|university
klasa|class; classroom
przedmiot|school subject; object
matematyka|mathematics
historia|history; story
biologia|biology
geografia|geography
chemia|chemistry
fizyka|physics
wychowanie fizyczne|physical education
ocena|mark, grade
świadectwo|school report, certificate
matura|school-leaving exam
dyplom|diploma
plan lekcji|timetable
semestr|semester
wykład|lecture
profesor|professor; secondary teacher
dyrektor|head teacher; director
zdawać egzamin|to take an exam
oblać egzamin|to fail an exam (informal)
powtarzać materiał|to revise
notować|to take notes
zapisać się na kurs|to sign up for a course
opuścić lekcję|to miss a lesson
wykształcenie|education (level)
wiedza|knowledge
umiejętność|skill
zdolny|gifted
trudność|difficulty
postęp|progress|Robię postępy.|I’m making progress.
nauka|learning; science
poziom|level
początkujący|beginner
zaawansowany|advanced`,
d:`c|Moja córka chodzi ___ przedszkola.|do;na;w|Chodzić do plus genitive.||My daughter goes to nursery school.
c|Zapisałam się ___ kurs.|na;do;w|Zapisać się na plus accusative.||I signed up for a course.
c|Wczoraj ___ egzamin. Jestem bardzo szczęśliwa!|zdałam;zdawałam;zdaję|Passing is perfective: zdać.||I passed the exam yesterday. I’m very happy!
c|On studiuje ___.|historię;historii;historią|Studiować takes the accusative.||He studies history at university.
c|On uczy się ___.|historii;historię;historią|Uczyć się takes the genitive.||He’s learning history.
c|Byłem na ___.|wykładzie;wykład;wykładu|Na plus locative.||I was at a lecture.
t|Ona jest dobra z ___. (matematyka)|matematyki|Good at a subject: z plus genitive.|matematyka;matematykę;matematyką|She’s good at maths.
t|Dostałem dobrą ___. (ocena)|ocenę|Dostać takes the accusative.|ocena;oceną;ocenie|I got a good mark.
t|A woman says: ___ (skończyć) studia w 2019 roku.|skończyłam|Perfective: finished.|skończyłem;kończę;skończyć|I finished university in 2019.
t|Robię duże ___. (postęp, plural)|postępy|Fixed phrase: robić postępy.|postęp;postępów;postępami|I’m making good progress.
o|I signed up for a Polish course. (a woman)|Zapisałam się na kurs polskiego|Zapisać się na plus accusative.
o|Which subject did you like most? (to a man)|Jaki przedmiot lubiłeś najbardziej / Jaki przedmiot najbardziej lubiłeś|Najbardziej means most.`},

{id:'a2-16',lv:'A2',sk:'Cases',t:'Cooking and eating out',goal:'Order, complain politely and explain a recipe.',
rule:['Dishes “with something”: <b>z</b> + instrumental: zupa z makaronem. Dishes “made of”: <b>z</b> + genitive: sok z pomarańczy.','Recipes use the infinitive or a command: <b>pokroić</b> or <b>pokrój</b> cebulę.','“Some” of a mass is the genitive with a perfective verb: <b>Dodaj soli</b> (some salt). <b>Dodaj sól</b> is the salt.'],
tab:[['With (instrumental)','Made of (genitive)'],['kawa z mlekiem','sok z jabłek'],['bułka z serem','zupa z dyni'],['naleśniki z dżemem','sałatka z pomidorów']],
w:`menu|menu
danie|dish
przystawka|starter
deser|dessert
napój|drink
kelner / kelnerka|waiter / waitress
zamówić|to order
zarezerwować|to book
stolik|table (in a restaurant)
napiwek|tip
przepis|recipe
składnik|ingredient
cebula|onion
czosnek|garlic
marchewka|carrot
papryka|pepper
kapusta|cabbage
grzyby|mushrooms
truskawka|strawberry
pomarańcza|orange
cytryna|lemon
mąka|flour
olej|oil
pieprz|pepper (spice)
makaron|pasta
kasza|groats
wołowina|beef
wieprzowina|pork
wegetariański|vegetarian
ostry|spicy; sharp
słodki|sweet
kwaśny|sour
słony|salty
świeży|fresh
kroić|to cut, to slice
mieszać|to mix, to stir
smażyć|to fry
piec|to bake
dodać|to add
garnek|pot
patelnia|frying pan
talerz|plate
widelec|fork
nóż|knife
łyżka|spoon
szklanka|glass
kubek|mug`,
d:`c|Poproszę herbatę z ___.|cytryną;cytryny;cytrynę|With something: instrumental.||Tea with lemon, please.
c|Sok z ___.|pomarańczy;pomarańczą;pomarańcza|Made of: genitive.||Orange juice.
c|Chciałbym ___ stolik na dwie osoby.|zarezerwować;zamówić się;kupić|Book a table: zarezerwować stolik.||I’d like to book a table for two.
c|Ta zupa jest za ___.|słona;słono;sól|Zupa is feminine and needs an adjective.||This soup is too salty.
c|___ cebulę i dodaj do zupy.|Pokrój;Pokroi;Pokroisz|A command in a recipe.||Chop the onion and add it to the soup.
c|Kroję chleb ___.|nożem;nóż;z nożem|A tool takes the instrumental with no z.||I cut bread with a knife.
t|Naleśniki z ___. (dżem)|dżemem|With: instrumental.|dżem;dżemu;dżemie|Pancakes with jam.
t|Poproszę ___ wody. (szklanka)|szklankę|Poproszę takes the accusative.|szklanka;szklanką;szklance|A glass of water, please.
t|Nie jem ___. (mięso)|mięsa|Negated object: genitive.|mięso;mięsem;mięsu|I don’t eat meat.
t|Dodaj trochę ___. (sól)|soli|Trochę takes the genitive.|sól;solą;sole|Add a little salt.
o|Excuse me, there is a mistake on the bill.|Przepraszam na rachunku jest błąd / Przepraszam jest błąd na rachunku|Na rachunku is locative.
o|I would like to book a table for Friday. (a woman)|Chciałabym zarezerwować stolik na piątek|For a day: na plus accusative.`},

{id:'a2-17',lv:'A2',sk:'Travel verbs, advice and requests',t:'Post, bank and services',goal:'Get things done at the bank, post office and hairdresser.',
rule:['“For how long” ahead uses <b>na</b>: na tydzień. “Within” uses <b>w</b> or <b>w ciągu</b>: w ciągu tygodnia.','<b>Dać coś do</b> + noun: oddać buty do naprawy.','Verbs of asking: <b>prosić o</b> + accusative: proszę o potwierdzenie.'],
tab:[['You need','You say'],['to send a parcel','Chciałabym wysłać paczkę.'],['to pay money in','Chcę wpłacić pieniądze.'],['to take money out','Chcę wypłacić pieniądze.'],['an appointment','Chciałbym umówić się na środę.'],['to collect something','Przyszłam odebrać paczkę.']],
w:`usługa|service
paczka|parcel
list polecony|registered letter
przesyłka|item sent by post
okienko|counter window
wysłać paczkę|to send a parcel
odebrać|to collect, to pick up
dostawa|delivery
kurier|courier
karta płatnicza|payment card
przelew|bank transfer
wpłacić|to pay in
wypłacić|to withdraw
kredyt|loan, credit
odsetki|interest (money)
opłata|fee
rachunek za prąd|electricity bill
pralnia|laundry, dry cleaner’s
szewc|shoe repairer
krawiec / krawcowa|tailor
mechanik|mechanic
hydraulik|plumber
elektryk|electrician
salon fryzjerski|hair salon
strzyc włosy|to cut hair
obciąć włosy|to have a haircut
farbować|to dye
naprawa|repair
gwarancja|guarantee
godziny otwarcia|opening hours
czynne|open (of an office)
nieczynne|closed, out of order
awaria|breakdown, failure
numerek|queue ticket
dowód osobisty|identity card
paszport|passport
potwierdzenie|confirmation
kserokopia|photocopy`,
d:`c|Chciałabym ___ paczkę do Indii.|wysłać;odebrać;wypłacić|To send: wysłać.||I’d like to send a parcel to India.
c|Muszę ___ pieniądze z bankomatu.|wypłacić;wpłacić;zapłacić|Out of the machine: wypłacić.||I have to take money out of the cash machine.
c|Proszę ___ dowód osobisty.|pokazać;pokaże;pokazuje|Proszę plus infinitive.||Please show me your identity card.
c|Umówiłam się do fryzjera ___ czwartek.|na;w ciągu;za|Book for a day: na.||I’ve made a hairdresser’s appointment for Thursday.
c|Paczka przyjdzie ___ tygodnia.|w ciągu;na;od|Within a week: w ciągu plus genitive.||The parcel will come within a week.
c|Poczta jest dziś ___. Wracam jutro.|nieczynna;czynna;otwarta|Nieczynny is closed.||The post office is closed today. I’ll come back tomorrow.
t|Proszę o ___. (potwierdzenie)|potwierdzenie|Prosić o plus accusative; neuter does not change.|potwierdzenia;potwierdzeniem;potwierdzeniu|I’d like a confirmation, please.
t|Idę do ___. (fryzjer)|fryzjera|Going to a person: do plus genitive.|fryzjer;fryzjerem;fryzjerowi|I’m going to the hairdresser.
t|Zapłaciłem ___ prąd. (for)|za|Płacić za plus accusative.|o;do;z|I paid for the electricity.
t|Byłam u ___. (dentysta)|dentysty|At a person’s place: u plus genitive.|dentysta;dentystę;dentystą|I was at the dentist.
o|Where can I collect the parcel?|Gdzie mogę odebrać paczkę|Odebrać is to collect.
o|I would like to open a bank account. (a man)|Chciałbym otworzyć konto w banku / Chciałbym w banku otworzyć konto|Otworzyć konto is the fixed phrase.`},

{id:'a2-18',lv:'A2',sk:'Cases',t:'City, country and sights',goal:'Describe where you live and what is worth seeing.',
rule:['Plural endings: locative <b>-ach</b> (w górach), instrumental <b>-ami</b> (z parkami), dative <b>-om</b> (dzieciom).','Plural adjectives in the same cases end in <b>-ych</b> and <b>-ymi</b>: w dużych miastach, z dużymi miastami.','<b>Warto</b> + infinitive means “it’s worth…”: Warto zobaczyć Wawel.'],
tab:[['Case','miasta','góry','ludzie'],['Genitive','dużych miast','wysokich gór','miłych ludzi'],['Dative','dużym miastom','wysokim górom','miłym ludziom'],['Instrumental','dużymi miastami','wysokimi górami','miłymi ludźmi'],['Locative','dużych miastach','wysokich górach','miłych ludziach']],
w:`okolica|area, neighbourhood
dzielnica|district
przedmieście|suburb
osiedle|housing estate
budynek|building
wieża|tower
pałac|palace
ratusz|town hall
stare miasto|old town
zabytek|historic monument
atrakcja|attraction
przewodnik|guide; guidebook
wycieczka|trip, excursion
turysta|tourist
pamiątka|souvenir
widok|view
położony|situated
nowoczesny|modern
zabytkowy|historic
słynny|famous
piękny|beautiful
głośny|loud, noisy
czysty|clean
brudny|dirty
bezpieczny|safe
niebezpieczny|dangerous
zatłoczony|crowded
korek|traffic jam; cork
ruch|traffic; movement
parking|car park
chodnik|pavement
fontanna|fountain
ławka|bench
północ|north; midnight
południe|south; midday
wschód|east; sunrise
zachód|west; sunset
warto|it’s worth
województwo|province
kilometr|kilometre`,
d:`c|Lubię chodzić po ___.|górach;góry;górami|Po (around) takes the locative.||I like walking in the mountains.
c|W dużych ___ jest głośno.|miastach;miasta;miastami|Locative plural: -ach.||It’s noisy in big cities.
c|Rozmawiam z miłymi ___.|ludźmi;ludziami;ludzi|Ludzie has the irregular instrumental ludźmi.||I’m talking to nice people.
c|___ zobaczyć Wawel.|Warto;Wartość;Warty|Warto plus infinitive.||Wawel is worth seeing.
c|Kraków leży na ___ Polski.|południu;południe;południa|Na plus locative.||Krakow is in the south of Poland.
c|To miasto jest ___ niż Kraków.|spokojniejsze;spokojniejszy;spokojniej|Miasto is neuter.||This city is quieter than Krakow.
t|Mieszkam w ___ dzielnicy. (spokojna)|spokojnej|Feminine locative adjective: -ej.|spokojna;spokojną;spokojne|I live in a quiet neighbourhood.
t|Zwiedzaliśmy ___ zabytki. (stare)|stare|Plural things do not change in the accusative.|starych;starymi;stary|We visited old monuments.
t|Pomagam ___. (turyści)|turystom|Dative plural: -om.|turyści;turystów;turystami|I help tourists.
t|Miasto leży nad ___. (rzeka)|rzeką|Nad (location) takes the instrumental.|rzeka;rzekę;rzece|The city is on a river.
o|There are many old churches in Krakow.|W Krakowie jest wiele starych kościołów|Wiele takes the genitive plural and a singular verb.
o|It is worth going to the mountains in winter.|Warto pojechać w góry zimą / Zimą warto pojechać w góry / Warto zimą pojechać w góry|Direction: w góry.`},

{id:'a2-19',lv:'A2',sk:'Verb endings',t:'Hygiene, exercise and habits',goal:'Talk about daily care, healthy habits and routines.',
rule:['Many daily verbs take <b>się</b>: myć się, czesać się, golić się. With an object the się goes away: <b>myję ręce</b>.','<b>Się</b> usually stands near the start of the sentence, never first: Codziennie <b>się</b> myję.','To give up something: <b>rzucić palenie</b>. To start something: <b>zacząć ćwiczyć</b>.'],
tab:[['With się','With an object'],['myję się','myję zęby'],['ubieram się','ubieram dziecko'],['budzę się','budzę syna'],['czeszę się','czeszę włosy']],
w:`mydło|soap
szampon|shampoo
pasta do zębów|toothpaste
szczoteczka do zębów|toothbrush
grzebień|comb
krem|cream
perfumy|perfume
chusteczka|tissue
papier toaletowy|toilet paper
budzić się|to wake up
obudzić się|to wake up (completed)
kąpać się|to take a bath
brać prysznic|to take a shower
czesać się|to comb one’s hair
golić się|to shave
malować się|to put on make-up
kłaść się spać|to go to bed
zasnąć|to fall asleep
wyspać się|to get enough sleep
ćwiczyć|to exercise; to practise
ruszać się|to move, to be active
odżywiać się|to eat (have a diet)
schudnąć|to lose weight
przytyć|to put on weight
dieta|diet
zdrowy styl życia|healthy lifestyle
palić papierosy|to smoke cigarettes
rzucić palenie|to quit smoking
nawyk|habit
regularnie|regularly
codzienny|daily
zmęczenie|tiredness
stres|stress
relaks|relaxation
joga|yoga
masaż|massage
waga|weight; scales
higiena|hygiene`,
d:`c|Rano ___ prysznic.|biorę;myję;kąpię|Fixed phrase: brać prysznic.||I take a shower in the morning.
c|Codziennie ___ zęby.|myję;myję się;mycie|With an object there is no się.||I brush my teeth every day.
c|O której zwykle ___ spać?|kładziesz się;leżysz;kładziesz|Kłaść się spać is to go to bed.||What time do you usually go to bed?
c|Mój ojciec ___ palenie.|rzucił;przestał;skończył się|Rzucić palenie is to quit smoking.||My father has quit smoking.
c|Które słowo oznacza “habit”?|nawyk;waga;krem|Nawyk is a habit.||habit
t|Ja ___ (budzić się) o szóstej. Type: … się|budzę się|Budzić się: budzę się, budzisz się.|budzi się;budzisz się;budzą się|I wake up at six.
t|On ___ (golić się) codziennie. Type: … się|goli się|Golić follows robić.|golę się;golisz się;golą się|He shaves every day.
t|Oni ___ (ćwiczyć) trzy razy w tygodniu.|ćwiczą|Ćwiczyć: ćwiczę, ćwiczysz, ćwiczą.|ćwiczę;ćwiczy;ćwiczymy|They exercise three times a week.
t|Myję włosy ___. (szampon)|szamponem|A means takes the instrumental.|szampon;szamponu;szamponie|I wash my hair with shampoo.
t|A man says: Wczoraj późno ___ (zasnąć).|zasnąłem|-nąć verbs: zasnąłem, but zasnęłam.|zasnęłam;zasypiam;zasnąć|I fell asleep late yesterday.
o|I try to eat healthily and exercise regularly.|Staram się zdrowo odżywiać i regularnie ćwiczyć / Staram się zdrowo odżywiać i ćwiczyć regularnie|One się serves both verbs.
o|You should get more sleep. (to a woman, informal)|Powinnaś więcej spać / Powinnaś spać więcej|Powinnaś is the ty form for a woman.`},

{id:'a2-20',lv:'A2',sk:'Travel verbs, advice and requests',t:'Inviting, agreeing, refusing',goal:'Make a suggestion and answer one politely.',
rule:['Suggest with <b>Może…?</b>, <b>Co powiesz na…?</b> + accusative, or <b>-my</b>: Chodźmy!','Say no softly: <b>Chętnie, ale… Niestety nie mogę, bo… Może innym razem.</b>','Permission: <b>Czy mogę…? Czy można…?</b> Prohibition: <b>Nie wolno</b> + infinitive.'],
tab:[['Suggest','Accept','Refuse'],['Może pójdziemy na kawę?','Chętnie!','Niestety nie mogę.'],['Co powiesz na film?','Świetny pomysł!','Nie mam ochoty.'],['Spotkajmy się o piątej.','Pasuje mi.','Może innym razem.'],['Wpadnij do mnie!','Z przyjemnością.','Jestem już umówiona.']],
w:`propozycja|suggestion, proposal
pomysł|idea
Świetny pomysł!|Great idea!
Co powiesz na…?|How about…?
Z przyjemnością.|With pleasure.
Może innym razem.|Maybe another time.
Pasuje mi.|It suits me.
Jestem już umówiona.|I already have plans. (woman)
Nie mam ochoty.|I don’t feel like it.
Zgoda!|Agreed!
Oczywiście!|Of course!
Nie ma sprawy.|No problem.
Nic nie szkodzi.|No harm done. Never mind.
Nie ma za co.|You’re welcome.
Bardzo mi miło.|I’m very pleased.
Nie wolno|You must not…|Tu nie wolno palić.|You’re not allowed to smoke here.
pozwolić|to allow
zabronić|to forbid
odmówić|to refuse
zgodzić się|to agree (completed)
odwołać|to cancel
przełożyć|to postpone
spóźnić się|to be late
wpaść|to drop in
odwiedzić|to visit (a person)
przynieść|to bring
zostać|to stay; to become
pożegnać się|to say goodbye
przedstawić się|to introduce oneself
rozmowa|conversation
zajęty|busy; occupied
wolny|free; slow
punktualny|punctual
spotkajmy się|let’s meet
chodźmy|let’s go
Jak ci minął dzień?|How was your day?
Daj mi znać.|Let me know.`,
d:`c|Co powiesz ___ pizzę?|na;o;za|Co powiesz na plus accusative.||How about pizza?
c|“Może innym razem” is…|a polite no;a yes;a greeting|It means maybe another time.
c|Tu ___ parkować. (forbidden)|nie wolno;nie mogę;nie umie|Prohibition: nie wolno.||You can’t park here.
c|Someone thanks you. You say…|Nie ma za co.;Nawzajem.;Na zdrowie.|You’re welcome.||You’re welcome.
c|Someone apologises. You say…|Nic nie szkodzi.;Gratuluję.;Chętnie.|Never mind.||No harm done.
c|Muszę ___ wizytę na przyszły tydzień.|przełożyć;odwiedzić;spóźnić|To postpone: przełożyć na.||I have to move my appointment to next week.
t|Let’s go to the cinema! ___ do kina!|chodźmy|Command form for us: -my.|idziemy;chodźcie;chodzimy|Let’s go to the cinema!
t|Let’s meet at six. ___ się o szóstej.|spotkajmy|Spotkać się, spotkajmy się.|spotykamy;spotkajcie;spotkaliśmy|Let’s meet at six.
t|A woman says: Przepraszam, ___ się. (spóźnić)|spóźniłam|Perfective past.|spóźniłem;spóźnić;spóźniać|I’m sorry, I’m late.
t|Zapraszam cię na ___. (kolacja)|kolację|Zapraszać na plus accusative.|kolacja;kolacji;kolacją|I’m inviting you to dinner.
o|Unfortunately I can’t, because I am working late.|Niestety nie mogę bo pracuję do późna / Niestety nie mogę bo do późna pracuję|Bo gives a quick reason.
o|What time does it suit you?|O której ci pasuje / O której pasuje ci|Pasować takes the dative.`},

{id:'a2-21',lv:'A2',sk:'Gender and adjectives',t:'Appearance and character',goal:'Describe what someone looks like and is like.',
rule:['Features take <b>mieć</b> + accusative (ma niebieskie oczy) or <b>z</b> + instrumental (kobieta z długimi włosami).','Clothes someone has on: <b>w</b> + locative: mężczyzna w czarnym płaszczu.','<b>Jaki on jest?</b> asks about character. <b>Jak on wygląda?</b> asks about looks.'],
tab:[['Question','Answer'],['Jak ona wygląda?','Jest wysoka i ma krótkie włosy.'],['Jaka ona jest?','Jest miła i cierpliwa.'],['Która to?','To ta kobieta w zielonej sukience.']],
w:`wygląd|appearance
charakter|character
wzrost|height
sylwetka|figure
średniego wzrostu|of medium height
blondyn / blondynka|fair-haired man / woman
brunet / brunetka|dark-haired man / woman
rudy|red-haired
łysy|bald
siwy|grey-haired
kręcone włosy|curly hair
proste włosy|straight hair
broda|beard; chin
wąsy|moustache
przystojny|handsome
atrakcyjny|attractive
elegancki|elegant
modny|fashionable
moda|fashion
uprzejmy|polite
niegrzeczny|rude; naughty
uczciwy|honest
szczery|sincere, frank
odważny|brave
spokojny człowiek|a calm person
nerwowy|nervous, irritable
zabawny|funny
poważny|serious
mądry|wise, clever
inteligentny|intelligent
głupi|stupid
ambitny|ambitious
towarzyski|sociable
samotny|lonely, single
zazdrosny|jealous
hojny|generous
skąpy|stingy
zaleta|good quality, advantage
wada|fault, disadvantage
cecha|feature, trait`,
d:`c|___ ona wygląda?|Jak;Jaka;Która|Looks: jak wygląda.||What does she look like?
c|___ on jest? Miły i spokojny.|Jaki;Jak;Kto|Character: jaki jest.||What is he like? Nice and calm.
c|To ten mężczyzna ___ czarnym płaszczu.|w;z;na|Wearing: w plus locative.||It’s the man in the black coat.
c|Kobieta z długimi ___.|włosami;włosy;włosach|Z plus instrumental plural.||A woman with long hair.
c|Które słowo to wada?|skąpy;hojny;uczciwy|Skąpy (stingy) is a fault.||stingy
c|On jest ___ wzrostu.|średniego;średni;średnim|Fixed genitive phrase.||He’s of average height.
t|Ona ma ___ oczy. (zielone)|zielone|Plural things do not change.|zielona;zielonych;zielony|She has green eyes.
t|To ta dziewczyna w ___ sukience. (czerwona)|czerwonej|Feminine locative adjective: -ej.|czerwona;czerwoną;czerwone|It’s the girl in the red dress.
t|Mój szef jest ___. (serious)|poważny|Masculine adjective.|poważna;poważnie;wesoły|My boss is serious.
t|Największą ___ (zaleta) Tomka jest cierpliwość.|zaletą|Predicate after jest: instrumental.|zaleta;zaletę;zalety|Tomek’s greatest strength is patience.
o|She is tall and has short dark hair.|Jest wysoka i ma krótkie ciemne włosy|Mieć plus accusative for features.
o|My brother is similar to our father.|Mój brat jest podobny do naszego ojca / Mój brat jest do naszego ojca podobny|Podobny do plus genitive.`},

{id:'a2-22',lv:'A2',sk:'Aspect and future',t:'Nature, animals and forecasts',goal:'Understand a forecast and talk about animals and nature.',
rule:['Forecasts use the future: <b>będzie padać, będzie słonecznie, temperatura spadnie</b>.','Compare with <b>coraz</b> + comparative: coraz cieplej (warmer and warmer).','Animals take the accusative in <b>-a</b>: mam kota, widzę ptaka.'],
tab:[['Today','Tomorrow'],['pada','będzie padać'],['jest ciepło','będzie ciepło'],['wieje wiatr','będzie wiał wiatr'],['temperatura rośnie','temperatura wzrośnie']],
w:`prognoza pogody|weather forecast
opady|rain or snowfall
mróz|frost
upał|heatwave
wilgotny|damp
suchy|dry
mokry|wet
ślisko|slippery
grad|hail
tęcza|rainbow
błyskawica|lightning
rosnąć|to grow; to rise
spadać|to fall
przyroda|nature
roślina|plant
liść|leaf
róża|rose
wyspa|island
plaża|beach
fala|wave
piasek|sand
kamień|stone
szczyt|peak
dolina|valley
ognisko|bonfire
namiot|tent
zwierzę domowe|pet
królik|rabbit
mysz|mouse
niedźwiedź|bear
wilk|wolf
lis|fox
świnia|pig
owca|sheep
kura|hen
pająk|spider
komar|mosquito
karmić|to feed
opiekować się|to look after
schronisko|shelter; mountain hut
coraz cieplej|warmer and warmer
zachód słońca|sunset`,
d:`c|Jutro ___ padać śnieg.|będzie;będę;jest|Śnieg is it: będzie.||It will snow tomorrow.
c|Jest coraz ___.|cieplej;ciepło;ciepły|Coraz plus comparative.||It’s getting warmer and warmer.
c|Nasi sąsiedzi mają ___.|kota;kot;kotem|Animals take -a in the accusative.||Our neighbours have a cat.
c|Opiekuję się ___.|psem;psa;pies|Opiekować się takes the instrumental.||I look after a dog.
c|Zimą na drogach jest ___.|ślisko;śliski;śliska|A general state takes the adverb.||The roads are slippery in winter.
t|W nocy temperatura ___ (spaść) do zera.|spadnie|Perfective present form means future.|spadną;spadł;spaść|The temperature will drop to zero at night.
t|Karmię ___. (ptaki)|ptaki|Plural animals do not change here.|ptaków;ptak;ptakami|I feed the birds.
t|Boję się ___. (pająki)|pająków|Bać się takes the genitive.|pająki;pająkami;pająkom|I’m afraid of spiders.
t|Spaliśmy w ___. (namiot)|namiocie|T softens to ci: namiocie.|namiot;namiotu;namiotem|We slept in a tent.
t|Leżymy na ___. (plaża)|plaży|After ż the locative is -y.|plaża;plażę;plażą|We’re lying on the beach.
o|It will be sunny tomorrow, but cold.|Jutro będzie słonecznie ale zimno|Adverbs with będzie.
o|In the evening we will make a bonfire.|Wieczorem zrobimy ognisko / Zrobimy wieczorem ognisko / Zrobimy ognisko wieczorem|One completed plan: perfective.`}
);
