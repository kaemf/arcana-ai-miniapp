import crypto from "crypto";
import { NextFunction, Request, Response } from "express";
import { config } from "./config";

export interface TelegramWebAppUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export interface AuthenticatedRequest extends Request {
  telegramUser?: TelegramWebAppUser;
}

const MAX_AUTH_AGE_SECONDS = 86400; // 24 hours

/**
 * Verifies Telegram WebApp initData according to official Telegram documentation:
 * https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
 */
export function verifyTelegramInitData(
  initData: string,
  botToken: string
): TelegramWebAppUser | null {
  if (!initData || !botToken) return null;

  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash) return null;

  const authDateRaw = params.get("auth_date");
  if (authDateRaw) {
    const authDate = Number.parseInt(authDateRaw, 10);
    const nowSeconds = Math.floor(Date.now() / 1000);
    if (Number.isNaN(authDate) || nowSeconds - authDate > MAX_AUTH_AGE_SECONDS) {
      return null;
    }
  }

  const dataCheckPairs: string[] = [];
  params.forEach((value, key) => {
    if (key !== "hash") {
      dataCheckPairs.push(`${key}=${value}`);
    }
  });
  dataCheckPairs.sort();
  const dataCheckString = dataCheckPairs.join("\n");

  const secretKey = crypto
    .createHmac("sha256", "WebAppData")
    .update(botToken)
    .digest();

  const computedHash = crypto
    .createHmac("sha256", secretKey)
    .update(dataCheckString)
    .digest("hex");

  const hashBuffer = Buffer.from(hash, "hex");
  const computedBuffer = Buffer.from(computedHash, "hex");
  if (
    hashBuffer.length !== computedBuffer.length ||
    !crypto.timingSafeEqual(hashBuffer, computedBuffer)
  ) {
    return null;
  }

  const userRaw = params.get("user");
  if (!userRaw) return null;

  try {
    const parsed = JSON.parse(userRaw) as TelegramWebAppUser;
    if (typeof parsed.id !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function requireTelegramAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const initData = req.header("X-Telegram-Init-Data") ?? "";
  const user = verifyTelegramInitData(initData, config.botToken);

  if (!user) {
    res.status(401).json({ error: "Unauthorized: invalid or expired Telegram initData" });
    return;
  }

  req.telegramUser = user;
  next();
}

export function createRateLimiter(maxRequests: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    const key = String(req.telegramUser?.id ?? req.ip ?? "anonymous");
    const now = Date.now();
    const record = hits.get(key);

    if (!record || now > record.resetAt) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (record.count >= maxRequests) {
      res.status(429).json({ error: "Too many requests. Please try again later." });
      return;
    }

    record.count += 1;
    next();
  };
}
