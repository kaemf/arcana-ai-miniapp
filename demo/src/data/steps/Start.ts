import fs from "fs";
import path from "path";
import { Context, Telegraf } from "telegraf";
import { Update } from "telegraf/typings/core/types/typegram";
import meditationFileName from "../meditationName";

const mediaDir = process.env.MEDIA_DIR
  ? path.resolve(process.env.MEDIA_DIR)
  : path.resolve(process.cwd(), "../media");

export default async function Start(bot: Telegraf<Context<Update>>, db: any) {
  bot.start(async (ctx) => {
    console.log('\n\nBOT STARTED (Pressed /start button)');

    const username = ctx.chat.type === "private" ? ctx.chat.username ?? null : null;
    await db.set(ctx.chat.id)('username')(username ?? 'unknown');
    await db.set(ctx.chat.id)('id')(ctx.chat.id.toString());

    if (ctx.message.text.split(' ')[1]) {
      const meditationNumber = ctx.message.text.split(' ')[1].split('_')[1];
      if (parseInt(meditationNumber) >= 0 && parseInt(meditationNumber) < Object.keys(meditationFileName).length) {
        const filePath = path.join(mediaDir, "demo_meditations", `${meditationNumber}.pdf`);
        if (!fs.existsSync(filePath)) {
          console.warn(`[media] Missing meditation asset: ${filePath}`);
          await ctx.reply("Медитация не загружена в этом окружении (см. media/README.md).");
        } else {
          const load_mess = await ctx.reply("Загружаем медитацию...");
          await ctx.replyWithDocument({
            source: filePath,
            filename: meditationFileName[meditationNumber],
          }, {
            caption: `${meditationFileName[meditationNumber].split('(')[0]}\nМедитация и техники`,
          });
          await ctx.deleteMessage(load_mess.message_id);
        }
      } else {
        ctx.reply("Не могу здесь найти медитацию, проверьте пожалуйста корректность ссылки.");
      }
    } else {
      ctx.reply("Этим ботом на данный момент можно воспользоваться только с помощью ссылки.");
    }

    await db.set(ctx.chat.id)('state')('AnyMessageHandler');
  });
}
