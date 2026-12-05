[English](README.md) | [Українська](README.uk.md) | **Русский**

# Arcana AI — Telegram-бот и 8 интерактивных Mini Apps

Full-stack платформа на **TypeScript**, **Telegraf**, **Express**, **OpenAI GPT-4o-mini**, **Redis** и **MongoDB**: Telegram-бот и 8 интерактивных Telegram Mini Apps для AI-раскладов Таро, расчёта финансового кода, анализа совместимости партнёров и пошаговых сессий самопрограммирования.

## Архитектура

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

## Ключевые возможности

- **8 интерактивных Telegram Mini Apps:** расклад на 3 карты (`/gadanie`) с 3D-анимацией и кэшем на 24 часа, интуитивный расклад Да/Нет (`/yesno`), пошаговое моделирование (`/modeling`), финансовый код по дате рождения (`/finance_code`), совместимость партнёров (`/partner_compatibility`), месячные прогнозы (`/forecast`, `/partner_month_forecast`) и полная галерея 78 карт (`/gallery`, WebP).
- **Диалоговая FSM в Redis:** модульные шаги в `bot/src/data/steps/` с хранением состояния пользователя в Redis-хешах.
- **Безопасность API:** серверная проверка `X-Telegram-Init-Data` через HMAC-SHA256 (`crypto.timingSafeEqual`) и окно свежести `auth_date` 24 ч; проверка владельца `userId` и allowlist ключей Redis в `/api/post`; rate limiting на запросы к OpenAI; проверка секрета на платёжных вебхуках.
- **Контроль расходов на AI:** коллекция `gptAnswers` в MongoDB с автоматическим **24-часовым TTL-индексом**, чтобы повторное открытие расклада не тарифицировалось в OpenAI повторно.
- **Локализация (5 языков):** `ru`, `en`, `uk`, `de`, `es`.
- **Монетизация и рефералка:** подписки через Redis + Lava.top, реферальные ссылки с защитой от саморефералов, отложенные 24-часовые напоминания.

## Стек

- **Backend:** Node.js 20, TypeScript 5 (`strict: true`), Telegraf 4, Express 4
- **Mini Apps:** HTML5 / CSS3 (3D-перевороты) / ES6 JS, Telegram WebApp SDK, WebP
- **AI и данные:** OpenAI SDK (`gpt-4o-mini`), Redis 7, MongoDB 7, Lava.top API
- **Инфраструктура:** Docker & Docker Compose

## Медиафайлы (`media/`)

Тяжёлые PDF-гайды, медитации и обучающие видео вынесены за пределы Git во внешнюю папку `media/` (монтируется через `MEDIA_DIR` или volume в `docker-compose.yml`, см. [media/README.md](media/README.md)). При отсутствии файла бот корректно отправляет fallback-сообщение вместо падения с `ENOENT`.

## Локальный запуск

```bash
cp bot/.env.example bot/.env
docker compose up --build -d
```

Или без Docker:

```bash
cd bot
npm install
npm run typecheck
npm run dev
```

## Лицензия

[MIT](LICENSE)
