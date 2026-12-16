# Koszyk – analiza wymagań (MVP)

**Projekt:** nowy sklep internetowy z odzieżą
**Branża:** odzież
**Autor:** [do uzupełnienia]
**Data:** 2026-12-16
**Status:** wersja robocza, do przeglądu

> Założenia i wartości liczbowe oznaczone jako **(propozycja)** są do potwierdzenia. Pytania otwarte są w sekcji „Otwarte pytania”.

---

## Cel i założenia

- **Cel biznesowy:** uruchomić sprzedaż pojedynczych sztuk odzieży (z magazynu lub na zamówienie) z jasnym terminem realizacji, tak aby nie sprzedawać towaru, którego nie ma, i nie tracić zamówień przez konflikty stanu.
- **Cel użytkownika:** szybko dodać ubranie w wybranym rozmiarze i kolorze do koszyka, wiedzieć, kiedy zamówienie dotrze, i nie stracić wybranej sztuki w trakcie płacenia.
- **Założenia:**
  - Klient kupuje konkretny wariant produktu (rozmiar + kolor). Ilość w pozycji domyślnie 1.
  - Stany magazynowe są prowadzone per wariant i aktualizowane w systemie z opóźnieniem nie większym niż 1 minuta (propozycja).
  - Produkt ma flagę „na zamówienie” oraz czas realizacji w dniach roboczych, podawany przez magazyn lub dostawcę.
  - Płatności i dostawę obsługuje zewnętrzny dostawca (checkout poza tym modułem).
  - Jedna waluta (PLN), ceny brutto z VAT.
  - Koszyk działa dla gościa, bez konta (do potwierdzenia, patrz pytanie 6).
- **Metryki sukcesu:**
  - odsetek koszyków zamienionych w zamówienie (wartość docelowa do ustalenia po 1 miesiącu danych),
  - liczba prób zakupu niedostępnej sztuki (cel: 0 zamówień bez towaru w magazynie),
  - odsetek zamówień „na zamówienie” zrealizowanych w deklarowanym terminie.

## Typy pozycji / elementów

| Typ | Opis | Przykład |
|-----|------|----------|
| Z magazynu (wielosztukowy) | Wariant ma stan > 1. Klient kupuje ją od ręki; ilość można zwiększyć do dostępnego stanu. | Koszulka biała, M, stan 3 |
| Pojedyncza sztuka | Wariant ma stan = 1 (unikat, ostatnia sztuka). Ilość zawsze 1. Po dodaniu blokuje sztukę dla innych. | Kurtka vintage, 1 szt. |
| Na zamówienie | Stan = 0, produkt ma flagę „na zamówienie”. Wymagany termin realizacji. Nie blokuje stanu. | Płaszcz szyty na zamówienie, realizacja 14 dni roboczych |

**Zasady typów:**
- Typ wynika z danych produktu (stan + flaga „na zamówienie”), klient go nie wybiera.
- Pozycja nie może być jednocześnie „na zamówienie” i „z magazynu”. Typy się nie nakładają.
- Pojedyncza sztuka i wielosztukowa mają wspólne reguły rezerwacji; różnią się tylko maksymalną ilością. Dlatego w MVP można je obsłużyć jednym typem „z magazynu” z atrybutem „max ilość”. Decyzja: **dwa typy w danych, jedna logika** (do przeglądu z zespołem).
- Pozycja mieszana (z magazynu i na zamówienie) w jednym koszyku jest dopuszczona (patrz reguła R6).

## Zakres MVP – funkcjonalny

- Dodaj wariant (rozmiar, kolor) do koszyka.
- Zmień ilość pozycji w granicach dostępnego stanu.
- Usuń pozycję z koszyka.
- Zarezerwuj sztukę z magazynu na czas koszyka (blokada stanu, 30 minut od dodania) (propozycja).
- Wybierz termin realizacji dla pozycji „na zamówienie” z dostępnych dat.
- Pokaż podsumowanie: pozycje, sumę, termin realizacji zamówienia, koszt dostawy (wartość z zewnętrznej reguły).
- Pokaż komunikat, gdy pozycja jest niedostępna, rezerwacja wygasła lub zmieniła się cena.
- Przekaż koszyk do checkout (zewnętrzny).

## Zakres MVP – niefunkcjonalny

