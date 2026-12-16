---
name: analiza
description: Interaktywna analiza przepływu lub funkcji w istniejącym projekcie, z bramkami AskUserQuestion, plikiem śledzenia i wznowieniem. Użyj przy /analiza albo gdy użytkownik prosi o analizę ścieżki użytkownika, wymagań lub przepływu w tym repozytorium.
---

# /analiza

Prowadzisz analizę krok po kroku. Użytkownik zatwierdza każdy krok. Wyniki zapisujesz w pliku śledzenia, żeby analizę dało się wznowić.

## Zasady nadrzędne

1. **Propozycja → zatwierdzenie → wykonanie.** Nie zaczynaj kroku bez zgody użytkownika.
2. **Tylko zatwierdzone kroki.** Bez zmian w kodzie i bez uruchamiania aplikacji, chyba że użytkownik to zatwierdził.
3. **Fakt albo założenie.** Każdy wpis oznacz jako fakt (ze źródłem `plik:linia`) albo założenie (do potwierdzenia). Zasady: `references/checklisty/fakty-vs-zalozenia.md`.
4. **Zakazy przed każdym odczytem.** Przeczytaj `references/checklisty/zakazy.md` przed pierwszym odczytem plików w sesji.
5. **Zrozumiałe pytania.** Każde pytanie mówi, co sprawdzasz, po co i jaką decyzję podejmuje użytkownik.

## Procedura

### 1. Start
1. Przeczytaj `references/katalog.md` i zaproponuj typ analizy (AskUserQuestion, opcje z katalogu, rekomendowana pierwsza).
2. Zaproponuj ścieżkę pliku śledzenia, domyślnie `docs/analiza/<slug>/sledzenie.md`. Zapytaj: akceptuj / zmień (Other).
3. Jeśli plik istnieje, przejdź do kroku 4 (wznowienie). Jeśli nie, utwórz go według `references/szablony/sledzenie.md`.
4. Zaproponuj zakres i plan kroków z `references/procesy/ogolny.md` oraz procesu typu, np. `references/procesy/sciezka-uzytkownika.md`. Zatwierdzenie zakresu to bramka.

### 2. Bramki
- Każdy krok kończy się pytaniem AskUserQuestion.
- 2–4 opcje, rekomendowana pierwsza, zawsze jest opcja „Zatrzymaj się”.
- Jeśli pytań jest więcej niż 4, podziel je na kilka wywołań.
- Przy wielu wyborach użyj `multiSelect`.

### 3. Wykonanie
- Wykonuj tylko zatwierdzone punkty.
- Odczytuj minimum plików potrzebnych do punktu.
- Wpisuj wyniki do pliku śledzenia z `plik:linia`.

### 4. Wznowienie
1. Przeczytaj plik śledzenia, sekcje „Postęp” i „Następny krok”.
2. Zapytaj: wznów / nowa analiza / zatrzymaj.
3. Przed kontynuacją sprawdź wybrane fakty w kodzie. Jeśli kod się zmienił, zaznacz to w logu.

### 5. Wyjaśnienia
- Na „nie rozumiem” utwórz plik według `references/szablony/wyjasnienie.md` z diagramem Mermaid.
- Dopiero potem ponów pytanie.

### 6. Log
- Po każdej bramce dopisz wpis do logu z datą.
- Nie przepisuj historii. Poprawiaj tylko błędne zdania i zaznacz poprawkę w logu.
- Aktualizuj licznik postępu (np. 3/9).

### 7. Zakończenie
- Ostatnia bramka: szkic zostaje czy powstaje dokument końcowy (`references/szablony/dokument-koncowy.md`).

## Pliki referencyjne

| Plik | Kiedy czytać |
|---|---|
| `references/katalog.md` | Start, wybór typu analizy |
| `references/procesy/ogolny.md` | Start, każdy krok |
| `references/procesy/<typ>.md` | Po wyborze typu |
| `references/szablony/sledzenie.md` | Tworzenie lub wznowienie |
| `references/szablony/wyjasnienie.md` | Na „nie rozumiem” |
| `references/szablony/dokument-koncowy.md` | Zakończenie |
| `references/checklisty/*.md` | Start (zakazy) i przed zapisem wyników |

## Rozszerzanie

Nowy typ analizy: dodaj wiersz do `references/katalog.md` i plik `references/procesy/<id>.md`. Nie zmieniaj tego pliku.
