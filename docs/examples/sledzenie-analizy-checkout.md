# Śledzenie analizy: checkout (SZKIC)

**Status:** szkic. Analiza nie została rozpoczęta. Plan czeka na zatwierdzenie.
**Utworzono:** 2026-12-16
**Źródło kroków:** [notatki-analiza-webapp.md](notatki-analiza-webapp.md), sekcja 2

Legenda: `[ ]` do zrobienia · `[~]` w toku · `[x]` zrobione · `[!]` zablokowane · `[-]` pominięte

---

## 1. Zakres (propozycja, do zatwierdzenia)

- **Ścieżka:** zalogowany klient finalizuje zamówienie z koszyka.
- **Start:** koszyk → `checkout/delivery`.
- **Koniec:** `checkout/success`.
- **Aktor:** zalogowany klient.
- **Poza zakresem:** panel konta, zwroty, logika magazynu poza KOS-08, prawdziwa integracja płatności.

## 2. Plan

| ID | Krok | Status |
|---|---|---|
| K1 | Zakres i warunki startowe | `[x]` |
| K2 | Happy path (krok po kroku) | `[x]` (fakty z kodu, luki w K8) |
| K3 | Ścieżki alternatywne i błędy | `[x]` (A-8 do potwierdzenia) |
| K4 | Reguły biznesowe na krokach | `[ ]` |
| K5 | Dane (zapisy, statusy) | `[ ]` |
| K6 | Punkty porzuceń i metryki | `[ ]` |
| K7 | Weryfikacja (aplikacja + kod) | `[ ]` |
| K8 | Luki i pytania | `[ ]` |
| K9 | Decyzja: szkic czy dokument końcowy | `[ ]` |

### Decyzje (zatwierdzone)
- Zakres: zatwierdzony (sekcja 1).
- Runda 1: K1-K2.
- Dowody w tej rundzie: kod (`plik:linia`). Uruchamianie aplikacji nie jest zatwierdzone.
- Tryb: krok po kroku, tylko zatwierdzone kroki. Po każdej rundzie propozycja kolejnych.
- Podział ról: Claude proponuje, użytkownik zatwierdza lub zmienia, Claude wykonuje, użytkownik zgłasza poprawki lub cofnięcie.
- Bez zmian w kodzie w ramach analizy (dług tylko zapisywany).

## 3. Postęp

- **Zrobione:** 3 / 9 (K1, K2, K3; A-8 i A-12 do potwierdzenia)
- **Otwarte:** K4-K9
- **Następny proponowany krok:** K4 (reguły) lub doprecyzowanie A-8 i A-12

## 3a. K3: lista przypadków (propozycja, bez nowych odczytów)

Źródło: pliki już przeczytane w K1-K2. Status „do sprawdzenia w kodzie” = wymaga odczytu w kolejnej rundzie.

| ID | Przypadek | Co wiem z kodu | Status |
|---|---|---|---|
| A-1 | Brak sesji, wejście na `/checkout` | `proxy.ts:8-16` redirect na `/login?next=…` | fakt |
| A-2 | Pusty koszyk, wejście na delivery | `delivery/page.tsx:167-168` tylko komunikat, formularz wysyłalny | fakt (UI) / do sprawdzenia (serwer) |
| A-3 | Błędny adres (walidacja) | błędy pod polami, `delivery/page.tsx:69-113` | fakt (UI), reguły w K4 |
| A-4 | Wejście na payment bez danych dostawy | redirect `payment/page.tsx:45-49, 85-89` | fakt |
| A-5 | Uszkodzone dane w `sessionStorage` | `payment/page.tsx:31-39` usuwa dane, redirect `:46-48` | fakt |
| A-6 | Błąd płatności (`success: false`) | komunikat, dane zostają, `payment/page.tsx:105-107` | fakt |
| A-7 | Wyjątek w `createOrder` (sieć, serwer) | komunikat ogólny `payment/page.tsx:108-109` | fakt |
| A-8 | Timeout płatności 15 min | `/cart?timeout=1` `payment/page.tsx:57`, obsługa nieznana | otwarte (wątpliwość 3) |
| A-9 | Odświeżenie strony płatności | timer startuje od nowa `payment/page.tsx:42` | fakt |
| A-10 | Brak towaru (KOS-08) przy zamówieniu | wg `CLAUDE.md` krok 1 `createOrder` | do sprawdzenia w `lib/actions/checkout.ts` |
| A-11 | Podwójne kliknięcie „Zapłać” | przycisk wyłączany przy `isSubmitting` `payment/page.tsx:272` | częściowo (fakt) |
| A-12 | Mock płatności `always_fail` / `always_timeout` | wg `CLAUDE.md` (`PAYMENT_MOCK_MODE`) | do sprawdzenia w `lib/payment.ts` |
| A-13 | Cudzy lub nieistniejący `orderId` na success | `success/page.tsx:12,15` → `notFound` | fakt dla braku ID, właściciel otwarty (wątpliwość 2) |
| A-14 | Przerwanie w połowie i cofnięcie w przeglądarce | nie analizowane | do ustalenia |

