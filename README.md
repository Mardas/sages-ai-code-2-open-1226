# sages-ai-code-2-open-1226

Sklep demonstracyjny **ShopEasy**: Next.js 16 (App Router), React 19, Prisma 7 z SQLite.

## Wymagania

- Node.js 24.x (`node -v`)
- npm (`npm -v`)
- Git

Działa na Windows, macOS i Linuxie. Polecenia są podane dla obu systemów.

## Uruchomienie krok po kroku

Wszystkie polecenia uruchamiaj w katalogu głównym projektu.

### 1. Zainstaluj zależności

Windows i macOS/Linux (to samo polecenie):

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

`SESSION_SECRET` w `.env.example` to tylko placeholder. Aplikacja wymaga sekretu co najmniej 32 znaki (`lib/session-token.ts`), więc wygeneruj własny (Windows i macOS/Linux, to samo polecenie):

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
npx next dev
```

Aplikacja jest dostępna pod http://localhost:3000.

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
| `npx next dev` | Serwer deweloperski |
| `npm run build` | Build produkcyjny |
| `npm start` | Start buildu produkcyjnego |
| `npm run seed` | Dane startowe |
| `npm run typecheck` | Sprawdzenie typów TypeScript |
| `npm run lint` | ESLint |
