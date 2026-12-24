/* telc B1 style exam practice. All texts are original, so the official practice test stays unseen.
   Questions: [question, [right, wrong, wrong], why] */
window.EXAM = {
read: [
{id:'r1', t:'Notice in your building', lv:'B1', x:`Szanowni Mieszkańcy!

Informujemy, że we wtorek 14 maja od godziny 8:00 do 15:00 w całym budynku nie będzie ciepłej wody. Powodem jest wymiana starych rur w piwnicy. Zimna woda będzie dostępna przez cały dzień.

Prosimy o usunięcie rowerów i wózków z korytarza na parterze najpóźniej w poniedziałek wieczorem. Rzeczy, które zostaną na korytarzu, przeniesiemy do pomieszczenia numer 3.

W razie pytań prosimy dzwonić do administracji od poniedziałku do piątku w godzinach 9:00–13:00. W dniu remontu pod tym samym numerem będzie dyżurował hydraulik.

Przepraszamy za utrudnienia.
Administracja budynku`, q:[
['Co się stanie we wtorek?',['Nie będzie ciepłej wody.','Nie będzie żadnej wody.','Piwnica będzie zamknięta na stałe.'],'„Nie będzie ciepłej wody”, ale „zimna woda będzie dostępna”.'],
['Co mieszkańcy mają zrobić do poniedziałku wieczorem?',['Zabrać rowery z korytarza.','Zadzwonić do hydraulika.','Przenieść rzeczy do piwnicy.'],'„Prosimy o usunięcie rowerów i wózków z korytarza”.'],
['We wtorek o 14:00 można zadzwonić do hydraulika.',['Prawda','Fałsz','Brak informacji'],'Hydraulik ma dyżur „w dniu remontu”, czyli we wtorek do 15:00.']]},
{id:'r2', t:'Forum: learning Polish as an adult', lv:'B1', x:`Marta_K: Uczę się polskiego od roku. Gramatyka idzie mi nieźle, ale kiedy ktoś mówi do mnie szybko w sklepie, nic nie rozumiem. Macie jakieś rady?

Oleh: Miałem ten sam problem. Pomogło mi radio. Na początku rozumiałem może dziesięć procent, ale słuchałem codziennie rano przy śniadaniu i po trzech miesiącach było dużo lepiej. Nie zapisywałem słówek, po prostu słuchałem.

Lin: A ja radzę rozmawiać z ludźmi, nie z aplikacją. Zapisałam się na zajęcia z ceramiki w domu kultury. Byłam tam jedyną cudzoziemką, więc musiałam mówić po polsku. Najpierw się wstydziłam, ale nikt się ze mnie nie śmiał.

David: Mnie przekonały kursy intensywne. Są drogie, to prawda, ale nauczyciel od razu poprawia błędy. Samemu łatwo nauczyć się czegoś źle.`, q:[
['Z czym Marta ma problem?',['Z rozumieniem szybkiej mowy.','Z gramatyką.','Z pisaniem.'],'„Kiedy ktoś mówi do mnie szybko w sklepie, nic nie rozumiem”.'],
['Oleh, słuchając radia, …',['nie robił notatek.','zapisywał nowe słowa.','rozumiał wszystko od początku.'],'„Nie zapisywałem słówek, po prostu słuchałem”.'],
['Dlaczego Lin poszła na ceramikę?',['Żeby mówić po polsku z ludźmi.','Bo chciała zmienić zawód.','Bo kurs językowy był za drogi.'],'Lin radzi „rozmawiać z ludźmi” i podaje swój przykład.'],
['Co jest według Davida zaletą kursu?',['Nauczyciel poprawia błędy.','Niska cena.','Mało zadań domowych.'],'„Nauczyciel od razu poprawia błędy”. Kursy są drogie.']]},
{id:'r3', t:'Article: to work by bike', lv:'B1', x:`Jeszcze dziesięć lat temu Ewa Zielińska jeździła do pracy samochodem. Dziś wsiada na rower nawet wtedy, gdy pada. „Zaczęło się przypadkiem” – opowiada. – „Samochód się zepsuł, a naprawa trwała dwa tygodnie. Pożyczyłam rower od córki i odkryłam, że docieram do biura szybciej niż autem, bo omijam korki”.

Takich osób jest w dużych miastach coraz więcej. Eksperci podkreślają jednak, że wielu ludzi nadal boi się jeździć po ulicach razem z samochodami. Dlatego najważniejsza jest budowa bezpiecznych ścieżek, a nie sama moda na rowery.

Ewa widzi też wady: zimą trzeba się ciepło ubrać, a w biurze przydałby się prysznic. Mimo to nie zamierza wracać do samochodu. „Sprzedałam go w zeszłym roku i nie żałuję” – mówi.`, q:[
['Dlaczego Ewa zaczęła jeździć rowerem?',['Bo zepsuł się jej samochód.','Bo chciała schudnąć.','Bo dostała rower w prezencie.'],'„Samochód się zepsuł, a naprawa trwała dwa tygodnie”.'],
['Rowerem Ewa jedzie do pracy …',['krócej niż samochodem.','dłużej niż samochodem.','tak samo długo.'],'„Docieram do biura szybciej niż autem”.'],
['Co jest najważniejsze zdaniem ekspertów?',['Bezpieczne ścieżki rowerowe.','Moda na rowery.','Zakaz jazdy samochodem.'],'„Najważniejsza jest budowa bezpiecznych ścieżek”.'],
['Ewa chce znowu kupić samochód.',['Fałsz','Prawda','Brak informacji'],'„Nie zamierza wracać do samochodu”.']]}],
listen: [
{id:'l1', t:'Voicemail from a clinic', lv:'B1', x:`Dzień dobry, dzwonię z przychodni Zdrowie. Mam wiadomość dla pani Zofii Lis. Niestety doktor Mazur jest chory i musimy odwołać pani jutrzejszą wizytę. Najbliższy wolny termin u doktora Mazura jest dopiero w przyszły czwartek o dziewiątej trzydzieści. Jeśli zależy pani na czasie, jutro o tej samej porze może panią przyjąć doktor Wrona. Proszę oddzwonić dzisiaj do osiemnastej. Do usłyszenia.`, q:[
['Dlaczego dzwoni przychodnia?',['Lekarz nie przyjmie pacjentki jutro.','Są już wyniki badań.','Pacjentka zapomniała o wizycie.'],'Doktor Mazur jest chory, więc wizyta jest odwołana.'],
['Kiedy może przyjąć doktor Mazur?',['W przyszły czwartek.','Jutro o tej samej porze.','Dzisiaj o osiemnastej.'],'Jutro może przyjąć doktor Wrona, nie Mazur.'],
['Co pani Zofia ma zrobić?',['Oddzwonić dzisiaj.','Przyjść jutro rano.','Napisać e-mail.'],'„Proszę oddzwonić dzisiaj do osiemnastej”.']]},
{id:'l2', t:'Viewing a flat', lv:'B1', x:`Dzień dobry, ja w sprawie mieszkania. Czy jest jeszcze wolne?
Tak, jest wolne od pierwszego marca. To dwa pokoje, trzecie piętro, bez windy.
A ile wynosi czynsz?
Dwa tysiące osiemset złotych, a do tego prąd i internet. Woda jest już w cenie.
Rozumiem. Mam kota. Czy to problem?
Kot nie, ale psa bym nie chciał, bo sąsiedzi narzekali na hałas. Aha, i proszę o kaucję w wysokości jednego czynszu.
Dobrze. Czy mogę obejrzeć mieszkanie w sobotę?
W sobotę mnie nie ma. Może w niedzielę po południu?
Niedziela mi pasuje.`, q:[
['Co jest wliczone w cenę?',['Woda.','Internet.','Prąd.'],'„Woda jest już w cenie”. Prąd i internet są dodatkowo płatne.'],
['Właściciel nie zgadza się na psa.',['Prawda','Fałsz','Brak informacji'],'„Psa bym nie chciał, bo sąsiedzi narzekali na hałas”.'],
['Kiedy się spotkają?',['W niedzielę.','W sobotę.','Pierwszego marca.'],'W sobotę właściciela nie ma.']]},
{id:'l3', t:'Interview with a tram driver', lv:'B1', x:`Pani Beato, od jak dawna prowadzi pani tramwaj?
Od dwunastu lat. Wcześniej uczyłam geografii w szkole.
Skąd taka zmiana?
Szukałam spokojniejszej pracy. Wszyscy się dziwili, ale ja zawsze lubiłam prowadzić duże pojazdy. Mój tata był kierowcą ciężarówki.
Co jest najtrudniejsze?
Nie pogoda ani poranne wstawanie, chociaż zaczynam czasem o czwartej. Najtrudniejsi są piesi, którzy patrzą w telefon i nie słyszą dzwonka.
A co pani lubi najbardziej?
Pierwszy kurs w niedzielę. Miasto jeszcze śpi, a ja mam je tylko dla siebie.`, q:[
['Kim pani Beata była wcześniej?',['Nauczycielką.','Kierowcą ciężarówki.','Policjantką.'],'Uczyła geografii. Kierowcą ciężarówki był jej tata.'],
['Co jest dla niej najtrudniejsze?',['Nieuważni piesi.','Wczesne wstawanie.','Zła pogoda.'],'„Najtrudniejsi są piesi, którzy patrzą w telefon”.'],
['Dlaczego lubi niedzielne poranki?',['Bo w mieście jest spokojnie.','Bo kończy wcześniej.','Bo lepiej zarabia.'],'„Miasto jeszcze śpi”.']]}],
lang: [
{id:'g1', t:'Dialogue: calling a language school', lv:'B1', x:`– Szkoła językowa Most, dzień dobry.
– Dzień dobry, (1) zapytać o kurs polskiego na poziomie B1.
– Oczywiście. Kurs zaczyna się 3 lutego, dwa razy w tygodniu wieczorem.
– (2) A czy są jeszcze wolne miejsca?
– Tak, zostały dwa.
– Świetnie. (3)
– Tysiąc dwieście złotych za semestr. Można płacić w dwóch ratach.
– Rozumiem. (4) mogę się zapisać?
– Przez formularz na stronie albo osobiście w sekretariacie.
– Dobrze, zapiszę się dziś wieczorem. Dziękuję za pomoc.
– (5) Do widzenia.`, q:[
['Luka 1',['chciałabym','wolałam','musiałabyś'],'Uprzejme pytanie: chciałabym zapytać.'],
['Luka 2',['Pasuje mi.','Nie szkodzi.','Przykro mi.'],'Reakcja na termin: pasuje mi.'],
['Luka 3',['Ile kosztuje kurs?','Gdzie jest szkoła?','Kto prowadzi zajęcia?'],'Odpowiedź podaje cenę.'],
['Luka 4',['Jak','Kiedy','Czemu'],'Odpowiedź mówi, w jaki sposób: przez formularz.'],
['Luka 5',['Nie ma za co.','Nawzajem życzę.','Smacznego.'],'Odpowiedź na „dziękuję za pomoc”.']]},
{id:'g2', t:'Letter: a faulty delivery', lv:'B1', x:`Szanowni Państwo,

piszę w sprawie zamówienia, (1) złożyłam 5 marca w Państwa sklepie internetowym. Wczoraj otrzymałam paczkę, ale niestety lampa była uszkodzona. (2) tego w pudełku nie było instrukcji.

Proszę (3) wymianę lampy na nową albo o zwrot pieniędzy. W załączniku przesyłam zdjęcia, na (4) widać uszkodzenie. Chciałabym również wiedzieć, (5) muszę sama zapłacić za odesłanie paczki.

Będę wdzięczna (6) szybką odpowiedź.

Z poważaniem
Irena Malik`, q:[
['Luka 1',['które','która','którego'],'Zamówienie jest rodzaju nijakiego, biernik: które.'],
['Luka 2',['Oprócz','Mimo','Według'],'Oprócz tego znaczy „besides”.'],
['Luka 3',['o','na','za'],'Prosić o + biernik.'],
['Luka 4',['których','które','którymi'],'Na + miejscownik liczby mnogiej: na których.'],
['Luka 5',['czy','że','żeby'],'Pytanie zależne tak/nie: czy.'],
['Luka 6',['za','o','dla'],'Wdzięczny za + biernik.']]}],
write: [
{id:'w1', t:'Email about a rented flat', task:'You rent a flat. The heating has not worked for three days. Write a semi-formal email to the owner, pan Adamski.', pts:['what the problem is and since when','how it affects you','what you expect and when you are at home'], model:`Szanowny Panie,

piszę, ponieważ od trzech dni nie działa ogrzewanie w mieszkaniu przy ulicy Długiej. Kaloryfery są zimne we wszystkich pokojach.

W mieszkaniu jest tylko piętnaście stopni. Pracuję z domu, więc to dla mnie duży problem, a wczoraj się przeziębiłam.

Bardzo proszę o przysłanie fachowca jak najszybciej. Jestem w domu codziennie po szesnastej, a w sobotę przez cały dzień. Czy mógłby Pan do mnie zadzwonić i potwierdzić termin?

Z góry dziękuję za pomoc.

Z poważaniem
Alex Smith`},
{id:'w2', t:'Email about a course', task:'You saw an advert for a weekend first-aid course. Write a semi-formal email to the organiser.', pts:['why you are interested','what you want to know about the course (at least two questions)','your level of Polish and whether that is a problem'], model:`Szanowni Państwo,

piszę w sprawie weekendowego kursu pierwszej pomocy. Pracuję z dziećmi, dlatego chciałabym wiedzieć, co robić w razie wypadku.

Mam kilka pytań. Ile kosztuje kurs i czy można zapłacić przelewem? Chciałabym też zapytać, czy na końcu dostanę zaświadczenie, ponieważ potrzebuję go w pracy.

Mieszkam w Polsce od czterech lat i mówię po polsku na poziomie średnim. Dużo rozumiem, ale czasami proszę o powtórzenie. Czy to będzie problem?

Czekam na odpowiedź.

Pozdrawiam serdecznie
Alex Smith`},
{id:'w3', t:'Email to a friend about a new job', task:'You have just started a new job. Write an email to your Polish friend Kasia.', pts:['what the job is and how you found it','what you like and what is difficult','suggest meeting and propose a time'], model:`Cześć Kasiu!

Mam świetną wiadomość: od poniedziałku pracuję w nowej firmie! Zajmuję się obsługą klienta. Ofertę znalazłam w internecie, a rozmowa kwalifikacyjna była po polsku.

Najbardziej podoba mi się zespół, bo wszyscy są bardzo pomocni. Trudne są rozmowy przez telefon, ponieważ niektórzy klienci mówią bardzo szybko. Mam jednak nadzieję, że z czasem będzie łatwiej.

Dawno się nie widziałyśmy. Może spotkamy się w sobotę o piątej w tej kawiarni na Kazimierzu? Napisz, czy ci pasuje.

Ściskam
Alex`}],
speak: [
{id:'s1', t:'Describe a photo', prep:'Open any photo with people on your phone. Take one minute to look at it, then speak for two minutes.', pts:['Who is there, and where are they?','What are they doing, and what are they wearing?','How do they feel? Why do you think so?','Does it remind you of something in your life?'], help:'Na zdjęciu widzę… · Na pierwszym planie… · Po lewej stronie… · Wydaje mi się, że… · To mi przypomina…'},
{id:'s2', t:'Your experience: moving to a new country', prep:'Answer each question with at least three sentences.', pts:['Dlaczego przyjechała pani / przyjechał pan do Polski?','Co było najtrudniejsze na początku?','Kto lub co pani / panu pomogło?','Co by pani / pan poradził(a) komuś, kto dopiero przyjeżdża?'], help:'Na początku… · Najtrudniejsze było… · Dzięki… · Na twoim miejscu… · Z mojego doświadczenia…'},
{id:'s3', t:'Two-minute talk: living in a city or a village', prep:'Take five minutes to write key words, not sentences. Then speak for two minutes.', pts:['advantages of a city, with an example','advantages of a village, with an example','where you grew up and what it was like','where you would like to live and why'], help:'Chciałabym opowiedzieć o… · Z jednej strony… z drugiej strony… · Dobrym przykładem jest… · Podsumowując…'},
{id:'s4', t:'Two-minute talk: healthy living at work', prep:'Take five minutes to write key words, not sentences. Then speak for two minutes.', pts:['what makes work unhealthy today','what an employer can do','what each person can do','what you do yourself'], help:'W dzisiejszych czasach… · Po pierwsze… · Zamiast… · Powinniśmy… · Moim zdaniem…'},
{id:'s5', t:'Discussion: phones at the table', prep:'Read the three opinions. Best done with another person. Alone, argue for one opinion for a minute, then against it.', pts:['„Telefon przy obiedzie niszczy rozmowę”.','„To nic złego, wszyscy tak robią”.','„Zakazy nie działają, trzeba dawać przykład”.'], help:'Zgadzam się z… · Nie do końca, bo… · A co ty o tym myślisz? · Masz rację, ale… · Myślę, że doszliśmy do porozumienia.'}]
};
