import script from "../text";
import SupportLanguage, { GuideLanguageSupport } from "../language";
import keyboards from "../keyboards";
import { CheckException } from "../../base/check";
import { Message } from "./types";
import { config } from "../../base/config";
import { replyWithMediaDocument, replyWithMediaVideo } from "../../base/media";

export default async function CategoriesRoot(onTextMessage: Message, db: any, mongo: any, referal: any) {
    onTextMessage('CategoriesRoot', async (ctx, user, set, data) => {
        if (CheckException.RegularButtons(keyboards.categories(SupportLanguage(ctx.from?.language_code)), data.text)) {
            switch ((Array.from(data.text))[0]) {
                case "🔮":
                    const load_mess = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load);
                    await replyWithMediaDocument(
                        ctx,
                        ["instruction", GuideLanguageSupport(ctx.from?.language_code), "How_to_ask_Tarot.pdf"],
                        script[SupportLanguage(ctx.from?.language_code)].pdf.instruction,
                        { caption: script[SupportLanguage(ctx.from?.language_code)].gadanie.entireMessage }
                    );

                    await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].gadanie.afterReadInstruction, {
                        reply_markup: {
                            one_time_keyboard: true,
                            keyboard: keyboards.underFunctionTrivia(SupportLanguage(ctx.from?.language_code)),
                        }
                    });
                    ctx.telegram.deleteMessage(ctx?.chat?.id ?? -1, load_mess.message_id);
                    await set('state')('TrivialRootChoose');
                    break;

                case "🆕":
                    await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].beginners.start, {
                        reply_markup: {
                            one_time_keyboard: true,
                            resize_keyboard: true,
                            keyboard: keyboards.watchVideoForBeginners(SupportLanguage(ctx.from?.language_code))
                        }
                    })

                    await set('state')('BeginnersStep');
                    break;

                case "🔑":
                    await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].financeCode.start, {
                        reply_markup: {
                            one_time_keyboard: true,
                            resize_keyboard: true,
                            inline_keyboard: keyboards.inlineWatchVideoFinanceCode(SupportLanguage(ctx.from?.language_code), ctx?.chat?.id ?? -1)
                        }
                    });

                    // await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].financeCode.forContinue, {
                    //   reply_markup: {
                    //     one_time_keyboard: true,
                    //     resize_keyboard: true,
                    //     keyboard: keyboards.financeCodeCalculate(SupportLanguage(ctx.from?.language_code))
                    //   }
                    // })
                    // await set('state')('FinanceCodeRequestDateBirthday')
                    break;

                case "🖥":
                    ctx.reply('Нажмите «Начать», чтобы перейти к интерактивному самопрограммированию с картами.', {
                        reply_markup: {
                            one_time_keyboard: true,
                            resize_keyboard: true,
                            keyboard: keyboards.startModeling(SupportLanguage(ctx.from?.language_code))
                        }
                    });

                    await set('state')('ModelingReasonRequest');
                    break;

                case "📖":
                    ctx.reply(script[SupportLanguage(ctx.from?.language_code)].guide.start, {
                        reply_markup: {
                            one_time_keyboard: true,
                            resize_keyboard: true,
                            keyboard: keyboards.guide(SupportLanguage(ctx.from?.language_code))
                        }
                    })

                    await set('state')('GuideRoot');
                    break;

                case "🧘":
                    const _load_mess = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load);
                    await replyWithMediaVideo(ctx, ["meditations", "meditation.MOV"]);
                    ctx.telegram.deleteMessage(ctx?.chat?.id ?? -1, _load_mess.message_id);
                    break;

                case "🏋":
                    ctx.reply('Раздел «Тренировки» скоро станет доступен в следующем обновлении.');
                    break;

                case "🎙":
                    ctx.reply('Раздел «Подкасты» скоро станет доступен в следующем обновлении.');
                    break;

                case "🤝":
                    const userReferal = await referal.ShowReferalData(ctx?.chat?.id ?? -1);
                    ctx.reply(`Your Referal Link: ${userReferal.Referal}\n\nCount of invited users: ${userReferal.RefIDsCount}\n\nBalance: ${userReferal.Balance}`, {
                        reply_markup: {
                            keyboard: keyboards.giveAMoney(SupportLanguage(ctx.from?.language_code)),
                            resize_keyboard: true
                        }
                    });
                    await set('state')('ReferalWithdrawMoney');
                    break;

                case "✍":
                    ctx.reply('Напишите отзыв о нашей работе!');
                    await set('state')('FeedbackSend');
                    break;

                case "❤":
                    ctx.reply('Нажмите на кнопку ниже чтобы связаться с нашей поддержкой', {
                        reply_markup: {
                            inline_keyboard: [
                                [
                                    {
                                        text: 'Написать поддержке',
                                        url: `https://t.me/${config.supportTelegramUsername}`
                                    }
                                ]
                            ]
                        }
                    })
                    break;

                default:
                    ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
                        reply_markup: {
                            keyboard: keyboards.categories(SupportLanguage(ctx.from?.language_code)),
                        }
                    })
                    break;
            }
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
                reply_markup: {
                    keyboard: keyboards.categories(SupportLanguage(ctx.from?.language_code)),
                }
            }
        )
    });
}