# Konto: biznes

> Klient zakłada konto, loguje się, odzyskuje hasło i przegląda swoje zamówienia.

[← Mapa](../../README.md) · **biznes** · [testy](testy.md) · [tech](tech.md) · Status: 🔄

## Role

| Rola | Może |
|---|---|
| Gość | zarejestrować się, zalogować, zresetować hasło |
| Klient | zobaczyć profil i własne zamówienia, złożyć zamówienie, wylogować się |

## Funkcje

| Funkcja | Kto | Stan | Reguły |
|---|---|---|---|
| Rejestracja | gość | 🐞 | KON-01, KON-02, KON-03 |
| Aktywacja e-mailem | gość | 🐞 | REG-03, KON-04 |
| Logowanie i blokada | gość | 🐞 | BR-05, KON-05 |
| Reset hasła | gość | ✅ | KON-02, BR-06 |
| Sesja i wylogowanie | klient | 🐞 | KON-06, KON-07 |
| Profil (tylko podgląd) | klient | ✅ | |
| Historia i szczegóły zamówień | klient | ✅ | KON-08 |
| Edycja profilu | klient | 🚧 | |
| Program lojalnościowy | klient | 🚧 | |

✅ oznacza, że w kodzie nie znaleziono błędu. Testów jeszcze nie wykonano.
Błędy: [rejestr](../../bledy.md).

## Główny przepływ

```mermaid
flowchart TD
  R[Rejestracja] --> M[E-mail z linkiem]
  M --> A[Aktywacja konta]
  A --> L{Logowanie}
  L -- poprawne --> S[Zalogowany]
  L -- "5 błędnych haseł" --> B[Blokada 15 min]
  B --> L
  L -- "nie pamiętam hasła" --> P[Link do resetu, 1 h]
  P --> N[Nowe hasło]
  N --> L
  S --> K[Profil i zamówienia]
  S -- "30 min lub wylogowanie" --> L
```

## Reguły

| ID | Reguła |
|---|---|
| KON-01 | Rejestracja wymaga imienia i nazwiska (min. 2 znaki), e-maila, hasła i jego powtórzenia. |
| KON-02 | Hasło ma min. 8 znaków, w tym cyfrę i znak specjalny. Dotyczy rejestracji i resetu. |
| KON-03 | Jeden adres e-mail to jedno konto. |
| REG-03 | Logowanie wymaga aktywacji konta linkiem z e-maila. |
| KON-04 | Link aktywacyjny jest jednorazowy i ważny 24 godziny. |
| BR-05 | 5 błędnych haseł blokuje konto na 15 minut. Udane logowanie zeruje licznik. |
| KON-05 | Komunikaty nie ujawniają, czy konto o danym e-mailu istnieje (logowanie, reset hasła). |
| BR-06 | Link do resetu hasła jest jednorazowy i ważny 1 godzinę. Działa tylko najnowszy. |
| KON-06 | Sesja trwa 30 minut od zalogowania. |
| KON-07 | Konto i zamawianie wymagają zalogowania. Po zalogowaniu klient wraca tam, gdzie zmierzał. |
| KON-08 | Klient widzi wyłącznie własne zamówienia. |

Po zalogowaniu koszyk gościa jest scalany z koszykiem klienta (KOS-02, opis w obszarze Koszyk).

## Poza zakresem

Zawartość koszyka, proces zamówienia, płatności.

## Otwarte pytania

| # | Pytanie | Decyzja |
|---|---|---|
| Q1 | Rejestracja mówi, że e-mail jest już zajęty. Czy to akceptowalny wyjątek od KON-05? | |
| Q2 | Czy reset hasła ma zdejmować blokadę konta? Dziś nie zdejmuje. | |
| Q3 | Czy zmiana hasła ma wylogowywać inne sesje? Dziś nie wylogowuje. | |
| Q4 | Czy aktywność klienta ma przedłużać sesję? Dziś wygasa także w trakcie zamawiania. | |
| Q5 | Czy potrzebne jest ponowne wysłanie linku aktywacyjnego? Dziś go nie ma. | |
