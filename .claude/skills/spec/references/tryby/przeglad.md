# Tryb `przeglad`: luki, błędy, sprzeczności

Sprawdzasz istniejącą specyfikację i szukasz tego, czego w niej brakuje lub co się nie zgadza.

Wymaga dokumentu perspektywy. Jeśli go nie ma, zaproponuj najpierw `as-is`.

Zapisuje do: `bledy.md`, dokumentu obszaru, `todo.md`.

## Kroki

| ID | Krok | Czego szukasz |
|---|---|---|
| K1 | Zakres | które funkcje i reguły przeglądamy |
| K2 | Spec a kod | nieaktualne zdania i źródła, zachowania z kodu nieobecne w spec |
| K3 | Luki i sprzeczności | reguły bez AC, AC bez reguły, sprzeczne komunikaty, komentarz lub tekst w UI obiecujący co innego niż kod, przypadki brzegowe |
| K4 | Błędy i ryzyka | bezpieczeństwo, utrata danych, błędy widoczne dla użytkownika |
| K5 | Priorytety | waga, kolejność, pytania wymagające decyzji |

## Jak zapisywać ustalenia

| Typ | Gdzie |
|---|---|
| Kod działa niezgodnie z oczekiwaniem | `bledy.md`: jest, powinno być, waga 🔴🟡⚪, reguła, `plik:linia` |
| Nie wiadomo, jak powinno być | „Otwarte pytania” w `biznes.md` (poza `wymagania` przez `todo.md`) |
| Spec nieaktualna lub niepełna | poprawka dokumentu |
| Dotyczy innego obszaru | `todo.md`, a potwierdzony błąd do `bledy.md` z jego obszarem |

Przed dodaniem błędu sprawdź, czy już jest w rejestrze. Zaznaczaj, czy błąd wynika z lektury kodu, czy został odtworzony w działającej aplikacji.