### 3b. Wyniki K3 (runda 2: A-1 do A-9)

| ID | Wynik | Źródło |
|---|---|---|
| A-1 | Potwierdzone: brak sesji → redirect na login | `proxy.ts:8-16` |
| A-2 | Potwierdzone po stronie serwera: pusty koszyk → błąd „Koszyk jest pusty.”. UI nadal pozwala wysłać formularz | `lib/actions/checkout.ts:43`, `delivery/page.tsx:167-168` |
| A-3 | Walidacja adresu także po stronie serwera (`AddressSchema`), błędy pól zwracane do klienta. Reguły w K4 | `lib/actions/checkout.ts:32-35` |
| A-4 | Potwierdzone: brak danych dostawy → redirect na delivery | `payment/page.tsx:45-49, 85-89` |
| A-5 | Potwierdzone: błędne dane → usunięcie i redirect | `payment/page.tsx:31-39, 46-48` |
| A-6 | Potwierdzone: błąd płatności zwraca `error`, koszyk i dane dostawy nie są usuwane | `lib/actions/checkout.ts:61-64`, `payment/page.tsx:105-107` |
| A-7 | Wyjątek w akcji → ogólny komunikat. **Ryzyko:** płatność jest wykonana przed zapisem zamówienia (patrz DT-02) | `payment/page.tsx:108-109`, `checkout.ts:61-95` |
| A-8 | **Częściowo:** `timeout` nie jest czytany w `components/` ani `app/(shop)/cart/`. Pełny wynik wyszukiwania ucięty, nie potwierdzone w całym projekcie | `payment/page.tsx:57` |
| A-9 | Potwierdzone: timer startuje od 15 min po odświeżeniu | `payment/page.tsx:42` |

**Wątpliwość 2 (właściciel zamówienia): rozstrzygnięta.** `getOrderDetail` szuka po `id` i `userId` zalogowanego użytkownika, a bez sesji zwraca `null` (`lib/actions/checkout.ts:133-144`). Strona sukcesu wywołuje `notFound` (`checkout/success/page.tsx:15`).

### Nowe obserwacje (K3)
- **DT-02 (ryzyko):** `createOrder` obciąża płatność (`checkout.ts:61`) przed zapisem adresu i zamówienia (`checkout.ts:67-95`). Brak transakcji. Jeśli zapis się nie uda, płatność może być pobrana bez zamówienia. Do potwierdzenia w K5 i K7.
- **DT-03:** sprawdzenie dostępności używa `stock === 0` (`checkout.ts:46`), a `CLAUDE.md` mówi „stock > 0”. Ujemny stan przeszedłby kontrolę. Do potwierdzenia w danych.
- Koszyk jest czyszczony po zapisie zamówienia (`checkout.ts:98`), ale nie w tej samej transakcji.
- Mail potwierdzający jest wysyłany bez `await` (`checkout.ts:101`). Błąd maila nie blokuje zamówienia. Do weryfikacji w K7.

## 4. Zmiany, obserwacje, pytania

### Log zmian
- 2026-12-16: utworzono szkic pliku śledzenia i propozycję planu.
- 2026-12-16: zatwierdzono zakres i rundę 1 (K1-K2), dowody z kodu.
- 2026-12-16: odczyt K1-K2 (`proxy.ts`, `delivery`, `payment`, `success`, `cart`, `lib/constants/checkout.ts`), wpisane fakty i wątpliwości.
- 2026-12-16: wątpliwość 1 (ceny dostawy) zapisana jako DT-01, bez zmian w kodzie.
- 2026-12-16: K3 wykonane dla A-1 do A-9 (`lib/actions/checkout.ts`), wątpliwość 2 rozstrzygnięta, dodano DT-02 i DT-03. K3 zamknięte, A-8 do potwierdzenia.
- 2026-12-16: wstrzymanie na prośbę użytkownika. Wznowienie: pytanie o następną rundę.

