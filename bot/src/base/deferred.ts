import { Context, Telegram } from "telegraf";
import { Update } from "telegraf/typings/core/types/typegram";
import BaseOperation from "./database";
import { MongoClient } from "mongodb";
import SupportLanguage from "../data/language";

const REMINDER_TEXT: Record<string, string> = {
  ru: "Прошло 24 часа — вы снова готовы к новому раскладу Таро! Нажмите /start, чтобы продолжить.",
  en: "24 hours have passed — you're ready for a new Tarot reading! Tap /start to continue.",
  de: "24 Stunden sind vergangen — du bist bereit für eine neue Tarot-Legung! Tippe auf /start, um fortzufahren.",
  es: "Han pasado 24 horas — ¡estás listo para una nueva lectura de Tarot! Pulsa /start para continuar.",
  uk: "Минуло 24 години — ви знову готові до нового розкладу Таро! Натисніть /start, щоб продовжити.",
};

export const startDeferredTimerDay = async (ctx: Context<Update>, mongo: MongoClient) => {
  const userId = ctx.chat?.id;
  if (!userId) return;

  const operation = await BaseOperation(mongo);
  const lang = SupportLanguage(ctx.from?.language_code);
  await operation.WriteNewDeferredMessage(userId, "day", lang);
};

export const clearDeferredTimer = async (ctx: Context<Update>, mongo: MongoClient) => {
  const userId = ctx.chat?.id;
  if (!userId) return;

  const operation = await BaseOperation(mongo);
  await operation.CancelDeferredMessage(userId);
};

export const sendDeferredMessage = async (telegram: Telegram, mongo: MongoClient) => {
  try {
    const operation = await BaseOperation(mongo);
    const deferredMessages = await operation.GetAllDeferredMessages();
    const now = new Date();

    for (const item of deferredMessages) {
      if (item.date < now) {
        if (item.type === "day") {
          const text = REMINDER_TEXT[item.lang ?? "en"] ?? REMINDER_TEXT.en;
          try {
            await telegram.sendMessage(item.id, text);
          } catch (sendErr) {
            console.warn(`Failed to send deferred reminder to ${item.id}:`, sendErr);
          } finally {
            await operation.CancelDeferredMessage(item.id);
          }
        }
      }
    }
  } catch (error) {
    console.error("Deferred message poller error:", error);
  }
};
