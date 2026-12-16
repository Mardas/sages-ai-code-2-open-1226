# Checklista: fakty vs założenia

## Fakt
- Potwierdzony odczytem pliku, wynikiem polecenia albo działaniem aplikacji.
- Zapisz źródło w formie `plik:linia`.
- Przykład: `lib/actions/checkout.ts:137-138` — wyszukiwanie zamówienia po `userId`.

## Założenie
- Wynika z nazwy, konwencji, dokumentacji albo pamięci o frameworku. Nie zostało sprawdzone w kodzie.
- Zapisz z oznaczeniem „do potwierdzenia” i wskaż, kto może potwierdzić.

## Sprawdzenie przed zapisem
- [ ] Czy źródło istnieje i zawiera to, co twierdzę?
- [ ] Czy numer linii jest aktualny (po ostatniej zmianie kodu)?
- [ ] Czy dokumentacja nie została użyta zamiast kodu?
- [ ] Czy wynik wyszukiwania nie obejmował zakazanych katalogów?

## Stwierdzenia o wyszukiwaniu
- Zapisz dokładnie, co przeszukano i co wykluczono.
- Jeśli wynik był ucięty, napisz to, zamiast twierdzić, że czegoś nie ma.
