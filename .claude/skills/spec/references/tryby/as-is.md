# Tryb `as-is`: opis stanu obecnego

Opisujesz, co aplikacja robi, także gdy robi to źle. Zachowanie oczekiwane, którego kod nie spełnia, to błąd do `bledy.md`, a nie cicha poprawka w opisie.

Zapisuje do: dokumentu perspektywy, `todo.md`, a znalezione błędy (po akceptacji) do `bledy.md`.

## Kroki

| ID | Krok | Wynik |
|---|---|---|
| K0 | Scalenie wdrożonych zmian (tylko gdy są pliki w `zmiany/` dla obszaru) | propozycje scalenia |
| K1 | Zakres: co należy do obszaru, co nie, pliki do odczytu | zatwierdzony zakres |
| K2 | Odczyt kodu w zakresie | lista faktów ze źródłami |
| K3 | Opis według perspektywy | dokument obszaru |
| K4 | Weryfikacja: każde źródło i numer linii sprawdzone ponownie | poprawki, lista ❓ |
| K5 | Powiązania z innymi obszarami | linki, `todo.md` |

Czytaj tylko pliki z zakresu. Jeśli trzeba wyjść poza niego, zapytaj, a w `auto` zapisz to jako propozycję.

Jeśli nie ma katalogu obszaru, utwórz dokument z `docs/spec/_szablony/` i dodaj link w mapie.

## K0: scalanie

Plik zmiany opisuje plan, więc do dokumentów `as-is` trafia tylko to, co potwierdzisz w kodzie.

1. Wybierz z `docs/spec/zmiany/` pliki ze statusem innym niż ✅, które dotyczą obszaru.
2. Dla każdej pozycji planu scalenia dla tego obszaru i perspektywy sprawdź kod: **wdrożone** / **częściowo** / **niewdrożone** / **inaczej niż w planie**. Do każdej podaj źródło.
3. Zaproponuj:
   - wdrożone: przeniesienie do dokumentu obszaru,
   - inaczej niż w planie: opis faktycznego działania i pytanie, czy to błąd,
   - częściowo i niewdrożone: bez przenoszenia.
4. Po akceptacji oznacz pozycje w tabeli „Plan scalenia” w pliku zmiany. Gdy wszystkie pozycje są scalone lub odrzucone, ustaw status pliku ✅. Pliku nie usuwaj bez zgody.
