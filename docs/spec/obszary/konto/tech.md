# Konto: tech

[← Mapa](../../README.md) · [biznes](biznes.md) · [testy](testy.md) · **tech**

Stan obecny, z lektury kodu.

## Wejścia

| Trasa | Sukces | Błędy | Kod |
|---|---|---|---|
| `POST /api/auth/register` | 201 | 400, 409 | [route.ts](../../../../app/api/auth/register/route.ts) |
| `GET /api/auth/verify?token=` | redirect `/login?verified=1` | redirect `/login?error=invalid_token` | [route.ts](../../../../app/api/auth/verify/route.ts) |
| `POST /api/auth/login` | 200 + cookie | 400, 401, 403, 423 | [route.ts](../../../../app/api/auth/login/route.ts) |
| `POST /api/auth/logout` | 200 | | [route.ts](../../../../app/api/auth/logout/route.ts) |
| `GET /api/auth/session` | `{ user }` lub `{ user: null }` | | [route.ts](../../../../app/api/auth/session/route.ts) |
| `POST /api/auth/reset-password` | 200 (zawsze dla poprawnego e-maila) | 400 | [route.ts](../../../../app/api/auth/reset-password/route.ts) |
| `POST /api/auth/reset-password/confirm` | 200 | 400 | [route.ts](../../../../app/api/auth/reset-password/confirm/route.ts) |

Strony: `/login`, `/register`, `/reset-password`, `/reset-password/confirm`, `/account/{profile,orders,orders/[id],loyalty}`.
Walidacja wejść: [validations/auth.ts](../../../../lib/validations/auth.ts) (Zod, wspólna dla formularzy i API).

## Przepływ: od rejestracji do sesji

```mermaid
sequenceDiagram
  actor U as Użytkownik
  participant A as API auth
  participant B as Baza
  participant M as Mock e-mail
  U->>A: register
  A->>B: User (emailVerified=false, verificationToken)
  A->>M: link aktywacyjny
  U->>A: verify?token
  A->>B: emailVerified=true, token=null
  U->>A: login
  A->>B: odczyt User, sprawdzenie blokady i aktywacji
  A-->>U: cookie shopeasy_session (30 min)
```

## Dane

```mermaid
erDiagram
  User ||--o{ PasswordResetToken : ma
  User ||--o{ Order : sklada
  User ||--o| LoyaltyAccount : ma
  User {
    string email UK
    string passwordHash
    boolean emailVerified
    string verificationToken
    int failedLoginAttempts
    datetime lockedUntil
  }
  PasswordResetToken {
    string token UK
    datetime expiresAt
    boolean used
  }
```

Schemat: [schema.prisma](../../../../prisma/schema.prisma). `LoyaltyAccount` istnieje w bazie, ale strona lojalnościowa to statyczna zaślepka.

## Realizacja reguł

### KON-02

- Zod: długość, cyfra, znak specjalny. Reguła zapisana dwa razy (rejestracja i reset).
- Kod: [auth.ts:7-11](../../../../lib/validations/auth.ts#L7-L11), [auth.ts:31-35](../../../../lib/validations/auth.ts#L31-L35). Hash: bcrypt, koszt 12.

### KON-03

- `@unique` na `User.email` i sprawdzenie przed zapisem. Brak normalizacji wielkości liter.
- Kod: [register/route.ts:18-21](../../../../app/api/auth/register/route.ts#L18-L21)

### REG-03 i KON-04

- `emailVerified` sprawdzane przed hasłem. Token kasowany po użyciu, brak daty ważności w modelu.
- Kod: [login/route.ts:36-42](../../../../app/api/auth/login/route.ts#L36-L42), [verify/route.ts](../../../../app/api/auth/verify/route.ts)

### BR-05

- `failedLoginAttempts` i `lockedUntil`. Licznik zeruje się tylko po udanym logowaniu.
- Kod: [login/route.ts:27-75](../../../../app/api/auth/login/route.ts#L27-L75)

### BR-06

- Nowa prośba usuwa stare tokeny. Po użyciu `used=true`. Reset nie rusza blokady ani sesji.
- Kod: [reset-password/route.ts:23-31](../../../../app/api/auth/reset-password/route.ts#L23-L31), [confirm/route.ts:17-37](../../../../app/api/auth/reset-password/confirm/route.ts#L17-L37)

### KON-06

- Cookie: base64url(JSON) + HMAC-SHA256, `httpOnly`, `sameSite=lax`. `secure` tylko na produkcji poza trybem warsztatowym.
- Ustawiana wyłącznie przy logowaniu, więc czas nie jest przedłużany. Brak sesji po stronie serwera, więc nie da się jej unieważnić.
- Wymaga `SESSION_SECRET` (min. 32 znaki).
- Kod: [session-token.ts](../../../../lib/session-token.ts), [session.ts:16-34](../../../../lib/session.ts#L16-L34)

### KON-07

- `proxy.ts` chroni `/account` i `/checkout` i dodaje `?next=`. Layout konta sprawdza sesję drugi raz.
- Kod: [proxy.ts](../../../../proxy.ts), [account/layout.tsx](../../../../app/(shop)/account/layout.tsx)

### KON-08

- Zapytania o zamówienia filtrują po `userId` z sesji.
- Kod: [checkout.ts:122-145](../../../../lib/actions/checkout.ts#L122-L145)

## Powiązania

- **Koszyk:** scalanie następuje nie w samym logowaniu, lecz przy pierwszym widoku używającym `useCart` ([useCart.ts:69-82](../../../../hooks/useCart.ts#L69-L82)).
- **E-maile:** trzymane w pamięci procesu ([email.ts](../../../../lib/email.ts)), bez wysyłki.

## Ograniczenia i dług

- Brak testów automatycznych.
- Brak limitu liczby żądań rejestracji i resetu hasła.
- Szczegóły zamówienia pobierają `statusHistory`, ale go nie pokazują.
- Błędy: [rejestr](../../bledy.md).
