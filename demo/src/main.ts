// Arcana AI Mini App — Meditations Demo Bot
// Developed by Yaroslav Volkivskyi

// Version 1.0.0

// Main File

import arch from "./base/architecture";
import dotenv from "dotenv";
import Start from "./data/steps/Start";

dotenv.config();

async function main() {
  const [ onTextMessage, bot, db ] = await arch();

  await Start(bot, db);

  onTextMessage('AnyMessageHandler', async (ctx, user, set, data) => {
    ctx.reply("Пожалуйста, нажмите на медитацию выше!")
  })

  bot.launch();
}

main();