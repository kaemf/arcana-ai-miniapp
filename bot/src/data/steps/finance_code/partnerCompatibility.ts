import script from "../../text";
import SupportLanguage from "../../language";
import keyboards from "../../keyboards";
import { CheckException } from "../../../base/check";
import { Message } from "../types";
import GetGlobalAnswer from "../../../base/GlobalAnswer";
import FinanceCodeCards, { DateNow } from "../../../base/financeCode";
import Link from "../../link";
import dotenv from "dotenv";
import idForm from "../../../base/idForm";
import Subscription from "../../../base/subscription";
import { PaymentHandler } from "../Payment";
dotenv.config();

const link = Link();

export default async function PartnerCompatibility(onTextMessage: Message, db: any, mongo: any, referal: any) {
    const subs = await Subscription(db);

    onTextMessage('PartnerCompatibilityRespondDateBirthday', async(ctx, user, set, data) => {
        if (CheckException.TextException(data)){
          const respond = FinanceCodeCards(data.text);
    
          if (respond){
            await set('partnerCompatibiliyDateBirthday')(respond);
    
            ctx.reply("У вас есть партнер?", {
              reply_markup: {
                one_time_keyboard: true,
                resize_keyboard: true,
                keyboard: keyboards.yesOrNo(SupportLanguage(ctx.from?.language_code))
              }
            })
    
            await set('state')('PartnerCompatibilityRespondYesOrNo');
          }
          else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.dateError)
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.dateError);
    })
    
    onTextMessage('PartnerCompatibilityRespondYesOrNo', async(ctx, user, set, data) => {
        switch (GetGlobalAnswer(keyboards.yesOrNo(SupportLanguage(ctx.from?.language_code)), data.text)){
            case 'yes':
                await set('partnerCompatibilityHavePartner')('true');

                ctx.reply(`Введите его дату рождения в формате ДД.ММ.ГГГГ\n\nНапример: ${DateNow()}`, {reply_markup: {remove_keyboard: true}});
                
                await set('state')('PartnerCompatibilityRespondDateBirthdayPartner');
                break;

            case 'no':
                ctx.reply('Чтобы посмотреть карты, нажмите на кнопку ниже', {
                    reply_markup: {
                        one_time_keyboard: true,
                        resize_keyboard: true,
                        inline_keyboard: [
                            [{ text: 'Посмотреть карты', web_app: { url: `${link}/partner_compatibility?userId=${ ctx?.chat?.id }&client_cards=${user['partnerCompatibiliyDateBirthday']}&lang=${SupportLanguage(ctx.from?.language_code)}&nextState=${'ModelingNextStageChooseRequest'}&idForm=${await idForm(mongo)}` } }]
                        ]
                    }
                })
                break;

            default: ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
                    reply_markup: {
                        one_time_keyboard: true,
                        resize_keyboard: true,
                        keyboard: keyboards.yesOrNo(SupportLanguage(ctx.from?.language_code))
                    }
                });
                break;
        }
    })
    
    onTextMessage('PartnerCompatibilityRespondDateBirthdayPartner', async(ctx, user, set, data) => {
        if (CheckException.TextException(data)){
            const respond = FinanceCodeCards(data.text);

            if (respond){
                ctx.reply('Чтобы посмотреть карты, нажмите на кнопку ниже', {
                    reply_markup: {
                        one_time_keyboard: true,
                        resize_keyboard: true,
                        inline_keyboard: [
                            [{ text: 'Посмотреть карты', web_app: { url: `${link}/partner_compatibility?userId=${ ctx?.chat?.id }&client_cards=${user['partnerCompatibiliyDateBirthday']}&lang=${SupportLanguage(ctx.from?.language_code)}&partner_cards=${respond}&nextState=${'ModelingNextStageChooseRequest'}&idForm=${await idForm(mongo)}` } }]
                        ]
                    }
                })
            }
            else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.dateError)
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.dateError);
    })
    
    onTextMessage('PartnerCompatibilityEndRoot', async(ctx, user, set, data) => {
        switch (GetGlobalAnswer(keyboards.endRootPartnerCompatibility(SupportLanguage(ctx.from?.language_code)), data.text)){
            case 'buy_product':
                ctx.reply('Спасибо за интерес! Расширенные продукты скоро появятся в этом разделе.');
                break;

            case 'partner_forecast_month':
                if (await subs.CheckSubscription(ctx?.chat?.id ?? -1)){
                    ctx.reply("Выберите интересующий вас месяц", {
                        reply_markup: {
                          one_time_keyboard: true,
                          resize_keyboard: true,
                          keyboard: keyboards.monthKeyboard(SupportLanguage(ctx.from?.language_code))
                        }
                    })
                    await set('state')('MonthlyForecastPartnerMonthRespond');
                }
                else PaymentHandler(ctx, ctx?.chat?.id ?? -1, user['email'], db);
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
                        keyboard: keyboards.endRootPartnerCompatibility(SupportLanguage(ctx.from?.language_code))
                    }
                });
        }
    })
}