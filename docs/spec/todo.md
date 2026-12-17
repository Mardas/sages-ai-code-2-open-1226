# Do zrobienia w innych obszarach

[← Mapa](README.md)

Status: ⬜ otwarte · ✅ załatwione · ⏭️ odrzucone

| Status | ID | Obszar | Perspektywa | Sprawa | Źródło |
|---|---|---|---|---|---|
| ⬜ | TODO-01 | Katalog | wymagania | Zdefiniować KAT-05 (niedostępnego produktu nie można dodać do koszyka); ID istnieje tylko w kodzie. | [cart.ts:31](../../lib/actions/cart.ts#L31) |
| ⬜ | TODO-02 | Checkout | wymagania | Złożenie zamówienia nie zmniejsza stanu magazynu. Sprawdzić, czy tak ma być. | [checkout.ts:71-98](../../lib/actions/checkout.ts#L71-L98) |
| ⬜ | TODO-03 | Checkout | technologia | Sprawdzić, czy płatność odrzuca kwotę ≤ 0 (wpływ BUG-09). | [checkout.ts:57-64](../../lib/actions/checkout.ts#L57-L64) |
| ⬜ | TODO-04 | Checkout | wymagania | Sprawdzić, czy kasa pokazuje nazwy niedostępnych produktów (KOS-08). | [checkout.ts:46-52](../../lib/actions/checkout.ts#L46-L52) |
| ⬜ | TODO-05 | Konto | wymagania | Dodać link do reguły KOS-02 w dokumencie koszyka. | [konto/biznes.md:64](obszary/konto/biznes.md#L64) |
| ⬜ | TODO-06 | Koszyk | wymagania | Brak reguł dla widoku koszyka (pusty, pozycje, podsumowanie) i usuwania pozycji (AC-WID-1…4). | [testy](obszary/koszyk/testy.md) |
| ⬜ | TODO-07 | Koszyk | wymagania | Produkty mają warianty (rozmiar), a pozycja koszyka ich nie przechowuje. Sprawdzić, czy klient ma wybierać rozmiar. | [schema.prisma:83-102](../../prisma/schema.prisma#L83-L102) |
| ⬜ | TODO-08 | Koszyk | scenariusze | Przypadek brzegowy: ujemna ilość (BUG-09). Jak wymusić: F12 → Local Storage → `shopeasy-guest-cart`, `quantity` = −5; klient musi mieć pusty koszyk, inaczej scalanie ukryje błąd. | [cart.ts:105-116](../../lib/actions/cart.ts#L105-L116) |
| ⬜ | TODO-09 | Koszyk | wymagania | Uwzględnić dodawanie do koszyka z listy ulubionych (KON-14); dotyczą go BUG-10 i BUG-11. | [ulubione](zmiany/ulubione.md) |
| ⬜ | TODO-10 | Konto | technologia | Zaprojektować listę „Ulubione” (KON-11…KON-15) na bazie makiety: realne dane, link do produktu, usunięcie „Makieta” i trasy `/empty`, obsługa wygasłej sesji. | [favorites/page.tsx:8-27](../../app/(shop)/account/favorites/page.tsx#L8-L27) |
