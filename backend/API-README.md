# SubHX Auth API

OAuth 2.0 authentication API with JWT access + refresh tokens.

## Base URL

```
http://localhost:5000
```

## Endpoints

### POST /api/auth/register

Register a new user.

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### POST /api/auth/login

Login and receive access token. Refresh token is set as HttpOnly cookie.

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "status": "SUCCESS",
  "data": {
    "user": { "id": "...", "name": "...", "email": "..." },
    "accessToken": "eyJ...",
    "refreshToken": "eyJ..."
  }
}
```

### GET /api/auth/me

Get authenticated user. Requires `Authorization: Bearer <accessToken>`.

### POST /api/auth/refresh

Refresh access token. Requires refresh token cookie.

### POST /api/auth/logout

Logout and revoke tokens. Send `Authorization: Bearer <accessToken>` and refresh cookie.

## Security

- Rate limit: 5 requests/min/IP on `/api/auth/*` via `@upstash/ratelimit`
- IP whitelist: Set `IP_WHITELIST` env var
- Swagger docs: `GET /api/docs`

## Environment

See `.env.example` for all required variables. Upstash credentials are available from the [Upstash Console](https://console.upstash.com/) under your database's REST API section.
