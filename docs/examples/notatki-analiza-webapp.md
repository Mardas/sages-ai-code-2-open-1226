# Notatki: analiza aplikacji webowych i wymagań

> Źródło: ogólna wiedza o praktyce analitycznej, zebrana w rozmowie z Claude Code.
> Nie jest to weryfikacja kodu ShopEasy. Fakty z repozytorium oznaczono wskazaniem pliku.

## 1. Metody analizy wg ról

### Analityk biznesowy
- Analiza lejka konwersji (wejście → produkt → koszyk → checkout → zamówienie).
- Analiza kohortowa (retencja, powroty).
- Analiza porzuceń koszyka (na którym kroku, przy jakiej wartości).
- Mapowanie procesów (BPMN) i analiza luk (gap analysis).
- Jobs-to-be-Done; priorytetyzacja: MoSCoW, RICE, WSJF.
- Benchmarking konkurencji, analiza kosztów i ROI.

Artefakty: BRD/BRS, backlog z user stories i kryteriami akceptacji, mapa procesów (BPMN), dashboard KPI, business case, macierz ryzyk, RACI, słownik pojęć.

### Developer
- Code review i analiza statyczna (ESLint, `tsc --strict`).
- Profilowanie wydajności (Lighthouse, Core Web Vitals, DevTools Performance, analiza bundle).
- Analiza zapytań DB (`EXPLAIN`, problem N+1, indeksy).
- Analiza zależności i bezpieczeństwa (SCA, `npm audit`).
- Threat modeling (STRIDE), przegląd OWASP Top 10.
- Analiza logów i APM (Sentry, OpenTelemetry).
- Analiza architektury (C4, diagramy sekwencji, przepływy danych).

Artefakty: diagram C4, ADR, specyfikacja OpenAPI, ERD, raport z profilowania, raport SCA, lista długu technicznego, runbook.

### Tester (QA)
- Testy eksploracyjne (sesje, charters; heurystyki SFDPOT, FEW HICCUPPS).
- Techniki: klasy równoważności, wartości brzegowe (BVA), tablice decyzyjne, przejścia stanów, pairwise.
- Testy E2E (Playwright), testy API (kontraktowe), regresja, testy oparte na ryzyku (RBT).
- Testy wydajnościowe: load, stress, soak (k6, JMeter).
- Dostępność (WCAG, axe), bezpieczeństwo (OWASP ZAP, testy negatywne), kompatybilność przeglądarek.
- Testy mutacyjne (jakość samych testów).

Artefakty: strategia i plan testów, przypadki testowe, charters, macierz śledzenia (wymaganie → test → defekt), raport defektu z krokami reprodukcji, raport z testów, matryca kompatybilności, dane testowe.

### Użytkownik (UX)
- Testy użyteczności (think-aloud, ok. 5–8 osób na grupę).
- Wywiady kontekstowe, dzienniki doświadczeń (diary study).
- Ankiety: SUS, CES, CSAT, NPS.
- Nagrania sesji i heatmapy (Hotjar, Microsoft Clarity), eye tracking.
- Heurystyki Nielsena, cognitive walkthrough.
- Card sorting, tree testing (architektura informacji), testy A/B.

Artefakty: persony, scenariusze, mapa podróży klienta, raport z testów użyteczności z cytatami, wyniki SUS/NPS z trendem, lista problemów UX z oceną wagi, wireframy i prototypy.

### Punkty wspólne
- Analityka ilościowa pokazuje *co* się dzieje, badania jakościowe pokazują *dlaczego*.
- Wspólny artefakt dla ról: lista problemów z priorytetem (waga biznesowa, wpływ na użytkownika, koszt naprawy).

## 2. Analiza wymagań: proces

| Etap | Pytanie | Artefakt |
|---|---|---|
| Discovery | Jaki problem i dla kogo? | Opis problemu, persony, wizja |
| Elicytacja | Czego chcą interesariusze? | Notatki z wywiadów i warsztatów |
| Analiza | Co jest sprzeczne lub brakuje? | Założenia, pytania otwarte, słownik |
| Specyfikacja | Jak to opisać jednoznacznie? | PRD, wymagania, user stories, reguły |
| Walidacja | Czy to właściwe? | Przegląd, prototyp, kryteria akceptacji |
| Zmiany | Co się zmieniło i jak to śledzić? | Backlog, macierz śledzenia, log zmian |

### Metody elicytacji
- Wywiady (ustrukturyzowane i swobodne).
- Warsztaty: Event Storming, Impact Mapping, user story mapping.
- Obserwacja w praktyce (shadowing).
- Analiza dokumentów: procedury, reklamacje, zgłoszenia do supportu, przepisy.
- Analiza danych z analityki i logów.
- Ankiety, prototypowanie, analiza konkurencji, JTBD.

### Główne dokumenty
- **PRD**: cel i kontekst, metryki sukcesu, persony, zakres (in/out), wymagania funkcjonalne i niefunkcjonalne, przepływy, założenia i ograniczenia, ryzyka, pytania otwarte, plan wydania.
- **BRD/BRS**: wymagania biznesowe na poziomie organizacji (większe projekty).
- **SRS / specyfikacja funkcjonalna**: pełny kontrakt zachowania systemu (integracje, przetargi, regulacje).

