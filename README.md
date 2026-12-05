**English** | [Українська](README.uk.md) | [Русский](README.ru.md)

# Arcana AI — Telegram Bot & Interactive Mini App

A full-stack **Telegram Bot + Interactive Telegram Mini Apps (WebApp)** platform for AI-assisted Tarot readings, numerology-based financial code calculations, partner compatibility analysis, and self-programming card sessions.

Built with **TypeScript**, **Telegraf**, **Express**, **OpenAI GPT-4o-mini**, **Redis**, and **MongoDB**, featuring 8 animated Telegram Mini Apps, 5-language localization, TTL-backed AI response caching, subscription billing, and a referral engine.

---

## Architecture Overview

```mermaid
flowchart LR
    TG["Telegram Client"] <-->|"Bot Updates & Callbacks"| BOT["Telegraf Bot Engine<br/>(FSM Router)"]
    TG <-->|"Telegram Mini Apps<br/>(8 Interactive Views)"| WEB["Express WebApp Server<br/>(initData HMAC Auth + Rate Limit)"]
    BOT <-->|"User FSM State &<br/>Subscriptions"| REDIS[("Redis")]
    WEB <-->|"Authenticated State Sync"| REDIS
    BOT <-->|"Referrals &<br/>Deferred Reminders"| MONGO[("MongoDB")]
    WEB <-->|"24h TTL Response Cache"| MONGO
    BOT & WEB -->|"Prompt Generation"| OPENAI["OpenAI API<br/>(gpt-4o-mini)"]
    BOT <-->|"Invoices & Webhooks"| PAY["Lava.top Payment API"]
```

---

## Key Features

- **8 Interactive Telegram Mini Apps (WebApps):**
  - **3-Card Tarot Spread (`/gadanie`)** — 3D card flip animations, streaming typewriter AI interpretation, and MongoDB 24h TTL caching.
  - **Intuitive Yes/No Reading (`/yesno`)** — 2-card psychological reflection flow analyzing user feelings via GPT.
  - **Self-Programming / Modeling (`/modeling`)** — Multi-stage guided card sessions with contextual follow-up prompts.
  - **Personal Financial Code (`/finance_code`)** — Numerological Major Arcana calculation from birth date with interactive breakdowns.
  - **Partner Compatibility (`/partner_compatibility`)** — Dual-person Arcana synthesis and relationship analysis.
  - **Monthly & Partner Forecasts (`/forecast`, `/partner_month_forecast`)** — Time-period Arcana forecasting.
  - **Full 78-Card Deck Gallery (`/gallery`)** — Filterable Major/Minor Arcana reference deck with optimized WebP assets.
- **State Machine (FSM) Bot Architecture:** Modular step handlers under `bot/src/data/steps/` backed by Redis hash storage.
- **Security Hardening:**
  - Server-side **Telegram WebApp `initData` HMAC-SHA256 verification** (`X-Telegram-Init-Data`) with `timingSafeEqual` and 24h `auth_date` freshness check.
  - Per-user ownership enforcement and allowlisted Redis keys on client-facing state endpoints.
  - Per-user in-memory rate limiting on OpenAI prediction endpoints.
  - Shared-secret webhook signature verification for payment callbacks.
- **AI Response Caching & Cost Control:** MongoDB `gptAnswers` collection with automatic **24-hour TTL index** so re-opening a reading never re-bills OpenAI.
- **Multilingual Support (5 Languages):** Russian (`ru`), English (`en`), German (`de`), Spanish (`es`/`sp`), and Ukrainian (`uk`).
- **Monetization & Growth:** Subscription verification via Redis, Lava.top invoice generation/status polling, referral link tracking with anti-self-referral guards, and deferred 24-hour engagement reminders.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Runtime & Language** | Node.js 20, TypeScript 5 (`strict: true`) |
| **Bot Framework** | Telegraf 4 |
| **WebApp Backend** | Express 4, Native `crypto` (HMAC-SHA256) |
| **WebApp Frontend** | Vanilla HTML5 / CSS3 (3D Flip Transforms) / ES6 JS, Telegram WebApp SDK, WebP Assets |
| **AI Integration** | OpenAI SDK (`gpt-4o-mini`) |
| **State & Persistence** | Redis 7 (FSM & subscriptions), MongoDB 7 (referrals, deferred queue, 24h TTL GPT cache) |
| **Payments** | Lava.top API (Axios) |
| **Containerization** | Docker & Docker Compose |

