// Arcana AI Mini App
// Developed by Yaroslav Volkivskyi
// Main Entry Point

import arch from "./base/architecture";
import keyboards from "./data/keyboards";
import script from "./data/text";
import Referal from "./base/referal";
import SupportLanguage from "./data/language";
import { sendDeferredMessage } from "./base/deferred";
import { DateNow } from "./base/financeCode";
import { config } from "./base/config";
import Start from "./data/steps/Start";
import CategoriesRoot from "./data/steps/CategoriesRoot";
import Travia from "./data/steps/Travia";
import ReferalHandler from "./data/steps/Referal";
import FeedBack from "./data/steps/Feedback";
import Guide from "./data/steps/Guide";
import Modeling from "./data/steps/Modeling";
import FinanceCode from "./data/steps/FinanceCode";
import PaymentStep from "./data/steps/Payment";
import Beginners from "./data/steps/Beginers";

async function main() {
  const [onTextMessage, mongo, bot, db] = await arch();
  const referal = await Referal(mongo, db);

  const deferredInterval = setInterval(() => {
    void sendDeferredMessage(bot.telegram, mongo);
  }, 5000);

  bot.action(/^financeCodeContinue:(\d+)$/, async (ctx) => {
    try {
      await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].financeCode.request, {
        reply_markup: { remove_keyboard: true },
      });
      await db.set(Number.parseInt(ctx.match[1], 10))("state")("FinanceCodeRespondDateBirthday");
    } catch (error) {
      console.error(error);
    }

    return ctx.answerCbQuery();
  });

  bot.action(/^priceKeyboardsFullCode:(\d+)$/, async (ctx) => {
    try {
      await ctx.reply(
        "Полный разбор финансового кода и серия практических рекомендаций доступны в этом разделе.",
        {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            keyboard: keyboards.back(SupportLanguage(ctx.from?.language_code)),
          },
        }
      );
      await db.set(Number.parseInt(ctx.match[1], 10))("state")("FinanceCodeBackRoot");
    } catch (error) {
      console.error(error);
    }

    return ctx.answerCbQuery();
  });

  bot.action(/^priceKeyboardPartner:(\d+)$/, async (ctx) => {
    try {
      await ctx.reply(`Введите вашу дату рождения в формате ДД.ММ.ГГГГ\n\nНапример: ${DateNow()}`);
      await db.set(Number.parseInt(ctx.match[1], 10))("state")(
        "PartnerCompatibilityRespondDateBirthday"
      );
    } catch (error) {
      console.error(error);
    }

    return ctx.answerCbQuery();
  });

  bot.action(/^priceKeyboardsMonthlyForecast:(\d+),(.+?)$/, async (ctx) => {
    try {
      switch (ctx.match[2]) {
        case "monthly":
          await ctx.reply("Выберите интересующий вас месяц", {
            reply_markup: {
              one_time_keyboard: true,
              resize_keyboard: true,
              keyboard: keyboards.monthKeyboard(SupportLanguage(ctx.from?.language_code)),
            },
          });
          await db.set(Number.parseInt(ctx.match[1], 10))("state")("MonthlyForecastMonthRespond");
          break;

        case "yearly":
          await ctx.reply(`Введите дату в формате ДД.ММ.ГГГГ\n\nНапример: ${DateNow()}`);
          await db.set(Number.parseInt(ctx.match[1], 10))("state")("MonthlyForecastMonthRespond");
          break;

        default:
          await ctx.reply(
            `Произошла ошибка обработки прогноза. Свяжитесь с поддержкой: @${config.devContactUsername}`
          );
          break;
      }
    } catch (error) {
      console.error(error);
    }

    return ctx.answerCbQuery();
  });

  bot.action(/^priceKeyboardsMonthlyPartnerForecast:(\d+)$/, async (ctx) => {
    try {
      await ctx.reply("Выберите интересующий вас месяц", {
        reply_markup: {
          one_time_keyboard: true,
          resize_keyboard: true,
          keyboard: keyboards.monthKeyboard(SupportLanguage(ctx.from?.language_code)),
        },
      });
      await db.set(Number.parseInt(ctx.match[1], 10))("state")(
        "MonthlyForecastPartnerMonthRespond"
      );
    } catch (error) {
      console.error(error);
    }

    return ctx.answerCbQuery();
  });

  await Start(bot, db, mongo, referal);
  await CategoriesRoot(onTextMessage, db, mongo, referal);
  await Beginners(onTextMessage, bot, db);
  await Travia(onTextMessage, db, mongo, referal);
  await ReferalHandler(onTextMessage, db, mongo, referal);
  await FeedBack(onTextMessage, db, mongo, referal);
  await Guide(onTextMessage, db, mongo, referal);
  await Modeling(onTextMessage, db, mongo, referal);
  await FinanceCode(onTextMessage, db, mongo, referal);
  await PaymentStep(onTextMessage, db, mongo, referal);

  await bot.launch();
  console.log(`${config.appName} is running.`);

  const shutdown = (signal: string) => {
    clearInterval(deferredInterval);
    bot.stop(signal);
  };
  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));
}

main().catch((error) => {
  console.error("Fatal startup error:", error);
  process.exit(1);
});
