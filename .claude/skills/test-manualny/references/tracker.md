# Tracker zdarzeń

Skrypt `scripts/tracker.js` zapisuje w `sessionStorage`: kliknięcia (także w nieaktywne przyciski), wpisywanie, wybory, Enter i Escape, zmiany adresu, przeładowania oraz komunikaty (kiedy się pojawiły i po ilu ms zniknęły). Każde zdarzenie ma numer, godzinę, turę, adres, etykietę, wartość, `disabled`, id, klasy, selektor i kontekst (nazwa z karty lub wiersza). Hasła i tokeny z adresu są maskowane.

## Wstrzyknięcie

Przez `browser_run_code_unsafe`, ze ścieżką bezwzględną do skryptu. `addInitScript` sprawia, że tracker działa też po F5 i nawigacji. `browser_evaluate` by tego nie dał.

```js
async (page) => {
  await page.context().addInitScript({ path: '<repo>/.claude/skills/test-manualny/scripts/tracker.js' });
  await page.goto('<adres aplikacji>');
  await page.evaluate(() => window.__tt.reset());
  await page.reload();
  await page.reload();
  return page.evaluate(() => window.__tt.since(0).map(e => `${e.seq} ${e.type} ${e.how || ''}`));
}
```

Oczekiwane: dwa wpisy `page-load` z `reload`. Brak `window.__tt` oznacza, że skrypt się nie załadował. Zatrzymaj się i powiedz o tym.

## Tury i odczyt (`browser_evaluate`)

| Cel | Wyrażenie |
|---|---|
| Przed turą | `window.__tt.setTurn('user')` lub `('claude')`, zapamiętaj `window.__tt.lastSeq()` |
| Po turze | `window.__tt.since(<zapamiętany numer>)` |
| Koniec sesji | `window.__tt.setTurn('setup')` |

Znacznik na górze strony pokazuje, czyja jest tura. Tury nie da się poznać po samym kliknięciu, więc ustawiaj ją zawsze przed działaniem.

## Ograniczenia

- **Osobno dla karty i adresu.** Nowa karta dostaje kopię i dalej zapisuje u siebie. Poproś człowieka o klikanie w tej samej karcie. Gdy zdarzenia nie pasują do stanu strony, sprawdź inne karty.
- **Luki w zdarzeniach** porównaj ze stanem aplikacji (koszyk, sesja, dane), zanim uznasz, że coś się nie wydarzyło.
- **Komunikaty** widać dopiero ok. 0,5 s po załadowaniu strony i tylko te dodane do niej później.
- **Nowa wersja skryptu** zacznie działać po zamknięciu przeglądarki, bo starego `addInitScript` nie da się usunąć.
- Zdarzenia zawierają to, co człowiek wpisał. Do dziennika przenoś tylko to, co potrzebne, bez danych osobowych.
