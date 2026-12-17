# Zestawy pytań (`AskUserQuestion`)

Wzory. Treść w `<…>` uzupełnij stanem z sesji. Do 4 opcji, rekomendowana pierwsza.

## Scenariusz
**Który jeden scenariusz testujemy? Inny wpiszesz w „Other” po ID z testy.md.**
Opcje: `<AC-ID>: <skrót>` z opisem: przygotowanie, oczekiwany wynik i ewentualny `BUG-nn` wg kodu.

## Tura
Jedno wywołanie, 2 lub 3 pytania:

1. (gdy trzeba) **`<AC-ID>`, tura `<N>`: jako kto testujemy?** Opcje z opisem, co każda zmienia w danych.
2. **Stan: `<co jest teraz>`. Które kroki wykonać?** (`multiSelect`) `1. <krok>` z opisem: dokładne kliknięcia i oczekiwany wynik.
3. **Kto wykonuje turę `<N>`?** „Auto (ja klikam)” / „Manual (Ty klikasz)”.

## Oddanie tury (tylko manual)
**Twoja tura (`<rola>`): 1) … 2) … 3) … Klikaj w tej samej karcie. Skończone i teraz moja tura?**

| Opcja | Co dalej |
|---|---|
| Tak, gotowe | odczyt trackera |
| Gotowe, coś nie tak | odczyt trackera, zrzut, diagnoza; opis w „Other” |
| Jeszcze nie | czekasz i pytasz ponownie |

## Koniec scenariusza
**`<AC-ID>`: `<wynik i dowód w jednym zdaniu>`. `<Co zmieniło się w danych>`. Co dalej?** (`multiSelect`)

1. Posprzątaj `<co>`, wraca do `<stanu sprzed testu>`.
2. Zaktualizuj spec: `<które wiersze i na co>`.
3. Nowy scenariusz lub ten sam jako `<inny wariant>`.
4. Zakończ sesję.