### Techniki zapisu wymagań
| Technika | Zastosowanie |
|---|---|
| User story (Jako… chcę… żeby…) | Wartość dla użytkownika |
| Kryteria akceptacji (Given/When/Then) | Testowalne warunki |
| Przypadki użycia | Scenariusz główny, alternatywny, wyjątki |
| Reguły biznesowe z ID | Jednoznaczne zasady |
| Tablice decyzyjne (DMN) | Złożone kombinacje warunków |
| Diagramy stanów | Cykl życia obiektu (np. zamówienia) |
| BPMN | Procesy z rolami i wyjątkami |
| Słownik pojęć | Jednolite nazewnictwo |
| ERD | Encje, relacje, integralność |

### Jakość wymagań
- Jednoznaczne, testowalne, kompletne (także ścieżki błędów), spójne, wykonalne, śledzalne (ID), priorytetyzowane.
- Wymagania niefunkcjonalne określać liczbowo: czas odpowiedzi, dostępność (np. 99,9%), WCAG, RODO, skalowalność, audytowalność, bezpieczeństwo.

### Śledzenie i zmiany
- Macierz śledzenia: cel → wymaganie → user story → test → defekt.
- Stabilne ID wymagań, widoczne w kodzie i testach.
- Log zmian dokumentu (data, autor, uzasadnienie).
- Definition of Ready / Definition of Done.

## 3. Podejście lean: dobre praktyki

**Zasada:** dokument ma istnieć, żeby ktoś podjął lepszą decyzję lub lepiej coś zbudował.

Pytania kontrolne przed napisaniem:
1. Kto przeczyta i jaką decyzję podejmie?
2. Co się stanie, jeśli tego nie napiszę?
3. Czy da się to powiedzieć krócej (rozmowa, szkic)?

Praktyki:
- Zaczynać od problemu, nie od rozwiązania.
- Pisać tyle, ile potrzeba do decyzji.
- Doprecyzowywać w cyklach, nie na zapas.
- Najpierw rozmowa i szkic na tablicy, potem spis ustaleń.
- Prototyp jako specyfikacja dla zmian w UI.
- Kryteria akceptacji: 3–5 testowalnych warunków na historyjkę.
- Jedna mierzalna metryka zamiast długiej listy funkcji.
- Jawna lista założeń i pytań z właścicielem.
- Jedno źródło prawdy zamiast kopii.
- Usuwać dokumenty, które przestały być prawdziwe.

## 4. Antywzorce

| Antywzorzec | Skutek | Zamiast tego |
|---|---|---|
| Dokument dla dokumentu | Nikt nie czyta | Pisać sekcje z treścią |
| Wodospad specyfikacji | Wymagania się dezaktualizują | Iteracje |
| Specyfikacja rozwiązania zamiast problemu | Realizacja bez sensu | Zapisać problem i sukces |
| Brak *out of scope* | Rosnący zakres | Jawne granice |
| Pomijanie wyjątków | Defekty na produkcji | Ścieżki błędów przy każdym kroku |
| Kopiowanie treści między dokumentami | Rozjazd wersji | Odwołania po ID |
| Lista życzeń bez priorytetów | Wszystko pilne | MoSCoW / RICE |
| Analityk bez kontaktu z użytkownikiem | Błędne założenia | Bezpośrednie rozmowy |
| Dokument bez właściciela | Brak aktualności | Jeden właściciel na artefakt |
| Zatwierdzanie „na wszelki wypadek” | Długie cykle | Zatwierdzać decyzje z konsekwencjami |

## 5. Minimalny zestaw

Dla typowej funkcji:
1. Problem i cel w 3–5 zdaniach, z metryką sukcesu.
2. Historyjki z kryteriami akceptacji.
3. Pytania otwarte z właścicielem.
4. Szkic lub prototyp (zmiany w UI lub procesie).

Dla większego obszaru dodać: zakres (in/out), reguły z ID, wymagania niefunkcjonalne, ryzyka. Zwykle 2–4 strony.

Szablon jednostronicowego PRD:

```
Problem:        kto, co, jak to dziś obchodzi, dlaczego teraz
Cel i metryka:  KPI, wartość bazowa → docelowa, termin
Zakres:         w zakresie / poza zakresem
Historyjki:     Jako… chcę… żeby…  + kryteria akceptacji
Reguły:         ID + treść
Ryzyka/pytania: pytanie, właściciel, termin
```

Więcej szczegółów (pełny PRD, BRD, SRS) gdy: zmiany dotyczą pieniędzy, danych osobowych lub zgodności; są integracje zewnętrzne; wymagany jest pełny kontrakt; zespół jest rozproszony lub zmienny.

## 6. ShopEasy: punkt startowy

Fakty z `CLAUDE.md`:
- `REG-03`: login wymaga zweryfikowanego e-maila.
- `BR-05`: blokada konta na 15 min po 5 błędnych hasłach.
- `KOS-08`: stock > 0 dla każdej pozycji przy zamówieniu.

Proponowany najmniejszy krok: jeden plik z tabelą reguł (ID, treść, miejsce w kodzie, test lub kryterium akceptacji), żeby zobaczyć luki bez pisania pełnego PRD.

Do potwierdzenia (założenia): brak jawnego PRD i KPI dla checkoutu; brak kryteriów akceptacji dla kroków `checkout/delivery`, `checkout/payment`, `checkout/success`.

## 7. Ćwiczenia i pytania do rozważenia

- Czy każde wymaganie ma ID i test lub kryterium?
- Które ścieżki błędów (płatność timeout, brak towaru, błędny adres) są opisane?
- Które założenia są oznaczone jako do potwierdzenia, a które przyjęte jako fakt?
- Czy dokument ma właściciela i datę ostatniej aktualizacji?
