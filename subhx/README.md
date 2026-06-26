# SubHX Frontend — Auth UI

Next.js 15 authentication frontend for the SubHX OAuth 2.0 system.

## Setup

```bash
npm install --legacy-peer-deps
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Pages

| Route | Description |
|-------|-------------|
| `/auth` | Login page |
| `/auth/register` | Registration page |
| `/dashboard` | Protected user profile page |

## Auth Architecture

- **Access token** — Stored in memory (Zustand store), never in localStorage
- **Refresh token** — HttpOnly cookie set by Next.js API route proxy
- **Auto refresh** — Axios interceptor retries on 401 via `/api/refresh`
- **Route guards** — Next.js middleware protects `/dashboard/*`

## Project Structure

```
app/
├── api/           # BFF proxy routes (login, register, logout, refresh)
├── auth/          # Login & register pages
└── (panel)/       # Protected dashboard
components/auth/   # LoginForm, RegisterForm
lib/api.ts         # Axios client with auth interceptors
store/auth-store.ts # Zustand auth state
middleware.ts      # Route protection
```

## Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint
npm run format   # Prettier
```
