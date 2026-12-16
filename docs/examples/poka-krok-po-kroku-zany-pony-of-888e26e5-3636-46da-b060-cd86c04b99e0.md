# Plan: idempotentny skrypt setup (`npm run setup`) z plikiem stanu w node_modules

## Context
Setup projektu to 6 ręcznych kroków z `README.md`. Użytkownik chce jeden skrypt, który można uruchamiać wielokrotnie, wznawiać po przerwaniu i który **powtarza krok tylko wtedy, gdy zmienił się jego plik źródłowy**. Stan ma być zapisany w `node_modules` (jest w `.gitignore`), jako plik z hashami.

Ustalenia z eksploracji:
- **`prisma/seed.ts` jest destrukcyjny** (`deleteMany()` na wszystkich tabelach). Zmiana hasha seeda nie może sama powodować ponownego seedowania. Seed zależy od stanu bazy, a nie od hasha.
- `prisma generate` i `prisma db push` są idempotentne i szybkie, więc ich pominięcie to tylko optymalizacja.
- `lib/session-token.ts` wymaga `SESSION_SECRET` ≥ 32 znaki, a placeholder z `.env.example` jest za krótki.
- Tabele SQLite mają nazwy modeli (`User`, `Product`; brak `@@map`).
- `scripts/` nie istnieje. `better-sqlite3` jest zależnością, więc po instalacji skrypt może sprawdzić stan bazy.

## Plik stanu
`node_modules/.cache/setup-state.json` (katalog `.cache` tworzony przez skrypt):

```json
{ "version": 1, "steps": { "install": { "hash": "…", "at": "ISO-data" }, "generate": {…}, "push": {…}, "seed": {…} } }
```

Zasady:
- Hash to `sha256` z zawartości plików wejściowych kroku (połączone w stałej kolejności). Nieistniejący plik liczy się jako pusty.
- Krok jest pomijany, gdy zapisany hash = bieżący hash **i** artefakt kroku nadal istnieje (kontrola zdrowego rozsądku, np. plik bazy).
- Stan zapisuje się **po każdym udanym kroku** (zapis do pliku tymczasowego i `rename`), więc przerwanie w połowie zachowuje postęp. Krok zakończony błędem nie jest zapisywany.
- Uszkodzony lub brakujący plik stanu = pusty stan. Usunięcie `node_modules` usuwa też stan, co jest zamierzone.
- Dane są chronione niezależnie od stanu (patrz krok seed), więc utrata pliku stanu nigdy nie kasuje danych.

## Kroki i ich wejścia

| Krok | Plik(i) wejściowe do hasha | Dodatkowy warunek pominięcia | Akcja |
| --- | --- | --- | --- |
| Node | — | — | Błąd, jeśli główna wersja < 20 (Next 16 wymaga ≥ 20.9) |
| `install` | `package.json`, `package-lock.json` | istnieje `node_modules/.package-lock.json` | `npm install` |
| `.env` | `.env.example` | — | Zawsze tania walidacja (bez hasha): brak pliku → kopia z `.env.example`. `SESSION_SECRET` pusty, < 32 znaki lub placeholder → nowy z `crypto.randomBytes(32).toString('hex')`, podmieniana tylko ta linia. Brakujące klucze z `.env.example` są dopisywane. Istniejące wartości nie są nadpisywane. |
| `generate` | `prisma/schema.prisma`, `prisma.config.ts`, hash kroku `install` | — | `npx prisma generate` |
| `push` | `prisma/schema.prisma`, `.env` → `DATABASE_URL` | plik bazy istnieje | `npx prisma db push` (bez `--accept-data-loss`) |
| `seed` | `prisma/seed.ts` (tylko informacyjnie) | baza niepusta | Jeśli `SELECT count(*) FROM Product` = 0 → `npm run seed`. Jeśli baza niepusta i hash `seed.ts` się zmienił → tylko podpowiedź „użyj `--reseed`”. |

