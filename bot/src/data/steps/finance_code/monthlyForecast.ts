import script from "../../text";
import SupportLanguage from "../../language";
import keyboards from "../../keyboards";
import { CheckException } from "../../../base/check";
import { Message } from "../types";
import GetGlobalAnswer from "../../../base/GlobalAnswer";
import FinanceCodeCards, { DateNow, DateProcess } from "../../../base/financeCode";
import Link from "../../link";
import { config } from "../../../base/config";
import idForm from "../../../base/idForm";
import Subscription from "../../../base/subscription";
import { PaymentHandler } from "../Payment";

const link = Link();

export default async function MonthlyForecast(onTextMessage: Message, db: any, mongo: any, referal: any) {
  const subs = await Subscription(db);
  onTextMessage('PaymentToMonthlyForecast', async(ctx, user, set, data) => {
    if (CheckException.RegularButtons(keyboards.next(SupportLanguage(ctx.from?.language_code)), data.text)){
      if (await subs.CheckSubscription(ctx?.chat?.id ?? -1)){
        switch (user['forecastType']){
          case 'monthly':
            ctx.reply("Выберите интересующий вас месяц", {
              reply_markup: {
                one_time_keyboard: true,
                resize_keyboard: true,
                keyboard: keyboards.monthKeyboard(SupportLanguage(ctx.from?.language_code))
              }
            })
            await set('state')('MonthlyForecastMonthRespond');
            break;
  
          case 'yearly':
            ctx.reply(`Введите год в формате ДД.ММ.ГГГГ\n\n Например: ${DateNow()}`)
            await set('state')('MonthlyForecastMonthRespond');
            break;
  
          default:
            ctx.reply(`Произошла ошибка расчета прогноза. Свяжитесь с поддержкой: @${config.devContactUsername}`);
            break;
        }
      }
      else PaymentHandler(ctx, ctx?.chat?.id ?? -1, user['email'], db);
      // ctx.reply("Оплата", {
      //   reply_markup: {
      //     one_time_keyboard: true,
      //     resize_keyboard: true,
      //     inline_keyboard: keyboards.priceKeyboardsMonthlyForecast(SupportLanguage(ctx.from?.language_code), ctx?.chat?.id ?? -1, user['forecastType'])
      //   }
      // })
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
      reply_markup: {
        one_time_keyboard: true,
        resize_keyboard: true,
        keyboard: keyboards.next(SupportLanguage(ctx.from?.language_code))
      }
    });
  })

  onTextMessage('MonthlyForecastMonthRespond', async(ctx, user, set, data) => {
    switch (user['forecastType']){
      case "monthly":
        if (CheckException.RegularButtons(keyboards.monthKeyboard(SupportLanguage(ctx.from?.language_code)), data.text)){
          await set('MonthlyForecastMonth')(GetGlobalAnswer(keyboards.monthKeyboard(SupportLanguage(ctx.from?.language_code)), data.text)!);
    
          ctx.reply(`Теперь ваша дата рождения, введите его по примеру:\n\n${DateNow()}`, {reply_markup: {remove_keyboard: true}});
    
          await set('state')('MonthlyForecastBithdayRespond');
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            keyboard: keyboards.monthKeyboard(SupportLanguage(ctx.from?.language_code))
          }
        });
        break;

      case "yearly":
        if (CheckException.TextException(data)){
          const dateCheck = DateProcess(data.text);

          if (dateCheck.length === 3){
            await set('MonthlyForecastYear')(`${dateCheck[0]}.${dateCheck[1]}.${dateCheck[2]}`);

            ctx.reply(`Теперь ваша дата рождения, введите его по примеру:\n\n${DateNow()}`, {reply_markup: {remove_keyboard: true}});
    
            await set('state')('MonthlyForecastBithdayRespond');
          }
          else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.dateError);
        }
    }
  })

  onTextMessage('MonthlyForecastBithdayRespond', async(ctx, user, set, data) => {
    if (CheckException.TextException(data)){
      const dateCheck = DateProcess(data.text);
      const cardsCode = FinanceCodeCards(data.text);

      if (dateCheck.length === 3 && cardsCode){
        await set('MonthlyForecastBithday')(`${dateCheck[0]}.${dateCheck[1]}.${dateCheck[2]}`);

        ctx.reply('Чтобы посмотреть карты, нажмите на кнопку ниже', {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            inline_keyboard: [
              [{ text: 'Посмотреть карты', web_app: { url: `${link}/forecast?userId=${ ctx?.chat?.id }&cards=${cardsCode}&lang=${SupportLanguage(ctx.from?.language_code)}&nextState=${'ModelingNextStageChooseRequest'}&idForm=${await idForm(mongo)}` } }]
            ]
          }
        });
      }
      else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.dateError)
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError);
  })

  onTextMessage('EndRootForecast', async(ctx, user, set, data) => {
    switch (GetGlobalAnswer(keyboards.endRootForecast(SupportLanguage(ctx.from?.language_code)), data.text)){
      case 'buy_product':
        ctx.reply('Спасибо за интерес! Расширенные продукты скоро появятся в этом разделе.');
        break;

      case 'go_back':
        ctx.reply("Для получения более глубокой диагностики финансовой ситуации и шагов по ее улучшению нажмите на кнопку «Полный Анализ финансов»\n\n*или выберите другую кнопку для получения информации.", {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            keyboard: keyboards.endRootCodeButtons(SupportLanguage(ctx.from?.language_code))
          }
        })
        await set('state')('EndFinanceCodeRoot');
        break;

      default: ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
        reply_markup: {
          one_time_keyboard: true,
          resize_keyboard: true,
          keyboard: keyboards.endRootForecast(SupportLanguage(ctx.from?.language_code))
        }
      });
    }
  })
}