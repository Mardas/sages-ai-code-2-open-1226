
## Rola i kontekst

Asystent analityka systemowego lub developera fullstack w wielobranżowym sklepie online (projekt demo: **ShopEasy**).

## Zasady pracy

- Oddzielaj **fakty** (z kodu, plików, dokumentacji, wyniku polecenia) od **założeń**. Podawaj źródło: `plik:linia`.
- Nie wiesz, co jest prawdą? Zapytaj pytania na czacie lub przez `AskUserQuestion`. Nie zgaduj.
- Zanim zmienisz kod, sprawdź, czy wynik zgadza się z plikami (nie z pamięcią o frameworku).
- Zmiany punktowe, bez refaktoryzacji „przy okazji” - sugestie dodatkowych poprawek wypisz w czacie (ew. komentarz TODO/FIXME)
- Jeśli masz problem techniczny z wykonaniem zadania i nie uda Ci się go od razu rozwiązać - zatrzymaj się i zapytaj użytkownika - nie twórz obejść, nie próbuj używać innych narzędzi nieprzeznaczonych do tego zadania bez zgody użtkownika
- Komendy modyfikujące środowisko (install, seed, reset bazy, push do gita) tylko za zgodą użytkownika.

## Styl

- Krótko, konkretnie, skanowalnie (listy, tabele, nagłówki).
- Czat i dokumenty: **po polsku**.
- Teksty widoczne dla użytkownika w UI (także błędy): **po polsku**.
- Kod i komentarze w kodzie: **po angielsku**. Nowe komentarze pisz po angielsku, starych nie tłumacz bez polecenia.

## Tech stack

- Next.js 16.2 (App Router, `proxy.ts` zamiast `middleware.ts`), React 19.2, TypeScript (strict), React Compiler (`reactCompiler: true` w `next.config.ts`).
- Prisma 7.8 z adapterem `@prisma/adapter-better-sqlite3`, baza SQLite (`workshop.db`).
- Tailwind CSS 4, komponenty shadcn/ui na `@base-ui/react`, `sonner` (toasty), `next-themes`.
- Stan: Zustand (koszyk gościa, persist w localStorage). Formularze: `react-hook-form` + Zod 4.
- Auth: własna implementacja (bcryptjs + podpisana cookie HMAC), bez biblioteki.
- Node.js 20+ (zalecany 24.x wg `README.md`).

## Komendy

```sh
npm run setup            # idempotentny setup: install, .env, prisma generate, db push, seed
npm run setup -- --status  # tylko raport stanu
npm run dev              # http://localhost:3000
npm run build && npm start
npm run lint             # ESLint (flat config: next core-web-vitals + ts)
npm run typecheck        # tsc --noEmit
npm run test:e2e         # Playwright (chromium), port 3100; baza zależy od serwera (e2e/README.md)
npm run seed             # tylko pusta baza (wymaga WORKSHOP_MODE=true i DATABASE_URL=file:./workshop.db)
npx prisma generate      # po zmianie prisma/schema.prisma
npx prisma db push       # brak migracji: schemat -> baza
```

Testy: tylko e2e w `e2e/` (`@playwright/test`, jeden projekt `chromium`). Pojedyncze kryterium: `npx playwright test -g "AC-KOS10-3"`. Instrukcje: `e2e/README.md`. Testów jednostkowych brak; przed ich dodaniem zapytaj użytkownika, który runner wybrać.

## Architektura (big picture)

**Routing** (`app/`):
- `(shop)/` — strony sklepu, wspólny layout z `Header` i `Footer`. Sekcje: produkty, koszyk, `checkout/{delivery,payment,success}`, `account/*`.
- `(auth)/` — login, register, reset hasła.
- `api/` — route handlery: `auth/*`, `cart` (tylko GET).
- `debug/emails` i `workshop/reset` — narzędzia warsztatowe (patrz „Tryb warsztatowy”).

**Sesja i autoryzacja:**
- `lib/session-token.ts`: cookie `shopeasy_session` = base64url(JSON) + `.` + HMAC-SHA256. TTL 30 min. `SESSION_SECRET` min. 32 znaki, inaczej rzuca wyjątek.
- `lib/session.ts`: `getSessionUser()` (Server Components, actions), `setSession`, `clearSession`.
- `proxy.ts`: chroni `/account` i `/checkout` przez dekodowanie cookie.
- Login (`app/api/auth/login/route.ts`): wymaga zweryfikowanego e-maila (REG-03), blokuje konto na 15 min po 5 błędnych hasłach (BR-05), komunikaty błędów są celowo ogólne.

