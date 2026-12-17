# Środowisko: ShopEasy

Jedyny plik specyficzny dla tego projektu. Przenosząc skill, przepisz go.

## Aplikacja

| Co | Wartość |
|---|---|
| Adres | `http://localhost:3000` |
| Start, gdy nie odpowiada | `npm run dev` w tle. Brak instalacji lub bazy (`npm run setup -- --status`): zapytaj przed setupem |
| Przeglądarka | Playwright MCP. Okno widoczne: w procesie `@playwright/mcp` brak `--headless` |
| Log serwera dev | `.next/dev/logs/next-development.log` |
| Skrzynka e-mail | `/debug/emails`, znika po restarcie serwera |

## Spec i wyniki

| Co | Gdzie |
|---|---|
| Kryteria AC i dane testowe | `docs/spec/obszary/<obszar>/testy.md` (sekcja „Przygotowanie”: konto, produkty) |
| Rejestr błędów | `docs/spec/bledy.md` |
| Przebiegi | `docs/spec/_testy/<RRRR-MM-DD>-<AC-ID>/`: `dziennik.md` i zrzuty `tura<N>-<co>.png` |

Ścieżki zrzutów podawaj Playwright MCP względem katalogu repo.

## Sprawdzanie stanu (bez zmiany danych)

| Co | Jak |
|---|---|
| Zalogowany? | jest ciasteczko `shopeasy_session` (sprawdź obecność, nie wypisuj wartości). Sesja trwa 30 minut |
| Koszyk gościa | `localStorage['shopeasy-guest-cart']` |
| Koszyk klienta | `GET /api/cart` z poziomu strony |

## Pułapki

| Sytuacja | Co robić |
|---|---|
| Logowanie z niepustym koszykiem gościa scala go z koszykiem konta w bazie | przed testem jako klient opróżnij koszyk gościa (chyba że testujesz scalanie) |
| Nagłówek pokazuje zalogowanego po wylogowaniu, np. po „wstecz” | porównaj z ciasteczkiem i przeładuj, zanim uznasz to za błąd |
| Koszyk klienta przed testem | zapisz go w dzienniku, żeby dało się go przywrócić |
| Test blokady konta | tylko na nowym koncie |
| Strony zwracają 500, w logu `Jest worker encountered … child process exceptions` | to serwer dev; zaproponuj restart (za zgodą) i zapisz jako znalezisko |
| Płatność nieudana, zmiana ceny lub stanu | wymaga zmiany `.env` lub bazy: zapytaj człowieka |
