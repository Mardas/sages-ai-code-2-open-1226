# Perspektywa: scenariusze (`testy.md`)

Czytelnik: tester. Ma wykonać test bez znajomości kodu.

Zawiera: przygotowanie (konta, dane, jak wymusić stan), tabele AC w układzie Zakładając / Gdy / Wtedy / Stan.

| Tryb | Co robisz |
|---|---|
| `as-is` | AC dla obecnych reguł, komunikaty z UI dosłownie |
| `przeglad` | brakujące przypadki: granice, puste dane, powtórzenie akcji, upływ czasu, brak uprawnień, błąd sieci |
| `to-be` | AC nowej funkcji i lista AC do regresji |

## Zasady

- Każde AC wskazuje regułę (`AC-<ID>-n`). Brak reguły: zapisz sprawę w `todo.md` z perspektywą `wymagania`, a AC oznacz ❓.
- AC opisuje zachowanie oczekiwane. Treści reguły nie powtarzaj.
- Stan: ⬜ niesprawdzone · ✅ spełnione · 🐞 niespełnione (link do błędu) · ❓ oczekiwanie nieustalone.
- ✅ tylko po faktycznym wykonaniu testu. Lektura kodu może dać najwyżej 🐞 z dopiskiem „wg kodu”.
