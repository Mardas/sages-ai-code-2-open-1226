# Konto: testy (kryteria akceptacji)

[← Mapa](../../README.md) · [biznes](biznes.md) · **testy** · [tech](tech.md)

**Stan:** ⬜ niesprawdzone · ✅ spełnione · 🐞 niespełnione (wg kodu, do potwierdzenia testem) · ❓ oczekiwanie nieustalone

## Przygotowanie

| Potrzeba | Jak uzyskać |
|---|---|
| Aktywne konto | `test@shopeasy.pl` / `Test1234!` (dane startowe bazy) |
| Konto nieaktywne | zarejestrować nowe i nie klikać linku |
| Linki z e-maili | strona `/debug/emails` (tryb warsztatowy, znikają po restarcie serwera) |
| Upływ czasu (blokada, wygaśnięcie linku) | poczekać albo zmienić datę w bazie (pomoc developera) |

Testy blokady (BR-05) rób na nowym koncie, żeby nie zablokować konta testowego.

## Rejestracja (KON-01, KON-02, KON-03)

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-KON01-1 | nowy e-mail | wysyłam poprawne dane | ekran „Sprawdź skrzynkę e-mail!” i e-mail z linkiem | ⬜ |
| AC-KON01-2 | formularz | imię ma 1 znak | „Imię i nazwisko wymagane (min. 2 znaki)” | ⬜ |
| AC-KON02-1 | formularz | hasło ma 7 znaków | „Min. 8 znaków” | ⬜ |
| AC-KON02-2 | formularz | hasło bez cyfry | „Wymagana co najmniej 1 cyfra” | ⬜ |
| AC-KON02-3 | formularz | hasło bez znaku specjalnego | „Wymagany co najmniej 1 znak specjalny” | ⬜ |
| AC-KON02-4 | formularz | powtórzenie hasła się różni | „Hasła nie są zgodne” | ⬜ |
| AC-KON03-1 | konto istnieje | rejestruję ten sam e-mail | „Ten adres e-mail jest już zarejestrowany.” (Q1) | ⬜ |
| AC-KON03-2 | konto `jan@x.pl` | rejestruję `Jan@x.pl` | odmowa jak wyżej | 🐞 [BUG-06](../../bledy.md) |
| AC-SEC-1 | formularz | imię zawiera znaczniki HTML | w e-mailu widać je jako tekst | 🐞 [BUG-02](../../bledy.md) |

## Aktywacja (REG-03, KON-04)

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-REG03-1 | konto nieaktywne | loguję się poprawnym hasłem | odmowa: „Konto nie zostało aktywowane…” | ⬜ |
| AC-KON04-1 | świeży link | klikam go | strona logowania: „Konto zostało aktywowane!” | ⬜ |
| AC-KON04-2 | link już użyty | klikam ponownie | „Link weryfikacyjny jest nieprawidłowy lub wygasł.” | ⬜ |
| AC-KON04-3 | link starszy niż 24 h | klikam go | komunikat jak wyżej, konto nieaktywne | 🐞 [BUG-03](../../bledy.md) |

## Logowanie i blokada (BR-05, KON-05)

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-KON05-1 | brak konta dla e-maila | loguję się | „Nieprawidłowy e-mail lub hasło.” | ⬜ |
| AC-KON05-2 | aktywne konto | podaję złe hasło | ten sam komunikat co w AC-KON05-1 | 🐞 [BUG-05](../../bledy.md) |
| AC-BR05-1 | 4 błędne próby | 5. błędne hasło | blokada, komunikat o 15 minutach | ⬜ |
| AC-BR05-2 | konto zablokowane | poprawne hasło | odmowa i liczba minut do końca blokady | ⬜ |
| AC-BR05-3 | blokada wygasła | poprawne hasło | logowanie udane | ⬜ |
| AC-BR05-4 | blokada wygasła | 1 błędne hasło | konto nie jest znów zablokowane | ❓ [BUG-04](../../bledy.md) |
| AC-BR05-5 | 4 błędne próby, potem udane logowanie | 1 błędne hasło | brak blokady | ⬜ |

## Reset hasła (BR-06, KON-02)

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-BR06-1 | konto istnieje | proszę o reset | „Jeśli konto istnieje, wyślemy link…” i e-mail | ⬜ |
| AC-BR06-2 | brak konta | proszę o reset | ten sam komunikat, brak e-maila | ⬜ |
| AC-BR06-3 | świeży link | ustawiam poprawne hasło | „Hasło zostało zmienione!”, działa tylko nowe hasło | ⬜ |
| AC-BR06-4 | link już użyty | ustawiam hasło | „Nieprawidłowy lub wykorzystany token.” | ⬜ |
| AC-BR06-5 | link starszy niż 1 h | ustawiam hasło | „Link do resetowania hasła wygasł. Wygeneruj nowy.” | ⬜ |
| AC-BR06-6 | poproszono o reset dwa razy | używam pierwszego linku | „Nieprawidłowy lub wykorzystany token.” | ⬜ |
| AC-BR06-7 | adres strony bez tokenu | otwieram ją | „Brak tokenu. Użyj linku z e-maila.” | ⬜ |

## Sesja i dostęp (KON-06, KON-07, KON-08)

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-KON07-1 | gość | otwieram `/account/orders` | logowanie, a po nim historia zamówień | ⬜ |
| AC-KON07-2 | gość | loguję się z `/login?next=https://example.com` | zostaję w sklepie | 🐞 [BUG-01](../../bledy.md) |
| AC-KON06-1 | zalogowany ponad 30 min | otwieram konto | strona logowania | ⬜ |
| AC-KON06-2 | zalogowany | klikam „Wyloguj” | strona logowania, konto niedostępne | ⬜ |
| AC-KON08-1 | dwóch klientów | B otwiera adres zamówienia A | strona „nie znaleziono” | ⬜ |

## Panel konta

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-PROF-1 | zalogowany | otwieram profil | imię, e-mail i ID konta, bez edycji | ⬜ |
| AC-HIST-1 | brak zamówień | otwieram historię | „Nie masz jeszcze żadnych zamówień.” | ⬜ |
| AC-HIST-2 | kilka zamówień | otwieram historię | od najnowszego: numer, data, kwota, status po polsku | ⬜ |
| AC-HIST-3 | zamówienie | otwieram szczegóły | status, data, pozycje, dostawa, suma, adres | ⬜ |
