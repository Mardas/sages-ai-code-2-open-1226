# Zmiana: ulubione

[← Mapa](../README.md) · Status: 🚧

Obszary: [Konto](../obszary/konto/biznes.md), Katalog (bez dokumentów).

## Problem i cel

- **Problem:** klient nie ma jak zapamiętać produktu na później. Zostaje mu koszyk, który służy do zakupu i mieści tylko 5 różnych produktów (BR-01).
- **Dla kogo:** klient, który wraca do sklepu i porównuje produkty przed zakupem.
- **Cel:** klient oznacza produkt jednym kliknięciem i odnajduje go na liście w swoim koncie, także po ponownym logowaniu i na innym urządzeniu.
- **Sukces:** wszystkie kryteria akceptacji zmiany są spełnione. Wskaźników biznesowych nie definiujemy (projekt demo).

## Zakres

- **W zakresie:**
  - dodanie i usunięcie z ulubionych na karcie produktu (strona główna, lista produktów) i na stronie produktu,
  - lista „Ulubione” w menu konta, z usuwaniem pozycji,
  - gość widzi przycisk; kliknięcie prowadzi do logowania, po nim gość wraca na tę samą stronę i dodaje produkt sam,
  - dodanie do koszyka z listy, na zasadach koszyka; produkt zostaje w ulubionych,
  - produkt niedostępny można dodać do ulubionych; na liście ma oznaczenie „Niedostępny”,
  - bez limitu liczby ulubionych i bez stronicowania listy.
- **Poza zakresem:** ulubione gościa w przeglądarce, powiadomienia o cenie i dostępności, udostępnianie listy, wiele list, wybór wariantu (rozmiaru), licznik i link w nagłówku, sortowanie i filtry listy, wdrożenie.

## Wymagania

| ID | Reguła | Nowa / zmieniona / usuwana |
|---|---|---|
| KAT-06 | Klient może dodać produkt do ulubionych i usunąć go z nich na karcie produktu i na stronie produktu. | nowa |
| KAT-07 | Przycisk ulubionych pokazuje, czy produkt jest już w ulubionych klienta. | nowa |
| KAT-08 | Gość po kliknięciu przycisku trafia do logowania, a po nim wraca na tę samą stronę (z filtrami i numerem strony); produkt nie dodaje się sam. | nowa |
| KAT-09 | Niedostępny produkt można dodać do ulubionych i usunąć z nich. | nowa |
| KAT-10 | Ten sam produkt występuje w ulubionych klienta najwyżej raz. | nowa |
| KAT-11 | Gdy zapis się nie uda, klient widzi komunikat po polsku, a przycisk pokazuje poprzedni stan. | nowa |
| KON-09 | Ulubione są zapisane na koncie: zostają po wylogowaniu i są takie same na każdym urządzeniu. | nowa |
| KON-10 | Klient widzi i zmienia wyłącznie własne ulubione. | nowa |
| KON-11 | Lista „Ulubione” w menu konta pokazuje wszystkie ulubione, od ostatnio dodanego. | nowa |
| KON-12 | Pozycja listy pokazuje zdjęcie, nazwę i aktualną cenę, oznacza produkt niedostępny i prowadzi do strony produktu. | nowa |
| KON-13 | Usunięcie z listy działa od razu, bez pytania o potwierdzenie. | nowa |
| KON-14 | Z listy można dodać do koszyka 1 sztukę na zasadach koszyka; produkt zostaje w ulubionych. | nowa |
| KON-15 | Pusta lista pokazuje informację o braku ulubionych i link do produktów. | nowa |

Logowania do listy dotyczy też istniejąca reguła KON-07, a dodawania do koszyka reguły BR-01, KOS-10, KOS-11 i KAT-05.

## Scenariusze

