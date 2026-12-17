# ShopEasy: specyfikacja

Sklep online (projekt demo). Klient przegląda produkty, dodaje je do koszyka, zamawia i śledzi zamówienia na koncie.

[Rejestr błędów](bledy.md) · [Do zrobienia](todo.md) · [Słownik](slownik.md) · [Szablony](_szablony/)

## Mapa

```mermaid
flowchart LR
  K[Katalog] --> C[Koszyk] --> O[Checkout] --> H[Konto i historia zamówień]
  A[Konto i logowanie] --> C
  A --> O
  A --> H
```

| Obszar | Biznes | Testy | Tech | Status |
|---|---|---|---|---|
| Konto (rejestracja, logowanie, panel) | [biznes](obszary/konto/biznes.md) | [testy](obszary/konto/testy.md) | [tech](obszary/konto/tech.md) | 🔄 pilotaż |
| Katalog produktów | | | | ⬜ |
| Koszyk | [biznes](obszary/koszyk/biznes.md) | [testy](obszary/koszyk/testy.md) | | 🔄 |
| Checkout i zamówienia | | | | ⬜ |

## Legenda

| Gdzie | Znaczenie |
|---|---|
| Status dokumentu | ⬜ do zrobienia · 🔄 w toku · ✅ zrobione |
| Funkcja | ✅ działa · 🐞 działa z błędem · 🚧 planowane |
| Kryterium (AC) | ⬜ niesprawdzone · ✅ spełnione · 🐞 niespełnione · ❓ nieustalone |
| Waga błędu | 🔴 wysoka · 🟡 średnia · ⚪ niska |
| Reguła | ✔️ potwierdzona · ❓ do potwierdzenia |

## Zasady

- Praca nad specyfikacją: skill `/spec`.
- **Biznes** definiuje reguły i oczekiwania, **testy** je sprawdzają, **tech** opisuje obecne działanie.
- Reguła ma jedno ID i jedną definicję (w `biznes.md`). Reszta się do niego odwołuje.
- Zmiana zachowania w kodzie oznacza zmianę specyfikacji w tym samym PR.
- ID `REG-`, `BR-`, `KOS-` pochodzą z komentarzy w kodzie. ID `KON-`, `KOS-09` i wyższe oraz `BUG-` nadano w tej specyfikacji.
