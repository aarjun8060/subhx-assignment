# SubHX Backend — OAuth 2.0 Auth API

Node.js + Express authentication API with Passport JWT, Upstash Redis, and MongoDB.

## Setup

```bash
npm install --legacy-peer-deps
cp .env.example .env
npm run dev
```

### Upstash Redis setup

1. Create a free database at [Upstash Console](https://console.upstash.com/)
2. Open your database → **REST API** tab
3. Copy `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` into `.env`

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable                   | Description                                     |
| -------------------------- | ----------------------------------------------- |
| `PORT`                     | Server port (default: 5000)                     |
| `MONGODB_URI`              | MongoDB connection string                       |
| `DB_NAME`                  | MongoDB database name                           |
| `UPSTASH_REDIS_REST_URL`   | Upstash Redis REST URL                          |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token                        |
| `ACCESS_TOKEN_SECRET`      | JWT access token secret                         |
| `ACCESS_TOKEN_EXPIRY`      | Access token expiry (e.g. `15m`)                |
| `REFRESH_TOKEN_SECRET`     | JWT refresh token secret                        |
| `REFRESH_TOKEN_EXPIRY`     | Refresh token expiry (e.g. `7d`)                |
| `CORS_ORIGIN`              | Allowed frontend origin                         |
| `IP_WHITELIST`             | Comma-separated allowed IPs (empty = allow all) |

## API Endpoints

- `POST /api/auth/register` — Register
- `POST /api/auth/login` — Login
- `GET /api/auth/me` — Get user (Bearer token)
- `POST /api/auth/logout` — Logout
- `POST /api/auth/refresh` — Refresh access token
- `GET /api/docs` — Swagger documentation
- `GET /health` — Health check

## Folder Structure

```
src/
├── config/          # Upstash Redis, Passport JWT, Swagger
├── controllers/     # Auth controller
├── db/              # MongoDB connection
├── middlewares/     # Auth, rate limit, IP whitelist, errors
├── models/          # User, UserTokens
├── routes/          # Auth routes
├── services/        # Auth business logic
└── utils/           # Logger, validation, response helpers
```

## Seed Users (optional)

```bash
npm run seed
```
