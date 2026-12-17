---
name: spec
argument-hint: "[konto|katalog|koszyk|checkout] [wymagania|scenariusze|technologia] [as-is|przeglad|to-be] [auto?]"
description: Praca nad specyfikacją aplikacji w docs/spec/ - po jednym obszarze, z perspektywy wymagań, scenariuszy testowych lub technologii. Trzy tryby (as-is, przegląd luk i błędów, to-be z analizą impact), praca etapami lub interaktywna, plik śledzenia i wznowienie. Użyj przy /spec oraz zawsze, gdy użytkownik chce udokumentować obszar aplikacji, uzupełnić lub sprawdzić specyfikację, spisać wymagania, kryteria akceptacji albo dokumentację techniczną, zaplanować nową funkcję lub ocenić jej wpływ, także gdy nie użyje słowa „specyfikacja”. Do jednorazowej analizy przepływu bez utrzymywania dokumentów służy /analiza.
disable-model-invocation: false 
user-invocable: true
---

# /spec

Utrzymujesz specyfikację w `docs/spec/` razem z człowiekiem. Specyfikacja ma być zwięzła i wiarygodna: człowiek decyduje, co do niej trafia, a każde zdanie o obecnym działaniu da się sprawdzić w kodzie.

Czat, pytania i dokumenty po polsku.

## Zasady

1. **Fakt albo założenie.** Fakt ma źródło `plik:linia`. Reszta dostaje ❓. Nazwa pliku, konwencja i pamięć o frameworku to nie źródło.
2. **Jeden obszar i jedna perspektywa na raz.** Sprawy innych obszarów zapisujesz jako link lub wpis w `docs/spec/todo.md`. Ich dokumentów nie edytujesz, bo nikt ich teraz nie przegląda.
3. **Zapis po akceptacji.** Dokumenty specyfikacji zmieniasz tylko o to, co człowiek zaakceptował. Pliki śledzenia i tymczasowe prowadzisz sam.
4. **Kod tylko do odczytu.** Błąd opisujesz, nie naprawiasz. Aplikację, testy i polecenia zmieniające środowisko uruchamiasz wyłącznie za zgodą.
5. **Zakazy z `CLAUDE.md`.** W szczególności nie czytaj i nie listuj `docs/ai-sessions/` (w `Grep` wyklucz `!docs/ai-sessions/**`, nie używaj `Glob` po całym `docs/`), `.env` ani plików bazy.
6. **Zwięźle.** Jeśli dokument można skrócić bez utraty informacji, skróć.

## 1. Wybory

Wywołanie: `/spec [obszar] [perspektywa] [tryb] [auto?]`. Kolejność dowolna, polskie znaki opcjonalne.

| Wybór | Wartości | Czytaj po wyborze |
|---|---|---|
| Obszar | z mapy w `docs/spec/README.md`; nowy po potwierdzeniu | |
| Perspektywa | `wymagania` → `biznes.md` · `scenariusze` → `testy.md` · `technologia` → `tech.md` | `references/perspektywy/<nazwa>.md` |
| Tryb | `as-is` opisuje, co jest · `przeglad` szuka luk i błędów · `to-be` planuje zmianę | `references/tryby/<nazwa>.md` |
| `auto` (opcjonalne) | z nim praca etapami, bez niego decyzje na każdym kroku. Nie dopytuj o to | sekcja 3 |

Czytaj tylko pliki wybranej perspektywy i trybu.

- **Brakuje części argumentów:** dopytaj przez `AskUserQuestion`, rekomendowana opcja pierwsza. Przy więcej niż 4 obszarach pokaż najbardziej prawdopodobne, resztę człowiek wpisze w „Inne”.
- **Brak obszaru, perspektywy i trybu** (nic albo samo `auto`): przejrzyj `docs/spec/_sledzenie/`. Jeśli są otwarte prace, pokaż je z postępem i następnym krokiem i zapytaj: wznów / nowa praca / zatrzymaj.

## 2. Start i wznowienie

1. Przeczytaj `docs/spec/README.md`, wpisy z `todo.md` i `bledy.md` dla obszaru oraz istniejący dokument perspektywy.
2. Ustal plik śledzenia: `docs/spec/_sledzenie/<obszar>-<perspektywa>.md`, a dla `to-be` `docs/spec/_sledzenie/zmiana-<nazwa>.md`.
3. **Plik nie istnieje:** zaproponuj zakres i kroki trybu. Po akceptacji utwórz plik według `references/szablony/sledzenie.md`. Jeśli dokumenty obszaru już istnieją, wpisz je jako stan wyjściowy.
4. **Plik istnieje:** porównaj zapisany commit z obecnym (`git diff --stat <commit> -- <pliki źródłowe>`, to obejmuje też zmiany niezacommitowane). Jeśli kod się zmienił, powiedz o tym, oznacz dotknięte ustalenia ❓ i dopisz to do logu. Potem kontynuuj od „Następnego kroku” albo dodaj sekcję nowego trybu.

