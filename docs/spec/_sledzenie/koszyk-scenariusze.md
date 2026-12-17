# Śledzenie: Koszyk / scenariusze

[← Mapa](../README.md)

**Utworzono:** 2026-12-17 · **Ostatnia zmiana:** 2026-12-17 · **Commit:** 185eebc
**Pliki źródłowe:** jak w [koszyk-wymagania](koszyk-wymagania.md), dodatkowo `prisma/seed.ts`, `README.md`, `.env.example`

Legenda: ⬜ do zrobienia · 🔄 w toku · ✅ zrobione · ❓ czeka na decyzję · ⛔ zablokowane · ⏭️ pominięte

## Następny krok

Tryb `as-is` zakończony. Dalej: przypadki brzegowe (w tym TODO-08), np. `/spec koszyk scenariusze przeglad auto`.

## as-is (auto)

**Stan wyjściowy:** `obszary/koszyk/biznes.md` · **Zakres:** AC dla reguł z biznes.md, KAT-05 i widoku koszyka · **Poza zakresem:** kasa poza KOS-08 i KOS-14, katalog, przypadki brzegowe (tryb przegląd) · **Postęp:** 5 / 5

| Status | ID | Krok | Wynik |
|---|---|---|---|
| ✅ | K1 | Zakres | jak w wymaganiach; K0 pominięty (brak `zmiany/`) |
| ✅ | K2 | Odczyt kodu | fakty F-01…F-18 aktualne (kod bez zmian od d8865b2) i dane startowe |
| ✅ | K3 | Opis w `testy.md` | zapisane 32 AC |
| ✅ | K4 | Weryfikacja źródeł | komunikaty i dane zgodne; AC-KOS09-2 usunięte, zostało 31 AC |
| ✅ | K5 | Powiązania | TODO-06, TODO-07 (z P-05); nowych brak |

## Propozycje

| Status | ID | Propozycja | Gdzie | Źródło |
|---|---|---|---|---|
| ✅ | P-01 | `testy.md`: przygotowanie, 6 AC limitu (BR-01), 9 AC ilości (KOS-09…11) | `obszary/koszyk/testy.md` | F-01…F-08, `prisma/seed.ts:51-168,195-201` |
| ✅ | P-02 | `testy.md`: 6 AC scalania i pamięci, 5 AC cen i zamówienia | `obszary/koszyk/testy.md` | F-09…F-13, F-17, F-18 |
| ✅ | P-03 | `testy.md`: 2 AC KAT-05, 4 AC widoku koszyka | `obszary/koszyk/testy.md` | F-05, F-06, F-14 |
| ✅ | P-04 | Linki do `testy.md` w nagłówku `biznes.md` i w mapie | `biznes.md`, `README.md` | |
| ✅ | P-05 | TODO-06: brak reguł dla widoku koszyka i usuwania; TODO-07: pozycja koszyka nie przechowuje rozmiaru | `todo.md` | `prisma/schema.prisma:83-102` |
| ⏭️ | P-06 | AC-KOS09-2: dodać warunek, że klient nie ma tego produktu w koszyku | `obszary/koszyk/testy.md` | `lib/actions/cart.ts:105-109` |

## Decyzje

| Data | Decyzja |
|---|---|
| 2026-12-17 | P-01…P-05 zaakceptowane w całości. |
| 2026-12-17 | Ujemna ilość nie jest AC, to warunek brzegowy na później (TODO-08). |

## Otwarte pytania

## Fakty i założenia

| Typ | Ustalenie | Źródło lub kto potwierdzi |
|---|---|---|
| Fakt | Dane startowe: 12 produktów, Sneakersy ze stanem 0, klawiatura 8, ekspres 7 | `prisma/seed.ts:51-168` |
| Fakt | Konto testowe `test@shopeasy.pl` | `README.md:110`, `prisma/seed.ts:195-201` |
| Fakt | Warianty (rozmiary) istnieją w danych, pozycja koszyka ich nie przechowuje | `prisma/schema.prisma:83-102` |
| Założenie ❓ | `PAYMENT_MOCK_MODE="always_fail"` daje nieudaną płatność (`lib/payment.ts` poza zakresem) | `CLAUDE.md`, do sprawdzenia testem |

## Log

- 2026-12-17: utworzono plik; K1–K2 bez bramek (nic do zapisania w specyfikacji), szkic K3 gotowy.
- 2026-12-17: zapisano `testy.md`, linki, TODO-06 i TODO-07; szkic przeniesiony. K4: poprawka P-06 czeka.
- 2026-12-17: na prośbę o wyjaśnienie P-06 powstał `_tymczasowe/koszyk-scalanie-ujemna-ilosc.md`.
- 2026-12-17: AC-KOS09-2 i jego wiersz w przygotowaniu usunięte, dodano TODO-08; tryb as-is zakończony.
