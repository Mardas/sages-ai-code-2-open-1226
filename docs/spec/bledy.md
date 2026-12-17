# Rejestr błędów

[← Mapa](README.md)

> Pozycje wynikają **z lektury kodu**. Odtworzone w działającej aplikacji są tylko te z dopiskiem „Odtworzono”.

| ID | Waga | Obszar | Jest | Powinno być | Reguła | Kod |
|---|---|---|---|---|---|---|
| BUG-01 | 🔴 | konto | Po logowaniu aplikacja przechodzi pod adres z parametru `next` bez sprawdzenia. Link może wyprowadzić na obcą stronę lub uruchomić skrypt (`javascript:`). | Dozwolone tylko adresy wewnątrz sklepu. | KON-07 | [login/page.tsx:14](../../app/(auth)/login/page.tsx#L14), [:35](../../app/(auth)/login/page.tsx#L35) |
| BUG-02 | 🔴 | konto | Imię z formularza trafia do HTML e-maila bez escapowania, a `/debug/emails` renderuje ten HTML. Dotyczy trybu warsztatowego. | Dane użytkownika są escapowane. | — | [register/route.ts:36](../../app/api/auth/register/route.ts#L36), [emails/page.tsx:33](../../app/debug/emails/page.tsx#L33) |
| BUG-03 | 🟡 | konto | Link aktywacyjny nie wygasa, choć e-mail obiecuje 24 godziny. | Link wygasa po 24 godzinach. | KON-04 | [verify/route.ts:12-20](../../app/api/auth/verify/route.ts#L12-L20) |
| BUG-04 | 🟡 | konto | Po wygaśnięciu blokady licznik błędów zostaje, więc jedno błędne hasło znów blokuje konto. | ❓ Propozycja: po blokadzie znów 5 prób. | BR-05 | [login/route.ts:47-53](../../app/api/auth/login/route.ts#L47-L53) |
| BUG-05 | 🟡 | konto | Logowanie ujawnia istnienie konta: licznik prób, komunikat o blokadzie i o braku aktywacji (dwa ostatnie bez znajomości hasła). | Ten sam komunikat dla konta istniejącego i nieistniejącego. | KON-05 | [login/route.ts:23-68](../../app/api/auth/login/route.ts#L23-L68) |
| BUG-06 | 🟡 | konto | Wielkość liter w e-mailu ma znaczenie: brak normalizacji pozwala założyć dwa konta na ten sam adres. | E-mail porównywany bez względu na wielkość liter. | KON-03 | [validations/auth.ts:6](../../lib/validations/auth.ts#L6) |
| BUG-07 | 🟡 | koszyk | Przy scalaniu koszyka produkty ponad limit znikają bez komunikatu, a koszyk gościa jest czyszczony. Po osiągnięciu limitu pomijane są też dalsze produkty już obecne w koszyku klienta. | Klient dostaje informację, czego nie przeniesiono. | KOS-02 | [cart.ts:111-112](../../lib/actions/cart.ts#L111-L112), [useCart.ts:75-76](../../hooks/useCart.ts#L75-L76) |
| BUG-08 | ⚪ | konto | Przy błędzie sieci formularze logowania, rejestracji i resetu nie pokazują komunikatu. | Komunikat po polsku z prośbą o ponowienie. | — | [login/page.tsx:28-43](../../app/(auth)/login/page.tsx#L28-L43) |
| BUG-09 | 🔴 | koszyk | Serwer przyjmuje dowolną ilość przy dodawaniu i scalaniu, także ujemną. Może to zaniżyć sumę zamówienia. | Przyjmowana jest tylko całkowita ilość co najmniej 1. | KOS-09 | [cart.ts:24-58](../../lib/actions/cart.ts#L24-L58), [:105-116](../../lib/actions/cart.ts#L105-L116) |
| BUG-10 | 🟡 | koszyk | Limit 10 sztuk pilnują tylko kontrolki na ekranie. Ponowne dodanie produktu go przekracza. Odtworzono 2026-12-17: gość i klient, 10 → 11 bez komunikatu ([przebieg](_tymczasowe/test-run-kos10-3-2026-12-17.md)). | Najwyżej 10 sztuk, niezależnie od sposobu dodania. | KOS-10 | [cart.ts:41-45](../../lib/actions/cart.ts#L41-L45), [store/cart.ts:31-37](../../store/cart.ts#L31-L37) |
| BUG-11 | 🟡 | koszyk | W koszyku i zamówieniu może być więcej sztuk niż w magazynie. | Ilość ograniczona stanem magazynu. | KOS-11 | [cart.ts:32](../../lib/actions/cart.ts#L32), [CartItem.tsx:52](../../components/cart/CartItem.tsx#L52), [checkout.ts:46](../../lib/actions/checkout.ts#L46) |
