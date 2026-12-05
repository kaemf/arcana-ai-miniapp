import crypto from "crypto";
import fs from "fs";
import path from "path";
import { Express, Request, Response } from "express";
import { MongoClient } from "mongodb";
import { Telegram } from "telegraf";
import BaseOperation from "./database";
import askChatGPT from "./gpt";
import { config } from "./config";
import { RedisWrapper } from "./init";
import {
  AuthenticatedRequest,
  createRateLimiter,
  requireTelegramAuth,
} from "./telegramAuth";

const ALLOWED_CLIENT_REDIS_KEYS = new Set([
  "state",
  "user_prompt",
  "cards",
  "modelingPromptFirst",
  "modelingPromptActual",
  "modelingReason",
]);

function verifyWebhookSecret(provided: string, expected: string): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export default function Requests(
  app: Express,
  wRedis: RedisWrapper,
  telegram: Telegram,
  mongo: MongoClient
) {
  const gptRateLimiter = createRateLimiter(20, 60 * 1000);
  const publicDir = fs.existsSync(path.join(__dirname, "public"))
    ? path.join(__dirname, "public")
    : path.resolve(process.cwd(), "src/base/public");

  // Healthcheck endpoint
  app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok", version: config.version });
  });

  // Mini App views
  app.get("/gadanie", (_req: Request, res: Response) => {
    res.sendFile(path.join(publicDir, "travia_cards.html"));
  });

  app.get("/yesno", (_req: Request, res: Response) => {
    res.sendFile(path.join(publicDir, "yesNo_cards.html"));
  });

  app.get("/gallery", (_req: Request, res: Response) => {
    res.sendFile(path.join(publicDir, "gallery_cards.html"));
  });

  app.get("/modeling", (_req: Request, res: Response) => {
    res.sendFile(path.join(publicDir, "modeling_cards.html"));
  });

  app.get("/finance_code", (_req: Request, res: Response) => {
    res.sendFile(path.join(publicDir, "finance_code_cards.html"));
  });

  app.get("/partner_compatibility", (_req: Request, res: Response) => {
    res.sendFile(path.join(publicDir, "partner_compatibility_cards.html"));
  });

  app.get("/partner_month_forecast", (_req: Request, res: Response) => {
    res.sendFile(path.join(publicDir, "partner_month_forecast_cards.html"));
  });

  app.get("/forecast", (_req: Request, res: Response) => {
    res.sendFile(path.join(publicDir, "forecast_cards.html"));
  });

  // Payment provider webhook (verified with shared secret header)
  app.post("/payment-hook/status", async (req: Request, res: Response) => {
    const providedSecret = req.header("X-Api-Key") ?? req.header("X-Webhook-Secret") ?? "";
    if (!verifyWebhookSecret(providedSecret, config.lavaWebhookSecret)) {
      res.status(401).json({ error: "Invalid webhook signature" });
      return;
    }

    if (config.adminTelegramId) {
      const summary = JSON.stringify(req.body ?? {}).slice(0, 500);
      await telegram
        .sendMessage(config.adminTelegramId, `Payment webhook received: ${summary}`)
        .catch((err) => console.error("Failed to notify admin about webhook:", err));
    }

    res.sendStatus(200);
  });

  // Authenticated Mini App API routes (require valid Telegram WebApp initData)
  app.get("/api/get", requireTelegramAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const authUserId = req.telegramUser!.id;
      const requestedId = Number.parseInt(String(req.query.userId ?? authUserId), 10);

      if (Number.isNaN(requestedId) || requestedId !== authUserId) {
        res.status(403).json({ error: "Forbidden: cannot access another user's state" });
        return;
      }

      const value = await wRedis.getAll(authUserId)();
      res.json({ value });
    } catch (err) {
      console.error("GET /api/get error:", err);
      res.status(500).json({ error: "Failed to retrieve user state" });
    }
  });

  app.post("/api/post", requireTelegramAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const authUserId = req.telegramUser!.id;
      const { userId, key, value } = req.body ?? {};
      const parsedId = Number.parseInt(String(userId ?? authUserId), 10);

      if (Number.isNaN(parsedId) || parsedId !== authUserId) {
        res.status(403).json({ error: "Forbidden: cannot modify another user's state" });
        return;
      }

      if (typeof key !== "string" || !ALLOWED_CLIENT_REDIS_KEYS.has(key)) {
        res.status(400).json({ error: "Invalid or restricted state key" });
        return;
      }

      await wRedis.set(authUserId)(key)(String(value ?? ""));
      res.status(200).json({ userId: authUserId, key, value: String(value ?? "") });
    } catch (err) {
      console.error("POST /api/post error:", err);
      res.status(500).json({ error: "Failed to update user state" });
    }
  });

  app.post(
    "/api/getPrediction",
    requireTelegramAuth,
    gptRateLimiter,
    async (req: AuthenticatedRequest, res: Response) => {
      try {
        const { prompt } = req.body ?? {};
        if (typeof prompt !== "string" || prompt.trim().length === 0 || prompt.length > 4000) {
          res.status(400).json({ error: "Invalid prompt" });
          return;
        }

        const prediction = await askChatGPT(prompt);
        res.status(200).json({ prediction });
      } catch (err) {
        console.error("POST /api/getPrediction error:", err);
        res.status(500).json({ error: "Failed to generate prediction" });
      }
    }
  );

  app.post(
    "/system/sendLocalMessage",
    requireTelegramAuth,
    async (req: AuthenticatedRequest, res: Response) => {
      try {
        const authUserId = req.telegramUser!.id;
        const { userID, message, state, keyboard } = req.body ?? {};
        const targetId = Number.parseInt(String(userID ?? authUserId), 10);

        if (Number.isNaN(targetId) || targetId !== authUserId) {
          res.status(403).json({ error: "Forbidden: cannot send messages to another user" });
          return;
        }

        if (typeof message !== "string" || !message.trim()) {
          res.status(400).json({ error: "Message text is required" });
          return;
        }

        await telegram.sendMessage(authUserId, message, {
          reply_markup: {
            resize_keyboard: true,
            keyboard: Array.isArray(keyboard) ? keyboard : [],
          },
        });

        if (typeof state === "string" && state.length > 0) {
          await wRedis.set(authUserId)("state")(state);
        }

        res.status(200).json({ userID: authUserId, message, state, keyboard });
      } catch (error) {
        console.error("POST /system/sendLocalMessage error:", error);
        res.status(500).json({ error: "Failed to send message" });
      }
    }
  );

  app.post("/answers/get", requireTelegramAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.body ?? {};
      if (typeof id !== "string" || !id.trim()) {
        res.status(400).json({ error: "Answer id is required" });
        return;
      }

      const operation = await BaseOperation(mongo);
      const value = await operation.AnswerAlreadyExists(id);
      res.status(200).json({ value });
    } catch (err) {
      console.error("POST /answers/get error:", err);
      res.status(500).json({ error: "Failed to fetch cached answer" });
    }
  });

  app.post("/answers/post", requireTelegramAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id, gpt } = req.body ?? {};
      if (typeof id !== "string" || typeof gpt !== "string" || !id.trim() || !gpt.trim()) {
        res.status(400).json({ error: "Both id and gpt content are required" });
        return;
      }

      const operation = await BaseOperation(mongo);
      const inserted = await operation.WriteNewGPTAnswer({ id, gpt });
      res.status(200).json({ value: inserted.insertedId });
    } catch (err) {
      console.error("POST /answers/post error:", err);
      res.status(500).json({ error: "Failed to store answer" });
    }
  });
}
