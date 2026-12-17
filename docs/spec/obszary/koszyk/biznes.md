# Koszyk: biznes

> Klient zbiera produkty przed złożeniem zamówienia, jako gość lub po zalogowaniu.

[← Mapa](../../README.md) · **biznes** · [testy](testy.md) · tech (brak) · Status: 🔄

## Role

| Rola | Może |
|---|---|
| Gość | dodać produkt, zmienić ilość, usunąć pozycję, zobaczyć koszyk |
| Klient | to samo, a koszyk ma na koncie i może z nim przejść do zamówienia |

## Funkcje

| Funkcja | Kto | Stan | Reguły |
|---|---|---|---|
| Dodawanie produktu | gość, klient | 🐞 | BR-01, KOS-09, KOS-10, KOS-11 |
| Zmiana ilości i usuwanie | gość, klient | 🐞 | KOS-09, KOS-10, KOS-11 |
| Podgląd koszyka i suma | gość, klient | ✅ | KOS-13 |
| Zapamiętanie koszyka | gość, klient | ✅ | KOS-12 |
| Scalanie po logowaniu | klient | 🐞 | KOS-02, BR-01 |
| Kontrola przy zamówieniu i opróżnienie | klient | 🐞 | KOS-08, KOS-11, KOS-14 |

✅ oznacza, że w kodzie nie znaleziono błędu. Testów jeszcze nie wykonano.
Błędy: [rejestr](../../bledy.md).

## Główny przepływ

```mermaid
flowchart TD
  P[Produkt] -- dodaj --> K[Koszyk]
  K --> Z{Zalogowany?}
  Z -- nie --> L[Logowanie] --> S[Scalenie koszyków] --> D[Kasa]
  Z -- tak --> D
  D --> O{Wszystko dostępne i płatność udana?}
  O -- tak --> E[Zamówienie, koszyk pusty]
  O -- nie --> K
```

## Reguły

| ID | Reguła | Stan |
|---|---|---|
| BR-01 | Koszyk mieści najwyżej 5 różnych produktów. | ✔️ |
| KOS-02 | Po zalogowaniu koszyk gościa jest łączony z koszykiem klienta, a dla tego samego produktu zostaje większa z ilości. | ✔️ |
| KOS-08 | Nie można złożyć zamówienia, gdy któryś produkt w koszyku jest niedostępny. | ❓ |
| KOS-09 | Ilość każdej pozycji to liczba całkowita, co najmniej 1. | ❓ |
| KOS-10 | Jednego produktu można mieć najwyżej 10 sztuk. | ✔️ |
| KOS-11 | Ilość w koszyku nie przekracza stanu magazynu. | ✔️ |
| KOS-12 | Koszyk gościa jest zapamiętany w przeglądarce, a klienta na koncie. | ❓ |
| KOS-13 | Klient widzi aktualne ceny, a gość ceny z chwili dodania. | ❓ |
| KOS-14 | Koszyk opróżnia się dopiero po udanym zamówieniu. | ❓ |

Niedostępnego produktu nie można dodać do koszyka (KAT-05, obszar Katalog). Zamawianie wymaga zalogowania (KON-07).

## Poza zakresem

Przeglądanie katalogu, adres, dostawa, płatność, przebieg zamówienia, logowanie.

## Otwarte pytania

| # | Pytanie | Decyzja |
|---|---|---|
| Q1 | Co z pozycjami ponad limit przy scalaniu? Dziś znikają bez komunikatu. | |
| Q2 | Komunikat o limicie proponuje konto Premium, którego nie ma. Usunąć wzmiankę, czy to planowana funkcja? | |
| Q3 | Po dodaniu nie ma potwierdzenia ani licznika w nagłówku. Czy tak ma być? | |
| Q4 | Koszyk nie oznacza niedostępnych pozycji, klient dowiaduje się przy zamówieniu. Czy to wystarcza? | |
| Q5 | Czy gość powinien widzieć aktualną cenę? | |
