import { Context, Telegraf } from "telegraf";
import { Update } from "telegraf/typings/core/types/typegram";
import { clearDeferredTimer } from "../../base/deferred";
import script from "../text";
import SupportLanguage from "../language";
import keyboards from "../keyboards";
import { replyWithMediaVideo } from "../../base/media";

export default async function Start(bot: Telegraf<Context<Update>>, db: any, mongo: any, referal: any) {
  bot.start(async (ctx) => {
    await clearDeferredTimer(ctx, mongo);
    console.log('\n\nBOT STARTED (Pressed /start button)');

    const username = ctx.chat.type === "private" ? ctx.chat.username ?? null : null;
    await db.set(ctx.chat.id)('username')(username ?? 'unknown');
    await db.set(ctx.chat.id)('id')(ctx.chat.id.toString());
  
    if (ctx.message.text.split(' ')[1]){
      if (ctx.message.text.split(' ')[1] === 'add_user_redirection_financecode'){
        await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].financeCode.start, {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            inline_keyboard: keyboards.inlineWatchVideoFinanceCode(SupportLanguage(ctx.from?.language_code), ctx.chat.id)
          }
        });

        // await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].financeCode.forContinue, {
        //   reply_markup: {
        //     one_time_keyboard: true,
        //     resize_keyboard: true,
        //     keyboard: keyboards.financeCodeCalculate(SupportLanguage(ctx.from?.language_code))
        //   }
        // })
        // await db.set(ctx.chat.id)('state')('FinanceCodeRequestDateBirthday')
      }
      else if (ctx.message.text.split(' ')[1] === 'instruction_redirect_meditation'){
        const _load_mess = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load);
        await replyWithMediaVideo(ctx, ["meditations", "meditation.MOV"], {
          reply_markup: {
            keyboard: keyboards.categories(SupportLanguage(ctx.from?.language_code)),
            one_time_keyboard: true
          }
        });
        ctx.telegram.deleteMessage(ctx?.chat?.id ?? -1, _load_mess.message_id);

        await db.set(ctx.chat.id)('state')('CategoriesRoot');
      }
      else{
        const newUserReferal = await referal.AddRefIDs(ctx.message.text.split(' ')[1], ctx.chat.id);
  
        ctx.reply(script[SupportLanguage(ctx.from?.language_code)].referal.useReferal(newUserReferal), {
          reply_markup: {
            keyboard: keyboards.categories(SupportLanguage(ctx.from?.language_code)),
          }
        });
      }
    }
    else{
      await replyWithMediaVideo(ctx, ["start_media", "hello.MP4"]);

      ctx.reply(script[SupportLanguage(ctx.from?.language_code)].start, {
        reply_markup: {
          keyboard: keyboards.categories(SupportLanguage(ctx.from?.language_code))
        }
      })
      await db.set(ctx.chat.id)('state')('CategoriesRoot');
    }

    await db.set(ctx.chat.id)('register')('true');
  });
}