/* Grammar lectures. id, g (group), t (title), s (summary), u (topics to practise), x (text). In x, one line is one block:
   # heading    > Polish|English (an example)    |cell|cell (table rows, the first is the header; "pl:" marks a Polish column)    ! tip    anything else is a paragraph
   *word* is Polish, shown in bold. */
window.LECTURES = [
{id:'g-gender',g:'Nouns',t:'Gender of nouns',s:'Why it is ten stół but ta lampa, and how to see a word’s gender from its ending.',u:['a1-4','a1-14'],x:`Every Polish noun is masculine, feminine or neuter. Gender is about the word, not about the thing: a table is “he”, a lamp is “she” and a window is “it”.
You need the gender because other words change to match it: *ten*, *mój*, *dobry*, and even the past tense.
# Look at the last letter
|Gender|Usual ending|pl:With “this”|pl:With “good”
|masculine|a consonant|ten dom|dobry dom
|feminine|-a|ta kawa|dobra kawa
|neuter|-o, -e, -ę, -um|to okno|dobre okno
> To jest nowy telefon.|This is a new phone.
> To jest nowa praca.|This is a new job.
> To jest nowe biuro.|This is a new office.
! Learn a new noun together with *ten*, *ta* or *to*: ten sklep, ta umowa, to mieszkanie. Then you never have to guess.
# Feminine words without -a
Some feminine words end in a consonant. Words in *-ość* are always feminine. Learn the others one by one.
|pl:Word|Meaning|pl:With “this”
|noc|night|ta noc
|rzecz|thing|ta rzecz
|wiadomość|message, news|ta wiadomość
|sól|salt|ta sól
|odpowiedź|answer|ta odpowiedź
Also, *pani* is feminine although it ends in -i.
# Men’s words with -a
A word for a man is masculine even when it ends in *-a*: *kolega* (male friend), *mężczyzna* (man), *kierowca* (driver), *dentysta* (dentist), *turysta* (tourist).
> To jest mój dobry kolega.|This is my good friend.
> Ten kierowca jest miły.|This driver is nice.
# Three kinds of masculine
Masculine words split into people, animals and things. The difference matters later, in the accusative and in the plural.
|Kind|pl:This is…|pl:I can see…
|person|To jest student.|Widzę studenta.
|animal|To jest kot.|Widzę kota.
|thing|To jest dom.|Widzę dom.
# Jobs for women and men
Many jobs have two forms. The one for a woman often adds *-ka*: *nauczyciel* and *nauczycielka*, *lekarz* and *lekarka*, *student* and *studentka*.
> Moja sąsiadka jest lekarką.|My neighbour is a doctor.`},
{id:'g-plural',g:'Nouns',t:'Plural of nouns',s:'One stół, two stoły: endings for things, and the special plural for groups with a man.',u:['a1-23','a1-4','a1-17'],x:`Polish has two kinds of plural. One is for groups of people with at least one man. The other is for everything else: women, children, animals and things.
|Group|pl:These|pl:Good|pl:Example
|with a man|ci|dobrzy|ci dobrzy studenci
|all others|te|dobre|te dobre książki
# Things, animals and women
|The word ends in|Plural|pl:One|pl:Two or more
|a hard consonant, or -a after one|-y|sklep, kobieta|sklepy, kobiety
|-k, -g, -ka, -ga|-i|bank, książka|banki, książki
|a soft sound, or c, cz, sz, rz, ż, l, j|-e|klucz, ulica, hotel|klucze, ulice, hotele
|-o, -e, -um (neuter)|-a|okno, mieszkanie, muzeum|okna, mieszkania, muzea
> Te sklepy są zamknięte.|These shops are closed.
> Moje klucze są w torbie.|My keys are in my bag.
> W biurze są duże okna.|There are big windows in the office.
# Groups with a man
Here the last consonant often changes, and the ending is *-i*, *-y*, *-e* or *-owie*.
|Change|pl:One|pl:More
|t to ci|student|studenci
|k to cy|Polak|Polacy
|g to dzy|kolega|koledzy
|r to rzy|aktor|aktorzy
|-arz, -el add e|lekarz, nauczyciel|lekarze, nauczyciele
|-owie, for family and titles|syn, pan|synowie, panowie
> Moi koledzy są z Hiszpanii.|My friends are from Spain.
> Nasi sąsiedzi są bardzo mili.|Our neighbours are very nice.
! *Ania i Kasia* are *one*. *Ania, Kasia i Tomek* are *oni*. One man is enough to change the whole group.
# Plurals to learn by heart
|pl:One|pl:More|Meaning
|człowiek|ludzie|person, people
|dziecko|dzieci|child, children
|brat|bracia|brother, brothers
|ręka|ręce|hand, hands
|oko|oczy|eye, eyes
|rok|lata|year, years
# Words that are always plural
*Drzwi* (door), *spodnie* (trousers), *okulary* (glasses) and *nożyczki* (scissors) have only a plural form, so the verb is plural too.
> Drzwi są otwarte.|The door is open.`},
{id:'g-cases',g:'Cases',t:'What the seven cases are',s:'The big picture: why endings change, and what question each case answers.',u:['a1-5','a1-6','a1-7'],x:`In English, word order shows who does what: “Anna sees Tomek” is not “Tomek sees Anna”. In Polish, the ending shows it. These endings are called cases.
> Anna widzi Tomka.|Anna sees Tomek.
> Tomka widzi Anna.|Anna sees Tomek. (The order changed, but the meaning didn’t.)
In the second sentence Tomek comes first, but the *-a* in *Tomka* shows that he is the one who is seen.
# One job for each case
|Case|It answers|Main job|pl:Example
|nominative|who? what?|the subject|Kawa jest gorąca.
|genitive|whose? of what?|of, not having, from|Nie mam kawy.
|dative|to whom?|the receiver|Pomagam mamie.
|accusative|whom? what?|the object|Piję kawę.
|instrumental|with whom? with what?|with, by, being something|Piję kawę z mlekiem.
|locative|where? about what?|place, topic|Mówimy o kawie.
|vocative|(none)|calling someone|Mamo!
# The same words in every case
|Case|pl:student|pl:house|pl:coffee|pl:window
|nominative|student|dom|kawa|okno
|genitive|studenta|domu|kawy|okna
|dative|studentowi|domowi|kawie|oknu
|accusative|studenta|dom|kawę|okno
|instrumental|studentem|domem|kawą|oknem
|locative|studencie|domu|kawie|oknie
Don’t learn this table by heart. Use it to see the pattern, and come back when you need to check a form.
# How to choose a case
Ask two questions, in this order.
1. Is there a preposition, such as *do*, *z*, *w* or *na*? Then the preposition decides.
2. If not, which verb is it? The verb decides: *mam* takes the accusative, *pomagam* takes the dative.
> Idę do sklepu.|I’m going to the shop. (do takes the genitive)
> Lubię ten sklep.|I like this shop. (lubić takes the accusative)
> Jestem w sklepie.|I’m in the shop. (w takes the locative)
! Learn cases as short phrases, not as endings: *do pracy*, *w pracy*, *z kolegą*, *bez cukru*. Your ear then finds the right ending.
# The best order to learn them
Start with the accusative and the genitive, because you need them every day. Then learn the locative and the instrumental, and after them the dative and the vocative.`},
{id:'g-nom',g:'Cases',t:'Nominative and vocative',s:'The dictionary form, and how to call people: Mamo! Panie doktorze!',u:['a1-4','a2-13'],x:`# Nominative: the form in the dictionary
The nominative answers *kto? co?* (who? what?). Use it for the subject, the person or thing that does something.
> Mój brat pracuje w banku.|My brother works in a bank.
> Autobus jest spóźniony.|The bus is late.
Use it also after *to jest* and *to są*.
> To jest moja siostra.|This is my sister.
> To są ważne dokumenty.|These are important documents.
! After *to jest* use the nominative: To jest lekarz. After *jestem*, *jesteś*, *jest* with a job, use the instrumental: On jest lekarzem.
# Vocative: calling someone
You use the vocative to call or greet a person, and at the start of an email or a card.
|Kind of name|Ending|pl:Name|pl:Calling
|women, hard ending|-o|mama, Anna|Mamo!, Anno!
|women, soft or short names|-u|Ania, Kasia|Aniu!, Kasiu!
|men, hard ending|-e, with a change|Adam, profesor|Adamie!, profesorze!
|men, k or a soft ending|-u|Tomek, Mateusz|Tomku!, Mateuszu!
> Cześć, Aniu! Co słychać?|Hi, Ania! How are things?
> Dzień dobry, panie doktorze.|Good morning, doctor. (to a man)
> Dzień dobry, pani doktor.|Good morning, doctor. (to a woman)
> Droga Kasiu, dziękuję za list.|Dear Kasia, thank you for your letter.
Friends often say just the name: *Tomek! Kasia!* That’s normal in speech. With *panie* and in letters, use the vocative.`},
{id:'g-acc',g:'Cases',t:'Accusative: the object',s:'Mam brata, piję kawę: what you have, see, buy, like and want.',u:['a1-5','a1-15','a1-19'],x:`The accusative answers *kogo? co?* (whom? what?). It marks the person or thing that the action is about.
> Czytam książkę.|I’m reading a book.
> Znam twojego brata.|I know your brother.
# The endings
|Gender|Change|pl:Subject|pl:Object
|feminine|-a to -ę|dobra kawa|dobrą kawę
|masculine person|add -a|dobry lekarz|dobrego lekarza
|masculine animal|add -a|duży pies|dużego psa
|masculine thing|no change|dobry chleb|dobry chleb
|neuter|no change|zimne piwo|zimne piwo
So you really learn two changes: feminine words, and masculine people and animals. Everything else stays the same.
! For a feminine word, the noun gets *-ę* and the adjective gets *-ą*: *Mam nową pracę.* And *ta* becomes *tę*: *Znam tę ulicę.*
Feminine words that end in a consonant don’t change: *Mam jedną noc*, *Lubię tę rzecz*.
# After these verbs
Mieć, lubić, znać, widzieć, czytać, kupować, jeść, pić, robić, brać, oglądać, zamawiać, and *poproszę* when you order.
> Poproszę zupę i wodę.|Soup and water, please.
> Oglądamy nowy serial.|We’re watching a new series.
> Muszę kupić bilet.|I have to buy a ticket.
# After these prepositions
|pl:Preposition|Meaning|pl:Example
|na|for; to an event|Czekam na autobus.
|przez|through; for a time|Idę przez park.
|za|for; in some time|Dziękuję za pomoc.
|w|on a day; playing games|Gram w tenisa.
|o|asking for|Proszę o rachunek.
|po|to fetch|Idę po chleb.
> W środę mam lekcję.|I have a lesson on Wednesday.
> Za godzinę mam spotkanie.|I have a meeting in an hour.
# Watch out: “not” changes the case
In a negative sentence, the accusative becomes the genitive.
> Mam czas.|I have time.
> Nie mam czasu.|I don’t have time.
# Everyday things with -a
In speech, some masculine things take *-a* as if they were alive: *jem banana*, *gram w tenisa*, *wysłałem SMS-a*. Copy these when you hear them.`},
{id:'g-gen',g:'Cases',t:'Genitive: of, not, from',s:'Nie mam czasu, kilo sera, do pracy: the case you will use most.',u:['a1-6','a2-5','a1-16'],x:`The genitive answers *kogo? czego?* (of whom? of what?). It has many uses, but each one is easy to spot.
# The endings
|Gender|Ending|pl:Basic form|pl:Genitive
|feminine|-y|dobra kawa|dobrej kawy
|feminine after k, g or a soft sound|-i|polska książka|polskiej książki
|masculine person or animal|-a|młody lekarz|młodego lekarza
|masculine thing|-u or -a|nowy telefon|nowego telefonu
|neuter|-a|małe mieszkanie|małego mieszkania
For masculine things, *-u* is more common: *domu, parku, cukru, sklepu*. But *-a* is used for most towns and months, and for some everyday things: *Krakowa, stycznia, chleba, sera, noża*.
! Some words lose a vowel or change ó to o: *pies* and *psa*, *ojciec* and *ojca*, *stół* and *stołu*, *pokój* and *pokoju*.
# Use 1: not having, not being there
> Nie mam samochodu.|I don’t have a car.
> Nie ma mleka.|There’s no milk.
> Nie lubię zimnej kawy.|I don’t like cold coffee.
Only verbs that take the accusative change like this. *Interesuję się sportem* stays the same: *Nie interesuję się sportem.*
# Use 2: “of” and “’s”
> To jest numer mojej siostry.|This is my sister’s number.
> Mieszkam w centrum miasta.|I live in the city centre.
# Use 3: amounts
Use it after *dużo, mało, trochę, ile*, after a container, and after numbers from five.
> Poproszę kilo jabłek i butelkę wody.|A kilo of apples and a bottle of water, please.
> Mam dużo pracy.|I have a lot of work.
# Use 4: after these prepositions
|pl:Preposition|Meaning|pl:Example
|do|to, until|Idę do pracy.
|z|from, out of|Jestem z Polski.
|od|from, since|Uczę się od roku.
|bez|without|herbata bez cukru
|dla|for|To jest dla ciebie.
|u|at someone’s place|Byłam u lekarza.
|obok, blisko|next to, near|Mieszkam blisko parku.
|podczas, zamiast|during, instead of|podczas urlopu
# Use 5: after these verbs
*Szukać* (look for), *potrzebować* (need), *słuchać* (listen to), *uczyć się* (learn), *bać się* (be afraid of), *używać* (use).
> Szukam nowego mieszkania.|I’m looking for a new flat.
> Uczę się polskiego.|I’m learning Polish.
# Use 6: dates
> Dzisiaj jest piąty maja.|Today is the fifth of May.`},
{id:'g-loc',g:'Cases',t:'Locative: where and about what',s:'W domu, na poczcie, o pracy: always after a preposition, with a changing ending.',u:['a1-7','a1-14','a1-16'],x:`The locative answers *gdzie?* (where?) and *o czym?* (about what?). It never stands alone. It always follows one of five prepositions.
|pl:Preposition|Meaning|pl:Example
|w|in|Mieszkam w Krakowie.
|na|on, at|Książka jest na stole.
|o|about; at (time)|Rozmawiamy o pracy.
|po|after; around|Po pracy idę do domu.
|przy|by, near|Siedzę przy oknie.
# The endings
There are only three: *-e*, *-u* and *-i* or *-y*. The end of the word tells you which.
|Word|Ending|pl:Basic form|pl:Locative
|most words with a hard consonant|-e, and it softens|sklep, Kraków|w sklepie, w Krakowie
|masculine and neuter with k, g, ch or a soft end|-u|bank, hotel, morze|w banku, w hotelu, na morzu
|feminine with a soft end or c|-i or -y|kuchnia, ulica|w kuchni, na ulicy
# How the consonant softens
Before *-e* the last consonant changes. This is the hard part, so learn it with real places.
|Change|pl:Basic form|pl:Locative
|t to ci|uniwersytet|na uniwersytecie
|d to dzi|samochód|w samochodzie
|r to rz|teatr|w teatrze
|ł to l|szkoła, stół|w szkole, na stole
|k to c (feminine)|Polska, apteka|w Polsce, w aptece
|g to dz (feminine)|droga|na drodze
|st to ści|miasto|w mieście
! Three common words break the rule: *w domu*, *o panu*, *o synu*.
# Adjectives
Masculine and neuter get *-ym* or *-im*. Feminine gets *-ej*.
> Pracuję w dużym biurze.|I work in a big office.
> Mieszkamy na spokojnej ulicy.|We live on a quiet street.
# W or na?
Use *w* for inside a closed place: *w sklepie, w banku, w pokoju*. Use *na* for a surface, an open place or an event: *na stole, na lotnisku, na koncercie*. Some must be learned: *na poczcie, na dworcu, na uniwersytecie, na Ukrainie*.
> Jestem na dworcu.|I’m at the station.
> Byliśmy na koncercie.|We were at a concert.
# Months and time
> Kurs zaczyna się w styczniu.|The course starts in January.
> Spotkanie jest o ósmej.|The meeting is at eight.`},
{id:'g-inst',g:'Cases',t:'Instrumental: with and by',s:'Z kolegą, tramwajem, jestem lekarzem: with someone, by something, being something.',u:['a1-7','a1-12','a1-19'],x:`The instrumental answers *z kim? czym?* (with whom? with what?). Its endings are the easiest of all the cases.
|Gender|Noun|Adjective|pl:Example
|masculine and neuter|-em|-ym or -im|z dobrym kolegą, z małym dzieckiem
|feminine|-ą|-ą|z dobrą kawą
|plural|-ami|-ymi or -imi|z dobrymi sąsiadami
After *k* and *g* add an i: *Marek* and *z Markiem*, *bank* and *za bankiem*. Men’s words in *-a* take *-ą*: *z kolegą*.
# Use 1: with someone or something
> Idę na obiad z koleżanką.|I’m going to lunch with a friend.
> Poproszę kawę z mlekiem.|A coffee with milk, please.
# Use 2: by means of something
Here Polish needs no preposition.
> Jadę do pracy tramwajem.|I go to work by tram.
> Piszę długopisem.|I’m writing with a pen.
> Płacę kartą.|I’m paying by card.
! *Z* means “together with”. So you go *z kolegą*, but you travel *autobusem*, without *z*.
# Use 3: being or becoming something
After *być* and *zostać*, a noun for a job, a nationality or a role takes the instrumental.
> Jestem inżynierem.|I’m an engineer.
> Ona jest Polką.|She’s Polish.
> Chcę zostać tłumaczką.|I want to become a translator. (a woman)
An adjective alone stays in the nominative: *Jestem zmęczona.* And *to jest* takes the nominative: *To jest inżynier.*
# Use 4: where, with these prepositions
|pl:Preposition|Meaning|pl:Example
|przed|in front of; before|Czekam przed kinem.
|za|behind|Parking jest za hotelem.
|nad|above; by the water|Lampa wisi nad stołem.
|pod|under|Kot śpi pod łóżkiem.
|między|between|Bank jest między pocztą a apteką.
# Use 5: after these verbs
*Interesować się* (be interested in), *zajmować się* (deal with), *opiekować się* (look after).
> Interesuję się historią.|I’m interested in history.
# Four plurals to remember
*Z ludźmi* (with people), *z dziećmi* (with children), *z przyjaciółmi* (with friends), *z pieniędzmi* (with money).`},
{id:'g-dat',g:'Cases',t:'Dative: to whom',s:'Pomagam mamie, podoba mi się: who receives, and who feels.',u:['a2-4','b1-2'],x:`The dative answers *komu? czemu?* (to whom? to what?). It marks the person who receives something, or who feels something.
# The endings
|Gender|Ending|pl:Basic form|pl:Dative
|most masculine|-owi|syn, lekarz|synowi, lekarzowi
|a few short masculine words|-u|brat, pan, pies|bratu, panu, psu
|feminine|the same as the locative|mama, siostra|mamie, siostrze
|neuter|-u|dziecko|dziecku
|plural|-om|sąsiedzi, dzieci|sąsiadom, dzieciom
Adjectives get *-emu* for masculine and neuter, and *-ej* for feminine: *mojemu bratu, mojej siostrze*.
# The short words you need most
You will use these far more often than nouns.
|pl:Who|pl:To whom|pl:Example
|ja|mi|Daj mi chwilę.
|ty|ci|Pomogę ci.
|on|mu|Powiedz mu.
|ona|jej|Kupiłem jej kwiaty.
|my|nam|Pomóż nam.
|wy|wam|Dziękuję wam.
|oni, one|im|Wierzę im.
# Use 1: giving, saying, helping
After *dać*, *pomagać*, *dziękować*, *mówić*, *pokazać*, *wysłać*, *ufać*, *życzyć* and *przeszkadzać*.
> Pomagam mamie w kuchni.|I help my mum in the kitchen.
> Dziękuję panu za informację.|Thank you for the information, sir.
> Wysłałam klientowi ofertę.|I sent the client an offer.
# Use 2: liking and tasting
In Polish, a thing “pleases to you”. The thing you like is the subject, so it decides the form of the verb.
> Podoba mi się ten kolor.|I like this colour.
> Podobają mi się te buty.|I like these shoes.
> Smakuje ci ta zupa?|Do you like this soup?
! *Lubię* is for a lasting taste: *Lubię kawę.* *Podoba mi się* is for how something looks or seems. *Smakuje mi* is for food you’re eating.
# Use 3: how you feel
> Zimno mi.|I’m cold.
> Jest nam przykro.|We’re sorry.
> Wydaje mi się, że pada.|It seems to me that it’s raining.
Don’t say *Jestem zimny* for feeling cold. That means that your body or your character is cold.
# After two prepositions
> Dzięki tobie zdałam egzamin.|Thanks to you, I passed the exam.
> Jestem przeciwko temu pomysłowi.|I’m against this idea.`},
{id:'g-plcase',g:'Cases',t:'Cases in the plural',s:'Fewer endings than in the singular: -om, -ami, -ach, and the tricky genitive.',u:['b1-2','a2-5','a2-18'],x:`The plural is simpler than the singular. Three cases have one ending for every gender.
|Case|pl:students|pl:houses|pl:women|pl:windows
|nominative|studenci|domy|kobiety|okna
|genitive|studentów|domów|kobiet|okien
|dative|studentom|domom|kobietom|oknom
|accusative|studentów|domy|kobiety|okna
|instrumental|studentami|domami|kobietami|oknami
|locative|studentach|domach|kobietach|oknach
! Remember three endings for all nouns: *-om* (to), *-ami* (with), *-ach* (in, about).
> Dziękuję wszystkim gościom.|Thank you to all the guests.
> Rozmawiam z klientami.|I’m talking to clients.
> Mieszkam w górach.|I live in the mountains.
# Accusative plural
For groups with a man, it’s the same as the genitive. For everything else, it’s the same as the nominative.
> Znam tych studentów.|I know these students.
> Znam te piosenki.|I know these songs.
# Genitive plural
This is the hard one, and you need it often: after *dużo*, *nie ma* and numbers from five.
|Words|Ending|pl:One|pl:Many
|masculine, hard end|-ów|sklep, student|sklepów, studentów
|masculine, soft end or cz, sz, rz, ż|-i or -y|hotel, klucz, lekarz|hoteli, kluczy, lekarzy
|feminine and neuter|no ending|kobieta, miasto, ulica|kobiet, miast, ulic
|many with two consonants before -a or -o|no ending, plus an e|książka, okno|książek, okien
|feminine in -cja, -nia|-i|lekcja, kuchnia|lekcji, kuchni
> W Krakowie jest dużo turystów.|There are a lot of tourists in Krakow.
> Nie mam żadnych książek po polsku.|I don’t have any books in Polish.
> Poproszę pięć jajek.|Five eggs, please.
# Adjectives in the plural
|Case|pl:Form|pl:Example
|genitive, locative|dobrych|o dobrych filmach
|dative|dobrym|dobrym ludziom
|instrumental|dobrymi|z dobrymi ludźmi
# Words that go their own way
|pl:Nominative|pl:Genitive|pl:Instrumental
|ludzie|ludzi|ludźmi
|dzieci|dzieci|dziećmi
|przyjaciele|przyjaciół|przyjaciółmi
|pieniądze|pieniędzy|pieniędzmi
|lata|lat|latami`},
{id:'g-prep',g:'Cases',t:'Prepositions: where, where to, where from',s:'W banku, do banku, z banku: one place, three cases.',u:['a1-16','a2-18','b1-7'],x:`English has “at the bank” and “to the bank”. Polish changes the preposition and the ending too. Learn places in threes: where, where to, where from.
|Place|pl:Gdzie? (where)|pl:Dokąd? (where to)|pl:Skąd? (where from)
|town|w Krakowie|do Krakowa|z Krakowa
|building|w sklepie|do sklepu|ze sklepu
|home|w domu|do domu|z domu
|“na” places|na poczcie|na pocztę|z poczty
|events|na koncercie|na koncert|z koncertu
|person|u lekarza|do lekarza|od lekarza
|seaside|nad morzem|nad morze|znad morza
|mountains|w górach|w góry|z gór
> Jestem w pracy.|I’m at work.
> Idę do pracy.|I’m going to work.
> Wracam z pracy.|I’m coming back from work.
# The rule behind it
If a place takes *w*, going there is *do* plus genitive. If it takes *na*, going there is *na* plus accusative.
> Byłam w kinie.|I was at the cinema.
> Idę do kina.|I’m going to the cinema.
> Byłam na basenie.|I was at the pool.
> Idę na basen.|I’m going to the pool.
# Place or movement
*Na, pod, nad, przed, za* and *między* change the case. When something is there, use the locative after *na* and the instrumental after the others. When it moves there, use the accusative.
|pl:It is there|pl:It moves there
|Książka jest na stole.|Kładę książkę na stół.
|Kot jest pod łóżkiem.|Kot wchodzi pod łóżko.
|Samochód stoi przed domem.|Wyjdź przed dom.
# Which case after which preposition
|Case|pl:Prepositions
|genitive|do, z, od, bez, dla, u, obok, koło, blisko, podczas, oprócz, zamiast
|dative|dzięki, przeciwko
|accusative|przez, na, za, w, o, po (movement, time, purpose)
|instrumental|z, nad, pod, przed, za, między
|locative|w, na, o, po, przy
! *Z* has two lives. “From” takes the genitive: *z Anglii*. “With” takes the instrumental: *z Anglikiem*.
# Verbs with a fixed preposition
|pl:Verb|Meaning|pl:Example
|czekać na|wait for (accusative)|Czekam na ciebie.
|myśleć o|think about (locative)|Myślę o tobie.
|martwić się o|worry about (accusative)|Martwię się o syna.
|zależeć od|depend on (genitive)|To zależy od pogody.
|rozmawiać z|talk to (instrumental)|Rozmawiam z szefem.`},
{id:'g-adj',g:'Adjectives and pronouns',t:'Adjectives',s:'Dobry, dobra, dobre, dobrzy: how the adjective follows its noun.',u:['a1-4','a1-23','a1-15'],x:`An adjective copies the noun: the same gender, the same number and the same case.
|Gender|Ending|pl:Example
|masculine|-y, or -i after k and g|nowy dom, wysoki budynek
|feminine|-a|nowa praca, wysoka góra
|neuter|-e|nowe biuro, wysokie drzewo
|plural, group with a man|-i or -y, with a change|nowi studenci, wysocy mężczyźni
|plural, all others|-e|nowe domy, wysokie kobiety
> To jest droga restauracja.|This is an expensive restaurant.
> Szukam taniego mieszkania.|I’m looking for a cheap flat.
# All the cases in one table
|Case|pl:Masculine|pl:Feminine|pl:Neuter
|nominative|dobry|dobra|dobre
|genitive|dobrego|dobrej|dobrego
|dative|dobremu|dobrej|dobremu
|accusative|dobry (thing), dobrego (person, animal)|dobrą|dobre
|instrumental|dobrym|dobrą|dobrym
|locative|dobrym|dobrej|dobrym
! Feminine is easy: only *dobra*, *dobrej* and *dobrą*. Learn these three and you have the whole column.
# Describing groups with a man
The last consonant softens, as in nouns.
|Change|pl:One man|pl:More
|r to rz|dobry|dobrzy
|k to c|wysoki|wysocy
|g to dz|drogi|drodzy
|ł to l|miły|mili
|d to dzi|młody|młodzi
|sk to sc|polski|polscy
> Moi rodzice są bardzo mili.|My parents are very nice.
# Before or after the noun?
An adjective that describes comes first: *ładny dom, zimna woda*. An adjective that names a type comes after: *język polski* (the Polish language), *dworzec główny* (the main station), *telefon komórkowy* (a mobile phone).
> Uczę się języka polskiego.|I’m learning the Polish language.`},
{id:'g-pron',g:'Adjectives and pronouns',t:'Personal pronouns: me, you, him, her',s:'Mnie or mi? Go or niego? When to use the short form, the long form and the n- form.',u:['a1-22','a2-4'],x:`You rarely need *ja* or *ty* as the subject, because the verb shows the person. But you do need the other forms: me, you, him.
|Case|pl:I|pl:you|pl:he|pl:she
|nominative|ja|ty|on|ona
|genitive|mnie|cię, ciebie|go, jego, niego|jej, niej
|dative|mi, mnie|ci, tobie|mu, jemu, niemu|jej, niej
|accusative|mnie|cię, ciebie|go, jego, niego|ją, nią
|instrumental|mną|tobą|nim|nią
|locative|mnie|tobie|nim|niej
|Case|pl:we|pl:you (plural)|pl:they (with a man)|pl:they (others)
|nominative|my|wy|oni|one
|genitive|nas|was|ich, nich|ich, nich
|dative|nam|wam|im, nim|im, nim
|accusative|nas|was|ich, nich|je, nie
|instrumental|nami|wami|nimi|nimi
|locative|nas|was|nich|nich
# Short or long?
Use the short form in the middle of a sentence. It never comes first. Use the long form to stress the person, and after a preposition.
> Kocham cię.|I love you.
> Czekam na ciebie.|I’m waiting for you.
> Ciebie znam, ale jego nie.|I know you, but not him.
# The n- after a preposition
After any preposition, the forms of *on, ona, ono, oni, one* get an *n-*.
> Znam go.|I know him.
> To jest dla niego.|This is for him.
> Lubię ją.|I like her.
> Czekam na nią.|I’m waiting for her.
> Mieszkam z nimi.|I live with them.
! With *z* and *przed*, use *ze mną* and *przede mną*. The extra e makes them easier to say.
# Polite “you”
With strangers and officials, use *pan* (to a man), *pani* (to a woman) or *państwo* (to a group), with the he, she or they form of the verb. They change like nouns.
> Czy ma pan chwilę?|Do you have a moment, sir?
> Dziękuję pani za pomoc.|Thank you for your help, madam.
> Czekam na państwa.|I’m waiting for you (all).`},
{id:'g-poss',g:'Adjectives and pronouns',t:'My, your, this and that',s:'Mój, moja, moje, swój, ten, ta, to: words that point and words that own.',u:['a1-8','a2-14','a1-4'],x:`# My, your, our
These words change like adjectives, to match the thing that is owned.
|English|pl:Masculine|pl:Feminine|pl:Neuter|pl:Plural (with a man)|pl:Plural (others)
|my|mój|moja|moje|moi|moje
|your (one person)|twój|twoja|twoje|twoi|twoje
|our|nasz|nasza|nasze|nasi|nasze
|your (more people)|wasz|wasza|wasze|wasi|wasze
*Jego* (his), *jej* (her) and *ich* (their) never change.
> To jest mój brat, a to moja siostra.|This is my brother, and this is my sister.
> Jej brat i jego siostra pracują razem.|Her brother and his sister work together.
> Mieszkam z moją siostrą.|I live with my sister.
For formal “your”, use *pana*, *pani* or *państwa*: *Czy to jest pani torba?* (Is this your bag, madam?)
# Swój: the subject’s own
When the owner is the subject of the sentence, Polish prefers *swój*. This can change the meaning.
> Anna dzwoni do swojego męża.|Anna is calling her (own) husband.
> Anna dzwoni do jej męża.|Anna is calling her (another woman’s) husband.
> Lubię swoją pracę.|I like my job.
! *Swój* never belongs to the subject itself. Say *Moja siostra tu mieszka*, not “Swoja siostra”.
# This and that
|English|pl:Masculine|pl:Feminine|pl:Neuter|pl:Plural (with a man)|pl:Plural (others)
|this, these|ten|ta|to|ci|te
|that, those|tamten|tamta|tamto|tamci|tamte
> Ta kurtka jest droga, a tamta jest tania.|This jacket is expensive, and that one is cheap.
> Znam tych ludzi.|I know these people.
# To jest never changes
When you introduce or name something, *to* stays the same for every gender and number.
> To jest moja mama.|This is my mum.
> To są moi rodzice.|These are my parents.`},
{id:'g-comp',g:'Adjectives and pronouns',t:'Comparing, and adverbs',s:'Lepszy, najlepszy, lepiej: bigger, the biggest, and how something is done.',u:['a2-6','a2-11'],x:`# Bigger, cheaper
Add *-szy* to the adjective, or usually *-iejszy* when two consonants meet. The result changes for gender like any adjective.
|pl:Adjective|pl:More|pl:The most|Meaning
|tani|tańszy|najtańszy|cheap
|nowy|nowszy|najnowszy|new
|młody|młodszy|najmłodszy|young
|ładny|ładniejszy|najładniejszy|pretty
|drogi|droższy|najdroższy|expensive
|wysoki|wyższy|najwyższy|tall, high
> To mieszkanie jest tańsze.|This flat is cheaper.
> To jest najdroższy hotel w mieście.|This is the most expensive hotel in the city.
Four important ones are irregular.
|pl:Adjective|pl:More|pl:The most|Meaning
|dobry|lepszy|najlepszy|good
|zły|gorszy|najgorszy|bad
|duży|większy|największy|big
|mały|mniejszy|najmniejszy|small
Long adjectives use *bardziej* and *najbardziej*: *bardziej interesujący* (more interesting), *bardziej zmęczony* (more tired).
# “Than”
You can say it in two ways: *niż* plus nominative, or *od* plus genitive.
> Kraków jest mniejszy niż Warszawa.|Krakow is smaller than Warsaw.
> Mój brat jest starszy ode mnie.|My brother is older than me.
# Adverbs: how you do it
An adjective describes a thing. An adverb describes an action, and it never changes.
|pl:Adjective|pl:Adverb|pl:More|Meaning
|dobry|dobrze|lepiej|well
|zły|źle|gorzej|badly
|szybki|szybko|szybciej|quickly
|głośny|głośno|głośniej|loudly
|duży|dużo|więcej|a lot
|mały|mało|mniej|little
> Ona mówi po polsku lepiej niż ja.|She speaks Polish better than me.
> Proszę mówić głośniej.|Please speak louder.
! For weather and feelings, use the adverb after *jest*: *Jest zimno.* For a thing, use the adjective: *Woda jest zimna.*
# Two useful patterns
> Mówię coraz lepiej.|I’m speaking better and better.
> Im więcej ćwiczę, tym lepiej mówię.|The more I practise, the better I speak.`},
{id:'g-pres',g:'Verbs',t:'Present tense',s:'Three patterns cover almost every verb, and the ending replaces ja and ty.',u:['a1-2','a1-1','a1-3'],x:`Polish has one present tense. *Pracuję* means both “I work” and “I’m working”.
The ending shows the person, so you normally leave out *ja, ty, my, wy*.
# The three patterns
|Person|pl:pracować (work)|pl:mówić (speak)|pl:czytać (read)
|ja|pracuję|mówię|czytam
|ty|pracujesz|mówisz|czytasz
|on, ona, pan, pani|pracuje|mówi|czyta
|my|pracujemy|mówimy|czytamy
|wy|pracujecie|mówicie|czytacie
|oni, one, państwo|pracują|mówią|czytają
! Learn two forms of every new verb: *ja* and *ty*. From *piszę, piszesz* you can build all the others.
Verbs in *-ować* always follow the first pattern: *kupować, kupuję, kupujesz*; *gotować, gotuję, gotujesz*.
> Pracuję w domu.|I work at home. / I’m working at home.
> Co czytasz?|What are you reading?
> Mówimy po polsku i po angielsku.|We speak Polish and English.
# Verbs you need every day
|Person|pl:być (be)|pl:mieć (have)|pl:iść (go)|pl:chcieć (want)
|ja|jestem|mam|idę|chcę
|ty|jesteś|masz|idziesz|chcesz
|on, ona|jest|ma|idzie|chce
|my|jesteśmy|mamy|idziemy|chcemy
|wy|jesteście|macie|idziecie|chcecie
|oni, one|są|mają|idą|chcą
# Verbs that change inside
|pl:Verb|pl:I|pl:you|pl:they|Meaning
|pisać|piszę|piszesz|piszą|write
|brać|biorę|bierzesz|biorą|take
|jeść|jem|jesz|jedzą|eat
|pić|piję|pijesz|piją|drink
|wiedzieć|wiem|wiesz|wiedzą|know
|jechać|jadę|jedziesz|jadą|go by vehicle
# “I have lived here for a year”
For something that started before and still goes on, Polish uses the present tense with *od*.
> Mieszkam tu od roku.|I’ve lived here for a year.
> Od kiedy uczysz się polskiego?|How long have you been learning Polish?`},
{id:'g-modal',g:'Verbs',t:'Can, must, want, may',s:'Mogę, muszę, chcę, można, trzeba: two verbs together, and words that never change.',u:['a1-3','a2-9'],x:`After these verbs, the second verb stays in the dictionary form.
|pl:Verb|pl:I|pl:you|Meaning
|móc|mogę|możesz|can, may
|musieć|muszę|musisz|must, have to
|chcieć|chcę|chcesz|want
|umieć|umiem|umiesz|can (know how to)
|woleć|wolę|wolisz|prefer
> Muszę iść do lekarza.|I have to go to the doctor.
> Czy możesz mi pomóc?|Can you help me?
> Chcemy wynająć mieszkanie.|We want to rent a flat.
# Two kinds of “can”
*Umiem* is a skill you have learned. *Mogę* is about being able or allowed right now.
> Umiem pływać.|I can swim. (I learned how.)
> Dzisiaj nie mogę pływać, bo jestem chora.|I can’t swim today because I’m ill.
# Three kinds of “know”
|pl:Verb|Use it for|pl:Example
|wiedzieć|facts|Nie wiem, gdzie on jest.
|znać|people, places, things|Znam dobrą restaurację.
|umieć|skills|Umiem gotować.
# Words with no person
These never change, and they need no subject.
|pl:Word|Meaning|pl:Example
|można|you can, it’s allowed|Czy można tu usiąść?
|nie wolno|you mustn’t|Tu nie wolno palić.
|trzeba|you need to|Trzeba kupić bilet.
|warto|it’s worth|Warto zobaczyć Wawel.
! *Nie musisz* means “you don’t have to”. For “you mustn’t”, say *nie wolno ci* or *nie możesz*.
# Should
*Powinienem* (a man) and *powinnam* (a woman) mean “I should”. *Powinieneś* and *powinnaś* mean “you should”.
> Powinnaś odpocząć.|You should rest. (to a woman)
> Powinienem więcej spać.|I should sleep more. (a man speaks)`},
{id:'g-past',g:'Verbs',t:'Past tense',s:'Robiłem or robiłam? The past shows whether a man or a woman did it.',u:['a1-10','a2-1'],x:`Take off the *-ć*, add *-ł*, and then add the ending. The past tense shows the person and also the gender.
|Person|pl:A man|pl:A woman
|ja|robiłem|robiłam
|ty|robiłeś|robiłaś
|on, ona|robił|robiła
|Person|pl:A group with a man|pl:Women only
|my|robiliśmy|robiłyśmy
|wy|robiliście|robiłyście
|oni, one|robili|robiły
For a neuter subject, use *-ło*: *Dziecko spało.* (The child was sleeping.)
> Wczoraj pracowałam do szóstej.|I worked until six yesterday. (a woman)
> Co robiłeś w weekend?|What did you do at the weekend? (to a man)
> Byliśmy w Zakopanem.|We were in Zakopane. (a group with a man)
! Pick your own column and practise only that one for “I”. You need the other column when you talk to or about other people.
# Verbs in -eć
The *e* turns into *a*, except in the group with a man.
|pl:Verb|pl:he|pl:she|pl:they (with a man)|pl:they (women)
|mieć|miał|miała|mieli|miały
|chcieć|chciał|chciała|chcieli|chciały
|widzieć|widział|widziała|widzieli|widziały
# Irregular verbs
|pl:Verb|pl:he|pl:she|pl:they (with a man)|pl:they (women)
|iść|szedł|szła|szli|szły
|móc|mógł|mogła|mogli|mogły
|jeść|jadł|jadła|jedli|jadły
> Szłam do pracy, kiedy zadzwonił telefon.|I was walking to work when the phone rang.
> Nie mogłem przyjść.|I couldn’t come. (a man)
# With numbers and amounts
After five or more, and after *dużo*, the verb is in the *-ło* form.
> Na spotkaniu było dziesięć osób.|There were ten people at the meeting.`},
{id:'g-aspect',g:'Verbs',t:'Aspect: robić or zrobić?',s:'One English verb, two Polish verbs: the process and the finished result.',u:['a2-2','b1-5'],x:`Almost every Polish verb comes in a pair. The two verbs mean the same action, seen in two ways.
|View|Name|pl:Example
|the process, a habit, how long|imperfective|Pisałam raport dwie godziny.
|the whole action, finished, a result|perfective|Napisałam raport.
> Wczoraj czytałem książkę.|I was reading a book yesterday. (Maybe I didn’t finish it.)
> Wczoraj przeczytałem książkę.|I read the whole book yesterday.
# Which one do I need?
|Signal in the sentence|Use|pl:Words
|habit, repetition|imperfective|zawsze, często, codziennie, zwykle
|how long|imperfective|długo, cały dzień, dwie godziny
|once, suddenly, done|perfective|nagle, już, wreszcie, w końcu
> Codziennie kupuję chleb.|I buy bread every day.
> Kupiłam chleb, jest w kuchni.|I bought bread, it’s in the kitchen.
# How pairs are built
|How|pl:Imperfective|pl:Perfective|Meaning
|add a prefix|robić|zrobić|do, make
|add a prefix|pisać|napisać|write
|add a prefix|czytać|przeczytać|read
|change the ending|kupować|kupić|buy
|change the ending|dawać|dać|give
|change the ending|otwierać|otworzyć|open
|two different words|brać|wziąć|take
|two different words|mówić|powiedzieć|say
|two different words|oglądać|obejrzeć|watch
! Learn new verbs as pairs from now on: *kupować, kupić*. It saves a lot of work later.
# Aspect and time
A perfective verb has no present tense, because something finished can’t be happening now. Its “present” form means the future.
|Time|pl:Imperfective|pl:Perfective
|past|robiłam|zrobiłam
|present|robię|(none)
|future|będę robić|zrobię
# Always imperfective
After *zacząć* (start), *skończyć* (finish), *przestać* (stop) and *lubić* (like), use only the imperfective.
> Zaczęłam uczyć się polskiego.|I’ve started learning Polish.
> Przestał palić.|He stopped smoking.
In a “don’t” command, use the imperfective too: *Nie otwieraj okna!* (Don’t open the window!)`},
{id:'g-future',g:'Verbs',t:'Future tense',s:'Będę robić for a process, zrobię for one finished thing.',u:['a2-3','a1-10'],x:`Polish has two futures. The aspect of the verb decides which one you use.
# 1. Będę plus an imperfective verb
Use it for something that will last or repeat.
|Person|pl:Form
|ja|będę pracować
|ty|będziesz pracować
|on, ona|będzie pracować
|my|będziemy pracować
|wy|będziecie pracować
|oni, one|będą pracować
> Jutro będę pracować cały dzień.|I’ll be working all day tomorrow.
> W lecie będziemy dużo podróżować.|We’ll travel a lot in summer.
You can also use the past form after *będę*: *będę pracował* (a man), *będę pracowała* (a woman). The meaning is the same.
# 2. A perfective verb in its present form
Use it for one action that will be finished. There’s no *będę*.
|Person|pl:zrobić (do)|pl:kupić (buy)|pl:pójść (go)
|ja|zrobię|kupię|pójdę
|ty|zrobisz|kupisz|pójdziesz
|on, ona|zrobi|kupi|pójdzie
|my|zrobimy|kupimy|pójdziemy
|wy|zrobicie|kupicie|pójdziecie
|oni, one|zrobią|kupią|pójdą
> Zadzwonię do ciebie wieczorem.|I’ll call you in the evening.
> Kupimy bilety jutro.|We’ll buy the tickets tomorrow.
! Never put *będę* with a perfective verb. “Będę kupić” is always wrong. Say *kupię* or *będę kupować*.
# Będę alone means “I will be”
> Jutro będę w biurze.|I’ll be at the office tomorrow.
> O której będziesz?|What time will you be here?
# If and when
After *jeśli* and *kiedy*, Polish uses the future. English uses the present.
> Jeśli będę miała czas, przyjdę.|If I have time, I’ll come.
> Zadzwonię, kiedy skończę.|I’ll call when I finish.
# The present for plans
For a fixed plan, the present is fine, as in English.
> W sobotę jadę do Gdańska.|I’m going to Gdańsk on Saturday.`},
{id:'g-motion',g:'Verbs',t:'Verbs of motion',s:'Iść, chodzić, jechać, jeździć, and the prefixes that show direction.',u:['a1-3','a2-7','b1-6'],x:`English has one word, “go”. Polish asks two questions: on foot or by vehicle? Once, or often?
|How|pl:Now, one trip|pl:Often, or in general
|on foot|idę|chodzę
|by vehicle|jadę|jeżdżę
|by plane|lecę|latam
> Idę do sklepu.|I’m going to the shop. (on foot, now)
> Codziennie chodzę do sklepu.|I go to the shop every day.
> Jadę do Warszawy.|I’m going to Warsaw. (now, or a fixed plan)
> Jeżdżę do pracy rowerem.|I go to work by bike.
! For another town, use *jechać*. *Idę do Warszawy* means that you’re walking there.
# One finished trip
For the past and the future, use *pójść* on foot and *pojechać* by vehicle.
> Poszłam do domu.|I went home. (a woman, on foot)
> Pojechali nad morze.|They went to the seaside.
> Pójdziemy na spacer?|Shall we go for a walk?
# Prefixes show the direction
Put a prefix on the verb and you get an exact meaning. The same prefixes work for walking and driving.
|Prefix|Direction|pl:On foot|pl:By vehicle
|przy-|arrive|przyjść|przyjechać
|wy-|go out, leave|wyjść|wyjechać
|w-|go in|wejść|wjechać
|od-|go away|odejść|odjechać
|prze-|across, through|przejść|przejechać
|do-|reach|dojść|dojechać
|pod-|come up to|podejść|podjechać
|ob-|around|obejść|objechać
> Pociąg przyjechał o ósmej.|The train arrived at eight.
> Szef już wyszedł z biura.|The boss has already left the office.
> Proszę wejść.|Please come in.
> Autobus właśnie odjechał.|The bus has just left.
# The past of iść and its family
It has two stems: *szedł* for a man and *szła* for a woman. The same is true with a prefix.
|Who|pl:go|pl:come|pl:go out
|he|poszedł|przyszedł|wyszedł
|she|poszła|przyszła|wyszła
|they (with a man)|poszli|przyszli|wyszli
|they (women)|poszły|przyszły|wyszły`},
{id:'g-imp',g:'Verbs',t:'Commands and polite requests',s:'Czekaj! Proszę czekać. Czy mógłby pan poczekać? From direct to very polite.',u:['a2-8','a2-9','a2-20'],x:`# To a friend
Take the *ty* form and remove the ending. If the *ja* form ends in *-am* or *-em*, the command usually ends in *-j*.
|pl:Verb|pl:you (one)|pl:you (more)|pl:let’s
|czekać|czekaj|czekajcie|czekajmy
|pisać|pisz|piszcie|piszmy
|robić|rób|róbcie|róbmy
|iść|idź|idźcie|idźmy
|być|bądź|bądźcie|bądźmy
|wziąć|weź|weźcie|weźmy
|powiedzieć|powiedz|powiedzcie|powiedzmy
> Poczekaj na mnie!|Wait for me!
> Chodźmy do kina!|Let’s go to the cinema!
> Bądźcie cicho!|Be quiet! (to a group)
# Do and don’t
For one thing to do, use the perfective. For “don’t”, use the imperfective.
|pl:Do|pl:Don’t
|Kup mleko!|Nie kupuj mleka!
|Zamknij okno!|Nie zamykaj okna!
|Weź parasol!|Nie bierz parasola!
Notice that the object changes too: after *nie*, the accusative becomes the genitive.
# To strangers and officials
The simplest polite form is *proszę* plus the dictionary form.
> Proszę usiąść.|Please sit down.
> Proszę nie palić.|Please don’t smoke.
You will also hear *niech pan* and *niech pani*.
> Niech pani usiądzie.|Do sit down, madam.
# Asking politely
To ask for a favour, use *mógłby* to a man and *mogłaby* to a woman.
> Czy mógłby pan mi pomóc?|Could you help me, sir?
> Czy mogłaby pani powtórzyć?|Could you repeat that, madam?
To say what you want, use *chciałbym* if you’re a man and *chciałabym* if you’re a woman.
> Chciałabym umówić się na wizytę.|I’d like to make an appointment. (a woman)
> Chciałbym zapytać o cenę.|I’d like to ask about the price. (a man)
! *Chcę* sounds direct, even a little rude, in a shop or an office. *Chciałbym*, *chciałabym* and *poproszę* are always safe.`},
{id:'g-cond',g:'Verbs',t:'Would and if',s:'Zrobiłabym, gdybym miała czas: real plans and imagined ones.',u:['b1-1','a2-9'],x:`# Would
Take the past form of “he” or “she” and add *-bym, -byś, -by*.
|Person|pl:A man|pl:A woman
|ja|kupiłbym|kupiłabym
|ty|kupiłbyś|kupiłabyś
|on, ona|kupiłby|kupiłaby
|Person|pl:A group with a man|pl:Women only
|my|kupilibyśmy|kupiłybyśmy
|wy|kupilibyście|kupiłybyście
|oni, one|kupiliby|kupiłyby
> Kupiłabym ten płaszcz, ale jest za drogi.|I’d buy this coat, but it’s too expensive.
> Co byś zrobił na moim miejscu?|What would you do in my place?
In the second example, *-byś* has moved away from the verb. This often happens after a question word.
# A real “if”: jeśli
When it’s possible, use *jeśli* with a normal tense, often the future.
> Jeśli będzie padać, zostaniemy w domu.|If it rains, we’ll stay at home.
> Jeśli masz czas, zadzwoń.|If you have time, call.
# An imagined “if”: gdyby
When it isn’t true, or not likely, use *gdyby* with the past form, and “would” in the other half. The person ending goes on *gdyby*.
|Person|pl:If…
|ja|gdybym miał, gdybym miała
|ty|gdybyś miał, gdybyś miała
|on, ona|gdyby miał, gdyby miała
|my|gdybyśmy mieli, gdybyśmy miały
|wy|gdybyście mieli, gdybyście miały
|oni, one|gdyby mieli, gdyby miały
> Gdybym miała więcej czasu, uczyłabym się codziennie.|If I had more time, I’d study every day.
> Gdybyś mieszkał bliżej, widywalibyśmy się częściej.|If you lived closer, we’d see each other more often.
! Compare: *Jeśli będę miała czas, przyjdę* (it may happen) and *Gdybym miała czas, przyszłabym* (I don’t have time).
Polish uses the same form for “If I had” and “If I had had”. The situation shows which one it is.
> Gdybym wiedział, zadzwoniłbym.|If I’d known, I’d have called.
# Other conditions
> Pójdziemy na spacer, chyba że będzie padać.|We’ll go for a walk unless it rains.
> Pomogę ci pod warunkiem, że mi podziękujesz.|I’ll help you on condition that you thank me.`},
{id:'g-sie',g:'Verbs',t:'Verbs with się',s:'Myję się, spotykamy się, podoba się: what the little word się does.',u:['a2-19','b1-7'],x:`*Się* never changes. It’s the same for I, you, he and they. But it has several jobs.
# Job 1: doing it to yourself
|pl:To something else|pl:To yourself|Meaning
|Myję samochód.|Myję się.|wash
|Ubieram dziecko.|Ubieram się.|dress
|Budzę syna o siódmej.|Budzę się o siódmej.|wake
! If you name a part of your body, leave out *się*: *Myję ręce*, *Myję zęby*.
# Job 2: each other
> Spotykamy się w piątek.|We’re meeting on Friday.
> Znają się od dziecka.|They’ve known each other since childhood.
# Job 3: simply part of the verb
Some verbs always have *się*. English shows no reason, so learn it with the verb.
|pl:Verb|Meaning|pl:Example
|uczyć się|learn (genitive)|Uczę się polskiego.
|bać się|be afraid (genitive)|Boję się psów.
|śmiać się|laugh|Śmieję się z żartu.
|nazywać się|be called|Nazywam się Nowak.
|starać się|try|Staram się mówić po polsku.
|opiekować się|look after (instrumental)|Opiekuję się babcią.
*Uczyć* without *się* means “teach”: *Ona uczy polskiego.*
# Job 4: people in general
> Jak to się mówi po polsku?|How do you say it in Polish?
> Tu się nie parkuje.|You don’t park here.
# Where does się go?
It can move, but it never starts a sentence. It likes the second place, near the verb.
> Jak się nazywasz?|What’s your name?
> Bardzo się cieszę.|I’m very pleased.
> Wczoraj spotkaliśmy się w kawiarni.|We met at a café yesterday.
With two verbs, one *się* is enough: *Muszę się uczyć.*
# Sobie: for yourself
*Sobie* is the dative of *się*, “to or for yourself”.
> Kupiłam sobie nowe buty.|I bought myself new shoes.
> Wyobraź sobie!|Just imagine!`},
{id:'g-pass',g:'Verbs',t:'Passive and “they say”',s:'Został zbudowany, zbudowano, mówi się: when nobody says who did it.',u:['b1-9'],x:`Polish has three ways to leave out the person who did something. You will meet them on signs, in the news and in official letters.
# 1. The passive
Use *być* for a process or a state, and *zostać* for one finished action. Then add a form that works like an adjective.
|Kind|pl:Example|Meaning
|state, with być|Sklep jest zamknięty.|The shop is closed.
|process, with być|Dom jest budowany.|The house is being built.
|finished, with zostać|Dom został zbudowany.|The house was built.
The form follows the gender of the subject.
> Umowa została podpisana.|The contract was signed.
> Zdjęcie zostało zrobione w Krakowie.|The photo was taken in Krakow.
To name the person, use *przez* plus accusative.
> Ten obraz został namalowany przez Matejkę.|This picture was painted by Matejko.
# How to build the form
|Verb in|Ending|pl:Verb|pl:Form
|-ać|-any|napisać|napisany
|-ić, -yć|-ony|zrobić, kupić|zrobiony, kupiony
|-ąć, -yć (some)|-ty|zamknąć, umyć|zamknięty, umyty
# 2. The -no and -to form
This form means “somebody did it”, always in the past. It never changes and it has no subject. The object stays in the accusative.
> Zbudowano nową szkołę.|A new school was built.
> Zamknięto drogę.|The road was closed.
> Podano kawę i ciasto.|Coffee and cake were served.
# 3. Się for general facts
> Tu mówi się po angielsku.|English is spoken here.
> W Polsce je się dużo zupy.|People eat a lot of soup in Poland.
! In conversation, Poles often just use “they”: *Zbudowali nową szkołę.* Keep the passive and *-no, -to* for reading and for formal writing.
# On signs
|pl:Sign|Meaning
|Zakaz wstępu|No entry
|Wstęp wolny|Free entry
|Nieczynne|Closed
|Uprasza się o ciszę|Please be quiet`},
{id:'g-quest',g:'Sentences and numbers',t:'Questions, “not” and word order',s:'Czy, kto, co, gdzie, and why Polish says “nobody doesn’t know”.',u:['a1-8','a1-1','a2-14'],x:`# Yes or no questions
Put *czy* at the start. Nothing else changes. In speech you can leave out *czy* and just raise your voice.
> Czy masz czas?|Do you have time?
> Mówisz po polsku?|Do you speak Polish?
# Question words
|pl:Word|Meaning|pl:Example
|kto|who|Kto dzwoni?
|co|what|Co robisz?
|gdzie|where|Gdzie mieszkasz?
|dokąd|where to|Dokąd idziesz?
|skąd|where from|Skąd jesteś?
|kiedy|when|Kiedy zaczynamy?
|dlaczego|why|Dlaczego pytasz?
|jak|how|Jak się masz?
|ile|how much, how many|Ile to kosztuje?
|jaki, jaka, jakie|what kind of|Jaka jest pogoda?
|który, która, które|which|Który autobus?
A preposition goes before the question word. It never goes at the end.
> Z kim rozmawiasz?|Who are you talking to?
> Na co czekasz?|What are you waiting for?
*Kto* and *co* change with the case: *kogo, komu, kim*, and *czego, czemu, czym*.
# Saying no
Put *nie* before the verb. The object changes from accusative to genitive.
> Nie mam samochodu.|I don’t have a car.
> Nie rozumiem tego pytania.|I don’t understand this question.
# Two negatives, or more
With *nikt, nic, nigdy, nigdzie* and *żaden*, you still need *nie*.
> Nikt nie wie.|Nobody knows.
> Nic nie rozumiem.|I don’t understand anything.
> Nigdy nie byłam w Gdańsku.|I’ve never been to Gdańsk.
# Word order
It’s free, but not random. What you already know comes first, and the new or important thing comes last.
> Tomek kupił samochód.|Tomek bought a car. (What did he buy?)
> Samochód kupił Tomek.|It was Tomek who bought the car. (Who bought it?)
! When you aren’t sure, use the English order: who, does, what. It’s nearly always correct.
Short words such as *się, mi, go* like the second place and never start the sentence: *Bardzo mi się podoba.*`},
{id:'g-num',g:'Sentences and numbers',t:'Numbers, dates and time',s:'Dwa bilety but pięć biletów, and how to say the time and the date.',u:['a1-9','a2-12','b1-23'],x:`# The number decides the ending
|Number|Noun|pl:Example
|1|singular|jeden bilet, jedna kawa, jedno okno
|2, 3, 4|plural|dwa bilety, trzy kawy, cztery okna
|5 to 21|genitive plural|pięć biletów, dwanaście kaw
|22, 23, 24|plural, as with 2, 3, 4|dwadzieścia dwa bilety
|25 to 31|genitive plural|dwadzieścia pięć biletów
! Look at the last word. If it’s *dwa, trzy* or *cztery*, use the plural. If not, use the genitive plural. But 12, 13 and 14 take the genitive.
“Two” has its own feminine form: *dwie kawy, dwie siostry*, but *dwa bilety, dwa okna*.
|How many|pl:years|pl:zlotys|pl:hours
|1|rok|złoty|godzina
|2, 3, 4|lata|złote|godziny
|5 and more|lat|złotych|godzin
> Mam trzydzieści dwa lata.|I’m thirty-two.
> To kosztuje dziesięć złotych.|It costs ten zlotys.
# The verb after five
From five, the verb is singular, and in the past it ends in *-ło*.
> Trzy osoby czekają.|Three people are waiting.
> Pięć osób czeka.|Five people are waiting.
> Pięć osób czekało.|Five people were waiting.
# Counting men, and mixed groups
|Group|pl:Example|Meaning
|men|dwóch kolegów, pięciu studentów|two friends, five students
|a man and a woman|dwoje studentów|two students
|children|dwoje dzieci, troje dzieci|two children, three children
# What time is it?
Use the feminine form of “first, second, third”, because *godzina* is feminine.
|Question|pl:Example|Meaning
|Which hour is it?|Jest ósma.|It’s eight.
|At what time?|o ósmej|at eight
|From, to|od ósmej do szesnastej|from eight to four
|Half past seven|wpół do ósmej|half to eight
|Quarter past eight|kwadrans po ósmej|a quarter past eight
|Quarter to eight|za kwadrans ósma|in a quarter, eight
# Dates
The day and the month are both in the genitive when you say “on”.
> Dzisiaj jest pierwszy marca.|Today is the first of March.
> Egzamin jest piątego czerwca.|The exam is on the fifth of June.
> Urodziłem się w maju.|I was born in May.
In a year, only the last two parts change: *w dwa tysiące dwudziestym szóstym roku* (in 2026).
# For how long, since when, in how long
> Czekam od godziny.|I’ve been waiting for an hour.
> Uczyłam się dwie godziny.|I studied for two hours.
> Wracam za tydzień.|I’m coming back in a week.
> Byłem tam rok temu.|I was there a year ago.`},
{id:'g-join',g:'Sentences and numbers',t:'Joining sentences',s:'Że, żeby, bo, więc, chociaż and który: from short sentences to long ones.',u:['a2-10','b1-3','b1-4','b1-8'],x:`# The most useful joining words
|pl:Word|Meaning|pl:Example
|i|and|Jem i czytam.
|a|and, but (contrast)|Ja pracuję, a on śpi.
|ale|but|Chcę, ale nie mogę.
|bo, ponieważ|because|Nie idę, bo pada.
|więc, dlatego|so, that’s why|Pada, więc zostaję.
|chociaż|although|Idę, chociaż pada.
|kiedy, gdy|when|Zadzwoń, kiedy skończysz.
|jeśli|if|Jeśli chcesz, chodź z nami.
! Put a comma before *że, żeby, bo, ponieważ, ale, więc, który* and *kiedy*. In Polish it’s a rule, not a choice.
# Że or żeby?
*Że* gives a fact. *Żeby* gives a wish or a purpose. *Żeby* goes with a past form, or with the dictionary form when the person is the same.
> Wiem, że masz rację.|I know that you’re right.
> Chcę, żebyś przyszedł.|I want you to come. (to a man)
> Uczę się, żeby zdać egzamin.|I’m learning to pass the exam.
You can’t leave out *że*, as English does with “that”: *Myślę, że tak.* (I think so.)
# Który: who, which, that
*Który* takes its gender from the noun before it. It takes its case from its own half of the sentence.
|Case|pl:Masculine|pl:Feminine|pl:Example
|subject|który|która|kobieta, która tu mieszka
|object|którego, który|którą|książka, którą czytam
|genitive|którego|której|film, którego nie znam
|with|którym|którą|kolega, z którym pracuję
|in, about|którym|której|dom, w którym mieszkam
> To jest kolega, z którym pracuję.|This is the colleague I work with.
> Książka, którą czytam, jest ciekawa.|The book I’m reading is interesting.
The preposition always goes before *który*. You can’t leave *który* out.
# Repeating what someone said
Polish keeps the tense of the original words. You change only the person.
|What was said|pl:Words|pl:Repeated
|a statement|„Jestem zmęczona.”|Powiedziała, że jest zmęczona.
|a yes or no question|„Masz czas?”|Zapytał, czy mam czas.
|a question|„Gdzie mieszkasz?”|Zapytała, gdzie mieszkam.
|a request|„Zadzwoń!”|Prosił, żebym zadzwoniła.
# For a longer text or speech
|pl:Word|Meaning
|po pierwsze, po drugie|first, second
|poza tym|besides
|z jednej strony, z drugiej strony|on the one hand, on the other hand
|mimo to|even so
|moim zdaniem|in my opinion
|podsumowując|to sum up`}
];
