# Tryb `to-be`: planowanie zmiany i impact

Planujesz zmianę, której jeszcze nie ma. Całość trafia do `docs/spec/zmiany/<nazwa>.md`, żeby plany nie mieszały się z opisem stanu obecnego. Dokumentów `as-is` nie edytujesz; scali je później tryb `as-is`.

Zapisuje do: `zmiany/<nazwa>.md`, `todo.md`.

## Start

Zapytaj, jaka to zmiana i jaki problem rozwiązuje. Zaproponuj krótką nazwę pliku (np. `ponowny-link-aktywacyjny`). Jeśli plik istnieje, dopisz sekcję wybranej perspektywy.

## Kroki

| ID | Krok | Wynik |
|---|---|---|
| K1 | Problem i cel | po co, dla kogo, po czym poznamy sukces |
| K2 | Zakres i poza zakresem | lista funkcji |
| K3 | Treść według perspektywy | reguły, AC albo projekt techniczny |
| K4 | Impact | tabela wpływu i ryzyk |
| K5 | Plan scalenia | co trafi do którego dokumentu po wdrożeniu |

## K4: impact

Szukaj, co już korzysta z rzeczy, które zmieniasz: wywołania, pola w bazie, reguły, AC, komunikaty, inne obszary.

- Istniejące elementy mają źródło `plik:linia`. Nowe oznacz „nowe”.
- Zapisz, co przeszukano. „Nie znalazłem” to nie „nie ma”.
- Każdy inny dotknięty obszar dostaje wpis w `todo.md`.
- Wskaż obecne AC do regresji i błędy z `bledy.md`, które zmiana naprawia lub pogarsza.

## Status pliku zmiany

🔄 w planowaniu · 🚧 zaplanowana, czeka na wdrożenie · ✅ scalona

Po zaakceptowaniu K5 ustaw 🚧. Wdrożenie jest poza tym skillem.