---

## Project Structure

```text
.
├── bot/
│   ├── src/
│   │   ├── main.ts                  # Application entry point & graceful shutdown
│   │   ├── base/
│   │   │   ├── config.ts            # Centralized environment configuration
│   │   │   ├── telegramAuth.ts      # Telegram initData HMAC verification & rate limiter
│   │   │   ├── init.ts              # Telegraf, Redis, MongoDB & Express bootstrap
│   │   │   ├── architecture.ts      # FSM message dispatcher middleware
│   │   │   ├── requests.ts          # Express routes (Mini Apps, secured API, webhooks)
│   │   │   ├── database.ts          # Typed MongoDB operations & 24h TTL index
│   │   │   ├── gpt.ts               # OpenAI client wrapper
│   │   │   ├── payment.ts           # Lava.top invoice & status integration
│   │   │   ├── subscription.ts      # Redis-backed subscription management
│   │   │   ├── referal.ts           # Referral code generation & tracking
│   │   │   ├── deferred.ts          # 24h deferred reminder scheduler
│   │   │   ├── financeCode.ts       # Birth-date Major Arcana calculator
│   │   │   └── public/              # 8 Telegram Mini Apps (HTML, CSS, JS, WebP cards)
│   │   └── data/
│   │       ├── steps/               # Modular FSM step handlers (Start, Travia, Modeling, FinanceCode, etc.)
│   │       ├── keyboards.ts         # Localized Reply & Inline keyboards
│   │       ├── text.ts              # 5-language bot copy dictionary
│   │       ├── cards.ts             # 78-card Tarot metadata & WebP paths
│   │       └── language.ts          # Locale normalization (ru/en/de/es/uk)
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── media/                           # External PDFs & videos (gitignored; see media/README.md)
├── docker-compose.yml               # MongoDB 7 + Redis 7 + Bot service
├── LICENSE
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 20+ (or Docker & Docker Compose)
- MongoDB 7+ and Redis 7+
- A Telegram Bot token from [@BotFather](https://t.me/BotFather)
- An OpenAI API key

### 1. Configure Environment Variables

```bash
cp bot/.env.example bot/.env
```

Edit `bot/.env` and fill in your credentials (`BOT_TOKEN`, `BOT_USERNAME`, `OPENAI_API_KEY`, `WEB_APP_URL`, `MEDIA_DIR`, and optional `LAVA_*` payment settings). Large binary media files (PDF guides, onboarding videos, meditations) are stored outside Git in `media/` — see [media/README.md](media/README.md).

### 2. Run with Docker Compose (Recommended)

```bash
docker compose up --build -d
```

The Mini App server will be available on `http://localhost:3101` (health check at `GET /health`). For production Telegram Mini Apps, expose it behind an HTTPS reverse proxy (e.g., Nginx or Caddy) and set `WEB_APP_URL` to your HTTPS domain.

### 3. Run Locally (Development)

```bash
cd bot
npm install
npm run typecheck
npm run dev
```

### Production Build

```bash
cd bot
npm run build
npm start
```

---

## API Security Notes

All Mini App API routes (`/api/get`, `/api/post`, `/api/getPrediction`, `/system/sendLocalMessage`, `/answers/get`, `/answers/post`) require a valid `X-Telegram-Init-Data` header signed by Telegram's WebApp SDK:

1. The server validates the HMAC-SHA256 signature against `BOT_TOKEN` using constant-time comparison (`crypto.timingSafeEqual`).
2. `auth_date` is verified to be within 24 hours.
3. User-scoped endpoints verify that the requested `userId` matches the authenticated Telegram user ID.
4. Client state writes via `/api/post` are restricted to a safe allowlist of keys so sensitive fields (e.g., `subs`, `active_payment_id`) cannot be tampered with from the client.

---

## License

MIT — see [LICENSE](./LICENSE).
