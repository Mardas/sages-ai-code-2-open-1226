# Plan: skill `/spec`

Praca nad specyfikacją w `docs/spec/`. Status: plan, skill jeszcze nie istnieje.

## 1. Decyzje

| Temat | Decyzja |
|---|---|
| Relacja do `/analiza` | Osobny skill. Przejmuje konwencje (bramki, śledzenie, wyjaśnienia), bez zależności od jego plików. |
| Tryb A | Zapis do dokumentów dopiero po akceptacji etapu. |
| Nowe funkcje | Osobny plik `docs/spec/zmiany/<nazwa>.md`, po wdrożeniu scalany z obszarami. |
| Sprawy innych obszarów | Wspólny `docs/spec/todo.md`. Błędy zostają w `bledy.md`. |

## 2. Wybory na starcie

Wywołanie: `/spec [obszar] [perspektywa] [tryb] [A|B]`. Brakujące wartości skill dopytuje.

| Wybór | Wartości |
|---|---|
| Obszar | z mapy w `docs/spec/README.md` (jeden na raz) |
| Perspektywa | `wymagania` (`biznes.md`) · `scenariusze` (`testy.md`) · `technologia` (`tech.md`) |
| Tryb | `as-is` · `przeglad` · `to-be` |
| Interaktywność | A: etapami · B: decyzje na każdym kroku |

## 3. Tryby i kroki

| Tryb | Kroki | Zapisuje do |
|---|---|---|
| `as-is` | K1 zakres · K2 odczyt kodu · K3 opis · K4 weryfikacja ze źródłami · K5 powiązania | dokument obszaru, `todo.md` |
| `przeglad` | K1 zakres · K2 spec a kod · K3 luki i sprzeczności · K4 błędy i ryzyka · K5 priorytety | `bledy.md`, dokument obszaru, `todo.md` |
| `to-be` | K1 problem i cel · K2 zakres i poza zakresem · K3 wymagania lub scenariusze · K4 impact · K5 plan scalenia | `zmiany/<nazwa>.md`, `todo.md` |

### Co daje perspektywa

| Perspektywa | `as-is` | `przeglad` | `to-be` |
|---|---|---|---|
| wymagania | role, funkcje, reguły | brakujące i sprzeczne reguły | nowe i zmienione reguły |
| scenariusze | AC dla obecnych reguł | brakujące przypadki brzegowe | AC nowej funkcji i lista regresji |
| technologia | trasy, przepływ, dane | dług, rozjazd spec z kodem | dotknięte pliki, dane, ryzyko |

W `as-is` reguła odtworzona z kodu dostaje ❓ „do potwierdzenia”, dopóki człowiek jej nie zatwierdzi.

### Analiza impact (`to-be`, K4)

| Element | Zmiana | Obszar | Ryzyko | Źródło |
|---|---|---|---|---|
| reguła / AC / trasa / tabela | nowa / zmieniona / usunięta | | 🔴🟡⚪ | `plik:linia` |

## 4. Pętla kroku

**Tryb B:**

1. Agent mówi, co chce zrobić i po co.
2. Człowiek wybiera kierunek lub zakres (`AskUserQuestion`).
3. Agent proponuje treść.
4. Człowiek wybiera: **akceptuj** · **popraw** · **wyjaśnij** · **zatrzymaj**.
5. Po „wyjaśnij” powstaje plik tymczasowy i wraca to samo pytanie. Pętla trwa do akceptacji lub zatrzymania.

**Tryb A:**

1. Agent wykonuje etap sam.
2. Pokazuje ponumerowane propozycje (P-01, P-02…).
3. Człowiek akceptuje wszystkie, wybrane lub żadnej.
4. Agent zapisuje zaakceptowane i przechodzi dalej.

## 5. Pliki robocze

| Plik | Kiedy powstaje | Zawartość |
|---|---|---|
| `docs/spec/_sledzenie/<obszar>-<perspektywa>.md` | po wyborze obszaru i perspektywy | sekcja na tryb, tabela kroków, decyzje, pytania, log, następny krok |
| `docs/spec/_sledzenie/zmiana-<nazwa>.md` | start `to-be` | jak wyżej |
| `docs/spec/_tymczasowe/<temat>.md` | po „wyjaśnij” | problem, decyzje do podjęcia, wpływ, alternatywy, rekomendacja, diagram |
| `docs/spec/todo.md` | pierwsza sprawa dla innego obszaru | ID, obszar, opis, źródło, status |

- **Statusy:** ⬜ do zrobienia · 🔄 w toku · ✅ zrobione · ❓ czeka na decyzję · ⛔ zablokowane · ⏭️ pominięte
- **Zapis:** po każdym kroku, także po zatrzymaniu.
- **Wznowienie:** jeśli plik istnieje, skill proponuje wznowienie i sprawdza, czy kod się zmienił.
- **Pliki tymczasowe:** po decyzji wniosek trafia do śledzenia, a skill pyta, czy usunąć plik.
- **Obszar bez śledzenia** (np. `konto`): plik powstaje na podstawie istniejących dokumentów.

## 6. Zasady stałe

- Fakt (`plik:linia`) albo założenie (❓).
- Jeden obszar na raz. Cudzych dokumentów nie edytujemy: tylko link lub wpis w `todo.md`.
- Bez zmian w kodzie. Uruchomienie aplikacji tylko za zgodą.
- Obowiązują zakazy z `CLAUDE.md`.

## 7. Struktura skilla

```
.claude/skills/spec/
├── SKILL.md                 # wybory, pętla, zasady
└── references/
    ├── tryby/               # as-is.md, przeglad.md, to-be.md
    ├── perspektywy/         # wymagania.md, scenariusze.md, technologia.md
    └── szablony/            # sledzenie.md, wyjasnienie.md, zmiana.md, todo.md
```

- `SKILL.md` wczytuje tylko pliki wybranego trybu i perspektywy.
- Szablony dokumentów obszaru zostają w `docs/spec/_szablony/` (jedna kopia).

## 8. Sprawdzenie po zbudowaniu

| Próba | Sprawdzamy |
|---|---|
| `koszyk wymagania as-is B` | bramki, ❓ przy regułach, TODO dla innych obszarów |
| `konto scenariusze przeglad A` | brak zapisu przed akceptacją, wznowienie po przerwaniu |
| `to-be B`: ponowne wysłanie linku aktywacyjnego | impact, brak zmian w dokumentach `as-is` i w kodzie |
