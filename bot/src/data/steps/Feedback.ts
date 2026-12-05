import script from "../text";
import SupportLanguage from "../language";
import keyboards from "../keyboards";
import { CheckException } from "../../base/check";
import { config } from "../../base/config";
import { Message } from "./types";

export default async function FeedBack(onTextMessage: Message, _db: any, _mongo: any, _referal: any) {
  onTextMessage("FeedbackSend", async (ctx, user, set, data) => {
    if (CheckException.TextException(data)) {
      if (config.feedbackChatId) {
        await ctx.telegram
          .sendMessage(config.feedbackChatId, `TG: @${user["username"]}\n\nFeedback: ${data.text}`)
          .catch((err) => console.error("Failed to forward feedback:", err));
      }

      await ctx.reply("Спасибо, ваш отзыв принят! Выберите следующую функцию в меню:", {
        reply_markup: {
          one_time_keyboard: true,
          resize_keyboard: true,
          keyboard: keyboards.categories(SupportLanguage(ctx.from?.language_code)),
        },
      });

      await set("state")("CategoriesRoot");
    } else {
      await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.textError);
    }
  });
}
