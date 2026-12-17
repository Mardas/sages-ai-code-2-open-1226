# Śledzenie: zmiana „ulubione”

[← Mapa](../README.md)

**Utworzono:** 2026-12-17 · **Ostatnia zmiana:** 2026-12-17 · **Commit:** 9661245
**Pliki źródłowe:** `prisma/schema.prisma`, `components/products/ProductCard.tsx`, `app/(shop)/page.tsx`, `app/(shop)/products/page.tsx`, `app/(shop)/products/[slug]/page.tsx`, `app/(shop)/account/layout.tsx`, `proxy.ts`, `lib/session.ts`, `app/(auth)/login/page.tsx`, `hooks/useCart.ts`, `lib/actions/cart.ts`, `app/(shop)/account/favorites/` (makieta), `app/layout.tsx`, `e2e/`

Legenda: ⬜ do zrobienia · 🔄 w toku · ✅ zrobione · ❓ czeka na decyzję · ⛔ zablokowane · ⏭️ pominięte

## Następny krok

Praca zakończona: zmiana 🚧, czeka na wdrożenie. Otwarte: Q1, Q2, TODO-10 (lista w Koncie).

## to-be (auto)

**Zakres:** dodanie produktu do ulubionych i lista ulubionych (katalog + konto), wymagania z AC · **Poza zakresem:** projekt techniczny, wdrożenie · **Postęp:** 5 / 5

Plik zmiany: [zmiany/ulubione.md](../zmiany/ulubione.md).

| Status | ID | Krok | Wynik |
|---|---|---|---|
| ✅ | K1 | Problem i cel | P-01…P-04 zapisane |
| ✅ | K2 | Zakres i poza zakresem | P-05…P-11 zapisane |
| ✅ | K3 | Reguły i AC | P-12…P-24 zapisane |
| ✅ | K4 | Impact | P-25…P-35 zapisane |
| ✅ | K5 | Plan scalenia | P-36…P-40 zapisane |

## to-be / technologia (auto)

**Zakres:** Katalog i wspólne dane · **Poza zakresem:** strona listy (Konto), wdrożenie · **Postęp:** 5 / 5

| Status | ID | Krok | Wynik |
|---|---|---|---|
| ✅ | K1 | Problem i cel | wspólne z wymaganiami |
| ✅ | K2 | Zakres funkcji | wspólny z wymaganiami; zakres projektu w P-41 |
| ✅ | K3 | Projekt techniczny | P-41…P-49 zapisane |
| ✅ | K4 | Impact | P-50…P-53 zapisane |
| ✅ | K5 | Plan scalenia | P-54…P-55 zapisane |

## Propozycje

