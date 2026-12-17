# Wyjaśnienie: scalanie koszyków a test ujemnej ilości (AC-KOS09-2)

> Plik tymczasowy. Po decyzji wniosek trafia do [śledzenia](../_sledzenie/koszyk-scenariusze.md).

## Problem

Scenariusz ma wykazać, że sklep przyjmuje ujemną ilość (BUG-09). Przy obecnym warunku wstępnym test może wyjść pozytywnie, mimo że błąd istnieje.

## Co wiemy

Po zalogowaniu koszyk gościa jest przenoszony pozycja po pozycji:

- klient **ma już** ten produkt: zostaje większa z dwóch ilości (`lib/actions/cart.ts:105-109`),
- klient **nie ma** produktu i ma mniej niż 5 pozycji: produkt trafia do koszyka z ilością gościa, bez sprawdzenia (`lib/actions/cart.ts:110-116`),
- klient **nie ma** produktu, ale ma już 5 pozycji: produkt nie jest przenoszony (`lib/actions/cart.ts:111-112`).

❓ Wszystko wynika z lektury kodu, błędu nie odtworzono w aplikacji.

## Przykład: gość ma powerbank w ilości −5

| Koszyk klienta przed logowaniem | Po logowaniu | Wynik testu |
|---|---|---|
| powerbank ×1 | powerbank ×1 (bo 1 > −5) | przechodzi, błąd ukryty |
| 5 innych produktów | powerbanku nie ma | przechodzi, błąd ukryty |
| pusty | powerbank ×−5 | błąd widoczny |

## Decyzja do podjęcia

Czy doprecyzować warunek wstępny w AC-KOS09-2?

- **Było:** gość z ilością zmienioną na −5 w przeglądarce.
- **Ma być:** gość z ilością zmienioną na −5 w przeglądarce; klient nie ma tego produktu i ma mniej niż 5 pozycji.

## Wpływ

- **Użytkownik:** brak, zmienia się tylko scenariusz.
- **Biznes:** tester nie zamknie BUG-09 na podstawie fałszywego wyniku.
- **Kod i inne obszary:** brak.

## Alternatywy

| Opcja | Co oznacza | Koszt / ryzyko |
|---|---|---|
| Doprecyzować warunek | jeden wiersz w `testy.md` | brak |
| Warunek „pusty koszyk klienta” | krótszy i prostszy dla testera | sprawdza tylko ten jeden układ |
| Zostawić | bez zmian | test może nie wykryć błędu |

## Rekomendacja

Doprecyzować: **„klient ma pusty koszyk”**. To najprostsze dla testera i spełnia oba warunki naraz.

## Diagram

```mermaid
flowchart TD
  A["Gość: powerbank −5, logowanie"] --> B{"Klient ma powerbank?"}
  B -- tak --> C["Większa ilość: błąd ukryty"]
  B -- nie --> D{"Klient ma 5 pozycji?"}
  D -- tak --> E["Nie przeniesiony: błąd ukryty"]
  D -- nie --> F["Powerbank −5: błąd widoczny"]
```
