import fs from "fs";
import path from "path";
import { Context } from "telegraf";
import { config } from "./config";

export function resolveMedia(...segments: string[]): string {
  return path.join(config.mediaDir, ...segments);
}

export function mediaExists(filePath: string): boolean {
  return fs.existsSync(filePath);
}

export async function replyWithMediaVideo(
  ctx: Context,
  segments: string[],
  extra?: Record<string, any>
): Promise<any | null> {
  const filePath = resolveMedia(...segments);
  if (!mediaExists(filePath)) {
    console.warn(`[media] Missing video asset: ${filePath}`);
    return ctx.reply(
      "Media file is not configured in this environment. Mount production assets in MEDIA_DIR (see media/README.md).",
      extra?.reply_markup ? { reply_markup: extra.reply_markup } : undefined
    );
  }
  const safeExtra = extra ? { ...extra } : undefined;
  if (safeExtra?.thumbnail?.source && !mediaExists(safeExtra.thumbnail.source)) {
    delete safeExtra.thumbnail;
  }
  return ctx.replyWithVideo({ source: filePath }, safeExtra);
}

export async function replyWithMediaDocument(
  ctx: Context,
  segments: string[],
  filename: string,
  extra?: Record<string, any>
): Promise<any | null> {
  const filePath = resolveMedia(...segments);
  if (!mediaExists(filePath)) {
    console.warn(`[media] Missing document asset: ${filePath}`);
    return ctx.reply(
      "Document file is not configured in this environment. Mount production assets in MEDIA_DIR (see media/README.md).",
      extra?.reply_markup ? { reply_markup: extra.reply_markup } : undefined
    );
  }
  return ctx.replyWithDocument({ source: filePath, filename }, extra);
}
