import init from "./init";
import { Context } from "telegraf";
import { Update } from "telegraf/typings/core/types/typegram";
import { UserScriptState } from "../data/UserScriptState";
import Requests from "./requests";
import Operation from "./operation";
import { clearDeferredTimer } from "./deferred";

type ActionType<T> = (
  ctx: Context<Update>,
  user: Record<string, string>,
  set: (key: string) => (value: string) => Promise<number>,
  additionalData: T
) => void | Promise<void>;

const EMPTY_OPERATION: Operation = {
  phone_number: [""],
  text: "",
  photo: [""],
  file: [""],
  stickers: "",
  video: [""],
  location: [-1],
  polls: "",
  voice: "",
  audio: "",
  video_circle: "",
};

export default async function arch() {
  const [bot, db, mongo, app] = await init();

  Requests(app, db, bot.telegram, mongo);

  const onTextMessage = (startState: UserScriptState, action: ActionType<Operation>) =>
    bot.on("message", async (ctx, next) => {
      const id = ctx.chat.id;
      const user = await db.getAll(id)();
      const set = db.set(id);
      const message = ctx.message;

      if (user.state !== startState) {
        return next();
      }

      ctx.telegram.deleteMessage(id, ctx.message.message_id).catch(() => {});
      await clearDeferredTimer(ctx, mongo);

      if ("text" in message) {
        await action(ctx, user, set, { ...EMPTY_OPERATION, text: message.text });
      } else if ("contact" in message) {
        await action(ctx, user, set, {
          ...EMPTY_OPERATION,
          phone_number: [message.contact.phone_number, message.contact.first_name],
        });
      } else if ("photo" in message) {
        await action(ctx, user, set, {
          ...EMPTY_OPERATION,
          photo: [message.photo[0].file_id, message.caption ?? ""],
        });
      } else if ("document" in message) {
        await action(ctx, user, set, {
          ...EMPTY_OPERATION,
          file: [message.document.file_id, message.caption ?? ""],
        });
      } else if ("sticker" in message) {
        await action(ctx, user, set, { ...EMPTY_OPERATION, stickers: message.sticker.file_id });
      } else if ("video" in message) {
        await action(ctx, user, set, {
          ...EMPTY_OPERATION,
          video: [message.video.file_id, message.caption ?? ""],
        });
      } else if ("location" in message) {
        await action(ctx, user, set, {
          ...EMPTY_OPERATION,
          location: [message.location.latitude, message.location.longitude],
        });
      } else if ("poll" in message) {
        await action(ctx, user, set, { ...EMPTY_OPERATION, polls: message.poll.question });
      } else if ("voice" in message) {
        await action(ctx, user, set, { ...EMPTY_OPERATION, voice: message.voice.file_id });
      } else if ("audio" in message) {
        await action(ctx, user, set, { ...EMPTY_OPERATION, audio: message.audio.file_id });
      } else if ("video_note" in message) {
        await action(ctx, user, set, {
          ...EMPTY_OPERATION,
          video_circle: message.video_note.file_id,
        });
      }
    });

  return [onTextMessage, mongo, bot, db] as const;
}
