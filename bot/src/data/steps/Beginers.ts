import script from "../text";
import SupportLanguage from "../language";
import keyboards from "../keyboards";
import { Context, Markup, Telegraf } from "telegraf";
import { Update } from "telegraf/typings/core/types/typegram";
import { nextBeginnerButton } from "../nextBeginnerButton";
import { Message } from "./types";
import { CheckException } from "../../base/check";
import { replyWithMediaVideo, resolveMedia } from "../../base/media";

export default async function Beginners(onTextMessage: Message, bot: Telegraf<Context<Update>>, db: any) {

  onTextMessage('BeginnersStep', async (ctx, user, set, data) => {
    if (CheckException.RegularButtons(keyboards.watchVideoForBeginners(SupportLanguage(ctx.from?.language_code)), data.text)) {
      const _load_mess_ = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load);

      const prev_video_message = await replyWithMediaVideo(
          ctx,
          ["beginners", "Видео 1.mp4"],
          {
              supports_streaming: true,
              width: 1920, height: 1080,
              thumbnail: { source: resolveMedia("beginners", "thumbnails", "1.jpg") },
              ...Markup.inlineKeyboard(nextBeginnerButton(SupportLanguage(ctx.from?.language_code)))
          }
      )
      await ctx.deleteMessage(_load_mess_.message_id);
      if (prev_video_message?.message_id) {
        await set('prev_video_message')(prev_video_message.message_id.toString());
      }
      await set('video_step_beginners')('1');
    }
  })

  bot.action('beginners', async (ctx) => {
    if (await db.get(ctx?.chat?.id)('state') === 'BeginnersStep'){
      const prev_video_message = await db.get(ctx?.chat?.id)('prev_video_message');
  
      prev_video_message && prev_video_message !== '' ? await ctx.deleteMessage(prev_video_message) : null;
      const step = await db.get(ctx?.chat?.id)('video_step_beginners') !== '' && await db.get(ctx?.chat?.id)('video_step_beginners') 
        ? parseInt(await db.get(ctx?.chat?.id)('video_step_beginners')) + 1 
        : 2;
  
      if (step > 4){
        await db.set(ctx?.chat?.id)('video_step_beginners')('');
        await db.set(ctx?.chat?.id)('prev_video_message')('');
        await ctx.reply("Тогда чего же вы ждете?", {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            keyboard: keyboards.categories(SupportLanguage(ctx.from?.language_code))
          }
        })
        await db.set(ctx?.chat?.id)('state')('CategoriesRoot');
      }
      else{
        const load_mess = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load);
        const new_video_message_to_write = await replyWithMediaVideo(
          ctx,
          ["beginners", `Видео ${step}.mp4`],
          {
            supports_streaming: true, width: 1920, height: 1080,
            thumbnail: { source: resolveMedia("beginners", "thumbnails", `${step}.jpg`) },
            caption: "Если вы посмотрели, нажмите на кнопку ниже для следующего этапа!",
            ...Markup.inlineKeyboard(nextBeginnerButton(SupportLanguage(ctx.from?.language_code)))
          }
        )
        await ctx.deleteMessage(load_mess.message_id);
        if (new_video_message_to_write?.message_id) {
          await db.set(ctx?.chat?.id)('prev_video_message')(new_video_message_to_write.message_id);
        }
        await db.set(ctx?.chat?.id)('video_step_beginners')(step);
      }
      return ctx.answerCbQuery()
    }
    else return ctx.answerCbQuery();
  })
}