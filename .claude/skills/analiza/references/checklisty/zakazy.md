# Checklista: zakazy i granice

Sprawdź przed każdym odczytem i każdym poleceniem.

## Pliki, których nie czytasz ani nie przeszukujesz
- [ ] `docs/ai-sessions/` (zakaz z polecenia użytkownika). Wyklucz ten katalog w każdym `Grep` i `Glob`.
- [ ] `.env`, sekrety, wartości `SESSION_SECRET`.
- [ ] `workshop.db`, `*.db*`.
- [ ] `node_modules/`, `.next/`, `*.tsbuildinfo`.

## Polecenia wymagające zgody użytkownika
- [ ] `npm install`, `npm run setup`, `npm run seed`, `--reseed`.
- [ ] `prisma db push`, reset bazy.
- [ ] `git commit`, `git push`.
- [ ] Uruchomienie aplikacji (`npm run dev`), jeśli nie zatwierdzono w K7.

## Zmiany
- [ ] W analizie bez zmian w kodzie. Długi techniczne tylko zapisuj.
- [ ] Zmiany w pliku śledzenia są jedynym zapisem, jeśli użytkownik nie zlecił innych.

## Gdy coś zawiedzie
- [ ] Zatrzymaj się i zapytaj użytkownika. Nie szukaj obejścia innymi narzędziami.
- [ ] Jeśli naruszono zakaz, zgłoś to w wiadomości i zapisz w logu.
