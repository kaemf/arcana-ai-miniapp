import script from "../../text";
import SupportLanguage from "../../language";
import keyboards from "../../keyboards";
import { CheckException } from "../../../base/check";
import { Message } from "../types";
import GetGlobalAnswer from "../../../base/GlobalAnswer";
import Subscription from "../../../base/subscription";
import { PaymentHandler } from "../Payment";
import { DateNow } from "../../../base/financeCode";

export default async function CalculatePartner(onTextMessage: Message, db: any, mongo: any, referal: any) {
  const subs = await Subscription(db);
  onTextMessage('RootToCalculatePartner', async(ctx, user, set, data) => {
    if (CheckException.RegularButtons(keyboards.partnerRootKeyboard(SupportLanguage(ctx.from?.language_code)), data.text)){
      switch (GetGlobalAnswer(keyboards.partnerRootKeyboard(SupportLanguage(ctx.from?.language_code)), data.text)){
        case "calculate_compatibility":
          if (await subs.CheckSubscription(ctx?.chat?.id ?? -1)){
            ctx.reply(`Введите вашу дату рождения в формате ДД.ММ.ГГГГ\n\nНапример: ${DateNow()}`)
            await set('state')('PartnerCompatibilityRespondDateBirthday');
          }
          else PaymentHandler(ctx, ctx?.chat?.id ?? -1, user['email'], db);
          // ctx.reply("Оплата", {
          //   reply_markup: {
          //     one_time_keyboard: true,
          //     resize_keyboard: true,
          //     inline_keyboard: keyboards.priceKeyboardPartner(SupportLanguage(ctx.from?.language_code), ctx?.chat?.id ?? -1)
          //   }
          // })
          
          break;

        case "go_back":
          ctx.reply("Для получения более глубокой диагностики финансовой ситуации и шагов по ее улучшению нажмите на кнопку «Полный Анализ финансов»\n\n*или выберите другую кнопку для получения информации.", {
            reply_markup: {
              one_time_keyboard: true,
              resize_keyboard: true,
              keyboard: keyboards.endRootCodeButtons(SupportLanguage(ctx.from?.language_code))
            }
          })
          await set('state')('EndFinanceCodeRoot');
          break;

        default:
          ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
            reply_markup: {
              one_time_keyboard: true,
              resize_keyboard: true,
              keyboard: keyboards.partnerRootKeyboard(SupportLanguage(ctx.from?.language_code))
            }
          });
          break;
      }
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
      reply_markup: {
        one_time_keyboard: true,
        resize_keyboard: true,
        keyboard: keyboards.partnerRootKeyboard(SupportLanguage(ctx.from?.language_code))
      }
    });
  })
}