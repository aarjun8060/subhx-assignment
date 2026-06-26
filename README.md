# SubHX Auth System

Secure, scalable OAuth 2.0 authentication system with Next.js frontend and Node.js backend.

## Features

- **Register / Login / Logout / Get User** — Full auth lifecycle
- **OAuth 2.0** — JWT access tokens (15 min) + refresh tokens (7 days)
- **Passport JWT** — Token validation via `passport-jwt` strategy
- **Upstash Redis** — Rate limiting, refresh token storage, access token blacklist (HTTP/REST)
- **IP Whitelisting** — Configurable via environment variable
- **Security** — Helmet, CORS, centralized error handling, request logging
- **API Docs** — Swagger UI at `/api/docs`

## Tech Stack

| Layer | Stack |
|-------|-------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, Zustand, React Hook Form, Zod |
| Backend | Node.js, Express, MongoDB, Mongoose, Passport JWT, Upstash Redis, Winston |

## Prerequisites

- Node.js 18+
- MongoDB
- [Upstash Redis](https://console.upstash.com/) database (free tier available)

## Backend Setup

```bash
cd backend
npm install --legacy-peer-deps
cp .env.example .env
# Add Upstash credentials from https://console.upstash.com/ → Redis → REST API
npm run dev
```

Server runs at `http://localhost:5000`

### Backend Environment Variables

See [backend/.env.example](backend/.env.example)

## Frontend Setup

```bash
cd subhx
npm install --legacy-peer-deps
cp .env.example .env.local
npm run dev
```

App runs at `http://localhost:3000`

### Frontend Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, get access token + refresh cookie |
| GET | `/api/auth/me` | Get authenticated user (Bearer token) |
| POST | `/api/auth/logout` | Revoke tokens |
| POST | `/api/auth/refresh` | Refresh access token |
| GET | `/api/docs` | Swagger API documentation |
| GET | `/health` | Health check |

## Auth Flow

1. **Login** — Access token stored in memory (Zustand), refresh token in HttpOnly cookie
2. **Protected routes** — Middleware checks refresh cookie; API calls use Bearer access token
3. **Token refresh** — On 401, frontend auto-calls `/api/refresh` to get new access token
4. **Logout** — Blacklists access token in Upstash Redis, deletes refresh token, clears cookie

## Security

- Rate limiting: 5 requests/min/IP on auth routes via `@upstash/ratelimit`
- IP whitelist: Set `IP_WHITELIST=127.0.0.1,::1` to restrict access
- Access token blacklist on logout via Upstash Redis
- Passport JWT strategy with Redis blacklist check

## License

MIT
