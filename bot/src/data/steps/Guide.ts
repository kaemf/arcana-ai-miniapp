import script from "../text";
import SupportLanguage, { GuideLanguageSupport } from "../language";
import keyboards from "../keyboards";
import { CheckException } from "../../base/check";
import { Message } from "./types";
import GetGlobalAnswer from "../../base/GlobalAnswer";
import Link from "../link";
import { config } from "../../base/config";
import { replyWithMediaDocument } from "../../base/media";

const link = Link();

export default async function Guide(onTextMessage: Message, db: any, mongo: any, referal: any) {
    onTextMessage('GuideRoot', async (ctx, user, set, data) => {
        if (CheckException.RegularButtons(keyboards.guide(SupportLanguage(ctx.from?.language_code)), data.text)){
          const load_mess = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load);
          
          switch (GetGlobalAnswer(keyboards.guide(SupportLanguage(ctx.from?.language_code)), data.text)!){
            case "gallery":
              ctx.reply(script[SupportLanguage(ctx.from?.language_code)].gallery.entire, {
                reply_markup: {
                  inline_keyboard: [
                    [{ text: 'Перейти в галерею', web_app: { url: `${link}/gallery?userId=${ ctx?.chat?.id }&lang=${SupportLanguage(ctx.from?.language_code)}&bot=${encodeURIComponent(config.botUsername)}` } }]
                  ],
                }
              })
              break;
    
            case "examples":
              ctx.reply('Примеры раскладов скоро появятся в этом разделе.', {
                reply_markup: {
                  one_time_keyboard: true,
                  resize_keyboard: true,
                  keyboard: keyboards.guide(SupportLanguage(ctx.from?.language_code))
                }
              })
              break;
    
            default:
              await replyWithMediaDocument(
                ctx,
                ["guide", GuideLanguageSupport(ctx.from?.language_code), `${GetGlobalAnswer(keyboards.guide(SupportLanguage(ctx.from?.language_code)), data.text)}.pdf`],
                script[SupportLanguage(ctx.from?.language_code)].pdf[GetGlobalAnswer(keyboards.guide(SupportLanguage(ctx.from?.language_code)), data.text)!]
              );
              break;
          }
    
          ctx.telegram.deleteMessage(ctx?.chat?.id ?? -1, load_mess.message_id);
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            keyboard: keyboards.guide(SupportLanguage(ctx.from?.language_code))
          }
        })
    })
}