### Obserwacje (fakty z kodu, K1-K2)
- `proxy.ts:4,8-16,22`: `/checkout` i `/account` wymagają cookie sesji. Brak sesji → redirect na `/login?next=…`.
- `components/cart/CartSummary.tsx:32`: przycisk z koszyka prowadzi do `/checkout/delivery`.
- `app/(shop)/checkout/delivery/page.tsx:16-19`: ceny dostawy zdefiniowane lokalnie (1499 / 999). `lib/constants/checkout.ts:2-3` ma te same wartości, ale inne etykiety. `payment/page.tsx:13` importuje z `lib/constants`. Dwa źródła prawdy.
- `delivery/page.tsx:40-47`: adres i metoda dostawy zapisywane w `sessionStorage` (`checkout_delivery`), nie na serwerze.
- `delivery/page.tsx:167-168`: pusty koszyk tylko wyświetla komunikat. Formularz nadal można wysłać (brak blokady w tym pliku).
- `payment/page.tsx:41-42`: timer CHK-07 (15 min) w stanie komponentu. Odświeżenie strony zaczyna odliczanie od nowa (wynika z kodu).
- `payment/page.tsx:57`: po upływie czasu przekierowanie na `/cart?timeout=1`. Nic w `app/(shop)/cart/page.tsx` ani `components/cart/` nie czyta parametru `timeout` (wynik wyszukiwania poza `docs/ai-sessions/`). Do potwierdzenia.
- `payment/page.tsx:45-49, 85-89`: brak danych dostawy w `sessionStorage` → redirect na `/checkout/delivery`.
- `payment/page.tsx:96-100`: `createOrder` dostaje tylko `address`, `deliveryMethod`, `paymentMethod`. Dane karty i kod BLIK walidowane są tylko po stronie klienta (`payment/page.tsx:71-82`) i nie są wysyłane.
- `payment/page.tsx:102-107`: sukces czyści `checkout_delivery`. Błąd pokazuje komunikat i nie czyści danych, więc ponowienie płatności jest możliwe.
- `checkout/success/page.tsx:11-15`: wymagany `orderId`, pobranie przez `getOrderDetail`. Czy sprawdza właściciela, nieznane.
- `checkout/success/page.tsx:22`: tekst „Potwierdzenie wysłano na Twój adres e-mail”. Wg `CLAUDE.md` maile są tylko w pamięci procesu. Do weryfikacji w K7.

### Dług techniczny (zapisany, bez zmian w kodzie)
- **DT-01:** ceny dostawy zdefiniowane w dwóch miejscach: `app/(shop)/checkout/delivery/page.tsx:16-19` i `lib/constants/checkout.ts:2-3`. Wartości zgodne, etykiety różne. Źródło prawdy do ustalenia przy zmianie cen.
- **DT-02 (ryzyko, nie dług):** płatność przed zapisem zamówienia, bez transakcji (`lib/actions/checkout.ts:61-95`).
- **DT-03:** `stock === 0` zamiast `stock > 0` (`lib/actions/checkout.ts:46`).

### Otwarte pytania (nierozstrzygnięte, nie sprawdzone)
1. ~~Czy `getOrderDetail` sprawdza właściciela?~~ Rozstrzygnięte: tak (`lib/actions/checkout.ts:137-138`).
2. Czy `?timeout=1` jest obsługiwany w UI koszyka? Częściowo: nie w `components/` ani `app/(shop)/cart/`, do potwierdzenia w całym projekcie (A-8).
3. Czy walidację adresu (`lib/validations/checkout.ts`) opisać w K2, czy w K4? (wątpliwość 4, nie rozstrzygnięta)
4. Czy kolejność „płatność przed zapisem zamówienia” (DT-02) to błąd, który ma trafić do listy luk w K8? Decyzja Twoja.
5. Czy `stock === 0` (DT-03) to zamierzone zachowanie, czy niedopatrzenie względem reguły KOS-08?

### Decyzje
- Wątpliwość 1 (ceny dostawy): zapisana jako DT-01, bez zmian w kodzie.
