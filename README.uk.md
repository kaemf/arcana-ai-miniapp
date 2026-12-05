[English](README.md) | **Українська** | [Русский](README.ru.md)

# Arcana AI — Telegram-бот та 8 інтерактивних Mini Apps

Full-stack платформа на **TypeScript**, **Telegraf**, **Express**, **OpenAI GPT-4o-mini**, **Redis** та **MongoDB**: Telegram-бот і 8 інтерактивних Telegram Mini Apps для AI-розкладів Таро, розрахунку фінансового коду, аналізу сумісності партнерів та керованих сесій самопрограмування.

## Архітектура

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

## Ключові можливості

- **8 інтерактивних Telegram Mini Apps:** розклад на 3 карти (`/gadanie`) з 3D-анімацією та кешем на 24 години, інтуїтивний розклад Так/Ні (`/yesno`), багатоетапне моделювання (`/modeling`), фінансовий код за датою народження (`/finance_code`), сумісність партнерів (`/partner_compatibility`), місячні прогнози (`/forecast`, `/partner_month_forecast`) та повна галерея з 78 карт (`/gallery`, WebP).
- **Діалогова FSM у Redis:** модульні кроки під `bot/src/data/steps/` зі збереженням стану користувача в Redis-хешах.
- **Безпека API:** серверна перевірка `X-Telegram-Init-Data` через HMAC-SHA256 (`crypto.timingSafeEqual`) і вікно свіжості `auth_date` 24 год; перевірка належності `userId` та allowlist ключів Redis у `/api/post`; rate limiting на запити до OpenAI; перевірка секрету на платіжних вебхуках.
- **Контроль витрат на AI:** колекція `gptAnswers` у MongoDB з автоматичним **24-годинним TTL-індексом**, щоб повторне відкриття розкладу не викликало OpenAI вдруге.
- **Локалізація (5 мов):** `uk`, `en`, `ru`, `de`, `es`.
- **Монетизація та рефералка:** підписки через Redis + Lava.top, реферальні посилання з захистом від саморефералів, відкладені нагадування через 24 години.

## Стек

- **Backend:** Node.js 20, TypeScript 5 (`strict: true`), Telegraf 4, Express 4
- **Mini Apps:** HTML5 / CSS3 (3D-перевороти) / ES6 JS, Telegram WebApp SDK, WebP
- **AI та дані:** OpenAI SDK (`gpt-4o-mini`), Redis 7, MongoDB 7, Lava.top API
- **Інфраструктура:** Docker & Docker Compose

## Медіафайли (`media/`)

Важкі PDF-гайди, медитації та навчальні відео винесені за межі Git у зовнішню папку `media/` (монтується через `MEDIA_DIR` або volume у `docker-compose.yml`, див. [media/README.md](media/README.md)). За відсутності файлу бот коректно віддає fallback-повідомлення без падіння.

## Локальний запуск

```bash
cp bot/.env.example bot/.env
docker compose up --build -d
```

Або без Docker:

```bash
cd bot
npm install
npm run typecheck
npm run dev
```

## Ліцензія

[MIT](LICENSE)
