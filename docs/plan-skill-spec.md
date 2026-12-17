# Plan: skill `/spec`

Praca nad specyfikacją w `docs/spec/`. Status: skill zbudowany w `.claude/skills/spec/`, próby z sekcji 8 jeszcze niewykonane.

## 1. Decyzje

| Temat | Decyzja |
|---|---|
| Relacja do `/analiza` | Osobny skill. Przejmuje konwencje (bramki, śledzenie, wyjaśnienia), bez zależności od jego plików. |
| Tryb `auto` | Zapis do dokumentów dopiero po akceptacji etapu. |
| Nowe funkcje | Osobny plik `docs/spec/zmiany/<nazwa>.md`, po wdrożeniu scalany z obszarami. |
| Sprawy innych obszarów | Wspólny `docs/spec/todo.md`. Błędy zostają w `bledy.md`. |
| Scalanie po wdrożeniu | Robi je `as-is` (krok K0): wykrywa pliki w `zmiany/`, sprawdza w kodzie, proponuje scalenie. |

## 2. Wybory na starcie

Wywołanie: `/spec [obszar] [perspektywa] [tryb] [auto?]`. Brakujące wartości skill dopytuje, poza `auto`.

| Wybór | Wartości |
|---|---|
| Obszar | z mapy w `docs/spec/README.md` (jeden na raz) |
| Perspektywa | `wymagania` (`biznes.md`) · `scenariusze` (`testy.md`) · `technologia` (`tech.md`) |
| Tryb | `as-is` · `przeglad` · `to-be` |
| `auto` (opcjonalne) | z nim: etapami · bez niego: decyzje na każdym kroku |

## 3. Tryby i kroki

| Tryb | Kroki | Zapisuje do |
|---|---|---|
| `as-is` | K0 scalenie wdrożonych zmian · K1 zakres · K2 odczyt kodu · K3 opis · K4 weryfikacja ze źródłami · K5 powiązania | dokument obszaru, `todo.md`, znalezione błędy do `bledy.md` |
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

**Interaktywnie (domyślnie):**

1. Agent mówi, co chce zrobić i po co.
2. Człowiek wybiera kierunek lub zakres (`AskUserQuestion`).
3. Agent proponuje treść.
4. Człowiek wybiera: **akceptuj** · **popraw** · **wyjaśnij** · **zatrzymaj**.
5. Po „wyjaśnij” powstaje plik tymczasowy i wraca to samo pytanie. Pętla trwa do akceptacji lub zatrzymania.

**Etapami (`auto`):**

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
| `koszyk wymagania as-is` | bramki, ❓ przy regułach, TODO dla innych obszarów |
| `konto scenariusze przeglad auto` | brak zapisu przed akceptacją, wznowienie po przerwaniu |
| `to-be`: ponowne wysłanie linku aktywacyjnego | impact, brak zmian w dokumentach `as-is` i w kodzie |

## 9. Przykłady użycia

Treści w przykładach (propozycje, odpowiedzi) są ilustracyjne.

| # | Sytuacja | Wywołanie |
|---|---|---|
| 9.1 | Nowy obszar, decyzje na każdym kroku | `/spec koszyk wymagania as-is` |
| 9.2 | Przegląd gotowej specyfikacji etapami | `/spec konto scenariusze przeglad auto` |
| 9.3 | Nowa funkcja z wyjaśnieniem i impactem | `/spec konto wymagania to-be` |
| 9.4 | Powrót po przerwie, bez argumentów | `/spec` |
| 9.5 | Cykl życia obszaru przez wiele sesji | kilka wywołań |

### 9.1 `as-is` + wymagania, interaktywnie

```mermaid
sequenceDiagram
    autonumber
    actor H as Człowiek
    participant S as /spec
    participant K as Kod
    participant F as docs/spec

    H->>S: /spec koszyk wymagania as-is
    S->>F: czyta mapę i todo.md dla koszyka
    S->>H: plan K1-K5 i zakres
    H->>S: akceptuję
    S->>F: tworzy _sledzenie/koszyk-wymagania.md

    loop każdy krok
        S->>H: co chcę sprawdzić i po co
        H->>S: wybór kierunku
        S->>K: czyta pliki z wybranego zakresu
        S->>H: propozycja, np. BR-01 limit 5 produktów ❓
        alt akceptuję
            S->>F: zapis do koszyk/biznes.md
        else popraw
            H->>S: uwagi
            S->>H: poprawiona propozycja
        else zatrzymaj
            S->>F: zapisuje stan i następny krok
        end
        S->>F: aktualizuje tabelę postępu
    end

    S->>F: sprawy innych obszarów do todo.md
    S->>H: podsumowanie, lista reguł z ❓ do potwierdzenia
```

