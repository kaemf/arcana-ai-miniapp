import script from "../../text";
import SupportLanguage, { GuideLanguageSupport } from "../../language";
import keyboards from "../../keyboards";
import { CheckException } from "../../../base/check";
import { Message } from "../types";
import GetGlobalAnswer from "../../../base/GlobalAnswer";
import GetCardCombination from "../../../base/CardCombination";
import idForm from "../../../base/idForm";
import Link from "../../link";
import { startDeferredTimerDay } from "../../../base/deferred";
import dotenv from "dotenv";
dotenv.config();

const link = Link();

export default async function Cards(onTextMessage: Message, db: any, mongo: any, referal: any) {
  onTextMessage('RespondPromptAndGetAnswer', async (ctx, user, set, data) => {
    if (CheckException.TextException(data)) {
      const cards = GetCardCombination(3);

      await set('cards')(cards.toGPT);
      await set('user_prompt')(data.text);

      ctx.reply(script[SupportLanguage(ctx.from?.language_code)].gadanie.entireWeb, {
        reply_markup: {
            inline_keyboard: [
                [{ text: 'Посмотреть карты', web_app: { url: `${link}/gadanie?userId=${ ctx?.chat?.id }&cards=${cards.toUrl}&lang=${SupportLanguage(ctx.from?.language_code)}&idForm=${await idForm(mongo)}` } }]
            ]
        }
      })
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
      reply_markup: {
        keyboard: keyboards.categories(SupportLanguage(ctx.from?.language_code)),
      }
    })
  })

  onTextMessage('FinalRootChoose', async (ctx, user, set, data) => {
    if (CheckException.RegularButtons(keyboards.keyboardContinue(SupportLanguage(ctx.from?.language_code)), data.text)) {
      switch (GetGlobalAnswer(keyboards.keyboardContinue(SupportLanguage(ctx.from?.language_code)), data.text)) {
        case "up":
          ctx.reply("Раздел углубления расклада скоро будет доступен.");
          break;

        case "change":
          ctx.reply('Нажмите «Начать», чтобы перейти к интерактивному самопрограммированию.', {
            reply_markup: {
              one_time_keyboard: true,
              resize_keyboard: true,
              keyboard: keyboards.startModeling(SupportLanguage(ctx.from?.language_code))
            }
          });

          await set('state')('ModelingReasonRequest');
          break;

        case "next":
          ctx.reply(script[SupportLanguage(ctx.from?.language_code)].gadanie.nextAskRequest(), {
            reply_markup: {
              keyboard: keyboards.endOfGadanieNoPremium(SupportLanguage(ctx.from?.language_code)),
            }
          });
          await set('state')('EndOfGadanie');
          break;

        default:
          ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
            reply_markup: {
              keyboard: keyboards.keyboardContinue(SupportLanguage(ctx.from?.language_code)),
            }
          })
          break;
      }
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
      reply_markup: {
        keyboard: keyboards.endOfGadanieNoPremium(SupportLanguage(ctx.from?.language_code))
      }
    })
  })

  onTextMessage('EndOfGadanie', async (ctx, user, set, data) => {
    if (CheckException.RegularButtons(keyboards.endOfGadanieNoPremium(SupportLanguage(ctx.from?.language_code)), data.text)) {
      switch (GetGlobalAnswer(keyboards.endOfGadanieNoPremium(SupportLanguage(ctx.from?.language_code)), data.text)) {
        case "details":
          ctx.reply("Откройте полный доступ к раскладам, финансовому коду и персональным прогнозам:", {
            reply_markup: {
              inline_keyboard: keyboards.priceKeyboards(SupportLanguage(ctx.from?.language_code)),
            }
          });
          break;

        case "later":
          ctx.reply("Хорошо! Мы напомним вам через 24 часа, когда вы будете готовы к новому раскладу.");
          await startDeferredTimerDay(ctx, mongo);
          break;

        default:
          ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
            reply_markup: {
              keyboard: keyboards.endOfGadanieNoPremium(SupportLanguage(ctx.from?.language_code)),
            }
          })
          break;
      }
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
      reply_markup: {
        keyboard: keyboards.endOfGadanieNoPremium(SupportLanguage(ctx.from?.language_code))
      }
    })
  })
}