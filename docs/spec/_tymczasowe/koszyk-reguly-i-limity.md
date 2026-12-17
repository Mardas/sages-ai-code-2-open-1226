# Wyjaśnienie: reguły i limity koszyka

> Plik tymczasowy. Po decyzji wniosek trafia do [śledzenia](../_sledzenie/koszyk-wymagania.md).

## Problem

Koszyk ma kilka limitów. Część jest pilnowana zawsze, część tylko przez przyciski na ekranie, więc da się je obejść. Kod pokazuje, co się dzieje, ale nie, co było zamierzone.

## Reguły i limity w skrócie

| Reguła | ID | Czy jest pilnowana |
|---|---|---|
| Najwyżej 5 **różnych** produktów (liczba sztuk się nie liczy) | BR-01 | ✅ przy dodawaniu i scalaniu |
| Najwyżej 10 sztuk jednego produktu | brak | ⚠️ tylko w przyciskach |
| Nie więcej sztuk niż w magazynie | brak | ⚠️ tylko na liście wyboru na stronie produktu |
| Produktu niedostępnego (0 w magazynie) nie da się dodać | KAT-05 (Katalog) | ✅ w interfejsie; przy scalaniu ❌ |
| Zamówienie z niedostępnym produktem jest odrzucane | KOS-08 | ✅ |
| Ilość musi być dodatnia | brak | ❌ serwer jej nie sprawdza |
| Koszyk gościa łączy się z koszykiem konta po zalogowaniu | KOS-02 | ✅ z utratą pozycji ponad limit (BUG-07) |

ID pochodzą z komentarzy w kodzie. „Brak” oznacza, że kod nie nazywa tej reguły.

## Przykłady

Wynikają z lektury kodu. Żadnego nie odtworzono w działającej aplikacji.

| Sytuacja | Wynik |
|---|---|
| Masz 5 różnych produktów i dodajesz szósty | Komunikat o limicie. Kolejna sztuka jednego z pięciu przejdzie. |
| Masz 10 szt. i klikasz „Dodaj” na liście | 11 szt., choć „+” w koszyku jest już zablokowany. |
| W magazynie są 3 szt., dwa razy dodajesz po 3 | 6 szt. w koszyku i zamówienie przejdzie. |
| Na koncie A×2, jako gość A×3 | Po scaleniu A×3 (większa ilość, nie suma). |
| Na koncie 4 produkty, jako gość 3 inne | Przechodzi 1, dwa znikają bez komunikatu. |
| Gość dodał za 100 zł, cena wzrosła do 120 zł | Gość widzi 100 zł, po zalogowaniu i w zamówieniu jest 120 zł. |
| Ktoś wysyła żądanie z pominięciem ekranu, z ilością −5 | Serwer ją zapisze i suma zamówienia spadnie. |

## Co wiemy

- Limit 5: `lib/actions/cart.ts:7,50-56`, `hooks/useCart.ts:105-111`
- Limit 10: `components/cart/CartItem.tsx:52`, `components/products/AddToCartButton.tsx:57`
- Sumowanie bez limitu: `lib/actions/cart.ts:41-45`, `store/cart.ts:31-37`
- Magazyn przy zamówieniu: `lib/actions/checkout.ts:45-52`
- Scalanie: `lib/actions/cart.ts:100-117`, `hooks/useCart.ts:73-78`
- Ceny: `store/cart.ts:40`, `lib/actions/checkout.ts:57,87`
- ❓ Czy płatność przyjmie kwotę ≤ 0 (`lib/payment.ts` poza zakresem).
- ❓ Komunikat o limicie proponuje „konto Premium”, którego w kodzie nie znaleziono.

## Decyzja do podjęcia

Czy lista faktów jest podstawą do `biznes.md`, gdzie każda reguła dostanie stan ❓ do osobnego potwierdzenia?

## Wpływ

- **Użytkownik:** może zamówić więcej, niż jest w magazynie, i stracić produkty przy logowaniu.
- **Biznes:** zamówienia nie do zrealizowania, możliwe zaniżenie kwoty.
- **Kod i inne obszary:** limity po stronie serwera dotyczą Koszyka; zdejmowanie stanu magazynowego należy do Checkout.

## Alternatywy

| Opcja | Co oznacza | Koszt / ryzyko |
|---|---|---|
| A. Opisać jak jest, reguły ❓ | Potwierdzasz je przy `biznes.md` | Jedna dodatkowa runda pytań |
| B. Uznać limity 10 i magazynu za obowiązujące już teraz | Obejścia od razu trafiają do błędów | Możesz utrwalić przypadek jako wymaganie |
| C. Pominąć limity bez ID | W dokumencie tylko BR-01, KOS-02, KOS-08 | Luki znikają z pola widzenia |

## Rekomendacja

**A.** Ujemna ilość to błąd niezależnie od decyzji. O limicie 10 i o magazynie zdecydujesz przy regułach, mając obok zapisane obecne działanie.

## Diagram

```mermaid
flowchart TD
  A["Dodaj do koszyka"] --> B{"Stan magazynu = 0?"}
  B -- tak --> X["Nie można dodać"]
  B -- nie --> C{"Produkt już w koszyku?"}
  C -- tak --> D["Ilość rośnie bez limitu"]
  C -- nie --> E{"Jest już 5 różnych?"}
  E -- tak --> Y["Komunikat o limicie"]
  E -- nie --> F["Nowa pozycja"]
  D --> G{"Zamówienie: któraś pozycja ma stan 0?"}
  F --> G
  G -- tak --> Z["Odrzucone"]
  G -- nie --> H["Przyjęte, ilość nie jest sprawdzana"]
```