### 9.2 `przeglad` + scenariusze + `auto`

```mermaid
sequenceDiagram
    autonumber
    actor H as Człowiek
    participant S as /spec
    participant K as Kod
    participant F as docs/spec

    H->>S: /spec konto scenariusze przeglad auto
    S->>F: czyta konto/testy.md i biznes.md
    S->>F: tworzy _sledzenie/konto-scenariusze.md

    Note over S,K: etap: spec a kod
    S->>K: sprawdza zachowania opisane w AC
    S->>H: P-01 brakuje AC, P-02 błędny komunikat
    H->>S: akceptuję P-01
    S->>F: zapis P-01, P-02 oznaczone ⏭️

    Note over S,K: etap: luki i błędy
    S->>K: szuka przypadków brzegowych
    S->>H: P-03 nowy błąd, P-04 sprawa koszyka
    H->>S: akceptuję wszystkie
    S->>F: P-03 do bledy.md, P-04 do todo.md

    S->>H: priorytety i otwarte pytania
```

### 9.3 `to-be` interaktywnie, z wyjaśnieniem

```mermaid
sequenceDiagram
    autonumber
    actor H as Człowiek
    participant S as /spec
    participant K as Kod
    participant F as docs/spec

    H->>S: /spec konto wymagania to-be
    S->>H: jaka zmiana i jaki problem rozwiązuje
    H->>S: ponowne wysłanie linku aktywacyjnego
    S->>F: tworzy zmiany/ponowny-link.md i śledzenie

    S->>H: propozycja zakresu i poza zakresem
    H->>S: akceptuję

    S->>H: propozycja reguł: czy nowy link unieważnia stary
    H->>S: wyjaśnij
    S->>F: tworzy _tymczasowe/stary-link.md z diagramem i alternatywami
    S->>H: to samo pytanie z linkiem do wyjaśnienia
    H->>S: tak, stary link przestaje działać
    S->>F: zapisuje decyzję
    S->>H: czy usunąć plik tymczasowy

    S->>K: analiza impact
    S->>H: tabela: reguły, trasy, dane, obszary, ryzyko
    H->>S: akceptuję
    S->>F: impact do pliku zmiany, wpisy do todo.md
    Note over F: dokumenty as-is i kod bez zmian
```

### 9.4 Wznowienie po przerwie

```mermaid
flowchart TD
    A["/spec bez argumentów"] --> B["Czyta _sledzenie/"]
    B --> C{"Są otwarte prace?"}
    C -- nie --> N["Pyta o obszar, perspektywę i tryb"]
    C -- tak --> D["Pokazuje listę z postępem i następnym krokiem"]
    D --> E{"Wybór"}
    E -- "nowa praca" --> N
    E -- zatrzymaj --> X["Koniec, bez zmian"]
    E -- wznów --> F["Sprawdza, czy kod się zmienił"]
    F --> G{"Zmiany?"}
    G -- tak --> H["Oznacza ustalenia do ponownej weryfikacji"]
    G -- nie --> I["Kontynuuje od następnego kroku"]
    H --> I
    N --> J["Tworzy plik śledzenia"]
    J --> I
```

### 9.5 Cykl życia obszaru

```mermaid
flowchart LR
    S1["Sesja 1<br/>as-is wymagania"] --> S2["Sesja 2<br/>as-is scenariusze"]
    S2 --> S3["Sesja 3<br/>as-is technologia"]
    S3 --> S4["Sesja 4<br/>przeglad"]
    S4 --> Q{"Potrzebna zmiana?"}
    Q -- nie --> OK["Obszar ✅"]
    Q -- tak --> S5["Sesja 5<br/>to-be i impact"]
    S5 --> DEV["Wdrożenie<br/>poza skillem"]
    DEV --> M["as-is, krok K0<br/>sprawdzenie w kodzie i scalenie"]
    M --> OK
```
