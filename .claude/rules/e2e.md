---
paths:
  - "e2e/**"
  - "playwright.config.ts"
---

# Testy e2e (Playwright)

Uruchamianie, porty i bazy: `e2e/README.md`. Tu są zasady pisania kodu testów.

## Co testować

- Zachowanie widoczne dla użytkownika. Bez asercji na klasach CSS, stanie Reacta i nazwach funkcji.
- Jeden test = jedno kryterium akceptacji. Nazwa zaczyna się od ID: `AC-KOS10-3: ...`.
- Przez UI przechodź tylko to, co sprawdzasz. Przygotowanie rób najtańszą dostępną drogą.
- Nazwy testów i komentarze po angielsku. Teksty UI w selektorach po polsku, dosłownie.

## Selektory

Kolejność: `getByRole` (z `name`) → `getByLabel` → `getByText` → `getByTestId` (ostateczność).

- Nie używaj selektorów CSS, XPath ani `locator('..')`.
- Elementu nie da się nazwać? Popraw dostępność komponentu (rola, `aria-label`, `aria-labelledby`), nie obchodź tego w teście. To zmiana w aplikacji: powiedz o niej użytkownikowi.
- Powtarzające się elementy zawężaj przez kontener: `getByRole('article', { name }).getByRole('button', ...)`.

## Czekanie i asercje

- Asercje web-first: `await expect(locator).toBeVisible()`, nie `expect(await locator.isVisible()).toBe(true)`.
- Zakazane: `waitForTimeout`, `waitForLoadState('networkidle')`.
- Gotowość aplikacji poznawaj po UI: przyciski są wyłączone do czasu gotowości (`isReady` z `useCart`, `useHydrated`).
- Po zapisie przez server action poczekaj na odpowiedź, zanim zmienisz stronę (`addToCart` w `helpers.ts`, używany przez page objecty).

## Fixtures, helpery, POM

| Narzędzie | Kiedy |
|---|---|
| Fixture (`e2e/fixtures.ts`) | przygotowanie lub sprzątanie przed i po teście, stan sesji, opcje jak `role` |
| Page object (`e2e/pages/`) | locatory i akcje jednej strony |
| Harness | to samo dla komponentu powtarzanego na stronach; dostaje locator nadrzędny, nie `page` |
| Funkcja w `e2e/helpers.ts` | krok wspólny dla kilku page objectów i dane z seeda |

- Test nie buduje locatorów sam: bierze je z page objectu. Brakuje strony? Dodaj klasę i fixture.
- Page object i harness: locatory i akcje, bez asercji biznesowych. Asercje zostają w teście.
- Page objecty udostępniaj testom jako fixtures; jeden plik na klasę, np. `cart-page.ts`.
- Locatory jako pola `readonly` (z parametrem: metoda). Czekanie na gotowość strony należy do page objectu.
- `test` i `expect` importuj z `./fixtures`, nie z `@playwright/test`.
- Drugi argument fixture nazywaj `provide`, nie `use` (ESLint myli `use` z hookiem Reacta).

## Dane i izolacja

- Klient w testach to jedno konto z seeda, dlatego `workers: 1`. Nie włączaj równoległości bez osobnych kont.
- Test nie może zależeć od kolejności ani od skutków innego testu.
- Seed działa tylko na bazie testowej (`e2e/start-server.mjs`). Nie kieruj go na `workshop.db`.

## Fakes

- Nie podmieniaj własnej aplikacji. Fake tylko dla tego, czego nie kontrolujesz (płatność, e-mail).
- `page.route` widzi tylko żądania z przeglądarki, nie obejmuje server actions po stronie serwera.
- Płatność: `PAYMENT_MOCK_MODE` ustawiane na serwerze. E-maile: `/debug/emails`.
- `page.clock` nie zmienia czasu serwera (TTL sesji, blokada konta).

## Znane błędy

- `test.fail(true, 'BUG-nn: ...')` wywołuj po przygotowaniu, tuż przed asercją, która ma nie przejść.
- Po naprawie błędu usuń `test.fail`.
- Nie osłabiaj asercji ani nie pomijaj testu, żeby przeszedł.

## Zanim uznasz pracę za skończoną

`npm run lint`, `npm run typecheck`, `npm run test:e2e`.
