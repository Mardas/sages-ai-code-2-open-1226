# Notatki dla człowieka: skill /analiza

> Ten plik nie jest ładowany przez skill. Agent czyta tylko `.claude/skills/analiza/SKILL.md` i pliki z `references/`, na które SKILL.md wskazuje.

## Po co jest skill
Prowadzi analizę przepływu lub funkcji w istniejącym projekcie. Użytkownik zatwierdza każdy krok. Wyniki trafiają do pliku śledzenia, dzięki czemu analizę można wznowić po przerwie.

## Metoda w skrócie
1. Zakres (jedna ścieżka lub jeden obszar).
2. Przebieg główny (happy path).
3. Błędy i alternatywy.
4. Reguły, dane, metryki.
5. Weryfikacja w kodzie (i w aplikacji, jeśli zgoda).
6. Luki i pytania.
7. Szkic lub dokument końcowy.

Każdy krok to bramka: propozycja, decyzja, wykonanie, zapis.

## Zasady
- Fakt ma źródło `plik:linia`. Założenie jest oznaczone.
- Bez zmian w kodzie w trakcie analizy.
- Długi zapisujesz jako DT-NN, nie naprawiasz.
- Zakazy są w `references/checklisty/zakazy.md`.

## Jak dodać nowy typ analizy
1. Dodaj wiersz do `references/katalog.md`.
2. Napisz `references/procesy/<id>.md` z: zakresem, szczegółami kroków, typowymi bramkami.
3. Jeśli typ potrzebuje innych szablonów, dodaj je do `references/szablony/` i wpisz w procesie.
4. Nie zmieniaj `SKILL.md`, chyba że zmienia się sama procedura.

## Historia decyzji o skillu
- Lokalizacja: `.claude/skills/analiza` (projekt, wersjonowany w git).
- Zakres pierwszej wersji: szkielet i typ `sciezka`.
- Plan pozostałych typów: `wymagania`, `nfr`, `dane` (w katalogu jako planowane).

## Znane ograniczenia
- Skill nie uruchamia aplikacji sam. Uruchomienie wymaga zgody.
- Jakość wyniku zależy od pytań w bramkach. Zbyt szerokie zakresy dają płytkie wyniki.
- Numery linii w pliku śledzenia starzeją się po zmianach w kodzie. Wznowienie powinno je sprawdzić.