- **Wydajność:** 95% operacji „dodaj do koszyka” poniżej 1 s; zmiana stanu widoczna w koszyku w ciągu 2 s (propozycja).
- **Responsywność:** mobile first; pełna funkcjonalność na telefonie (większość ruchu w odzieży).
- **Dostępność:** WCAG 2.1 AA; wybór rozmiaru obsługiwany klawiaturą; komunikaty błędów tekstowe, nie tylko kolorem.
- **Bezpieczeństwo i dane:**
  - w koszyku nie przechowujemy danych płatniczych ani adresowych (adres dopiero w checkout),
  - koszyk gościa identyfikowany losowym tokenem w ciasteczku, bez danych osobowych,
  - rezerwacje nie mogą być tworzone bez ograniczeń: max 10 pozycji w koszyku (propozycja) i limit prób.
- **Analityka (zdarzenia):** `cart_item_added`, `cart_item_removed`, `cart_quantity_changed`, `stock_hold_created`, `stock_hold_expired`, `stock_unavailable_shown`, `preorder_term_selected`, `price_changed_in_cart`, `checkout_started`.

## Poza zakresem

- **Konto klienta i zapis koszyka między urządzeniami:** wymaga modułu kont; odłożone do fazy 2.
- **Kupony i rabaty:** wymagają reguł łączenia z darmową dostawą i promocjami; odłożone do czasu ustalenia polityki cenowej.
- **Lista życzeń / powiadomienie o dostępności:** nie jest potrzebne do pierwszego działającego przepływu.
- **Rezerwacja wizyty w sklepie / przymiarka:** osobny proces z kalendarzem i godzinami; odłożone, dopóki nie potwierdzimy, że sklep stacjonarny jest w zakresie (patrz pytanie 1).
- **Wiele magazynów i wysyłka z różnych lokalizacji:** wymaga integracji z systemem magazynowym; odłożone.
- **Wielowalutowość:** sprzedaż tylko w PLN na start.
- **Anulowanie i zwrot zamówień „na zamówienie”:** zasady wymagają opinii działu prawnego; odłożone do potwierdzenia (pytanie 5).

## Reguły biznesowe

- **R1 – brak stanu:** Gdy stan wariantu = 0 i produkt nie jest „na zamówienie”, wtedy przycisk „Dodaj do koszyka” jest nieaktywny i pokazuje „Brak w tym rozmiarze”.
- **R2 – pojedyncza sztuka:** Gdy produkt ma stan 1, wtedy maksymalna ilość w pozycji = 1.
- **R3 – rezerwacja sztuki:** Gdy klient dodaje pozycję z magazynu, wtedy system blokuje sztukę na 30 minut (propozycja). Blokada zmniejsza stan dostępny dla innych klientów.
- **R4 – wygaśnięcie rezerwacji:** Gdy upłyną 30 minut od dodania bez przejścia do checkout, wtedy blokada zostaje zwolniona, a pozycja w koszyku zmienia status na „wygasła – sprawdź dostępność”. Klient musi ją dodać ponownie.
- **R5 – przedłużenie przy checkout:** Gdy klient przechodzi do checkout przy aktywnej rezerwacji, wtedy rezerwacja jest przedłużona o 30 minut, jednorazowo (propozycja, patrz pytanie 2).
- **R6 – koszyk mieszany:** Gdy koszyk zawiera pozycje z magazynu i „na zamówienie”, wtedy zamówienie jest realizowane jako całość, a termin = najdłuższy termin pozycji „na zamówienie” (częściowa dostawa odłożona, pytanie 3).
- **R7 – termin „na zamówienie”:** Gdy pozycja jest „na zamówienie” z czasem realizacji N dni roboczych, wtedy najwcześniejszy termin = dzień dodania + N dni roboczych. Klient nie może wybrać wcześniejszej daty.
- **R8 – pozycje na zamówienie nie blokują stanu:** Gdy klient dodaje pozycję „na zamówienie”, wtedy nie powstaje żadna blokada magazynowa.
- **R9 – zmiana ceny:** Gdy cena produktu zmieni się po dodaniu do koszyka, wtedy koszyk pokazuje nową cenę i komunikat „Cena została zaktualizowana”.
- **R10 – limit koszyka:** Gdy koszyk ma 10 pozycji, wtedy kolejne dodanie jest zablokowane z komunikatem o limicie (propozycja).
- **R11 – czas:** Termin dni roboczych liczony wg kalendarza polskiego (bez sobót, niedziel i świąt). Czas rezerwacji liczony po stronie serwera, strefa Europe/Warsaw.

## Kryteria akceptacji

