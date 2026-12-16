# sages-ai-code-2-open-1226

Sklep demonstracyjny **ShopEasy**: Next.js 16 (App Router), React 19, Prisma 7 z SQLite.

## Wymagania

- Node.js 20 lub nowszy (zalecany 24.x, `node -v`)
- npm (`npm -v`)
- Git

Działa na Windows, macOS i Linuxie. Polecenia są podane dla obu systemów.

## Szybki start

Wszystkie polecenia uruchamiaj w katalogu głównym projektu.

```sh
npm run setup
npm run dev
```

Potem otwórz http://localhost:3000.

`npm run setup` wykonuje wszystkie kroki instalacji (zależności, `.env`, klient Prisma, baza, dane startowe). Można go uruchamiać wielokrotnie: kroki, które są już zrobione, są pomijane. Jeśli setup zostanie przerwany (np. Ctrl+C w trakcie `npm install`), kolejne uruchomienie dokończy pracę od miejsca przerwania.

### Opcje setupu

| Polecenie | Działanie |
| --- | --- |
| `npm run setup` | Wykonuje tylko kroki, które są nieaktualne |
| `npm run setup -- --status` | Pokazuje stan kroków, niczego nie zmienia |
| `npm run setup -- --force` | Ignoruje zapisany stan i powtarza `npm install`, `prisma generate` i `prisma db push` |
| `npm run setup -- --reseed` | Wymusza seed danych startowych. **Kasuje** użytkowników, zamówienia i koszyki |
| `npm run setup -- --help` | Pomoc |

### Jak setup decyduje, co pominąć

Stan zapisany jest w `node_modules/.cache/setup-state.json` (katalog jest ignorowany przez Git). Każdy krok zapamiętuje hash swoich plików wejściowych:

- `npm install` — `package.json` i `package-lock.json`,
- `prisma generate` — `prisma/schema.prisma`, `prisma.config.ts` i wynik kroku instalacji,
- `prisma db push` — `prisma/schema.prisma` i `DATABASE_URL`.

Krok jest pominięty, jeśli hash się nie zmienił i jego artefakt istnieje (np. folder `node_modules` albo plik bazy). Jeśli zmienisz plik źródłowy, krok wykona się ponownie.

Dane startowe działają inaczej. Seed czyści wszystkie tabele, więc wykonuje się tylko wtedy, gdy baza jest pusta. Jeśli `prisma/seed.ts` się zmienił, a baza ma już dane, setup wypisuje ostrzeżenie zamiast kasować dane. Zresetować je można świadomie opcją `--reseed`.

Usunięcie `node_modules` usuwa też plik stanu, więc następny setup wykona wszystkie kroki od nowa. Dane w bazie nie są przy tym kasowane, dopóki nie uruchomisz `--reseed`.

### Co robi `.env`

Setup tworzy `.env` z `.env.example`, jeśli go nie ma. Generuje `SESSION_SECRET`, jeśli jest pusty, krótszy niż 32 znaki albo nadal ma wartość placeholder. Istniejących poprawnych wartości nie nadpisuje.

## Uruchomienie ręczne (krok po kroku)

Ta ścieżka działa dokładnie tak samo jak `npm run setup`. Przydaje się, gdy chcesz zobaczyć każdy krok osobno.

### 1. Zainstaluj zależności

```sh
npm install
```

### 2. Utwórz plik `.env`

Windows (PowerShell):

```powershell
Copy-Item .env.example .env
```

macOS / Linux:

```sh
cp .env.example .env
```

`SESSION_SECRET` w `.env.example` to tylko placeholder. Aplikacja wymaga sekretu co najmniej 32 znaki (`lib/session-token.ts`), więc wygeneruj własny:

```sh
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Wklej wynik jako wartość `SESSION_SECRET` w `.env`. Plik `.env` nie jest commitowany.

### 3. Wygeneruj klienta Prisma

```sh
npx prisma generate
```

### 4. Utwórz bazę danych

Repozytorium nie zawiera migracji, więc baza powstaje ze schematu:

```sh
npx prisma db push
```

Tworzy plik `workshop.db` w katalogu głównym.

### 5. Załaduj dane startowe

```sh
npm run seed
```

Tworzy 3 kategorie, 12 produktów i użytkownika testowego:

- e-mail: `test@shopeasy.pl`
- hasło: `Test1234!`

Seed działa tylko przy `WORKSHOP_MODE="true"` i `DATABASE_URL="file:./workshop.db"` (ustawione w `.env.example`).

### 6. Uruchom serwer deweloperski

```sh
npm run dev
```

## Sprawdzenie działania

- http://localhost:3000 pokazuje stronę główną z produktami.
- http://localhost:3000/login — zaloguj się danymi testowymi.
- http://localhost:3000/account/profile — po zalogowaniu widać profil użytkownika.
- http://localhost:3000/debug/emails — skrzynka z mailami weryfikacyjnymi i resetu hasła (dostępna tylko przy `WORKSHOP_MODE="true"`).

## Zmienne środowiskowe

| Zmienna | Opis |
| --- | --- |
| `DATABASE_URL` | Ścieżka do bazy SQLite, np. `file:./workshop.db` |
| `WORKSHOP_MODE` | `true` włącza tryb warsztatowy (seed, `/debug/emails`) |
| `SESSION_SECRET` | Sekret do podpisywania sesji, min. 32 znaki |
| `PAYMENT_MOCK_MODE` | Tryb mockowanej płatności, domyślnie `normal` |
| `PAYMENT_TIMEOUT_MS` | Opóźnienie mockowanej płatności w ms, domyślnie `250` |
| `NEXT_PUBLIC_BASE_URL` | Opcjonalnie: adres aplikacji w linkach w mailach, domyślnie `http://localhost:3000` |

## Skrypty npm

| Skrypt | Działanie |
| --- | --- |
| `npm run setup` | Idempotentny setup (patrz wyżej) |
| `npm run dev` | Serwer deweloperski |
| `npm run build` | Build produkcyjny |
| `npm start` | Start buildu produkcyjnego |
| `npm run seed` | Dane startowe (tylko pusta baza, patrz wyżej) |
| `npm run typecheck` | Sprawdzenie typów TypeScript |
| `npm run lint` | ESLint |
