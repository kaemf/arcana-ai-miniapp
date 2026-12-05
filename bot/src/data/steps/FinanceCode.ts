import script from "../text";
import SupportLanguage from "../language";
import keyboards from "../keyboards";
import { CheckException } from "../../base/check";
import { Message } from "./types";
import Link from "../link";
import FinanceCodeCards from "../../base/financeCode";
import idForm from "../../base/idForm";
import dotenv from "dotenv";
import GetGlobalAnswer from "../../base/GlobalAnswer";
import CalculatePartner from "./finance_code/calculatePartner";
import MonthlyForecast from "./finance_code/monthlyForecast";
import PartnerCompatibility from "./finance_code/partnerCompatibility";
import MonthlyForecastPartner from "./finance_code/monthlyForecastPartner";
import Subscription from "../../base/subscription";
import { PaymentHandler } from "./Payment";
import { replyWithMediaVideo } from "../../base/media";
dotenv.config();

const link = Link();

export default async function FinanceCode(onTextMessage: Message, db: any, mongo: any, referal: any) {
    const subs = await Subscription(db);
    onTextMessage('FinanceCodeRespondDateBirthday', async (ctx, user, set, data) => {
      if (CheckException.TextException(data)){
        const respond = FinanceCodeCards(data.text);
  
        if (respond){
          await ctx.reply("Чтобы посмотреть ваш финансовый код, нажмите на кнопку ниже", {
            reply_markup: {
              inline_keyboard: [
                [{ text: 'Посмотреть финансовый код', web_app: { url: `${link}/finance_code?userId=${ ctx?.chat?.id }&cards=${respond}&lang=${SupportLanguage(ctx.from?.language_code)}&stage=${1}&nextState=${'MeditationEndRootFromFinanceCode'}&idForm=${await idForm(mongo)}` } }]
              ]
            }
          })
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.dateError, {reply_markup: {remove_keyboard: true}});
      }
      else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.dateError, {reply_markup: {remove_keyboard: true}});
    })

    onTextMessage('MeditationEndRootFromFinanceCode', async (ctx, user, set, data) => {
      if (CheckException.RegularButtons(keyboards.addArkaneStartMeditation(SupportLanguage(ctx.from?.language_code)), data.text)){
        const _load_mess = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load);
        await replyWithMediaVideo(ctx, ["meditations", "meditation.MOV"]);
        ctx.telegram.deleteMessage(ctx?.chat?.id ?? -1, _load_mess.message_id);
      }
      else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
          reply_markup: {
            keyboard: keyboards.addArkaneStartMeditation(SupportLanguage(ctx.from?.language_code)),
          }
      })
    })

    onTextMessage('EndFinanceCodeRoot', async(ctx, user, set, data) => {
      if (CheckException.RegularButtons(keyboards.endRootCodeButtons(SupportLanguage(ctx.from?.language_code)), data.text)){
        switch (GetGlobalAnswer(keyboards.endRootCodeButtons(SupportLanguage(ctx.from?.language_code)), data.text)){
          case "full":
            ctx.reply("Полная диагностика финансового кода и пошаговые рекомендации для роста дохода.", {
              reply_markup: {
                one_time_keyboard: true,
                resize_keyboard: true,
                keyboard: keyboards.wantAFullAnalysisFinanceCode(SupportLanguage(ctx.from?.language_code))
              }
            });
            await set('state')('FullCodeRoot');
            break;
  
          case "partner":
            ctx.reply("Расчет финансовой и личной совместимости партнеров по датам рождения.", {
              reply_markup: {
                one_time_keyboard: true,
                resize_keyboard: true,
                keyboard: keyboards.partnerRootKeyboard(SupportLanguage(ctx.from?.language_code))
              }
            });
            await set('state')('RootToCalculatePartner');
            break;
  
          case "monthly_forecast":
            await set('forecastType')('monthly');
            ctx.reply('Персональный финансовый прогноз на выбранный месяц по вашим арканам.', {
              reply_markup: {
                one_time_keyboard: true,
                resize_keyboard: true,
                keyboard: keyboards.next(SupportLanguage(ctx.from?.language_code))
              }
            })
            await set('state')('PaymentToMonthlyForecast');
            break;
  
          case "yearly_forecast":
            await set('forecastType')('yearly');
            ctx.reply('Персональный финансовый прогноз на выбранный год по вашим арканам.', {
              reply_markup: {
                one_time_keyboard: true,
                resize_keyboard: true,
                keyboard: keyboards.next(SupportLanguage(ctx.from?.language_code))
              }
            })
            await set('state')('PaymentToMonthlyForecast');
            break;
  
          default: ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
            reply_markup: {
              one_time_keyboard: true,
              resize_keyboard: true,
              keyboard: keyboards.endRootCodeButtons(SupportLanguage(ctx.from?.language_code))
            }
          });
        }
      }
      else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
        reply_markup: {
          one_time_keyboard: true,
          resize_keyboard: true,
          keyboard: keyboards.endRootCodeButtons(SupportLanguage(ctx.from?.language_code))
        }
      });
    })

    onTextMessage('FinanceCodeBackRoot', async(ctx, user, set, data) => {
      if (CheckException.RegularButtons(keyboards.back(SupportLanguage(ctx.from?.language_code)), data.text)){
        ctx.reply("Для получения более глубокой диагностики финансовой ситуации и шагов по ее улучшению нажмите на кнопку «Полный Анализ финансов»\n\n*или выберите другую кнопку для получения информации.", {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            keyboard: keyboards.endRootCodeButtons(SupportLanguage(ctx.from?.language_code))
          }
        })
        await set('state')('EndFinanceCodeRoot');
      }
      else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
        reply_markup: {
          one_time_keyboard: true,
          resize_keyboard: true,
          keyboard: keyboards.back(SupportLanguage(ctx.from?.language_code))
        }
      });
    })

    onTextMessage('FullCodeRoot', async(ctx, user, set, data) => {
      if (CheckException.RegularButtons(keyboards.wantAFullAnalysisFinanceCode(SupportLanguage(ctx.from?.language_code)), data.text)){
        if (await subs.CheckSubscription(ctx?.chat?.id ?? -1)){
          ctx.reply("Доступ к полному анализу финансового кода открыт. Выберите нужный раздел ниже.", {
            reply_markup: {
              one_time_keyboard: true,
              resize_keyboard: true,
              keyboard: keyboards.back(SupportLanguage(ctx.from?.language_code))
            }
          })
          await set('state')('FinanceCodeBackRoot');
        }
        else PaymentHandler(ctx, ctx?.chat?.id ?? -1, user['email'], db);
        // ctx.reply("Оплата", {
        //   reply_markup: {
        //     // inline_keyboard: keyboards.priceKeyboardsFullCode(SupportLanguage(ctx.from?.language_code), ctx?.chat?.id ?? -1)
        //     inline_keyboard: [
        //       [{ text: 'Оплатить', web_app: { url: payment } }]
        //     ]
        //   }
        // })
      }
      else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
        reply_markup: {
          one_time_keyboard: true,
          resize_keyboard: true,
          keyboard: keyboards.wantAFullAnalysisFinanceCode(SupportLanguage(ctx.from?.language_code))
        }
      });
    })

    await CalculatePartner(onTextMessage, db, mongo, referal);
    await MonthlyForecast(onTextMessage, db, mongo, referal);
    await PartnerCompatibility(onTextMessage, db, mongo, referal);
    await MonthlyForecastPartner(onTextMessage, db, mongo, referal);
}