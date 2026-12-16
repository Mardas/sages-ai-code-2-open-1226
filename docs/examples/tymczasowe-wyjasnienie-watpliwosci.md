# Tymczasowe: wątpliwości z K1-K2 (do decyzji)

> Plik tymczasowy. Usuniemy go albo scalimy z plikiem śledzenia po decyzji.

## Jak to wygląda dziś (happy path)

```mermaid
flowchart LR
    A[Koszyk<br/>CartSummary] -->|link| B[checkout/delivery<br/>adres + dostawa]
    B -->|sessionStorage<br/>checkout_delivery| C[checkout/payment<br/>karta lub BLIK + timer 15 min]
    C -->|createOrder| D{Wynik}
    D -->|sukces| E[checkout/success?orderId=…]
    D -->|błąd| C
    C -->|timer = 0| F[/cart?timeout=1/]
```

## Sequence: zapis zamówienia

```mermaid
sequenceDiagram
    actor U as Klient
    participant D as Strona delivery
    participant S as sessionStorage
    participant P as Strona payment
    participant SA as createOrder (serwer)
    U->>D: wpisuje adres, wybiera dostawę
    D->>S: zapis adres + metoda dostawy
    U->>P: przechodzi do płatności
    U->>P: wpisuje dane karty lub BLIK
    P->>SA: address, deliveryMethod, paymentMethod
    Note over P,SA: dane karty i BLIK NIE są wysyłane
    SA-->>P: success / błąd
    alt sukces
        P->>S: usuń checkout_delivery
        P-->>U: przekierowanie na success
    else błąd
        P-->>U: komunikat, dane zostają
    end
```

## Wątpliwości

### 1. Dwa źródła cen dostawy
- **Co:** ceny są zapisane w dwóch miejscach: `delivery/page.tsx` (linie 16-19) i `lib/constants/checkout.ts`.
- **Dlaczego:** dziś mają te same kwoty (1499 i 999), ale różne etykiety. Przy zmianie ceny jedno miejsce może zostać niezaktualizowane.
- **Po co:** czy zapisać to jako dług techniczny, czy od razu wskazać, które źródło jest prawdziwe.
- **Decyzja:** tylko zapisać jako dług (bez zmian w kodzie) / sprawdzić więcej.

```mermaid
flowchart LR
    X[delivery/page.tsx<br/>1499 / 999] -.-> Y[Ten sam wynik dziś]
    Z[lib/constants/checkout.ts<br/>1499 / 999] -.-> Y
    Z --> P[payment/page.tsx<br/>używa tego]
```

### 2. Czy zamówienie sprawdza właściciela?
- **Co:** strona sukcesu pobiera zamówienie po `orderId` z adresu URL (`checkout/success/page.tsx:14`). Nie wiadomo, czy `getOrderDetail` sprawdza, że zamówienie należy do zalogowanego użytkownika.
- **Dlaczego:** bez tej kontroli ktoś mógłby podejrzeć cudze zamówienie, zmieniając numer w adresie.
- **Po co:** to pytanie o bezpieczeństwo i o reguły dostępu do danych.
- **Decyzja:** sprawdzić w `lib/actions/checkout.ts` teraz, czy w kolejnej rundzie.

```mermaid
sequenceDiagram
    actor U as Zalogowany klient
    participant S as Strona success
    participant G as getOrderDetail
    U->>S: /checkout/success?orderId=X
    S->>G: pobierz zamówienie X
    alt X należy do użytkownika
        G-->>S: dane zamówienia
    else X należy do kogoś innego
        G-->>S: ??? (do sprawdzenia)
    end
```

### 3. Parametr `?timeout=1` po upływie 15 minut
- **Co:** po upływie czasu płatności użytkownik trafia na `/cart?timeout=1`. Nie znalazłem w kodzie koszyka miejsca, które czyta ten parametr, i nie wiadomo, czy użytkownik zobaczy komunikat.
- **Dlaczego:** użytkownik może nie wiedzieć, dlaczego zamówienie nie zostało zrealizowane.
- **Po co:** to ważne dla doświadczenia użytkownika i dla metryk porzuceń.
- **Decyzja:** sprawdzić obsługę w kodzie koszyka, czy zapisać jako lukę.

```mermaid
flowchart TD
    T[Timer 15 min<br/>payment/page.tsx] -->|0| R[/cart?timeout=1/]
    R --> Q{Koszyk czyta<br/>parametr timeout?}
    Q -->|tak| M[Komunikat dla klienta]
    Q -->|nie / nie wiadomo| G[Brak komunikatu<br/>do potwierdzenia]
```

### 4. Walidacja adresu: K2 czy K4?
- **Co:** reguły walidacji adresu są w `lib/validations/checkout.ts`. Strona delivery z nich korzysta (`delivery/page.tsx:7`).
- **Dlaczego:** żeby opisać happy path, wystarczy wiedzieć, że walidacja istnieje. Szczegóły reguł to już analiza reguł biznesowych.
- **Po co:** decyzja o kolejności, żeby nie mieszać zakresów K2 i K4.
- **Decyzja:** czytać teraz, czy zostawić na K4.

```mermaid
flowchart LR
    F[Formularz adresu] --> V[AddressSchema<br/>lib/validations/checkout.ts]
    V -->|błąd| F
    V -->|ok| N[Zapis do sessionStorage]
```

## Co już wiem na pewno (fakty z kodu)
- Trasy `/checkout` i `/account` wymagają sesji (`proxy.ts`).
- Dane dostawy trzymane są w przeglądarce, nie na serwerze, aż do `createOrder`.
- Dane karty i BLIK nie trafiają do `createOrder`, są sprawdzane tylko w przeglądarce.
- Błąd płatności nie czyści danych, więc klient może spróbować ponownie.

## Co zrobię po Twojej decyzji
Wykonam tylko wybrane punkty, zapiszę wyniki w pliku śledzenia z odniesieniami `plik:linia` i zapytam o kolejny krok. K1-K2 zostają otwarte.
