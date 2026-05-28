# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Structure

Two separate applications that together form the ALG Transport & Logistics platform:

- `addison-fe/` — React 18 + Vite SPA (frontend)
- `adisson-lee-api-v-2/` — Laravel 12 REST API (backend)

## Commands

### Frontend (`addison-fe/`)

```bash
npm run dev        # Vite dev server with HMR
npm run build      # Production build
npm run lint       # ESLint (zero warnings enforced via --max-warnings 0)
npm run preview    # Preview production build
```

### Backend (`adisson-lee-api-v-2/`)

```bash
composer run dev   # Concurrent: Laravel server + queue + logs + Vite (uses concurrently)
composer run setup # Full setup: composer install + migrate + npm install
php artisan serve  # Laravel dev server only
php artisan test   # Run PHPUnit tests (clears config first)
php artisan migrate --force
```

Run a single PHPUnit test:
```bash
php artisan test --filter TestClassName
```

## Architecture

### Frontend

The app is a SPA with React Router. State is managed via nested Context API providers — there is no Redux or external state library. Each context in `src/contextApi/` maps to a backend concern:

- `AuthApiDataProvider` — user auth state
- `VisitorApiDataProvider` — visitor tracking stats fetched on mount
- `EmailApiDataProvider` — support form submissions
- `GlobalApiDataProvider` — UI-only state (mobile nav toggle)
- `PrivateHireApiDataProvider` — private hire quote requests

Axios is configured in `src/utils/` with interceptors and `axios-retry` for automatic retries. The API base URL and HTTP status codes are centralized in `src/constants/`.

Pages live in `src/pages/`, reusable UI in `src/components/`. The payment flow uses `react-paystack` (Paystack gateway). Maps use `@react-google-maps/api`. Email can also be sent directly from the browser via `@emailjs/browser`.

### Backend

A slim Laravel 12 API with three controllers:

- `VisitorController` — records IP + user agent (once/day), returns daily/monthly/yearly visitor counts
- `SupportController` — forwards support emails to `support@algtransportandlogistics.com` via `SupportEmail` Mailable
- `UserController` — user management (Sanctum token auth)

Routes are in `routes/api.php` under `/api/visitors/*` and `/api/send-support-email`. Database is SQLite in development/production; tests use in-memory SQLite (configured in `phpunit.xml`). The mail driver defaults to `log` in development — switch to SMTP via `.env` for production sending.

### Frontend → Backend Data Flow

1. On app mount, `VisitorApiDataProvider` POSTs visitor info to the API to log the visit.
2. Support form submissions go through `EmailApiDataProvider` → `POST /api/send-support-email`.
3. The production API is at `https://api.algtransportandlogistics.com`.

## Environment Variables

**Frontend** (`.env` in `addison-fe/`):
- `VITE_GOOGLE_MAP_API` — Google Maps API key

**Backend** (`.env` in `adisson-lee-api-v-2/`):
- Standard Laravel vars (`APP_KEY`, `APP_URL`, `DB_*`, `MAIL_*`)
- `MAIL_MAILER=log` in dev; set to `smtp` with credentials for live email
