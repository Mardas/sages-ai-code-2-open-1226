# Perspektywa: technologia (`tech.md`)

Czytelnik: developer. Ma szybko trafić we właściwe miejsce w kodzie.

Zawiera: wejścia (trasy, server actions), przepływ (`sequenceDiagram`), dane (`erDiagram`), realizacja reguł po ID, powiązania, ograniczenia i dług.

| Tryb | Co robisz |
|---|---|
| `as-is` | trasy, przepływ, dane, gdzie realizowana jest każda reguła |
| `przeglad` | rozjazd spec z kodem, dług, brak walidacji lub autoryzacji |
| `to-be` | dotknięte pliki, zmiany danych, nowe wejścia, ryzyka wdrożenia |

## Zasady

- Linkuj do kodu (`plik#Lnn`, ścieżka względna), nie przepisuj go.
- Diagram pokazuje jeden przepływ. Lepiej dwa małe niż jeden nieczytelny.
- Przed zdaniem o zachowaniu biblioteki lub frameworka sprawdź dokumentację dla wersji z projektu.
- W `to-be` opisuj projekt na poziomie decyzji, bez pisania implementacji.
