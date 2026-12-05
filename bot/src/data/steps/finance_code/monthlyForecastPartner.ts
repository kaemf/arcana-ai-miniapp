import script from "../../text";
import SupportLanguage from "../../language";
import keyboards from "../../keyboards";
import { CheckException } from "../../../base/check";
import { Message } from "../types";
import Link from "../../link";
import dotenv from "dotenv";
import idForm from "../../../base/idForm";
dotenv.config();

const link = Link();

export default async function MonthlyForecastPartner(onTextMessage: Message, db: any, mongo: any, referal: any) {
  onTextMessage('MonthlyForecastPartnerMonthRespond', async(ctx, user, set, data) => {
    if (CheckException.RegularButtons(keyboards.monthKeyboard(SupportLanguage(ctx.from?.language_code)), data.text)){
      await set('partnerForecastMonth')(data.text);

      ctx.reply('Пожалуйста, нажмите на кнопку ниже', {
        reply_markup: {
          one_time_keyboard: true,
          resize_keyboard: true,
          inline_keyboard: [
            [{ text: 'Посмотреть карты', web_app: { url: `${link}/partner_month_forecast?userId=${ ctx?.chat?.id }&client_cards=${user['partnerCompatibiliyDateBirthday']}&lang=${SupportLanguage(ctx.from?.language_code)}&nextState=${'ModelingNextStageChooseRequest'}&idForm=${await idForm(mongo)}` } }]
          ]
        }
      })
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
      reply_markup: {
        one_time_keyboard: true,
        resize_keyboard: true,
        keyboard: keyboards.monthKeyboard(SupportLanguage(ctx.from?.language_code))
      }
    });
  })
}