/* State B1 certificate exam: one full practice paper in the official layout. All texts are original, so the official past papers stay unseen.
   q: [prompt, options (right first) | accepted answers a|b | index into sel, why, own recording] */
window.STATE = {
listen: [
{id:'pl1', t:'Task I: short statements', pt:.5, plays:1, how:'You hear each statement once. Choose what fits.', q:[
['Kto to mówi?',['kelner','lekarz','kierowca'],'„Czy podać już rachunek?”','Czy podać już rachunek, czy życzą sobie państwo jeszcze deser?'],
['Gdzie słychać ten komunikat?',['na dworcu','w kinie','w banku'],'Mowa o pociągu i peronie.','Pociąg do Rzeszowa odjedzie z toru drugiego przy peronie trzecim.'],
['Mówiąca osoba …',['odmawia.','zaprasza.','gratuluje.'],'„Niestety, nie dam rady”.','Bardzo dziękuję za propozycję, ale niestety w sobotę nie dam rady.'],
['O której zaczyna się zebranie?',['o 10:30','o 11:30','o 10:00'],'Wpół do jedenastej to 10:30.','Przypominam, że zebranie zaczyna się o wpół do jedenastej.'],
['Kobieta jest …',['zadowolona.','zła.','znudzona.'],'„Lepiej, niż myślałam”.','Poszło mi dużo lepiej, niż myślałam. Zdałam!'],
['Co jest zepsute?',['winda','światło','drzwi'],'„Znowu musimy iść po schodach”, bo winda stoi.','Winda znowu stoi, więc musimy iść po schodach na piąte piętro.'],
['Ten człowiek prosi o …',['ciszę.','pomoc.','pieniądze.'],'„Mówić trochę ciszej”.','Przepraszam, czy mogliby państwo mówić trochę ciszej? Dziecko już śpi.'],
['Jaka będzie jutro pogoda?',['Rano deszcz, potem słońce.','Cały dzień deszcz.','Rano słońce, potem deszcz.'],'Deszcz jest „tylko do południa”.','Jutro popada tylko do południa, a potem wyjdzie słońce.'],
['Ile osób przyjdzie na kolację?',['sześć','cztery','osiem'],'Miało być osiem, dwie nie przyjdą.','Miało nas być osiem osób, ale Ania i Marek są chorzy i nie przyjdą.'],
['Mężczyzna radzi, żeby …',['jechać metrem.','wziąć taksówkę.','iść pieszo.'],'„Na twoim miejscu pojechałbym metrem”.','Na twoim miejscu pojechałbym metrem. Taksówka stanie w korku.'],
['Do kogo mówi ta kobieta?',['do ucznia','do klienta','do szefa'],'Mowa o pracy domowej i zeszycie.','Znowu nie masz pracy domowej? Proszę, pokaż mi zeszyt.'],
['Co zrobiła mówiąca osoba?',['Zapomniała kluczy.','Zgubiła telefon.','Spóźniła się na pociąg.'],'Klucze zostały w biurze.','O nie, klucze zostały na biurku w pracy! Nie wejdziemy do domu.'],
['Sklep jest dziś otwarty …',['krócej niż zwykle.','dłużej niż zwykle.','tak jak zwykle.'],'Zwykle do dwudziestej, dziś do szesnastej.','Dzisiaj sklep jest czynny wyjątkowo do szesnastej, a nie do dwudziestej.'],
['Mężczyzna …',['przeprasza za spóźnienie.','przeprasza za hałas.','przeprasza za pomyłkę.'],'„Czekacie już pół godziny”.','Bardzo mi przykro, że czekacie już pół godziny. Uciekł mi autobus.']]},
{id:'pl2', t:'Task II: dialogues', pt:1, plays:2, how:'Six short dialogues. You can play each one twice.', q:[
['Kiedy klientka odbierze buty?',['w czwartek','we wtorek','w środę'],'Na środę nie będą gotowe.','Dzień dobry, czy moje buty będą gotowe na środę? Niestety nie, szewc jest na urlopie do wtorku. Zapraszam w czwartek. Trudno, przyjdę w czwartek.'],
['Dlaczego Paweł nie kupi tego roweru?',['Jest dla niego za mały.','Jest za drogi.','Nie podoba mu się kolor.'],'Cena i kolor są w porządku.','I jak ten rower, Paweł? Cena dobra, kolor też mi się podoba. To bierzesz? Nie, kolana mam prawie przy uszach. Muszę poszukać większego.'],
['Gdzie spotkają się przyjaciółki?',['przed teatrem','w kawiarni','na przystanku'],'W kawiarni nie będzie miejsca.','To co, najpierw kawiarnia? W piątek nigdy nie ma tam miejsca. Spotkajmy się od razu przed teatrem. Dobrze, przystanek jest obok, więc zdążę.'],
['Co mężczyzna musi przynieść?',['zdjęcie','paszport','umowę'],'Umowę i paszport już ma.','Mam paszport i umowę o pracę. Dobrze, brakuje jeszcze aktualnego zdjęcia. Ojej, to wrócę jutro.'],
['Kto zostanie z dziećmi?',['dziadek','babcia','sąsiadka'],'Babcia ma lekarza, więc zostanie dziadek.','Mamo, zostaniesz jutro z dziećmi? Rano mam wizytę u lekarza. A sąsiadka? Sąsiadka wyjechała. Ale tata będzie w domu, chętnie się nimi zajmie. Super, dzieci uwielbiają dziadka.'],
['Co kobieta myśli o nowej pracy?',['Jest ciekawa, ale męcząca.','Jest łatwa i nudna.','Jest źle płatna.'],'Podoba jej się, ale wieczorem nie ma siły.','Jak nowa praca? Codziennie uczę się czegoś nowego, bardzo mi się podoba. To świetnie! Tak, tylko wieczorem nie mam już na nic siły.']]},
{id:'pl3', t:'Task III: interview with a baker', pt:1, plays:2, how:'Listen to the interview twice, then answer.', x:`Pani Halino, skąd pomysł na własną piekarnię?
Przez dwadzieścia lat byłam księgową. Kiedy moja firma się przeniosła do innego miasta, nie chciałam wyjeżdżać. Piekłam chleb dla rodziny, potem dla sąsiadów, a w końcu ktoś zapytał, czy może zapłacić.
O której zaczyna pani pracę?
O drugiej w nocy. Najgorsze były pierwsze miesiące, teraz mój organizm się przyzwyczaił. Kładę się spać o osiemnastej.
Ktoś pani pomaga?
Syn. Bałam się, że będziemy się kłócić, ale on zajmuje się sprzedażą, a ja piekę. Każdy ma swoje zadania i to działa.
Co klienci kupują najczęściej?
Myślałam, że będą to słodkie bułki, ale najszybciej znika zwykły chleb żytni.
Jakie ma pani plany?
Wszyscy pytają o drugi sklep. Nie chcę. Wolałabym prowadzić warsztaty pieczenia dla dzieci.`, q:[
['Dlaczego pani Halina odeszła z zawodu księgowej?',['Firma przeniosła się do innego miasta.','Źle zarabiała.','Nie lubiła liczyć.'],'Nie chciała wyjeżdżać razem z firmą.'],
['Pani Halina chodzi spać …',['o 18:00.','o 2:00.','o 20:00.'],'O drugiej w nocy zaczyna pracę.'],
['Czym zajmuje się syn?',['sprzedażą','pieczeniem','rachunkami'],'„On zajmuje się sprzedażą, a ja piekę”.'],
['Najlepiej sprzedaje się …',['chleb żytni.','ciasto.','słodkie bułki.'],'„Najszybciej znika zwykły chleb żytni”.'],
['W przyszłości pani Halina chce …',['uczyć dzieci piec.','otworzyć drugi sklep.','napisać książkę.'],'Drugiego sklepu nie chce.']]},
{id:'pl4', t:'Task IV: talk with a mountain guide', pt:1, plays:2, how:'Mark TAK if the sentence agrees with the recording, NIE if it does not.', yn:1, x:`Panie Jerzy, jest pan przewodnikiem w Tatrach od piętnastu lat. Co pakują turyści, a czego nie potrzebują?
Za dużo ubrań, a za mało wody. Widziałem kiedyś pana z żelazkiem w plecaku!
Kiedy najlepiej jechać w góry?
Większość ludzi wybiera sierpień, a ja polecam wrzesień. Jest spokojniej i pogoda bywa bardziej stabilna.
Czy początkujący mogą iść sami?
Na łatwy szlak w dolinie tak. Wyżej lepiej z kimś doświadczonym. Zawsze trzeba powiedzieć komuś, dokąd się idzie.
Bał się pan kiedyś?
Oczywiście. Raz w czasie burzy czekaliśmy cztery godziny w małej jaskini. Nikomu nic się nie stało, ale długo o tym myślałem.
A gdzie pan spędza urlop?
Nad morzem. Żona mówi, że w domu nie może już słuchać o górach.`, q:[
['Turyści często biorą za mało wody.','TAK','„Za dużo ubrań, a za mało wody”.'],
['Pan Jerzy uważa, że najlepszy miesiąc to sierpień.','NIE','On poleca wrzesień.'],
['Początkujący nie powinni sami chodzić po żadnym szlaku.','NIE','Na łatwy szlak w dolinie mogą iść sami.'],
['Warto powiedzieć komuś, jaką trasę wybieramy.','TAK','„Zawsze trzeba powiedzieć komuś, dokąd się idzie”.'],
['Podczas burzy ktoś był ranny.','NIE','„Nikomu nic się nie stało”.'],
['Pan Jerzy na urlop wyjeżdża nad morze.','TAK','„Nad morzem”.']]},
{id:'pl5', t:'Task V: four opinions on working hours', pt:1, plays:2, how:'Four people talk about a four-day working week. Match each opinion to a person. One person can fit more than once.', sel:['Osoba 1','Osoba 2','Osoba 3','Osoba 4'], x:`Osoba pierwsza. U nas w firmie spróbowaliśmy i nikt nie chce wracać do pięciu dni. Mam wreszcie czas dla córki, a pracę kończę tak samo jak wcześniej.
Osoba druga. Jestem pielęgniarką. Dla biura to może dobry pomysł, ale kto zajmie się pacjentami w piątek? Najpierw trzeba zatrudnić więcej ludzi.
Osoba trzecia. Prowadzę mały sklep. Gdybym zamykała w piątki, straciłabym najlepszych klientów. Dla mnie to po prostu za drogie.
Osoba czwarta. Wolę pracować pięć dni, ale krócej. Po dziesięciu godzinach przy komputerze jestem do niczego. Poza tym lubię widywać kolegów codziennie.`, q:[
['Ma więcej czasu dla rodziny.',0,'„Mam wreszcie czas dla córki”.'],
['Boi się, że straci klientów.',2,'Sklep byłby zamknięty w piątki.'],
['Uważa, że brakuje pracowników.',1,'„Trzeba zatrudnić więcej ludzi”.'],
['Woli krótsze dni pracy.',3,'„Wolę pracować pięć dni, ale krócej”.'],
['Zna taki system z własnej firmy.',0,'„U nas w firmie spróbowaliśmy”.'],
['Lubi codzienny kontakt z kolegami.',3,'„Lubię widywać kolegów codziennie”.']]}],
read: [
{id:'pr1', t:'Task I: short texts', pt:1, how:'Read each short text and choose the right ending.', q:[
['„Zgubiono czarną rękawiczkę na przystanku Plac Wolności. Znalazcę proszę o telefon.”\nAutor …',['szuka swojej rzeczy.','znalazł rękawiczkę.','sprzedaje rękawiczki.'],'„Zgubiono” znaczy, że autor nie ma rękawiczki.'],
['„Basen nieczynny do odwołania. Siłownia działa bez zmian.”\nDziś można …',['ćwiczyć na siłowni.','pływać.','kupić bilet na basen.'],'Zamknięty jest tylko basen.'],
['„Kasiu, obiad w lodówce, podgrzej sobie. Wrócę po ósmej. Mama”\nKasia ma …',['podgrzać jedzenie.','ugotować obiad.','czekać z obiadem na mamę.'],'„Podgrzej sobie”.'],
['„Bilety ulgowe tylko z ważną legitymacją. Bez dokumentu obowiązuje cena normalna.”\nBez legitymacji …',['trzeba zapłacić więcej.','nie można wejść.','wejście jest bezpłatne.'],'Obowiązuje cena normalna, czyli wyższa.'],
['„Zamienię dużą szafę na biurko. Odbiór własny, drugie piętro.”\nAutor …',['chce dostać biurko.','kupi szafę.','przywiezie szafę do domu.'],'Oddaje szafę, a chce biurko.']]},
{id:'pr2', t:'Task II: the clockmaker', pt:1, yn:1, how:'Mark TAK if the sentence agrees with the text, NIE if it does not.', x:`W małym warsztacie przy ulicy Młyńskiej słychać tylko tykanie. Pan Stefan naprawia zegary od czterdziestu lat. Zawodu nauczył go wujek, bo ojciec wolał, żeby syn został inżynierem.

Jeszcze niedawno pan Stefan myślał o zamknięciu warsztatu. Klientów było coraz mniej, bo każdy sprawdza godzinę w telefonie. Wszystko się zmieniło, kiedy wnuczka zaczęła nagrywać krótkie filmy z jego pracy. Dziś ogląda je kilkadziesiąt tysięcy osób, a na naprawę trzeba czekać dwa miesiące.

Najczęściej przychodzą ludzie, którzy znaleźli stary zegar po dziadkach. „Czasem naprawa kosztuje więcej niż sam zegar, i zawsze o tym uczciwie mówię” – opowiada pan Stefan. – „Prawie nikt nie rezygnuje. Dla nich to pamiątka”.

Od września w warsztacie uczy się dwoje młodych ludzi. Pan Stefan nie wie jeszcze, czy zostaną, ale cieszy się, że ktoś w ogóle zapytał.`, q:[
['Pana Stefana nauczył zawodu ojciec.','NIE','Nauczył go wujek.'],
['Kilka lat temu klientów ubywało.','TAK','„Klientów było coraz mniej”.'],
['Filmy nagrywa wnuczka.','TAK','„Wnuczka zaczęła nagrywać krótkie filmy”.'],
['Zegar można naprawić od razu.','NIE','Trzeba czekać dwa miesiące.'],
['Pan Stefan ukrywa przed klientami wysokie koszty.','NIE','„Zawsze o tym uczciwie mówię”.'],
['Nie wiadomo, czy uczniowie zostaną w warsztacie.','TAK','„Nie wie jeszcze, czy zostaną”.']]},
{id:'pr3', t:'Task III: missing fragments', pt:1, how:'Seven fragments were cut from the text. Choose the right one for each gap. One is not needed.', sel:['A. która stoi w garażu przez cały rok','B. że wszystko musi być nowe','C. a potem oddać ją czystą','D. ponieważ nie mają na nie miejsca','E. zamiast kupować własną','F. jeśli coś się zepsuje','G. dlatego czasem trzeba czekać','H. gdzie można dobrze zjeść'], x:`W naszej dzielnicy działa biblioteka, ale nie książek, tylko rzeczy. Można tu wypożyczyć wiertarkę, (1). Pomysł jest prosty: po co płacić za maszynę, (2)?

Rzeczy przynoszą sami mieszkańcy. Niektórzy oddają sprzęt, (3) w małych mieszkaniach. Wypożyczenie jest bezpłatne. Trzeba tylko dobrze opiekować się rzeczą, (4).

A co, (5)? W każdy wtorek dyżuruje pan Leon, który potrafi naprawić prawie wszystko. Największą popularnością cieszy się namiot, (6) nawet trzy tygodnie.

Organizatorzy mówią, że chcą zmienić nasze myślenie. Nie jest prawdą, (7), żeby dobrze działało.`, q:[
['Luka 1',4,'Wypożyczyć „zamiast kupować własną”.'],['Luka 2',0,'„Maszynę, która stoi”.'],['Luka 3',3,'Powód: brak miejsca.'],['Luka 4',2,'Opiekować się i oddać czystą.'],['Luka 5',5,'„A co, jeśli coś się zepsuje?”'],['Luka 6',6,'Skutek popularności: trzeba czekać.'],['Luka 7',1,'„Nie jest prawdą, że…”']]},
{id:'pr4', t:'Task IV: questions and answers', pt:1, how:'An interview with a city beekeeper. Match each question to its answer. One answer is not needed.', sel:['A. Osiem lat temu. Najpierw miałam jeden ul na dachu biura.','B. Około dwudziestu kilogramów z jednego ula w dobrym roku.','C. Prawie nigdy. Pszczoły są spokojne, jeśli nikt im nie przeszkadza.','D. Tak, i to bardzo. W parkach kwiaty są od marca do października.','E. Zimą śpią? Nie, siedzą razem i się ogrzewają, a ja im nie przeszkadzam.','F. Najpierw kurs, potem rozmowa z sąsiadami, a dopiero na końcu zakupy.','G. Głównie znajomym, a resztę oddaję na szkolne festyny.','H. Autobusem numer sto dwadzieścia, wysiada się przy moście.'], q:[
['Od kiedy ma pani pszczoły?',0,'„Osiem lat temu”.'],['Czy w mieście jest im dobrze?',3,'W parkach długo są kwiaty.'],['Czy często panią żądlą?',2,'„Prawie nigdy”.'],['Ile miodu pani zbiera?',1,'Odpowiedź podaje kilogramy.'],['Komu sprzedaje pani miód?',6,'„Głównie znajomym”.'],['Co pszczoły robią zimą?',4,'Siedzą razem i się ogrzewają.'],['Od czego zacząć, jeśli chcę mieć ul?',5,'Kolejne kroki: kurs, sąsiedzi, zakupy.']]},
{id:'pr5', t:'Task V: the best word', pt:.5, how:'Choose the word that fits best in each gap.', x:`Przeprowadzka to duży (1). Najlepiej zacząć (2) kilka tygodni wcześniej. Na początku warto (3) listę rzeczy, których już nie potrzebujemy. Część można sprzedać, a część (4) komuś, komu się przydadzą.

Kartony trzeba dobrze (5), żeby później łatwo znaleźć na przykład kubki. Najcięższe rzeczy pakujemy do małych pudełek, bo duże mogą być za (6). Dobrze jest też (7) znajomych o pomoc.

W nowym mieszkaniu najpierw (8) łóżko, bo po całym dniu każdy jest (9). Na resztę przyjdzie (10).`, q:[
['Luka 1',['stres','straszny','zmęczony'],'Potrzebny jest rzeczownik: duży stres.'],['Luka 2',['przygotowania','wydarzenia','wspomnienia'],'Zacząć przygotowania.'],['Luka 3',['zrobić','stać','wziąć'],'Zrobić listę.'],['Luka 4',['oddać','odebrać','odpocząć'],'Oddać komuś.'],['Luka 5',['podpisać','przepisać','zapisać się'],'Podpisać karton.'],['Luka 6',['ciężkie','głośne','kwaśne'],'Duże i ciężkie pudełka trudno nieść.'],['Luka 7',['poprosić','zapytać się','powiedzieć'],'Poprosić kogoś o pomoc.'],['Luka 8',['składamy','sprzątamy','otwieramy'],'Składamy meble, na przykład łóżko.'],['Luka 9',['zmęczony','męczący','zmęczenie'],'Człowiek jest zmęczony, praca jest męcząca.'],['Luka 10',['czas','godzina','termin'],'„Na resztę przyjdzie czas”.']]}],
gram: [
{id:'pg1', t:'Task I: case forms', pt:.5, how:'Choose the correct form.', q:[
['Od roku interesuję się ___.',['polską historią','polskiej historii','polską historię'],'Interesować się + narzędnik.'],['Nie mam ___ na długie zakupy.',['czasu','czas','czasem'],'Nie mieć + dopełniacz.'],['Wczoraj poznałam ___.',['twoich sąsiadów','twoi sąsiedzi','twoim sąsiadom'],'Poznać + biernik; męskoosobowy jak dopełniacz.'],['Pomagam ___ w przeprowadzce.',['starszej siostrze','starszą siostrę','starszej siostry'],'Pomagać + celownik.'],['Rozmawialiśmy o ___.',['nowych przepisach','nowe przepisy','nowymi przepisami'],'Rozmawiać o + miejscownik.'],['W tym biurze pracuje pięć ___.',['osób','osoby','osobami'],'Od pięciu w górę: dopełniacz liczby mnogiej.'],['Ci ___ są bardzo cierpliwi.',['młodzi lekarze','młode lekarze','młodych lekarzy'],'Forma męskoosobowa: młodzi.'],['Zadzwoń do ___ po obiedzie.',['niego','jego','go'],'Po przyimku: niego.'],['Kupiłem ___ w antykwariacie.',['tę książkę','ta książka','tej książki'],'Kupić + biernik.'],['Idziemy na kawę z ___.',['nimi','ich','nich'],'Z + narzędnik: nimi.']]},
{id:'pg2', t:'Task II: connecting words', pt:.5, how:'Fill each gap with a word from the box. One word is not needed.', sel:['ponieważ','chociaż','więc','zanim','żeby','albo'], q:[
['Nie poszłam do pracy, ___ miałam gorączkę.',0,'Podajemy powód.'],['___ padał deszcz, wyszliśmy na długi spacer.',1,'Kontrast: deszcz, a jednak spacer.'],['Spóźniłem się na autobus, ___ musiałem wziąć taksówkę.',2,'Podajemy skutek.'],['Zamknij okna, ___ wyjdziesz z domu.',3,'Najpierw okna, potem wyjście.'],['Zadzwoniłem do niej, ___ zapytać o zdrowie.',4,'Cel: żeby + bezokolicznik.']]},
{id:'pg3', t:'Task III: comparing', pt:.5, how:'Choose the correct form.', q:[
['Ten telefon jest ___ niż tamten.',['droższy','drogszy','bardziej droższy'],'Drogi, droższy.'],['To był ___ film, jaki widziałam w tym roku.',['najlepszy','najdobrzejszy','lepszy'],'Dobry, lepszy, najlepszy.'],['Mów trochę ___, bo cię nie słyszę.',['głośniej','głośniejszy','głośna'],'Przysłówek opisuje, jak ktoś mówi.'],['Dzisiaj czuję się ___ niż wczoraj.',['gorzej','gorszy','źlej'],'Źle, gorzej.'],['Pociągiem dojedziesz tam ___.',['najszybciej','najszybszy','najszybsze'],'Szybko, szybciej, najszybciej.']]},
{id:'pg4', t:'Task IV: verb forms', pt:.5, how:'Write the verbs from the brackets in the present or past tense.', x:`Zwykle (1. wstawać – ja) o szóstej i od razu (2. jeść – ja) śniadanie. Moi koledzy (3. jeździć) do pracy samochodem, a my z siostrą (4. woleć) tramwaj. Siostra zawsze (5. czytać) po drodze gazetę.

Wczoraj tramwaje nie (6. kursować), więc siostra (7. zadzwonić) po taksówkę. Kierowca (8. opowiadać) nam o dawnym Krakowie i nie (9. chcieć) napiwku. Koledzy w pracy nie (10. móc) w to uwierzyć.`, q:[
['1. wstawać','wstaję','Czasowniki na -awać: wstaję.'],['2. jeść','jem','Ja jem.'],['3. jeździć','jeżdżą','Oni jeżdżą.'],['4. woleć','wolimy','My wolimy.'],['5. czytać','czyta','Ona czyta.'],['6. kursować','kursowały','Tramwaje: forma niemęskoosobowa.'],['7. zadzwonić','zadzwoniła','Siostra zadzwoniła.'],['8. opowiadać','opowiadał','Kierowca opowiadał.'],['9. chcieć','chciał','Nie chciał.'],['10. móc','mogli','Koledzy: forma męskoosobowa mogli.']]},
{id:'pg5', self:1, t:'Task V: ask the question', pt:.5, how:'Write a question about the part in „quotation marks”.', q:[
['Ania jedzie do Lublina „w piątek”.','Kiedy Ania jedzie do Lublina|Kiedy jedzie Ania do Lublina|Kiedy do Lublina jedzie Ania','Pytamy o czas: kiedy.'],['Ten płaszcz kosztuje „trzysta złotych”.','Ile kosztuje ten płaszcz|Ile ten płaszcz kosztuje','Pytamy o cenę: ile.'],['Piotr rozmawia „z nauczycielką”.','Z kim rozmawia Piotr|Z kim Piotr rozmawia','Z + narzędnik: z kim.'],['Szukam „kluczy”.','Czego szukasz|Czego pani szuka|Czego pan szuka|Czego szukam','Szukać + dopełniacz: czego.'],['To jest rower „mojego brata”.','Czyj to jest rower|Czyj to rower|Czyj jest ten rower|Czyj jest to rower','Pytamy o właściciela: czyj.']]},
{id:'pg6', self:1, t:'Task VI: say it another way', pt:1, how:'Rewrite each sentence with the word in brackets, keeping the meaning.', q:[
['Nie kupiłem biletu, bo nie miałem pieniędzy. (DLATEGO)','Nie miałem pieniędzy, dlatego nie kupiłem biletu','Najpierw przyczyna, potem dlatego + skutek.'],['Lekarz powiedział do mnie: „Proszę dużo pić”. (ŻEBY)','Lekarz powiedział, żebym dużo pił|Lekarz powiedział, żebym dużo piła|Lekarz powiedział mi, żebym dużo pił|Lekarz powiedział mi, żebym dużo piła','Żeby łączy się z końcówką osoby: żebym.'],['Musimy zarezerwować stolik. (TRZEBA)','Trzeba zarezerwować stolik','Trzeba + bezokolicznik.'],['Znany architekt zaprojektował ten dom. (ZOSTAŁ)','Ten dom został zaprojektowany przez znanego architekta|Ten dom przez znanego architekta został zaprojektowany','Strona bierna: został + imiesłów + przez.'],['Ola zapytała: „Sklep jest otwarty?” (CZY)','Ola zapytała, czy sklep jest otwarty','Pytanie zależne: czy.']]},
{id:'pg7', t:'Task VII: aspect and mood', pt:.5, how:'Choose the correct form.', q:[
['Wczoraj przez cały wieczór ___ książkę.',['czytałam','przeczytałam','przeczytam'],'Długa czynność: niedokonany.'],['Jutro na pewno ___ do ciebie.',['napiszę','pisałam','napisałam'],'Jednorazowo w przyszłości: napiszę.'],['Nie ___ okna, jest zimno!',['otwieraj','otwórz','otwierasz'],'Po „nie” zwykle niedokonany tryb rozkazujący.'],['Gdybym miała więcej czasu, ___ się codziennie.',['uczyłabym','uczyłam','uczę'],'Gdyby + tryb przypuszczający.'],['Codziennie ___ chleb w tej piekarni.',['kupuję','kupię','kupiłam'],'Powtarzanie: niedokonany.'],['Kiedy wróciłem do domu, żona już ___ obiad.',['ugotowała','ugotuje','gotuje'],'Czynność skończona wcześniej.'],['Bardzo proszę ___.',['usiąść','usiadł','usiądzie'],'Proszę + bezokolicznik.'],['Niech pani ___ jutro rano.',['zadzwoni','zadzwonić','zadzwoniła'],'Niech + trzecia osoba.'],['Przestań ___!',['krzyczeć','krzyknąć','krzyczysz'],'Przestać + bezokolicznik niedokonany.'],['Czy ___ pan mi pomóc?',['mógłby','mogłaby','móc'],'Pan: mógłby.']]},
{id:'pg8', t:'Task VIII: prepositions', pt:.5, how:'Fill each gap with a word from the box. One word is not needed.', sel:['od','nad','dla','bez','przez','przed'], q:[
['Czekam na odpowiedź ___ dwóch tygodni.',0,'Od + dopełniacz: początek czasu.'],['W lipcu pojedziemy ___ morze.',1,'Nad + biernik: kierunek.'],['Kupiłam ten prezent ___ babci, bo ma jutro urodziny.',2,'Dla + dopełniacz.'],['Kawę piję zawsze ___ cukru.',3,'Bez + dopełniacz.'],['Szliśmy ___ park prawie godzinę.',4,'Przez + biernik.']]}],
write: [
{id:'pw1', t:'Set I: a thank-you card and a review', two:[
['Write a card to a neighbour who watered your plants while you were away.',30,`Droga Pani Zosiu!

Bardzo dziękuję za podlewanie moich kwiatów w czasie urlopu. Wyglądają pięknie! Przywiozłam dla Pani mały prezent z gór. Zapraszam w sobotę na kawę i ciasto.

Serdecznie pozdrawiam
Alex spod piątki`],
['Write a review of a restaurant for a local website. Describe the place, the food and the service, say what could be better and who you recommend it to.',160,`W zeszły piątek po raz pierwszy poszłam z przyjaciółmi do restauracji „Pod Lipą”. Lokal znajduje się przy spokojnej ulicy niedaleko rynku. W środku jest przytulnie: drewniane stoły, ciepłe światło i dużo roślin.

Zamówiliśmy zupę grzybową, pierogi ze szpinakiem i pieczoną rybę. Najbardziej smakowała mi zupa, ponieważ była gorąca i aromatyczna. Pierogi też były dobre, ale porcja mogłaby być większa. Na deser wzięliśmy szarlotkę, która była naprawdę domowa.

Kelnerka była uprzejma i cierpliwie odpowiadała na nasze pytania. Niestety na główne danie czekaliśmy prawie godzinę. Myślę, że w weekend powinno tam pracować więcej osób.

Ceny są średnie. Za obiad z deserem i herbatą zapłaciłam osiemdziesiąt złotych. Uważam, że to uczciwa cena, ponieważ wszystkie dania były świeże i ładnie podane.

Polecam to miejsce parom i małym grupom, które lubią polską kuchnię i nie muszą się spieszyć. Jeżeli wybieracie się tam w piątek, najlepiej wcześniej zarezerwować stolik. Ja na pewno jeszcze tam wrócę, bo chciałabym spróbować naleśników.`]]},
{id:'pw2', t:'Set II: an advert and an email', two:[
['Write an online advert: you want to find someone to practise Polish conversation with.',40,`Szukam osoby do rozmów po polsku. Mówię na poziomie średnim i chcę mówić swobodniej. Możemy spotykać się raz w tygodniu w kawiarni w centrum. W zamian pomogę w nauce angielskiego. Interesuję się filmem i gotowaniem. Proszę o kontakt przez portal.`],
['Write an email to a friend who is moving to your city. Describe a good area to live in, say how to look for a flat, and give advice for the first weeks.',160,`Cześć Marto!

Bardzo się cieszę, że przeprowadzasz się do Krakowa! Pytasz, gdzie najlepiej zamieszkać. Moim zdaniem dobrym wyborem są Dębniki. To spokojna dzielnica blisko Wisły, a do centrum można dojść pieszo. Czynsze nie są niskie, ale znajdziesz tam sklepy, przychodnię i dużo zieleni.

Mieszkania najlepiej szukać w internecie, ale nigdy nie płać, zanim nie zobaczysz go na żywo. Przeczytaj też dokładnie umowę i zapytaj, ile wynoszą opłaty zimą. Jeżeli chcesz, mogę pójść z tobą na oglądanie.

W pierwszych tygodniach kup bilet miesięczny, bo wychodzi taniej niż pojedyncze. Warto też od razu zapisać się do lekarza, a nie dopiero wtedy, kiedy zachorujesz. I nie siedź sama w domu! W mojej okolicy działa dom kultury, w którym są bezpłatne zajęcia. Poznałam tam wielu miłych ludzi, z którymi spotykam się do dzisiaj. Na początku może być ci trochę smutno, ale to normalne. Po miesiącu poczujesz się jak w domu.

Kiedy dokładnie przyjeżdżasz? Daj znać, to odbiorę cię z dworca.

Ściskam
Alex`]]},
{id:'pw3', t:'Set III: a notice and an opinion', two:[
['Write a notice for your building: you are planning renovation work and there will be noise.',40,`Szanowni Sąsiedzi!

Od 6 do 10 maja będę remontować łazienkę w mieszkaniu numer 12. Prace będą trwały od dziewiątej do szesnastej. Bardzo przepraszam za hałas. W razie problemów proszę o telefon albo wiadomość.

Z góry dziękuję za cierpliwość
Alex Smith`],
['Write a text for a website: „Czy warto uczyć się nowych rzeczy po trzydziestce?” Give your opinion, two arguments and an example.',160,`Wiele osób uważa, że nauka kończy się razem ze szkołą. Ja się z tym nie zgadzam. Moim zdaniem po trzydziestce uczymy się nawet mądrzej niż wcześniej.

Po pierwsze, dorośli wiedzą, czego chcą. W szkole często uczyliśmy się tylko dla ocen, a teraz sami wybieramy temat, który nas interesuje. Dzięki temu łatwiej jest ćwiczyć regularnie.

Po drugie, świat szybko się zmienia. Zawody, które znamy dzisiaj, za kilka lat mogą wyglądać zupełnie inaczej. Człowiek, który ciągle się uczy, nie boi się takich zmian.

Dobrym przykładem jest moja koleżanka z pracy. Miała trzydzieści osiem lat, kiedy zaczęła naukę pływania. Na początku wstydziła się, ponieważ na basenie były głównie dzieci. Po roku przepłynęła jezioro, a teraz sama namawia innych do sportu.

Oczywiście brakuje nam czasu i czasem jesteśmy zmęczeni. Uważam jednak, że wystarczy dwadzieścia minut dziennie. Najważniejsze to zacząć i nie porównywać się z innymi. Warto spróbować, nawet jeśli pierwsze próby nie będą udane.`]]}],
speak: [
{id:'ps1', t:'Set 1: photo, monologue, situation', tim:900, prep:'Do all three tasks aloud, without stopping to look up words.', pts:['Photo: open any photo of people outdoors. Say who and what you see, then what you think is happening.','Monologue: „Moje ulubione miejsce w mieście”. Give an introduction, a main part and an ending.','Situation: you call a language school. Ask about a course, the price and the times, then sign up. Another person or Claude plays the school.'], help:'Na pierwszym planie widać… · Prawdopodobnie… · Chciałabym opowiedzieć o… · Podsumowując… · Dzwonię w sprawie… · Czy mógłby mi pan powiedzieć…'},
{id:'ps2', t:'Set 2: photo, monologue, situation', tim:900, prep:'Do all three tasks aloud, without stopping to look up words.', pts:['Photo: open any photo of people at work or at home. Describe the place, the people and their mood.','Monologue: „Osoba, od której dużo się nauczyłam / nauczyłem”.','Situation: your friend wants to quit a job after one week. Ask why, give advice and suggest a solution.'], help:'W tle znajduje się… · Wygląda na to, że… · Ta osoba jest dla mnie ważna, bo… · Na twoim miejscu… · Może powinnaś / powinieneś… · A co byś powiedział(a) na…?'},
{id:'ps3', t:'Set 3: photo, monologue, situation', tim:900, prep:'Do all three tasks aloud, without stopping to look up words.', pts:['Photo: open any photo of a celebration. Say what people are doing and wearing, and why they may be there.','Monologue: „Jak zmieniło się moje życie w ostatnich latach”.','Situation: in a hotel, your room is noisy and cold. Complain politely and agree on a solution.'], help:'Po prawej stronie… · Sądzę, że to… · Dawniej… a teraz… · Najbardziej zmieniło się… · Chciałabym zgłosić problem… · Czy byłaby możliwość…?'}]
};
