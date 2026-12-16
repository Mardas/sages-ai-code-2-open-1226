# Proces: analiza ścieżki użytkownika

Typ `sciezka`. Opisuje przepływ krok po kroku w istniejącej aplikacji. Obowiązują kroki K1–K9 z `ogolny.md`. Poniżej szczegóły dla tego typu.

## Co uzupełnić w K1 (zakres)
- Ścieżka: ID, nazwa, aktor (gość / zalogowany / admin), cel.
- Start i koniec (strona lub akcja).
- Warunki startowe: sesja, stan koszyka, uprawnienia, dane wymagane na starcie.
- Poza zakresem.

## Jak robić K2 (happy path)
- Jedna tabela: krok | akcja użytkownika | reakcja systemu | dane | źródło `plik:linia`.
- Najpierw strony (UI), potem akcje serwerowe, potem zapisy.
- Dla każdego kroku: czy wymaga sesji (sprawdź ochronę tras).

## Jak robić K3 (błędy)
Sprawdź typowe przypadki i zapisz każdy jako A-N:
- brak sesji lub wygaśnięta sesja,
- pusty koszyk lub brak danych z poprzedniego kroku,
- błędna walidacja (UI i serwer),
- błąd płatności lub zewnętrznej usługi,
- wyjątek w akcji serwerowej,
- timeout i przekierowania,
- odświeżenie strony w trakcie,
- podwójne kliknięcie,
- cudzy lub nieistniejący identyfikator zasobu,
- przerwanie i cofnięcie w przeglądarce.

## Jak robić K4-K5 (reguły i dane)
- Każda reguła ma ID (jeśli istnieje w dokumentach), treść, miejsce w kodzie, status.
- Zapisy: co, gdzie, w jakiej kolejności, czy w transakcji.
- Ryzyko: kolejność operacji, która może zostawić niespójne dane (np. obciążenie przed zapisem zamówienia).

## Jak robić K6-K7 (metryki i weryfikacja)
- Metryki: lejek i miejsca porzuceń, tylko jeśli są dane (logi, analityka). Bez danych zapisz brak.
- Weryfikacja: porównanie z kodem. Uruchomienie aplikacji tylko po zgodzie użytkownika.

## Typowe bramki tego typu
- K1: zatwierdź zakres i warunki startowe.
- K2: zatwierdź punkty happy path do sprawdzenia.
- K3: wybierz grupy przypadków (po 3–5 na bramkę).
- K8: wybierz luki do zgłoszenia i właściciela.