| ID | Zakładając | Gdy | Wtedy |
|---|---|---|---|
| AC-KAT06-1 | klient, produkt spoza ulubionych, lista produktów | klikam „Dodaj do ulubionych” na karcie | przycisk zmienia się na „Usuń z ulubionych”, produkt jest na liście „Ulubione” |
| AC-KAT06-2 | klient, produkt spoza ulubionych, strona produktu | klikam „Dodaj do ulubionych” | jak w AC-KAT06-1 |
| AC-KAT06-3 | klient, produkt spoza ulubionych, strona główna | klikam „Dodaj do ulubionych” na karcie | jak w AC-KAT06-1 |
| AC-KAT06-4 | produkt w ulubionych, lista produktów | klikam „Usuń z ulubionych” | przycisk wraca do „Dodaj do ulubionych”, produktu nie ma na liście „Ulubione” |
| AC-KAT07-1 | produkt w ulubionych | otwieram lub odświeżam listę produktów | karta pokazuje „Usuń z ulubionych” |
| AC-KAT07-2 | produkt w ulubionych | otwieram stronę produktu | widzę „Usuń z ulubionych” |
| AC-KAT08-1 | gość na stronie produktu | klikam „Dodaj do ulubionych” i loguję się | wracam na tę stronę, przycisk nadal „Dodaj do ulubionych” |
| AC-KAT08-2 | gość na liście z wybraną kategorią | klikam „Dodaj do ulubionych” i loguję się | wracam na listę z tą samą kategorią |
| AC-KAT08-3 | klient, którego sesja wygasła (KON-06) | klikam „Dodaj do ulubionych” | strona logowania, ulubione bez zmian |
| AC-KAT09-1 | klient, niedostępne „Sneakersy UrbanRun Pro” | klikam „Dodaj do ulubionych” | produkt jest na liście z „Niedostępny” i bez przycisku „Dodaj do koszyka” |
| AC-KAT10-1 | ten sam produkt otwarty w dwóch kartach przeglądarki | dodaję go do ulubionych w obu | na liście jest raz, bez komunikatu o błędzie |
| AC-KAT11-1 | klient bez połączenia z siecią | klikam „Dodaj do ulubionych” | „Nie udało się zapisać ulubionych. Spróbuj ponownie.”, przycisk bez zmian |
| AC-KON09-1 | dodałem produkt do ulubionych | wylogowuję się i loguję ponownie | produkt jest na liście |
| AC-KON09-2 | dodałem produkt do ulubionych | loguję się w drugiej przeglądarce | produkt jest na liście |
| AC-KON10-1 | klient A ma ulubiony produkt | klient B otwiera „Ulubione” | nie widzi produktu klienta A |
| AC-KON10-2 | klienci A i B mają w ulubionych ten sam produkt | B usuwa go u siebie | u A nadal jest na liście |
| AC-KON11-1 | dodałem produkt X, potem Y | otwieram „Ulubione” z menu konta | Y jest nad X |
| AC-KON07-3 | gość | otwieram adres listy ulubionych | logowanie, a po nim lista „Ulubione” |
| AC-KON12-1 | produkt w ulubionych | otwieram listę i klikam nazwę | widzę zdjęcie, nazwę i cenę; otwiera się strona produktu |
| AC-KON12-2 | cena zmieniła się po dodaniu do ulubionych | otwieram listę | widzę nową cenę |
| AC-KON13-1 | produkt na liście „Ulubione” | klikam „Usuń z ulubionych” | pozycja znika bez pytania i nie wraca po odświeżeniu |
| AC-KON14-1 | dostępny produkt na liście, pusty koszyk | klikam „Dodaj do koszyka” | w koszyku 1 sztuka, produkt nadal w ulubionych |
| AC-KON14-2 | w koszyku 5 różnych produktów (BR-01) | dodaję z listy szósty | komunikat o limicie, koszyk i ulubione bez zmian |
| AC-KON15-1 | brak ulubionych | otwieram „Ulubione” | „Nie masz jeszcze ulubionych produktów.” i link „Przejdź do sklepu →” |

**Regresja:** AC-KOS10-2, AC-KOS10-3, AC-BR01-2, AC-BR01-3, AC-KAT05-1, AC-KAT05-2, AC-KOS11-1, AC-KON07-1 (testy [koszyka](../obszary/koszyk/testy.md) i [konta](../obszary/konto/testy.md)).

## Technologia

Zakres: Katalog i wspólne dane. Projekt strony listy należy do Konta (TODO-10).

### Wejścia i pliki

