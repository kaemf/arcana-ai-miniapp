import dotenv from "dotenv";
import path from "path";

dotenv.config();

const parseBool = (value?: string): boolean => {
  if (!value) return false;
  return ["true", "1", "yes"].includes(value.trim().toLowerCase());
};

const parseOptionalInt = (value?: string): number | null => {
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

export const config = {
  appName: "Arcana AI Mini App",
  version: "1.0.0",

  botToken: process.env.BOT_TOKEN ?? process.env.TOKEN ?? "",
  botUsername: process.env.BOT_USERNAME ?? "your_bot_username",

  openaiApiKey: process.env.OPENAI_API_KEY ?? process.env.GPT ?? "",
  openaiModel: process.env.OPENAI_MODEL ?? "gpt-4o-mini",

  mongodbUri: process.env.MONGODB_URI ?? "mongodb://localhost:27017/?family=4",
  mongodbDbName: process.env.MONGODB_DB_NAME ?? "arcana_ai",

  redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",

  port: parseOptionalInt(process.env.PORT) ?? 3101,
  useHttps: parseBool(process.env.USE_HTTPS) || parseBool(process.env.LAN),
  sslKeyPath: process.env.SSL_KEY_PATH ?? "./certs/private.key",
  sslCertPath: process.env.SSL_CERT_PATH ?? "./certs/certificate.crt",

  webAppUrl:
    process.env.WEB_APP_URL ??
    (parseBool(process.env.LAN) ? "https://127.0.0.1:3101" : "https://your-domain.example.com"),
  allowedOrigin: process.env.ALLOWED_ORIGIN ?? process.env.WEB_APP_URL ?? "",

  lavaApiKey: process.env.LAVA_API_KEY ?? "",
  lavaApiUrl: process.env.LAVA_API_URL ?? "https://gate.lava.top",
  lavaOfferId: process.env.LAVA_OFFER_ID ?? "",
  lavaWebhookSecret: process.env.LAVA_WEBHOOK_SECRET ?? "",

  adminTelegramId: parseOptionalInt(process.env.ADMIN_TELEGRAM_ID),
  feedbackChatId: parseOptionalInt(process.env.FEEDBACK_CHAT_ID),
  supportTelegramUsername: process.env.SUPPORT_TELEGRAM_USERNAME ?? "your_support_handle",
  devContactUsername: process.env.DEV_CONTACT_USERNAME ?? "your_support_handle",
  financeIntroVideoUrl: process.env.FINANCE_INTRO_VIDEO_URL ?? "",

  deferredMessageDelayMs:
    parseOptionalInt(process.env.DEFERRED_MESSAGE_DELAY_MS) ?? 24 * 60 * 60 * 1000,

  mediaDir: process.env.MEDIA_DIR
    ? path.resolve(process.env.MEDIA_DIR)
    : path.resolve(process.cwd(), "../media"),
} as const;
