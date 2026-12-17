# Test run: koszyk, limit 5 produktów (BR-01)

Data: 2026-12-17 · Zapis prowadzony na bieżąco w trakcie sesji.

> Przebieg przerwany na życzenie użytkownika przed AC-BR01-3. Dalej: tryb turowy, [test-run-kos10-3](test-run-kos10-3-2026-12-17.md).

## Ustawienia sesji

| Co | Wartość |
|---|---|
| Zakres | AC-BR01-1..6 z [testy.md](../obszary/koszyk/testy.md) |
| Aplikacja | `http://localhost:3000` (działała przed sesją, nie była restartowana) |
| Narzędzie | Playwright MCP, okno Chrome widoczne (headed) |
| Wyniki | ten plik; `testy.md` i `bledy.md` bez zmian |
| Zrzuty ekranu | tylko dla bugów, w `test-run-koszyk-limit-2026-12-17/` |

## Decyzje użytkownika

| # | Pytanie | Wybór |
|---|---|---|
| 1 | Obszar testów | Koszyk: limit 5 produktów |
| 2 | Gdzie zapisać wyniki | Plik z postępem test run, uzupełniany na bieżąco (kroki, wybory) |
| 3 | Zrzuty ekranu | Tylko dla buga |

## Dziennik kroków

| # | Godz. | Krok | Wynik |
|---|---|---|---|
| 1 | 12:08 | Sprawdzenie `http://localhost:3000` | HTTP 200 |
| 2 | 12:08 | Otwarcie strony głównej w Playwright | Tytuł „ShopEasy”; konsola: 0 błędów, 1 ostrzeżenie (LCP, `/images/product.svg`) |
| 3 | 12:12 | Wybór zakresu i sposobu zapisu; utworzenie tego pliku | — |
| 4 | 12:13 | Gość: `/cart` przed testem | Koszyk pusty |
| 5 | 12:13 | Gość: z `/products` T-shirt, Świeca, Spodnie, Słuchawki, Powerbank | 5 pozycji (AC-BR01-1 ✅) |
| 6 | 12:14 | Gość: szósty produkt (Zestaw noży) z listy, pomiar czasu komunikatu | Komunikat o limicie pod produktem, zniknął po 3002 ms; koszyk bez zmian (AC-BR01-2 ✅) |
| 7 | 12:14 | Gość: ponownie T-shirt przy 5 pozycjach | T-shirt ×2, brak komunikatu (AC-BR01-4 ✅) |
| 8 | 12:14 | Gość: „Usuń” Świecę, dodanie Zestawu noży | Zestaw noży w koszyku, 5 pozycji, 6 szt. (AC-BR01-5 ✅) |

## Wyniki AC

**Wynik:** ⬜ nie wykonano · ✅ spełnione · 🐞 niespełnione · ⛔ zablokowane

| ID | Scenariusz (skrót) | Oczekiwane | Wynik | Uwagi |
|---|---|---|---|---|
| AC-BR01-1 | 4 produkty, dodaję piąty | 5 pozycji | ✅ | gość |
| AC-BR01-2 | gość, szósty z listy | komunikat pod produktem (znika po 3 s), koszyk bez zmian | ✅ | widoczny 3002 ms |
| AC-BR01-3 | klient, szósty ze strony produktu | komunikat o limicie, koszyk bez zmian | ⬜ | |
| AC-BR01-4 | 5 produktów, dodaję jeden ponownie | ilość +1, brak komunikatu | ✅ | gość |
| AC-BR01-5 | usuwam jeden, dodaję inny | nowy produkt w koszyku | ✅ | gość |
| AC-BR01-6 | klient 4 + gość 3 inne, logowanie | 5 pozycji i informacja, czego nie przeniesiono | ⬜ | wg kodu [BUG-07](../bledy.md) |

Komunikat o limicie: „Osiągnięto limit pozycji dla konta standardowego (5). Usuń produkt lub przejdź na konto Premium.”