| Element | Nowy / zmieniany | Decyzja |
|---|---|---|
| [schema.prisma](../../../prisma/schema.prisma) | zmiana | model `Favorite`: klient, produkt, data dodania; para unikalna; usuwanie kaskadowe z klientem i produktem |
| `lib/actions/favorites.ts` | nowy | server action `setFavorite(productId, favorite)`: ustawia stan docelowy, nie przełącza |
| `lib/favorites.ts` | nowy | odczyt ID ulubionych zalogowanego klienta (dla gościa pusty), tylko na serwerze |
| `components/products/FavoriteButton.tsx` | nowy | ikona serca jak w [makiecie](../../../app/(shop)/account/favorites/page.tsx#L35-L42), etykieta „Dodaj do ulubionych” / „Usuń z ulubionych” |
| [ProductCard.tsx](../../../components/products/ProductCard.tsx#L49-L99) | zmiana | przycisk w rogu zdjęcia, poza linkiem; stan z propsa |
| [strona główna](../../../app/(shop)/page.tsx#L27), [lista](../../../app/(shop)/products/page.tsx#L57), [strona produktu](../../../app/(shop)/products/[slug]/page.tsx#L36-L42) | zmiana | jeden odczyt ulubionych na stronę; na stronie produktu przycisk w rogu zdjęcia |
| [app/layout.tsx](../../../app/layout.tsx) | zmiana | dodać `Toaster` z [sonner.tsx](../../../components/ui/sonner.tsx) (dziś nieużywany) |

### Dane

```mermaid
erDiagram
  User ||--o{ Favorite : ma
  Product ||--o{ Favorite : jest
  Favorite {
    string userId "UK z productId"
    string productId
    datetime createdAt
  }
```

### Przepływ: kliknięcie serca

```mermaid
sequenceDiagram
  actor U as Klient lub gość
  participant P as Strona (serwer)
  participant F as FavoriteButton
  participant A as setFavorite
  participant B as Baza
  P->>B: ID ulubionych (raz na stronę)
  P-->>F: isFavorite
  U->>F: klik
  F->>A: productId, stan docelowy
  alt brak sesji
    A-->>F: unauthorized
    F->>U: /login?next=ścieżka z filtrami
  else zapis udany
    A->>B: dodaj lub usuń
    A-->>F: ok + odświeżona strona
  else błąd
    A--xF: błąd
    F->>U: komunikat, stan bez zmian
  end
```

### Realizacja reguł

| Reguła | Jak |
|---|---|
| KAT-06 | `FavoriteButton` na karcie i stronie produktu |
| KAT-07 | stan z serwera przy renderze; po zapisie `refresh()` i `revalidatePath('/account/favorites')` ([dokumentacja Next](../../../node_modules/next/dist/docs/01-app/02-guides/server-actions.md)) |
| KAT-08 | gość i wygasła sesja idą jedną ścieżką: akcja zwraca `unauthorized`, przycisk przekierowuje z `pathname` i `search`; `proxy.ts` bez zmian |
| KAT-09 | przycisk nie zależy od stanu magazynu |
| KAT-10 | para unikalna w bazie; duplikat (błąd P2002) to sukces; usuwanie przez `deleteMany` |
| KAT-11 | `try/catch` wokół akcji, toast „Nie udało się zapisać ulubionych. Spróbuj ponownie.”; przycisk zmienia się dopiero po udanym zapisie |
| KON-09, KON-10 | zapis w bazie; `userId` tylko z sesji; `productId` sprawdzany Zod i w bazie |

### Ograniczenia i ryzyka

- Bez odczytu z przeglądarki i bez akcji przy ładowaniu: Next wysyła server actions [po jednej](../../../node_modules/next/dist/docs/01-app/02-guides/server-actions.md), a testy koszyka czekają na odpowiedź akcji ([helpers.ts:12-19](../../../e2e/helpers.ts#L12-L19)).
- Przycisk jest nieaktywny do hydratacji ([useHydrated](../../../hooks/useHydrated.ts)) i w trakcie zapisu.
- ❓ Po powrocie przyciskiem „wstecz” serce ma pokazywać aktualny stan. Sprawdzić po wdrożeniu (AC-KAT07-1).
- Testy e2e: page object serca i czyszczenie ulubionych konta testowego.

### Wdrożenie

1. `npx prisma generate` i `npx prisma db push` (polecenia zmieniające środowisko, za zgodą).
2. [start-server.mjs:19-21](../../../e2e/start-server.mjs#L19-L21) nie uruchamia `generate`, więc trzeba go wykonać przed testami.

## Impact

| Element | Zmiana | Obszar | Ryzyko | Źródło |
|---|---|---|---|---|
| Baza: ulubione (klient–produkt, para unikalna) | nowe; istniejące bazy wymagają `prisma db push` | Konto, Katalog | niskie | [schema.prisma:33-81](../../../prisma/schema.prisma#L33-L81), [setup.mjs:173-179](../../../scripts/setup.mjs#L173-L179) |
| Czyszczenie bazy przed danymi startowymi | załatwione przez usuwanie kaskadowe ulubionych | Tech | niskie | [seed.ts:24-34](../../../prisma/seed.ts#L24-L34) |
| Karta produktu (strona główna, lista) | drugi przycisk, poza linkiem do produktu | Katalog, Koszyk | średnie | [ProductCard.tsx:49-99](../../../components/products/ProductCard.tsx#L49-L99) |
| Sprawdzanie sesji na kartach: każda karta robi to osobno dla koszyka | ulubione według tego wzorca pomnożą liczbę zapytań | Katalog | średnie | [useCart.ts:39-51](../../../hooks/useCart.ts#L39-L51), [:77-94](../../../hooks/useCart.ts#L77-L94) |
| Strona produktu i menu konta | przycisk niezależny od „Dodaj do koszyka” (KAT-09); pozycja menu już jest (makieta), ochrona `/account` działa już teraz | Katalog, Konto | niskie | [AddToCartButton.tsx:25-29](../../../components/products/AddToCartButton.tsx#L25-L29), [layout.tsx:19-24](../../../app/(shop)/account/layout.tsx#L19-L24), [proxy.ts:4](../../../proxy.ts#L4) |
| Powrót po logowaniu (KAT-08) | korzysta z niesprawdzanego adresu powrotu (BUG-01); poprawka błędu musi zachować filtry w adresie | Konto | wysokie (istniejący błąd) | [login/page.tsx:15](../../../app/(auth)/login/page.tsx#L15), [:37](../../../app/(auth)/login/page.tsx#L37) |
| Dodanie do koszyka z listy (KON-14) | nowe miejsce dodawania; przejmuje BUG-10 (ponad 10 szt.) i BUG-11 (ponad stan) | Koszyk | średnie | [cart.ts:24-61](../../../lib/actions/cart.ts#L24-L61) |
| Testy e2e | czyszczenie ulubionych konta testowego; zapis lub odczyt ulubionych nie może mylić czekania na koszyk | Testy | średnie | [fixtures.ts:20-28](../../../e2e/fixtures.ts#L20-L28), [helpers.ts:12-19](../../../e2e/helpers.ts#L12-L19) |
| Makieta listy (niezacommitowana) | pokazuje zmyślone produkty; zastąpić przed wydaniem (TODO-10) | Konto | średnie | [favorites/page.tsx:8-13](../../../app/(shop)/account/favorites/page.tsx#L8-L13) |
| `Toaster` w głównym układzie (KAT-11) | dotyczy całej aplikacji | Cała aplikacja | niskie | [app/layout.tsx:19](../../../app/layout.tsx#L19) |

Zmiana nie naprawia żadnego błędu z [rejestru](../bledy.md).

**Przeszukano:** kod bez `docs/ai-sessions`, `node_modules`, `.next`: użycia karty produktu, przycisku koszyka, `/account`, danych koszyka; słowa „ulubione/favorite/wishlist”; koszyk i e2e. Zamówienie czyści tylko koszyk ([checkout.ts:98](../../../lib/actions/checkout.ts#L98)), więc nie rusza ulubionych. Aplikacji ani testów nie uruchamiano.

## Plan scalenia

| Status | Obszar | Dokument | Co przenieść |
|---|---|---|---|
| ⬜ | Konto | biznes | KON-09…KON-15, funkcja „Ulubione”, rola klienta |
| ⬜ | Konto | testy | AC-KON07-3 i AC-KON09-1…AC-KON15-1 |
| ⬜ | Katalog | biznes, testy (nowe) | KAT-06…KAT-11 z AC; przy okazji zdefiniować KAT-05 (TODO-01); linki w [mapie](../README.md) |
| ⬜ | Katalog | tech (nowy) | `setFavorite`, odczyt, `FavoriteButton`, oba diagramy, realizacja KAT-06…KAT-11, opisane z kodu po wdrożeniu; link w [mapie](../README.md) |
| ⬜ | Konto | tech | model `Favorite` w diagramie danych, KON-09 i KON-10, strona listy (po TODO-10) |
| ⬜ | Koszyk, słownik | biznes, [slownik.md](../slownik.md) | odwołanie do KON-14 (bez kopiowania reguły i AC); hasło „Ulubione” |

## Otwarte pytania

- **Q1:** Czy gość, który się rejestruje (zamiast logować), też ma wrócić do produktu? Dziś link do rejestracji gubi adres powrotu ([login/page.tsx:120](../../../app/(auth)/login/page.tsx#L120)).
- **Q2:** Czy BUG-01 naprawić razem z tą zmianą? Rekomendacja: tak.