Zmiana wejścia kroku `install` unieważnia `generate` (nowy klient Prisma po aktualizacji pakietów), a zmiana `schema.prisma` unieważnia `generate` i `push`.

Opcje CLI:
- `--force`: ignoruje hashe i powtarza `install`, `generate`, `push` (seed nadal tylko na pustej bazie).
- `--reseed`: wymusza seed i wypisuje ostrzeżenie o kasowaniu danych.
- `--status`: wypisuje, które kroki są aktualne, a które do wykonania, bez zmian w systemie.
- `--help`.

Każdy krok loguje `✔ aktualny (pominięto)` albo `▶ wykonano` albo `✖ błąd`. Błąd kończy skrypt kodem ≠ 0 z podpowiedzią „popraw przyczynę i uruchom `npm run setup` ponownie”.

## Szczegóły wykonania
- `scripts/setup.mjs`: Node ESM, na starcie wyłącznie wbudowane moduły (musi działać przed `npm install`). `better-sqlite3` ładowany dynamicznie dopiero w kroku seed.
- `npm`/`npx` przez `spawnSync` z `shell: true` i `stdio: 'inherit'` (na Windows `.cmd` bez shella daje EINVAL). `cwd` = katalog główny projektu, wyliczony z `import.meta.url`.
- Ścieżka bazy z `DATABASE_URL` rozwiązywana względem katalogu głównego, tak jak w `lib/db.ts` i `prisma/seed.ts`.
- Czytelnych logów jest dość, żeby zrozumieć, co się zdarzyło po wznowieniu.

## Pliki do zmiany
- **Nowy** `scripts/setup.mjs`.
- `package.json`: dodać `"setup": "node scripts/setup.mjs"` i `"dev": "next dev"` (`dev` zastępuje usunięty, nieistniejący skrypt).
- `README.md`: „Szybki start” (`npm run setup`, potem `npm run dev`). Sekcja ręczna zostaje jako alternatywa. Opis pliku stanu, `--force`, `--reseed`, `--status` oraz wiersze w tabeli skryptów.
- `.gitignore`: bez zmian, bo `/node_modules` już jest wykluczone.

## Weryfikacja
1. **Pusty stan** (bez `node_modules`, `.env`, `workshop.db`): `npm run setup` → wszystkie kroki wykonane, kod 0, powstaje `node_modules/.cache/setup-state.json` z 4 hashami. `npm run dev` + Playwright: produkty widoczne, logowanie `test@shopeasy.pl` / `Test1234!` działa.
2. **Idempotencja**: drugie `npm run setup` → wszystkie kroki `✔ aktualny`, hash `.env` bez zmian, dane nietknięte, czas ≪ pierwszego uruchomienia.
3. **Reakcja na zmianę źródła**: dopisać komentarz do `prisma/schema.prisma` → ponownie wykonane tylko `generate` i `push`. Zmiana `package.json` → `install` i `generate`. Zmiana `seed.ts` przy niepustej bazie → tylko podpowiedź, dane zostają.
4. **Wznowienie**: Ctrl+C w trakcie `npm install` → kolejne uruchomienie dokańcza. Usunąć sam `workshop.db` → odtworzone `push` i `seed`. Usunąć sam `.env` → nowy z poprawnym sekretem. Ustawić `SESSION_SECRET=abc` → podmieniony.
5. **Uszkodzony stan**: wpisać śmieci do `setup-state.json` → traktowany jako pusty, setup przechodzi, dane (niepusta baza) nietknięte.
6. **Ochrona danych**: dodać zamówienie, uruchomić `npm run setup` oraz `--force` → dane zostają. `--reseed` → reset z ostrzeżeniem.
7. `--status` niczego nie modyfikuje (porównać `git status` i mtime plików).
8. `npm run typecheck` i `npm run lint`.
9. macOS nie da się sprawdzić z tej maszyny. Skrypt używa wyłącznie API Node niezależnych od systemu, ale w README warto poprosić osobę z Mac o potwierdzenie.
