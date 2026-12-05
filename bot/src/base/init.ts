// Arcana AI Mini App
// Initialization Module

import { Telegraf } from "telegraf";
import { createClient } from "redis";
import initWeb from "./init/initWeb";
import connectMongodb from "./init/mongoConnect";
import { config } from "./config";

export interface RedisWrapper {
  getAll: (id: number | string) => () => Promise<Record<string, string>>;
  getAllKeys: () => Promise<string[]>;
  get: (id: number | string) => (property: string) => Promise<string | undefined>;
  set: (id: number | string) => (property: string) => (newValue: string) => Promise<number>;
}

export default async function init() {
  console.log(`\n  ${config.appName} v${config.version}\n`);

  if (!config.botToken) {
    throw new Error("BOT_TOKEN (or TOKEN) environment variable is required.");
  }

  console.log("Connecting to Redis...");
  const redis = createClient({ url: config.redisUrl });
  redis.on("error", (err) => console.error("Redis Client Error:", err));
  await redis.connect();
  console.log("Redis connected.");

  console.log("Creating Telegraf bot instance...");
  const bot = new Telegraf(config.botToken);

  const mongo = await connectMongodb();
  const webApp = await initWeb(config.useHttps);

  bot.use(async (ctx, next) => {
    const originalReply = ctx.reply;

    ctx.reply = async (text: string, extra?: any) => {
      const finalExtra: Record<string, any> = { ...extra, parse_mode: "HTML" };
      if (!extra?.reply_markup) {
        finalExtra.reply_markup = { remove_keyboard: true };
      }
      return originalReply.call(ctx, text, finalExtra);
    };

    await next();
  });

  const wRedis: RedisWrapper = {
    getAll: (id) => async () => redis.hGetAll(`${id}`),
    getAllKeys: async () => redis.keys("*"),
    get: (id) => async (property: string) => redis.hGet(`${id}`, property),
    set: (id) => (property: string) => async (newValue: string) =>
      redis.hSet(`${id}`, property, String(newValue)),
  };

  return [bot, wRedis, mongo, webApp] as const;
}
