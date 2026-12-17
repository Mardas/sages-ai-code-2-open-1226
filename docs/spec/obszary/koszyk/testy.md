# Koszyk: testy (kryteria akceptacji)

[← Mapa](../../README.md) · [biznes](biznes.md) · **testy** · tech (brak)

**Stan:** ⬜ niesprawdzone · ✅ spełnione · 🐞 niespełnione (wg kodu, do potwierdzenia testem) · ❓ oczekiwanie nieustalone

## Przygotowanie

| Potrzeba | Jak uzyskać |
|---|---|
| Gość z pustym koszykiem | nowe okno prywatne |
| Klient | `test@shopeasy.pl` / `Test1234!` (dane startowe bazy) |
| Pusty koszyk klienta | usunąć pozycje przyciskiem „Usuń” |
| Dwa różne koszyki do scalenia | zaloguj się i ułóż koszyk, wyloguj się, dodaj produkty jako gość, zaloguj się i otwórz koszyk |
| Produkty (cena, stan magazynu) | Powerbank UltraCharge (149,99 zł, 30) · T-shirt BasicTee (49,99 zł, 50) · Klawiatura TypePro (8) · Ekspres BrewMaster (7) · Sneakersy UrbanRun (0) |
| Zmiana ceny lub stanu produktu | zmiana w bazie (pomoc developera) |
| Nieudana płatność | `PAYMENT_MOCK_MODE="always_fail"` w `.env` i restart (pomoc developera) |

## Limit produktów (BR-01)

Komunikat o limicie: „Osiągnięto limit pozycji dla konta standardowego (5). Usuń produkt lub przejdź na konto Premium.”

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-BR01-1 | 4 różne produkty w koszyku | dodaję piąty | koszyk ma 5 pozycji | ✅ (gość, 2026-12-17) |
| AC-BR01-2 | gość, 5 produktów | dodaję szósty z listy | komunikat o limicie pod produktem (znika po 3 s), koszyk bez zmian | ✅ (2026-12-17) |
| AC-BR01-3 | klient, 5 produktów | dodaję szósty ze strony produktu | komunikat o limicie, koszyk bez zmian | ⬜ |
| AC-BR01-4 | 5 produktów | dodaję jeden z nich ponownie | ilość rośnie o 1, brak komunikatu | ✅ (gość, 2026-12-17) |
| AC-BR01-5 | 5 produktów | usuwam jeden i dodaję inny | nowy produkt jest w koszyku | ✅ (gość, 2026-12-17) |
| AC-BR01-6 | klient ma 4 produkty, gość 3 inne | loguję się | koszyk ma 5 pozycji i dostaję informację, czego nie przeniesiono | 🐞 [BUG-07](../../bledy.md) |

## Ilość (KOS-09, KOS-10, KOS-11)

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-KOS09-1 | pozycja w ilości 1 | patrzę na koszyk | „−” jest nieaktywny | ❓ |
| AC-KOS10-1 | 10 szt. T-shirtu w koszyku | patrzę na koszyk | „+” jest nieaktywny | ✅ |
| AC-KOS10-2 | strona T-shirtu | otwieram listę „Ilość” | wartości od 1 do 10 | ✅ |
| AC-KOS10-3 | 10 szt. T-shirtu w koszyku | klikam „Dodaj do koszyka” na liście | ilość zostaje 10 | 🐞 [BUG-10](../../bledy.md) (potwierdzone testem 2026-12-17) |
| AC-KOS11-1 | strona klawiatury (stan 8) | otwieram listę „Ilość” | wartości od 1 do 8 | ⬜ |
| AC-KOS11-2 | 5 szt. ekspresu (stan 7) w koszyku | dodaję jeszcze 5 | w koszyku najwyżej 7 szt. | 🐞 [BUG-11](../../bledy.md) |
| AC-KOS11-3 | 8 szt. klawiatury (stan 8) w koszyku | patrzę na koszyk | „+” jest nieaktywny | 🐞 [BUG-11](../../bledy.md) |
| AC-KOS11-4 | ilość w koszyku większa niż stan | składam zamówienie | zamówienie odrzucone | 🐞 [BUG-11](../../bledy.md) |

## Scalanie i zapamiętanie (KOS-02, KOS-12)

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-KOS02-1 | klient ma powerbank ×2, gość ×3 | loguję się | powerbank ×3 | ⬜ |
| AC-KOS02-2 | klient ma powerbank ×3, gość ×2 | loguję się | powerbank ×3 | ⬜ |
| AC-KOS02-3 | klient i gość mają różne produkty (razem najwyżej 5) | loguję się | koszyk ma wszystkie | ⬜ |
| AC-KOS02-4 | klient ma 4 produkty (w tym powerbank ×1); gość dodał 2 nowe, a potem powerbank ×3 | loguję się | powerbank ×3 | 🐞 [BUG-07](../../bledy.md) |
| AC-KOS12-1 | gość z koszykiem | zamykam i otwieram przeglądarkę (nie prywatną) | koszyk bez zmian | ❓ |
| AC-KOS12-2 | klient z koszykiem | loguję się w innej przeglądarce i otwieram koszyk | te same pozycje | ❓ |

## Ceny i zamówienie (KOS-13, KOS-08, KOS-14)

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-KOS13-1 | gość z produktem, potem zmiana ceny | otwieram koszyk | cena z chwili dodania | ❓ |
| AC-KOS13-2 | klient z produktem, potem zmiana ceny | otwieram koszyk | nowa cena | ❓ |
| AC-KOS08-1 | produkt w koszyku, potem jego stan spada do 0 | składam zamówienie | zamówienie odrzucone: „Niektóre produkty w koszyku stały się niedostępne.” (wyświetlenie na ekranie kasy niesprawdzone, TODO-04) | ❓ |
| AC-KOS14-1 | klient z koszykiem | składam zamówienie z udaną płatnością | koszyk jest pusty | ❓ |
| AC-KOS14-2 | klient z koszykiem, płatność nieudana | składam zamówienie | koszyk bez zmian | ❓ |

## Niedostępny produkt (KAT-05)

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-KAT05-1 | Sneakersy (stan 0) | widzę je na liście | etykieta „Niedostępny”, brak przycisku dodania | ❓ |
| AC-KAT05-2 | Sneakersy (stan 0) | otwieram stronę produktu | „Niedostępny w magazynie”, brak przycisku dodania | ❓ |

## Widok koszyka (brak reguł, TODO-06)

| ID | Zakładając | Gdy | Wtedy | Stan |
|---|---|---|---|---|
| AC-WID-1 | pusty koszyk | otwieram koszyk | „Twój koszyk jest pusty” i przycisk „Przeglądaj produkty” | ❓ |
| AC-WID-2 | T-shirt ×2 i powerbank ×1 | otwieram koszyk | „Koszyk (3 szt.)”, ceny za sztukę i wartości pozycji, „Łącznie” 249,97 zł | ❓ |
| AC-WID-3 | koszyk z produktami | patrzę na podsumowanie | „Dostawa: obliczana przy kasie” i przycisk „Przejdź do kasy” | ❓ |
| AC-WID-4 | pozycja w koszyku | klikam „Usuń” | pozycja znika bez pytania o potwierdzenie | ❓ |
