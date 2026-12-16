# Checklista: jak wypełnić analizę wymagań

## Przed startem
- [ ] Znam cel biznesowy funkcji i osobę, która ją zatwierdza
- [ ] Wiem, kto będzie czytał dokument (zespół, zarząd, dział prawny)
- [ ] Zebrałem materiały wejściowe (notatki z rozmów, istniejące procesy, przykłady od klientów)
- [ ] Ustaliłem termin przeglądu i osoby, które go wykonają

## Cel i założenia
- [ ] Cel biznesowy opisany w jednym–dwóch zdaniach
- [ ] Cel użytkownika opisany z perspektywy klienta lub pracownika
- [ ] Każde założenie jest sprawdzalne (nie „klient chce szybko", tylko „termin widoczny przed dodaniem do koszyka")
- [ ] Określona co najmniej jedna metryka sukcesu

## Typy pozycji / elementów
- [ ] Każdy typ ma jednoznaczną definicję i przykład
- [ ] Typy się nie nakładają lub nakładanie jest opisane (np. pozycja mieszana)
- [ ] Sprawdziłem, czy każdy typ ma inne reguły; jeśli nie, może wystarczy jeden typ z atrybutem

## Zakres MVP – funkcjonalny
- [ ] Każda funkcja zaczyna się czasownikiem (dodaj, usuń, wybierz, pokaż)
- [ ] Każda funkcja jest potrzebna do pierwszego działającego przepływu (test: „bez tego MVP nie działa?")
- [ ] Funkcje nie powtarzają się ani nie zachodzą na siebie
- [ ] Przepływ od początku do końca jest możliwy na papierze

## Zakres MVP – niefunkcjonalny
- [ ] Każde wymaganie ma wartość mierzalną (czas, procent, standard)
- [ ] Uwzględniono urządzenia, z których korzysta klient
- [ ] Uwzględniono dane osobowe i płatnicze (co przechowujemy, czego nie)
- [ ] Określono zdarzenia do analityki

## Poza zakresem
- [ ] Każda rzecz, o którą ktoś zapytał i którą odłożono, jest tutaj wpisana
- [ ] Odłożone funkcje mają uzasadnienie (np. „wymaga integracji z X")

## Reguły biznesowe
- [ ] Każda reguła ma formę „warunek → skutek"
- [ ] Progi i limity mają konkretne wartości, a nie „odpowiednio dużo"
- [ ] Sprawdziłem sprzeczności między regułami (np. darmowa dostawa a rabat)
- [ ] Reguły dotyczące czasu mają jasną podstawę (kiedy liczony jest termin, w jakiej strefie)

## Kryteria akceptacji
- [ ] Każde kryterium ma formę „Gdy… wtedy…"
- [ ] Pokryte są scenariusze szczęśliwe i błędne (brak stanu, wygaśnięcie, błąd płatności)
- [ ] Każda reguła biznesowa ma co najmniej jedno kryterium
- [ ] Kryteria da się sprawdzić bez zgadywania (QA może je wykonać)

## Otwarte pytania
- [ ] Każde pytanie ma osobę odpowiedzialną za odpowiedź
- [ ] Pytania blokujące są oznaczone i wiadomo, która funkcja przez nie stoi
- [ ] Odpowiedzi są wpisywane w dokumencie, a nie tylko w rozmowie

## Przegląd i zamknięcie
- [ ] Przeczytałem dokument jako osoba spoza projektu i nic nie wymaga domysłów
- [ ] Terminologia jest spójna (ten sam termin dla tej samej rzeczy w całym dokumencie)
- [ ] Przejrzał go deweloper i ktoś z magazynu / obsługi klienta
- [ ] Pytania otwarte mają status, a dokument ma numer wersji i datę
- [ ] Zmiany po akceptacji są wpisane w historii zmian
