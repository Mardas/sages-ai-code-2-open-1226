# Śledzenie: Koszyk / wymagania

[← Mapa](../README.md)

**Utworzono:** 2026-12-17 · **Ostatnia zmiana:** 2026-12-17 · **Commit:** d8865b2
**Pliki źródłowe:** `lib/actions/cart.ts`, `hooks/useCart.ts`, `store/cart.ts`, `app/api/cart/route.ts`, `app/(shop)/cart/page.tsx`, `components/cart/`, `components/products/AddToCartButton.tsx`, `components/products/ProductCard.tsx`, `components/layout/Header.tsx`, `types/index.ts`, `prisma/schema.prisma`, `lib/actions/checkout.ts` (tylko KOS-08 i czyszczenie koszyka)

Legenda: ⬜ do zrobienia · 🔄 w toku · ✅ zrobione · ❓ czeka na decyzję · ⛔ zablokowane · ⏭️ pominięte

## Następny krok

Tryb `as-is` zakończony. Dalej: potwierdzić KOS-08, KOS-09, KOS-12…KOS-14 i odpowiedzieć na Q1–Q5, np. `/spec koszyk wymagania przeglad`.

## as-is (interaktywnie)

**Zakres:** dodawanie, ilości, usuwanie, strona koszyka, gość i zalogowany, scalanie, KOS-08 · **Poza zakresem:** katalog, adres, dostawa, płatność, zamówienie, logowanie · **Postęp:** 5 / 5

| Status | ID | Krok | Wynik |
|---|---|---|---|
| ✅ | K1 | Zakres | zatwierdzony; K0 pominięty (brak `zmiany/`) |
| ✅ | K2 | Odczyt kodu | F-01…F-18, zaakceptowane |
| ✅ | K3 | Opis w `biznes.md` | zapisany; potwierdzone BR-01, KOS-02, KOS-10, KOS-11 |
| ✅ | K4 | Weryfikacja źródeł | numery linii zgodne z d8865b2; bez poprawek |
| ✅ | K5 | Powiązania | `todo.md`: TODO-01…TODO-05 |

## Propozycje

| Status | ID | Propozycja | Gdzie | Źródło |
|---|---|---|---|---|
| ✅ | P-01 | Role, funkcje, przepływ, reguły BR-01, KOS-02, KOS-08, KOS-09…KOS-14, pytania Q1–Q5 | `obszary/koszyk/biznes.md` | F-01…F-18 |
| ✅ | P-02 | BUG-09 🔴: serwer przyjmuje dowolną ilość, także ujemną (KOS-09) | `bledy.md` | F-08 |
| ✅ | P-03 | BUG-10 🟡: limit 10 szt. do obejścia (KOS-10, jeśli potwierdzona) | `bledy.md` | F-02, F-03 |
| ✅ | P-04 | BUG-11 🟡: ilość ponad stan magazynu (KOS-11, jeśli potwierdzona) | `bledy.md` | F-07 |
| ✅ | P-05 | BUG-07: dopisać, że po limicie scalanie pomija też dalsze pozycje | `bledy.md` | F-12 |

## Decyzje

| Data | Decyzja |
|---|---|
| 2026-12-17 | KOS-08 ma definicję w Koszyku; z checkout czytane tylko sprawdzenie towaru i czyszczenie koszyka. |
| 2026-12-17 | Fakty F-01…F-18 są podstawą `biznes.md`; każda reguła potwierdzana osobno. |
| 2026-12-17 | Zamierzone (✔️): BR-01, KOS-02, KOS-10, KOS-11. ❓: KOS-08, KOS-09, KOS-12, KOS-13, KOS-14. |
| 2026-12-17 | Obejścia KOS-10 i KOS-11 to błędy (BUG-10, BUG-11); plik z wyjaśnieniem limitów zostaje. |

## Otwarte pytania

## Fakty i założenia

