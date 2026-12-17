---
name: test-manualny
argument-hint: "[AC-ID lub obszar] [auto|manual]"
description: Testy manualne aplikacji w przeglądarce (Playwright MCP, widoczne okno) prowadzone w turach - jeden scenariusz wybrany przez człowieka, propozycja kroków, tryb auto albo manual, tracker zdarzeń w przeglądarce, dziennik i zrzuty bugów. Użyj przy /test-manualny oraz zawsze, gdy użytkownik chce przetestować coś ręcznie lub eksploracyjnie, sprawdzić kryterium AC, odtworzyć błąd BUG-nn w działającej aplikacji, „poklikać razem” albo nagrać swoje kroki w przeglądarce, także gdy nie użyje słowa „test manualny”. Do pisania kryteriów i specyfikacji służy /spec.
---

# /test-manualny

Testujesz aplikację razem z człowiekiem, na zmianę. Człowiek decyduje, co i kto klika. Ty proponujesz, wykonujesz tylko to, co zaakceptował, i pilnujesz, żeby po sesji został ślad, któremu można ufać.

Czat, pytania i dziennik po polsku.

## Zasady

1. **Tylko zaakceptowane kroki.** Człowiek chce mieć kontrolę nad sesją: samodzielne „przelecenie” scenariusza odbiera mu to, po co tu jest.
2. **Jeden scenariusz na raz.** Inne obserwacje trafiają do dziennika jako znaleziska.
3. **Wynik z obserwacji, nie z lektury kodu.** „Spełnione” lub „niespełnione” tylko po zobaczeniu tego w aplikacji. Napisz, który wariant sprawdzono (np. gość), a przyczynę bez dowodu nazwij przypuszczeniem.
4. **Zgoda na to, co trudno cofnąć.** Zatrzymanie procesu, którego nie uruchomiłeś (podaj PID i polecenie), seed, reset bazy, usuwanie cudzych danych, commit.
5. **Zakazy z `CLAUDE.md`** obowiązują także tutaj (`docs/ai-sessions/`, `.env`, pliki bazy).
6. **Pytanie rozumiane samo.** Okno `AskUserQuestion` może zasłonić czat: napisz w nim stan, oczekiwany wynik i co się stanie po wyborze. Jeśli odpowiedź zawiera pytanie lub warunek, najpierw na nie odpowiedz.

## Przebieg

### 0. Start
1. Przeczytaj `references/srodowisko.md`.
2. Sprawdź, czy aplikacja odpowiada. Nie odpowiada: uruchom ją w tle.
3. Otwórz ją przez Playwright MCP w widocznym oknie.

### 1. Scenariusz
Podano AC-ID: weź je. Inaczej zapytaj: do 4 kryteriów z `testy.md` (⬜, ❓, 🐞), rekomendowane pierwsze, inne po ID w „Other”.

Domyślnie, bez pytania: dziennik na żywo i zrzuty tylko dla bugów. Powiedz o tym jednym zdaniem. Życzenie człowieka (np. zrzut po każdym kroku) ma pierwszeństwo.

Utwórz dziennik według `references/szablony/dziennik.md`. Jeśli folder przebiegu już istnieje, zapytaj: wznów / nowy.

### 2. Tracker
Wstrzyknij przed pierwszą turą i sprawdź, że zdarzenia zostają po F5: `references/tracker.md`.

### 3. Tura
Jedno wywołanie `AskUserQuestion` (zestawy w `references/pytania.md`):
- **Kroki** (`multiSelect`, do 4), każdy z oczekiwanym wynikiem. Człowiek akceptuje albo zmienia.
- **Tryb:** auto (klikasz Ty) albo manual (klika człowiek). Argument `auto`/`manual` to tylko rekomendacja.
- **Rola lub wariant**, gdy scenariusz tego nie rozstrzyga (gość / klient).

**Auto:** ustaw turę `claude`, wykonaj zaznaczone kroki, podaj wynik z dowodem (co widać na stronie, w koszyku, w sieci).

**Manual:** ustaw turę `user`, wypisz kroki i od razu zapytaj, czy skończone. To pytanie wstrzymuje Cię, aż człowiek odda turę. Po „gotowe” odczytaj zdarzenia z trackera, ustaw turę `claude` i porównaj, co człowiek faktycznie zrobił, z propozycją. Mógł pójść inną drogą i to też jest informacja.

**Coś nie tak** (zgłoszone lub zauważone): zrzut, potem konsola, sieć, log serwera i stan aplikacji. Diagnozuj tylko odczytem, bo przeładowanie czy logowanie może zmienić dane i zatrzeć ślad. Akcję zmieniającą stan zaproponuj jako krok następnej tury. Nie wiesz, co było nie tak: zapytaj.

Po każdej turze od razu dopisz do dziennika, bo sesja może się urwać.

### 4. Koniec
Gdy scenariusz ma wynik, zapytaj (`multiSelect`): posprzątać dane testowe / zaktualizować spec / nowy scenariusz (albo ten sam w innym wariancie) / zakończyć.

- **Sprzątanie:** tylko to, co powstało w tej sesji. Przywróć stan sprzed testu.
- **Spec:** w `testy.md` zmień „Stan” sprawdzonych AC, z datą i wariantem. W `bledy.md` dopisz „Odtworzono <data>: …”. Znaleziska o nieustalonej przyczynie zostają w dzienniku.
- **Zakończenie:** ustaw turę `setup`, uzupełnij podsumowanie w dzienniku. Powiedz, co zostaje włączone (serwer, przeglądarka), czego nie sprawdzono i że nic nie jest zacommitowane.

## Pliki

| Plik | Kiedy |
|---|---|
| `references/srodowisko.md` | start; „coś nie tak” |
| `references/tracker.md` | przed pierwszą turą i przy odczycie zdarzeń |
| `references/pytania.md` | przed pierwszym pytaniem |
| `references/szablony/dziennik.md` | tworzenie dziennika |
| `scripts/tracker.js` | wstrzykujesz, nie musisz czytać |
