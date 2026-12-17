# Testy e2e (Playwright)

Testy kryteriów akceptacji z [docs/spec/obszary/](../docs/spec/obszary/). Konfiguracja: [playwright.config.ts](../playwright.config.ts).

## Uruchomienie

```sh
npx playwright install chromium        # raz na nowym komputerze
npm run test:e2e                       # wszystkie testy
npx playwright test -g "AC-KOS10-3"    # jedno kryterium
npx playwright test --list             # co jest pokryte
```

## Serwer i dane

Testy działają na porcie 3000. Od tego, czy coś już tam odpowiada, zależy baza:

| Port 3000 | Serwer | Baza |
|---|---|---|
| zajęty (np. `npm run dev`) | działający | **ta, której używa serwer**, zwykle `workshop.db` |
| wolny | [start-server.mjs](start-server.mjs): zasiew, build, start | `.workshop/integration.db`, czyszczona przy każdym przebiegu |

Na działającym serwerze testy klienta **usuwają koszyk konta `test@shopeasy.pl`** i zostawiają w nim produkty. Żeby tego uniknąć, zatrzymaj serwer przed testami.

## Pliki

| Plik | Zawartość |
|---|---|
| `*.spec.ts` | testy, jeden plik na regułę |
| [helpers.ts](helpers.ts) | wspólne kroki: logowanie, koszyk, dodawanie produktu |
| [start-server.mjs](start-server.mjs) | przygotowanie bazy testowej i serwera |

## Pisanie testów

- Nazwa testu zaczyna się od ID kryterium (`AC-…`).
- Stronę otwieraj przez `openPage`. Aplikacja poznaje sesję dopiero po załadowaniu, więc wcześniejsze kliknięcie działa jak kliknięcie gościa.
- Dodając produkt jako klient, użyj `addToCart`: czeka na zapis po stronie serwera.
- Testy klienta dzielą jedno konto, dlatego `workers: 1` i opróżnienie koszyka przed testem.
- Znany błąd: wywołaj `test.fail()` po przygotowaniu, z numerem `BUG-nn`. Popsute przygotowanie nadal wywali test. W raporcie ma znak `x`, ale liczy się jako `passed`. Po naprawie Playwright zgłosi „Expected to fail, but passed”: usuń wtedy `test.fail()`.
- Selektory po rolach i etykietach.
- Nazwy testów i komentarze po angielsku.