| Typ | Ustalenie | Źródło lub kto potwierdzi |
|---|---|---|
| Fakt | F-01: maks. 5 różnych produktów; osobne sprawdzenie dla gościa i zalogowanego | `lib/actions/cart.ts:7,50-56`, `hooks/useCart.ts:105-111` |
| Fakt | F-02: ponowne dodanie produktu zwiększa ilość bez górnej granicy | `store/cart.ts:31-37`, `lib/actions/cart.ts:41-45` |
| Fakt | F-03: limit 10 szt. tylko w kontrolkach: „+” na stronie koszyka, lista 1..min(10, stan) na stronie produktu | `components/cart/CartItem.tsx:52`, `components/products/AddToCartButton.tsx:57` |
| Fakt | F-04: z listy produktów dodaje się 1 szt. | `components/products/ProductCard.tsx:44` |
| Fakt | F-05: „−” nie schodzi poniżej 1; usunięcie przyciskiem „Usuń” bez potwierdzenia; brak „opróżnij koszyk” w UI | `components/cart/CartItem.tsx:43,62-68`, `app/(shop)/cart/page.tsx:12` |
| Fakt | F-06: produktu ze stanem 0 nie da się dodać z listy ani ze strony produktu; serwer odrzuca go dla zalogowanego | `ProductCard.tsx:83-86`, `AddToCartButton.tsx:25-29`, `lib/actions/cart.ts:31-34` (KAT-05) |
| Fakt | F-07: ilość porównywana ze stanem tylko na liście wyboru na stronie produktu; nigdzie przy sumowaniu ani przy zamówieniu | `AddToCartButton.tsx:57`, `lib/actions/cart.ts:32`, `lib/actions/checkout.ts:46` |
| Fakt | F-08: serwer nie waliduje ilości przy dodawaniu i scalaniu; przy zmianie tylko ≤0 usuwa pozycję | `lib/actions/cart.ts:24,44,58,76-81,108,115` |
| Fakt | F-09: koszyk gościa w przeglądarce, bez terminu ważności; koszyk zalogowanego na koncie | `store/cart.ts:58-61`, `prisma/schema.prisma:92-102` |
| Fakt | F-10: gość widzi cenę z chwili dodania, zalogowany aktualną; zamówienie liczone po aktualnej | `store/cart.ts:40`, `hooks/useCart.ts:57,75`, `lib/actions/checkout.ts:57,87` |
| Fakt | F-11: scalanie rusza przy pierwszym otwarciu po zalogowaniu widoku używającego koszyka (strona główna, lista, produkt, koszyk, checkout) | `hooks/useCart.ts:69-82` |
| Fakt | F-12: przy scalaniu ten sam produkt dostaje większą z ilości (nie sumę); nowe tylko do limitu 5, reszta znika bez komunikatu; po limicie pętla się przerywa | `lib/actions/cart.ts:105-117`, `hooks/useCart.ts:75-76` (BUG-07) |
| Fakt | F-13: scalanie nie sprawdza dostępności; nieistniejące produkty pomijane po cichu | `lib/actions/cart.ts:100-117` |
| Fakt | F-14: strona koszyka: nazwa, cena/szt., ilość, wartość pozycji, suma, „Dostawa obliczana przy kasie”, „Przejdź do kasy”, stan pusty; liczba sztuk w tytule | `app/(shop)/cart/page.tsx:27-41`, `CartItem.tsx:18-60`, `CartSummary.tsx:15-34` |
| Fakt | F-15: brak licznika w nagłówku i komunikatu po udanym dodaniu | `components/layout/Header.tsx:19-21`, `ProductCard.tsx:35-46`, `AddToCartButton.tsx:31-43` |
| Fakt | F-16: strona koszyka nie oznacza pozycji niedostępnych | `components/cart/CartItem.tsx:4-15` |
| Fakt | F-17 (KOS-08): zamówienie odrzucane, gdy którakolwiek pozycja ma stan 0 | `lib/actions/checkout.ts:45-52` |
| Fakt | F-18: koszyk czyszczony po złożeniu zamówienia; przy nieudanej płatności zostaje | `lib/actions/checkout.ts:61-64,97-98` |
| Założenie ❓ | Ujemna ilość obniża sumę zamówienia; nie sprawdzono, czy płatność odrzuca kwotę ≤0 (`lib/payment.ts` poza zakresem) | do odtworzenia za zgodą |
| Założenie ❓ | Komunikat o limicie odsyła do „konta Premium”, którego w kodzie nie znaleziono | człowiek |

## Log

- 2026-12-17: utworzono plik, zatwierdzono zakres.
- 2026-12-17: K2 wykonany; na prośbę o wyjaśnienie reguł i limitów powstał `_tymczasowe/koszyk-reguly-i-limity.md`.
- 2026-12-17: zapisano `obszary/koszyk/biznes.md`, BUG-09…BUG-11, dopisek do BUG-07, mapę; K4 bez poprawek.
- 2026-12-17: K5: zapisano `todo.md`; tryb as-is zakończony.
