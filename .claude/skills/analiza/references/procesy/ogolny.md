# Proces ogólny (wspólny dla każdego typu analizy)

Kroki i bramki. Każdy typ analizy może dodać swoje kroki, ale zachowuje te etapy.

| Krok | Cel | Wynik w pliku śledzenia | Bramka (AskUserQuestion) |
|---|---|---|---|
| K1 | Zakres i warunki startowe | zakres, in/out, aktor, start, koniec | zatwierdź zakres |
| K2 | Przebieg główny (happy path) | tabela kroków z `plik:linia` | zatwierdź kroki K2 |
| K3 | Ścieżki błędów i alternatywy | tabela przypadków A-N, wynik | które przypadki sprawdzić |
| K4 | Reguły biznesowe | ID reguły, treść, miejsce w kodzie | które reguły sprawdzić |
| K5 | Dane i zapisy | zapisy, statusy, ryzyka spójności | które zapisy sprawdzić |
| K6 | Punkty porzuceń i metryki | krok, metryka, wartość bazowa | czy są dane do metryk |
| K7 | Weryfikacja | zgodność z kodem, testami, aplikacją | zgoda na uruchomienie aplikacji |
| K8 | Luki i pytania | lista luk z wpływem i właścicielem | które luki zgłosić |
| K9 | Wynik końcowy | szkic lub dokument końcowy | szkic / dokument końcowy |

## Zasady bramek
- Każda bramka ma opcję „Zatrzymaj się”.
- Rekomendowana opcja jest pierwsza i ma dopisek „(Recommended)”.
- Pytanie zawiera: co sprawdzasz, po co, co wybiera użytkownik.
- Ustalenia poboczne (np. nieodpowiedziane pytania sprawdzone przy okazji) zapisz jako poboczne i oznacz.

## Zasady wykonania
- Tylko zatwierdzone punkty.
- Każdy wpis: fakt (źródło) albo założenie (do potwierdzenia).
- Długi techniczne zapisuj jako DT-NN, bez zmian w kodzie.
- Ryzyka zapisuj jako osobny typ wpisu, z numerem i wpływem.
