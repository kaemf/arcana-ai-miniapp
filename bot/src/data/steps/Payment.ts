import script from "../text";
import SupportLanguage from "../language";
import keyboards from "../keyboards";
import { CheckException } from "../../base/check";
import { Message } from "./types";
import Link from "../link";
import Payment from "../../base/payment";
import dotenv from "dotenv";
import { Context } from "telegraf/typings/context";
import { Update } from "telegraf/typings/core/types/typegram";
import Subscription from "../../base/subscription";
dotenv.config();

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default async function PaymentStep(onTextMessage: Message, db: any, mongo: any, referal: any) {
    onTextMessage('PaymentEntireIfEmalNotExists', async(ctx, user, set, data) => {
        if (CheckException.TextException(data) && emailRegex.test(data.text.toLowerCase())){
            const pay = await Payment(db),
                payment = await pay.CreatePayment(ctx?.chat?.id ?? -1, data.text.toLowerCase());
            await set('email')(data.text.toLowerCase());

            if (!payment) {
                await ctx.reply("Платежная система временно недоступна. Попробуйте позже.");
                return;
            }
            
            await ctx.reply("Оплата", {
                reply_markup: {
                    // inline_keyboard: keyboards.priceKeyboardsFullCode(SupportLanguage(ctx.from?.language_code), ctx?.chat?.id ?? -1)
                    inline_keyboard: [
                        [{ text: 'Оплатить', web_app: { url: payment } }]
                    ]
                }
            })

            await ctx.reply("После оплаты, пожалуйста, нажмите на кнопку проверки оплаты", {
                reply_markup: {
                    one_time_keyboard: true,
                    resize_keyboard: true,
                    keyboard: keyboards.checkPayment(SupportLanguage(ctx.from?.language_code))
                }
            })

            await set('state')('CheckPaymentAndRoot');
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.textError, {reply_markup: {remove_keyboard: true}});
    })

    onTextMessage('CheckPaymentAndRoot', async(ctx, user, set, data) => {
        if (CheckException.RegularButtons(keyboards.checkPayment(SupportLanguage(ctx.from?.language_code)), data.text)){
            const pay = await Payment(db),
                subs = await Subscription(db),
                status = await pay.CheckPayment(user['active_payment_id']);

            switch (status){
                case "in-progress":
                    ctx.reply("Вам нужно оплатить вашу покупку перед тем как продолжить, нажмите кнопку оплатить выше", {
                        reply_markup: {
                            one_time_keyboard: true,
                            resize_keyboard: true,
                            keyboard: keyboards.checkPayment(SupportLanguage(ctx.from?.language_code))
                        }
                    });
                    break;

                case "failed":
                    ctx.reply("Оплата не прошла либо случилась непредвиденная ошибка, обратитесь, пожалуйста, в поддержку или попробуйте позже", {
                        reply_markup: {
                            one_time_keyboard: true,
                            resize_keyboard: true,
                            keyboard: keyboards.checkPayment(SupportLanguage(ctx.from?.language_code))
                        }
                    })
                    break;

                case "success":
                    await subs.SetSubscription(ctx?.chat?.id ?? -1, new Date(Date.now() + 30 * 24 * 60 * 60 * 1000));
                    ctx.reply("Оплата прошла успешно, спасибо вам за покупку")
                    break;

                default:
                    throw new Error('Uncorrect payment status (check lava top docs)');
            }
        }
    })
}

export async function PaymentHandler(ctx: Context<Update>, id: number, email: string, redis: any){
    if (!email || email === ''){
        ctx.reply("Уважаемый пользователь, для оплаты необходимо ввести свой email", {reply_markup: {remove_keyboard: true}});
        await redis.set(id)('state')('PaymentEntireIfEmalNotExists');
    }
    else{
        const pay = await Payment(redis),
                payment = await pay.CreatePayment(ctx?.chat?.id ?? -1, (await redis.get(id)("email")) ?? email);

        if (!payment) {
            await ctx.reply("Платежная система временно недоступна. Попробуйте позже.");
            return;
        }
            
        await ctx.reply("Оплата", {
            reply_markup: {
                // inline_keyboard: keyboards.priceKeyboardsFullCode(SupportLanguage(ctx.from?.language_code), ctx?.chat?.id ?? -1)
                inline_keyboard: [
                    [{ text: 'Оплатить', web_app: { url: payment } }]
                ]
            }
        })

        await ctx.reply("После оплаты, пожалуйста, нажмите на кнопку проверки оплаты", {
            reply_markup: {
                one_time_keyboard: true,
                resize_keyboard: true,
                keyboard: keyboards.checkPayment(SupportLanguage(ctx.from?.language_code))
            }
        })

        await redis.set(id)('state')('CheckPaymentAndRoot');
    }
}