- **Dodanie dostępnej sztuki:** Gdy klient wybiera rozmiar M (stan 3) i klika „Dodaj do koszyka”, wtedy pozycja pojawia się w koszyku z ilością 1, a dla innych klientów dostępny stan wynosi 2.
- **Pojedyncza sztuka zajęta:** Gdy sztuka (stan 1) jest zarezerwowana przez innego klienta, wtedy przycisk „Dodaj do koszyka” pokazuje „Chwilowo niedostępne”, a koszyk nie tworzy drugiej rezerwacji.
- **Limit ilości:** Gdy klient próbuje ustawić ilość 2 dla pojedynczej sztuki, wtedy pole pozostaje na 1 i pojawia się komunikat „Dostępna 1 szt.”.
- **Wygaśnięcie rezerwacji:** Gdy minęło 30 minut od dodania i klient nie przeszedł do checkout, wtedy pozycja oznacza się jako „wygasła”, a sztuka wraca do dostępnych.
- **Wygasła rezerwacja w checkout:** Gdy klient próbuje przejść do checkout z wygasłą pozycją, wtedy checkout się nie uruchamia, a klient widzi listę pozycji do ponownego dodania.
- **Usunięcie pozycji:** Gdy klient usuwa pozycję z magazynu, wtedy blokada zwalnia się natychmiast i sztuka jest widoczna jako dostępna.
- **Pozycja na zamówienie:** Gdy produkt ma realizację 14 dni roboczych, wtedy kalendarz terminów nie pokazuje dat wcześniejszych niż dzień dodania + 14 dni roboczych.
- **Koszyk mieszany:** Gdy koszyk zawiera pozycję z magazynu (dostępną od ręki) i pozycję na zamówienie (14 dni roboczych), wtedy podsumowanie pokazuje termin realizacji 14 dni roboczych dla całego zamówienia.
- **Zmiana ceny:** Gdy cena pozycji wzrosła po dodaniu, wtedy koszyk pokazuje nową cenę i komunikat „Cena została zaktualizowana”.
- **Limit koszyka:** Gdy koszyk ma 10 pozycji i klient dodaje kolejną, wtedy pozycja nie zostaje dodana, a klient widzi komunikat o limicie.
- **Błąd zapisu:** Gdy zapis pozycji do koszyka nie powiedzie się, wtedy koszyk pozostaje bez zmian, a klient widzi komunikat „Nie udało się dodać. Spróbuj ponownie” z przyciskiem ponów.
- **Wydajność:** 95% dodań do koszyka wykonuje się w czasie poniżej 1 s (pomiar w środowisku testowym pod obciążeniem nominalnym).

## Otwarte pytania

| # | Pytanie | Do kogo | Status |
|---|---------|---------|--------|
| 1 | Co oznacza „rezerwacja terminu”? Czy chodzi o (a) czasową blokadę sztuki w koszyku, (b) termin odbioru / realizacji zamówienia, czy (c) rezerwację wizyty w sklepie (przymiarka)? **Przyjęto na potrzeby tego dokumentu (a) + (b).** | Właściciel produktu | **blokujące** – otwarte |
| 2 | Czy rezerwacja sztuki trwa 30 minut? Czy przedłużenie przy checkout (R5) jest potrzebne? | Właściciel produktu, magazyn | otwarte |
| 3 | Czy zamówienie może łączyć pozycje z magazynu i „na zamówienie”? Czy dopuszczamy częściową dostawę? | Magazyn, obsługa klienta | otwarte |
| 4 | Ile dni roboczych trwa realizacja zamówień „na zamówienie” i kto ją potwierdza? | Dostawca / magazyn | otwarte |
| 5 | Czy klient może anulować zamówienie „na zamówienie” i do kiedy? Jakie są zasady zwrotu? | Dział prawny | otwarte |
| 6 | Czy koszyk działa dla gości, czy wymaga konta? | Zarząd / właściciel produktu | otwarte |
| 7 | Czy ceny są brutto z VAT i czy sprzedajemy tylko w PLN? | Księgowość | otwarte |
| 8 | Czy limit 10 pozycji w koszyku (R10) jest odpowiedni? | Właściciel produktu | otwarte |
| 9 | Czy koszyk ma być zachowany po zamknięciu przeglądarki (ciasteczko, ważność)? | Deweloper | otwarte |

---

**Historia zmian**

| Wersja | Data | Zmiana | Autor |
|--------|------|--------|-------|
| 0.1 | 2026-12-16 | Wersja robocza: zakres MVP koszyka dla odzieży (pozycje z magazynu, pojedyncze sztuki, na zamówienie, rezerwacja) | [do uzupełnienia] |