| Status | ID | Propozycja | Gdzie | Źródło |
|---|---|---|---|---|
| ✅ | P-01 | Problem: klient nie ma jak zapamiętać produktu na później. Zostaje mu koszyk, który służy do zakupu i mieści tylko 5 różnych produktów. | zmiana › Problem i cel | założenie (problem); fakt: [cart.ts:7](../../../lib/actions/cart.ts#L7) |
| ✅ | P-02 | Dla kogo: klient, który wraca do sklepu i porównuje produkty przed zakupem. | zmiana › Problem i cel | założenie |
| ✅ | P-03 | Cel: klient oznacza produkt jednym kliknięciem i odnajduje go na liście w swoim koncie, także po ponownym logowaniu i na innym urządzeniu. | zmiana › Problem i cel | założenie |
| ✅ | P-04 | Sukces: wszystkie AC zmiany są spełnione. Wskaźników biznesowych (np. konwersji) nie definiujemy, bo to projekt demo. | zmiana › Problem i cel | założenie |
| ✅ | P-05 | Dodanie i usunięcie z ulubionych na karcie produktu (strona główna, lista produktów) i na stronie produktu. | zmiana › Zakres | [page.tsx:27](../../../app/(shop)/page.tsx#L27), [products/page.tsx:57](../../../app/(shop)/products/page.tsx#L57), [[slug]/page.tsx:53](../../../app/(shop)/products/[slug]/page.tsx#L53) |
| ✅ | P-06 | Lista „Ulubione” jako nowa pozycja w menu konta, z usuwaniem pozycji. | zmiana › Zakres | [layout.tsx:19-23](../../../app/(shop)/account/layout.tsx#L19-L23) |
| ✅ | P-07 | Gość widzi przycisk; kliknięcie prowadzi do logowania, po nim gość wraca na tę samą stronę i dodaje produkt sam. | zmiana › Zakres | założenie; powrót po logowaniu: KON-07 |
| ✅ | P-08 | Z listy można dodać produkt do koszyka, na zasadach koszyka. Produkt zostaje w ulubionych. | zmiana › Zakres | założenie |
| ✅ | P-09 | Produkt niedostępny można dodać do ulubionych; zostaje na liście z oznaczeniem „Niedostępny”. | zmiana › Zakres | założenie; [ProductCard.tsx:84-87](../../../components/products/ProductCard.tsx#L84-L87) |
| ✅ | P-10 | Bez limitu liczby ulubionych i bez stronicowania listy. | zmiana › Zakres | założenie |
| ✅ | P-11 | Poza zakresem: ulubione gościa w przeglądarce, powiadomienia o cenie i dostępności, udostępnianie, wiele list, wybór wariantu (rozmiaru), licznik i link w nagłówku, sortowanie i filtry listy, wdrożenie. | zmiana › Zakres | założenie |
| ✅ | P-12 | KAT-06: Klient może dodać produkt do ulubionych i usunąć go z nich na karcie produktu i na stronie produktu. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-13 | KAT-07: Przycisk ulubionych pokazuje, czy produkt jest już w ulubionych klienta. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-14 | KAT-08: Gość po kliknięciu przycisku trafia do logowania, a po nim wraca na tę samą stronę (z filtrami i numerem strony); produkt nie dodaje się sam. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-15 | KAT-09: Niedostępny produkt można dodać do ulubionych i usunąć z nich. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-16 | KAT-10: Ten sam produkt występuje w ulubionych klienta najwyżej raz. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-17 | KAT-11: Gdy zapis się nie uda, klient widzi komunikat po polsku, a przycisk pokazuje poprzedni stan. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-18 | KON-09: Ulubione są zapisane na koncie: zostają po wylogowaniu i są takie same na każdym urządzeniu. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-19 | KON-10: Klient widzi i zmienia wyłącznie własne ulubione. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-20 | KON-11: Lista „Ulubione” w menu konta pokazuje wszystkie ulubione, od ostatnio dodanego. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-21 | KON-12: Pozycja listy pokazuje zdjęcie, nazwę i aktualną cenę, oznacza produkt niedostępny i prowadzi do strony produktu. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-22 | KON-13: Usunięcie z listy działa od razu, bez pytania o potwierdzenie. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-23 | KON-14: Z listy można dodać do koszyka 1 sztukę na zasadach koszyka; produkt zostaje w ulubionych. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-24 | KON-15: Pusta lista pokazuje informację o braku ulubionych i link do produktów. | zmiana › Wymagania, Scenariusze | założenie |
| ✅ | P-25 | Baza: ulubione (klient–produkt, para unikalna): nowe; istniejące bazy wymagają `prisma db push`. Ryzyko: niskie. Obszar: Konto, Katalog. | zmiana › Impact | [schema.prisma:33-81](../../../prisma/schema.prisma#L33-L81), [setup.mjs:173-179](../../../scripts/setup.mjs#L173-L179) |
| ✅ | P-26 | Czyszczenie bazy przed danymi startowymi: musi obejmować ulubione, inaczej ponowny seed może się nie udać. Ryzyko: średnie. Obszar: Tech. | zmiana › Impact | [seed.ts:24-34](../../../prisma/seed.ts#L24-L34) |
| ✅ | P-27 | Karta produktu (strona główna, lista): drugi przycisk, poza linkiem do produktu. Ryzyko: średnie. Obszar: Katalog, Koszyk. | zmiana › Impact | [ProductCard.tsx:49-99](../../../components/products/ProductCard.tsx#L49-L99) |
| ✅ | P-28 | Sprawdzanie sesji na kartach: każda karta robi to osobno dla koszyka: ulubione według tego wzorca pomnożą liczbę zapytań. Ryzyko: średnie. Obszar: Katalog. | zmiana › Impact | [useCart.ts:39-51](../../../hooks/useCart.ts#L39-L51), [:77-94](../../../hooks/useCart.ts#L77-L94) |
| ✅ | P-29 | Strona produktu i menu konta: przycisk niezależny od „Dodaj do koszyka” (KAT-09); nowa pozycja menu, ochrona `/account` działa już teraz. Ryzyko: niskie. Obszar: Katalog, Konto. | zmiana › Impact | [AddToCartButton.tsx:25-29](../../../components/products/AddToCartButton.tsx#L25-L29), [layout.tsx:19-23](../../../app/(shop)/account/layout.tsx#L19-L23), [proxy.ts:4](../../../proxy.ts#L4) |
| ✅ | P-30 | Powrót po logowaniu (KAT-08): korzysta z niesprawdzanego adresu powrotu (BUG-01); poprawka błędu musi zachować filtry w adresie. Ryzyko: wysokie (istniejący błąd). Obszar: Konto. | zmiana › Impact | [login/page.tsx:15](../../../app/(auth)/login/page.tsx#L15), [:37](../../../app/(auth)/login/page.tsx#L37) |
| ✅ | P-31 | Dodanie do koszyka z listy (KON-14): nowe miejsce dodawania; przejmuje BUG-10 (ponad 10 szt.) i BUG-11 (ponad stan). Ryzyko: średnie. Obszar: Koszyk. | zmiana › Impact | [cart.ts:24-61](../../../lib/actions/cart.ts#L24-L61) |
| ✅ | P-32 | Testy e2e: czyszczenie ulubionych konta testowego; zapis lub odczyt ulubionych nie może mylić czekania na koszyk. Ryzyko: średnie. Obszar: Testy. | zmiana › Impact | [fixtures.ts:20-28](../../../e2e/fixtures.ts#L20-L28), [helpers.ts:12-19](../../../e2e/helpers.ts#L12-L19) |
| ✅ | P-33 | Regresja: AC-KOS10-2, AC-KOS10-3, AC-BR01-2, AC-BR01-3, AC-KAT05-1, AC-KAT05-2, AC-KOS11-1, AC-KON07-1. | zmiana › Scenariusze | [testy koszyka](../obszary/koszyk/testy.md), [testy konta](../obszary/konto/testy.md) |
| ✅ | P-34 | TODO-09: Uwzględnić dodawanie do koszyka z listy ulubionych (KON-14); dotyczą go BUG-10 i BUG-11. | todo.md | P-31 |
| ✅ | P-35 | Otwarte pytania Q1 (rejestracja gościa) i Q2 (BUG-01). | zmiana › Otwarte pytania | P-30 |
| ✅ | P-36 | Scalić do Konto / biznes: KON-09…KON-15, funkcja „Ulubione”, rola klienta. | zmiana › Plan scalenia | P-05…P-24 |
| ✅ | P-37 | Scalić do Konto / testy: AC-KON07-3 i AC-KON09-1…AC-KON15-1. | zmiana › Plan scalenia | P-05…P-24 |
| ✅ | P-38 | Scalić do Katalog / biznes, testy (nowe): KAT-06…KAT-11 z AC; przy okazji zdefiniować KAT-05 (TODO-01); linki w mapie. | zmiana › Plan scalenia | P-05…P-24 |
| ✅ | P-39 | Scalić do Konto, Katalog / tech: dane ulubionych i przepływy, opisane z kodu po wdrożeniu. | zmiana › Plan scalenia | P-05…P-24 |
| ✅ | P-40 | Scalić do Koszyk, słownik / biznes, slownik.md: odwołanie do KON-14 (bez kopiowania reguły i AC); hasło „Ulubione”. | zmiana › Plan scalenia | P-05…P-24 |
| ✅ | P-41 | Zakres projektu: Katalog i wspólne dane. Projekt strony listy należy do Konta (TODO-10). | zmiana › Technologia | zasada „jeden obszar” w `/spec` |
| ✅ | P-42 | Model `Favorite`, para klient–produkt unikalna, usuwanie kaskadowe (załatwia czyszczenie bazy z P-26). | zmiana › Technologia | [schema.prisma:92-102](../../../prisma/schema.prisma#L92-L102), [seed.ts:24-34](../../../prisma/seed.ts#L24-L34) |
| ✅ | P-43 | Zapis: `setFavorite` ze stanem docelowym; sesja, Zod, P2002 jako sukces. | zmiana › Technologia | [cart.ts:24-29](../../../lib/actions/cart.ts#L24-L29) |
| ✅ | P-44 | Odczyt na serwerze raz na stronę, stan przekazany w propsach (bez wzorca z `useCart`). | zmiana › Technologia | [useCart.ts:39-51](../../../hooks/useCart.ts#L39-L51) |
| ✅ | P-45 | `FavoriteButton`: serce jak w makiecie, w rogu zdjęcia, bez optymistycznej zmiany. | zmiana › Technologia | [favorites/page.tsx:35-42](../../../app/(shop)/account/favorites/page.tsx#L35-L42) |
| ✅ | P-46 | Gość i wygasła sesja: `unauthorized` z akcji, przekierowanie z adresem i filtrami. | zmiana › Technologia | [login/page.tsx:15](../../../app/(auth)/login/page.tsx#L15) |
| ✅ | P-47 | Błąd zapisu: toast (wymaga dodania `Toaster`). | zmiana › Technologia | [sonner.tsx](../../../components/ui/sonner.tsx) |
| ✅ | P-48 | Wdrożenie i testy: `generate` + `db push`, czyszczenie ulubionych w e2e. | zmiana › Technologia | [start-server.mjs:19-21](../../../e2e/start-server.mjs#L19-L21) |
| ✅ | P-49 | TODO-10 (Konto, technologia): zaprojektować listę „Ulubione” (KON-11…KON-15) na bazie makiety: realne dane, link do produktu, usunięcie „Makieta” i trasy `/empty`, wygasła sesja. | todo.md | [favorites/page.tsx:8-27](../../../app/(shop)/account/favorites/page.tsx#L8-L27) |
| ✅ | P-50 | Impact, wiersz „Czyszczenie bazy przed danymi startowymi”: załatwione przez usuwanie kaskadowe, ryzyko niskie. | zmiana › Impact | P-42 |
| ✅ | P-51 | Impact, wiersz „Strona produktu i menu konta”: pozycja menu już jest (makieta). | zmiana › Impact | [layout.tsx:23](../../../app/(shop)/account/layout.tsx#L23) |
| ✅ | P-52 | Impact, nowy wiersz: makieta listy pokazuje zmyślone produkty; musi zostać zastąpiona przed wydaniem. Ryzyko: średnie. | zmiana › Impact | [favorites/page.tsx:8-13](../../../app/(shop)/account/favorites/page.tsx#L8-L13) |
| ✅ | P-53 | Impact, nowy wiersz: `Toaster` w głównym układzie dotyczy całej aplikacji. Ryzyko: niskie. | zmiana › Impact | [app/layout.tsx](../../../app/layout.tsx) |
| ✅ | P-54 | Plan scalenia: Katalog / tech (nowy): `setFavorite`, odczyt, `FavoriteButton`, oba diagramy, realizacja KAT-06…KAT-11; link w mapie. | zmiana › Plan scalenia | P-42…P-46 |
| ✅ | P-55 | Plan scalenia: Konto / tech: model `Favorite` w diagramie danych, KON-09 i KON-10, strona listy (po TODO-10). Oba wiersze zastępują dzisiejszy „Konto, Katalog / tech”. | zmiana › Plan scalenia | P-42…P-46 |

## Decyzje

| Data | Decyzja |
|---|---|
| 2026-12-17 | Reguły KAT-06…11 i KON-09…15 potwierdzone jako oczekiwane zachowanie. |
| 2026-12-17 | Wywołanie: katalog + konto, wymagania + AC, `to-be`, auto. Jedna zmiana obejmuje oba obszary. |

## Otwarte pytania

Q1 (rejestracja gościa) i Q2 (BUG-01): treść w [pliku zmiany](../zmiany/ulubione.md).

## Fakty i założenia

| Typ | Ustalenie | Źródło lub kto potwierdzi |
|---|---|---|
| ❓ | (nieaktualne: jest makieta, patrz niżej) Funkcji ulubionych nie ma: szukanie `ulubion\|favou?rite\|wishlist\|schowek` (bez `docs/ai-sessions`, `node_modules`, `.next`) znalazło tylko hasło na stronie głównej. | [page.tsx:12](../../../app/(shop)/page.tsx#L12) |
| fakt | W bazie nie ma miejsca na ulubione. | [schema.prisma:33-81](../../../prisma/schema.prisma#L33-L81) |
| fakt | Karta produktu jest na stronie głównej i na liście produktów; strona produktu ma osobny układ. | [page.tsx:27](../../../app/(shop)/page.tsx#L27), [products/page.tsx:57](../../../app/(shop)/products/page.tsx#L57), [[slug]/page.tsx:53](../../../app/(shop)/products/[slug]/page.tsx#L53) |
| ❓ | (nieaktualne: doszło „Ulubione”) Menu konta: Profil, Historia zamówień, Program lojalnościowy. | [layout.tsx:19-23](../../../app/(shop)/account/layout.tsx#L19-L23) |
| fakt | Adresy `/account/*` wymagają zalogowania i przekazują adres powrotu. | [proxy.ts:4-15](../../../proxy.ts#L4-L15) |
| fakt | Adres powrotu po logowaniu nie jest sprawdzany (BUG-01). | [login/page.tsx:15](../../../app/(auth)/login/page.tsx#L15), [:37](../../../app/(auth)/login/page.tsx#L37) |
| fakt | Koszyk gościa jest w przeglądarce i scala się po logowaniu. To możliwy wzorzec dla ulubionych gościa. | [useCart.ts:77-86](../../../hooks/useCart.ts#L77-L86) |
| fakt | Po sesji wymagań doszła niezacommitowana makieta: pozycja „Ulubione” w menu i dwie strony z danymi na sztywno, bez bazy i akcji. | [layout.tsx:23](../../../app/(shop)/account/layout.tsx#L23), [favorites/page.tsx:8-15](../../../app/(shop)/account/favorites/page.tsx#L8-L15), [empty/page.tsx:4](../../../app/(shop)/account/favorites/empty/page.tsx#L4) |

## Log

- 2026-12-17: utworzono plik, przygotowano propozycje K1.
- 2026-12-17: K1 zaakceptowane i zapisane, przygotowano propozycje K2.
- 2026-12-17: K2 zaakceptowane i zapisane, przygotowano propozycje K3.
- 2026-12-17: K3 zaakceptowane i zapisane, rozpoczęto K4.
- 2026-12-17: K4 zaakceptowane i zapisane (zmiana, TODO-09), przygotowano propozycje K5.
- 2026-12-17: K5 zaakceptowane i zapisane, status zmiany 🚧.
- 2026-12-17: wznowienie (technologia). Kod się zmienił (makieta listy); dotknięte ustalenia oznaczone ❓. Przygotowano propozycje K3.
- 2026-12-17: K3 (technologia) zaakceptowane i zapisane (zmiana, TODO-10), przygotowano propozycje K4.
- 2026-12-17: K4 (technologia) zaakceptowane i zapisane, przygotowano propozycje K5.
- 2026-12-17: K5 (technologia) zaakceptowane i zapisane.