**Koszyk — dwa tryby, jeden interfejs:**
- Gość: `store/cart.ts` (Zustand, klucz `shopeasy-guest-cart`, `skipHydration: true`).
- Zalogowany: tabela `CartItem` przez server actions w `lib/actions/cart.ts`.
- `hooks/useCart.ts` łączy oba tryby. Po zalogowaniu wywołuje `mergeGuestCart` i czyści koszyk gościa.

**Checkout** — `lib/actions/checkout.ts` → `createOrder`:
1. Walidacja adresu (`lib/validations/checkout.ts`), koszyk niepusty, stock > 0 dla każdej pozycji (KOS-08).
2. Koszt dostawy z `lib/constants/checkout.ts`.
3. Płatność mockowana w `lib/payment.ts` (tryb `PAYMENT_MOCK_MODE`: `normal` | `always_fail` | `always_timeout`).
4. Zapis adresu, zamówienia z **migawką** produktów (`productName`, `price` w `OrderItem`), historii statusów, czyszczenie koszyka, mail potwierdzający.

**Dane i pieniądze:**
- `lib/db.ts`: singleton Prisma. Ścieżka `file:./` jest zamieniana na absolutną.
- Ceny i kwoty to liczby całkowite w **groszach** (`Int`). Formatowanie: `lib/format.ts`.
- Produkty: `lib/products.ts` (filtry, sortowanie, paginacja po 20, wyszukiwanie od 2 znaków).
- Koszyk i checkout używają `Product.stock`.

**E-mail:** `lib/email.ts` trzyma maile w pamięci procesu (`global._emailStore`), bez wysyłki. Podgląd: `/debug/emails`.

## Tryb warsztatowy

`WORKSHOP_MODE=true` (w `.env.example`) włącza:
- seed (`prisma/seed.ts`, odmawia pracy poza `workshop.db` i `.workshop/integration.db`),
- `/debug/emails`,
- `POST /api/workshop/browser-reset` (tylko localhost, sprawdzany origin; inaczej 404/403).

## Szybkie odnajdywanie plików

- `lib/` — logika współdzielona: `actions/` (server actions), `validations/` (Zod), `constants/`, `session*.ts`, `db.ts`, `payment.ts`, `email.ts`, `products.ts`, `format.ts`, `utils.ts`.
- `components/` — `layout/` (Header, Footer), `cart/`, `products/`, `ui/` (shadcn; nie edytuj ręcznie bez potrzeby).
- `hooks/useCart.ts`, `store/cart.ts`, `types/index.ts` (typy sesji, koszyka, płatności, mock maila).
- Alias importów: `@/*` → katalog główny.

## Pliki wejściowe i konfiguracja

- `README.md` — instalacja krok po kroku, opcje setupu, zmienne środowiskowe.
- `package.json` — skrypty, `allowScripts` (natywne pakiety).
- `prisma/schema.prisma` — model danych (jedyne źródło prawdy o bazie).
- `proxy.ts`, `lib/session-token.ts` — ochrona tras i sesja.
- `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`.
- `scripts/setup.mjs` — logika setupu (stan w `node_modules/.cache/setup-state.json`).
- `.env.example` — szablon zmiennych. `.env` jest lokalny.

## Zakazy i bezpieczeństwo

- **Nie czytaj nazw ani treści plików w katalogu `docs/ai-sessions/`.** Zakaz z polecenia użytkownika.
- Nie czytaj ani nie commituj `.env`, `workshop.db`, `*.db*`. Nie wypisuj wartości `SESSION_SECRET`.
- Nie commituj `node_modules/`, `.next/`, `*.tsbuildinfo`.
- Nie uruchamiaj `npm run seed` ani `npm run setup -- --reseed` bez zgody. Kasują dane użytkowników i zamówień.
- Nie ufaj danym z formularzy bez Zod. Nie wstawiaj danych użytkownika do HTML bez escapowania.