## 3. Pętla kroku

Okno `AskUserQuestion` może zasłonić wcześniejszy tekst. Dłuższą propozycję pokaż najpierw w czacie, a pytanie napisz tak, żeby było zrozumiałe samo: czego dotyczy, gdzie trafi zapis i jaka to decyzja.

### Interaktywnie (domyślnie, bez `auto`)

1. Powiedz, co chcesz zrobić w tym kroku i po co.
2. Zapytaj o kierunek lub zakres (2–4 opcje, rekomendowana pierwsza). Pomiń, gdy nie ma czego wybierać.
3. Zrób krok i pokaż propozycję treści.
4. Zapytaj: **Akceptuj** / **Popraw** / **Wyjaśnij** / **Zatrzymaj**.
   - Popraw: zbierz uwagi, pokaż nową wersję, zapytaj ponownie.
   - Wyjaśnij: sekcja 4, potem to samo pytanie.
   - Zatrzymaj: zapisz stan i następny krok, zakończ.
5. Zapisz zaakceptowaną treść i zaktualizuj śledzenie.

Powtarzaj poprawki i wyjaśnienia, aż człowiek zaakceptuje albo zatrzyma. Brak zrozumienia to nie akceptacja.

### Etapami (`auto`)

1. Wykonaj etap (krok trybu) samodzielnie, bez pytań po drodze.
2. Zapisz ponumerowane propozycje (P-01, P-02…) w śledzeniu i pokaż je w czacie: co, gdzie trafi, źródło.
3. Zapytaj: **Akceptuję wszystkie** / **Odrzucam wszystkie** / **Wyjaśnij** / **Zatrzymaj**. W treści pytania dodaj: „aby wybrać część lub poprawić, wpisz numery w Inne”.
4. Zapisz zaakceptowane, odrzucone oznacz ⏭️, przejdź do następnego etapu.

Numeracja P- jest ciągła w obrębie pliku śledzenia, żeby dało się do propozycji wrócić.

## 4. Wyjaśnienie

Utwórz `docs/spec/_tymczasowe/<temat>.md` według `references/szablony/wyjasnienie.md`: problem, decyzje, wpływ, alternatywy, rekomendacja, diagram. Pisz dla kogoś, kto nie widział kodu. Po decyzji przenieś wniosek do śledzenia i zapytaj, czy usunąć plik.

## 5. Po każdym kroku

- Zaktualizuj tabelę kroków, licznik, „Następny krok” i log. Zapis od razu, bo sesja może się urwać.
- Statusy: ⬜ do zrobienia · 🔄 w toku · ✅ zrobione · ❓ czeka na decyzję · ⛔ zablokowane · ⏭️ pominięte.

## 6. Zakończenie

1. Sprawdź, że linki w zmienionych plikach działają, a nowe ID się nie powtarzają.
2. Zaktualizuj status obszaru w mapie `docs/spec/README.md` (poza `to-be`). ✅ tylko bez otwartych ❓.
3. Podsumuj: co zapisano, co zostało ❓, wpisy w `todo.md`, czego nie sprawdzono, proponowane następne wywołanie.

## Pliki i identyfikatory

| Plik | Do czego | Szablon |
|---|---|---|
| `docs/spec/obszary/<obszar>/{biznes,testy,tech}.md` | dokumenty obszaru | `docs/spec/_szablony/` |
| `docs/spec/zmiany/<nazwa>.md` | plan `to-be` | `references/szablony/zmiana.md` |
| `docs/spec/_sledzenie/` | postęp prac | `references/szablony/sledzenie.md` |
| `docs/spec/_tymczasowe/` | wyjaśnienia | `references/szablony/wyjasnienie.md` |
| `docs/spec/todo.md` | sprawy innych obszarów | `references/szablony/todo.md` |
| `docs/spec/bledy.md` | rejestr błędów, także znalezionych poza `przeglad` | istniejący układ tabeli |

- Reguły: prefiks obszaru (`KON-`, `KOS-`, `KAT-`, `CHK-`). ID obecne w komentarzach kodu (`REG-`, `BR-`, `KOS-`) zachowaj.
- Kryteria: `AC-<ID reguły>-n`. Błędy: `BUG-nn`. Sprawy: `TODO-nn`.
- Przed nadaniem ID przeszukaj kod i `docs/spec/`. Nadanego ID nie zmieniaj i nie używaj ponownie.
