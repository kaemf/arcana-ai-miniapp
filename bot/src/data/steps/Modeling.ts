import script from "../text";
import SupportLanguage from "../language";
import keyboards from "../keyboards";
import { CheckException } from "../../base/check";
import { Message } from "./types";
import GetGlobalAnswer from "../../base/GlobalAnswer";
import Link from "../link";
import getRandomInt from "../../base/getRandomInt";
import gpt from "../../base/gpt";
import idForm from "../../base/idForm";
import cards from "../cards";
import ModelingDescriptionPrompt from "../modelingDescrPrompt";
import { replyWithMediaVideo } from "../../base/media";
import dotenv from "dotenv";
dotenv.config();

const link = Link();

export default async function Modeling(onTextMessage: Message, db: any, mongo: any, referal: any) {
    onTextMessage('ModelingReasonRequest', async (ctx, user, set, data) => {
        if (CheckException.RegularButtons(keyboards.startModeling(SupportLanguage(ctx.from?.language_code)), data.text)){
          const message = ctx.reply(script[SupportLanguage(ctx.from?.language_code)].modeling.reason, {
            reply_markup : {
              one_time_keyboard: true,
              resize_keyboard: true,
              keyboard: keyboards.modelingReason(SupportLanguage(ctx.from?.language_code))
            }
          });
          await set('prev_message')(((await message).message_id).toString());
          await set('state')('ModelingRespondReason');
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
          reply_markup: {
            keyboard: keyboards.startModeling(SupportLanguage(ctx.from?.language_code)),
          }
        })
      })
    
      onTextMessage('ModelingRespondReason', async (ctx, user, set, data) => {
        if (CheckException.RegularButtons(keyboards.modelingReason(SupportLanguage(ctx.from?.language_code)), data.text)){
          ctx.telegram.deleteMessage(ctx?.chat?.id ?? -1, parseInt(user['prev_message']));
          await set('modelingReason')(data.text);
    
          const message = ctx.reply(script[SupportLanguage(ctx.from?.language_code)].modeling.requestToPrompt)
    
          await set('prev_message')(((await message).message_id).toString());
          await set('state')('ModelingRespondToPrompt')
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
          reply_markup: {
            keyboard: keyboards.modelingReason(SupportLanguage(ctx.from?.language_code)),
          }
        })
      })
    
      onTextMessage('ModelingRespondToPrompt', async (ctx, user, set, data) => {
        if (CheckException.TextException(data)){
          const card = getRandomInt(1, 78);
          await set('modelingPromptFirst')(data.text);
          await set('modelingCardsFirst')(card.toString());
          ctx.telegram.deleteMessage(ctx?.chat?.id ?? -1, parseInt(user['prev_message']));
          ctx.reply(script[SupportLanguage(ctx.from?.language_code)].modeling.showTheCard, {
            reply_markup: {
              one_time_keyboard: true,
              resize_keyboard: true,
              inline_keyboard: [
                [{ text: 'Посмотреть карту', web_app: { url: `${link}/modeling?userId=${ ctx?.chat?.id }&card=${card}&lang=${SupportLanguage(ctx.from?.language_code)}&stage=${1}&nextState=${'ModelingNextStageChooseRequest'}&idForm=${await idForm(mongo)}` } }]
              ]
            }
          });
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.textError);
      })
    
      onTextMessage('ModelingNextStageChooseRequest', async (ctx, user, set, data) => {
        if (CheckException.RegularButtons([...keyboards.next(SupportLanguage(ctx.from?.language_code)), ...keyboards.addArkaneStartMeditation(SupportLanguage(ctx.from?.language_code))], data.text)){
          const message = ctx.reply(script[SupportLanguage(ctx.from?.language_code)].modeling.requestRoot, {
            reply_markup: {
              one_time_keyboard: true,
              resize_keyboard: true,
              keyboard: keyboards.modelingRoot(SupportLanguage(ctx.from?.language_code))
            }
          });

          await set('prev_message')(((await message).message_id).toString());
    
          await set('state')('ModelingRootRespond');
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
          reply_markup: {
            keyboard: keyboards.next(SupportLanguage(ctx.from?.language_code)),
          }
        })
      })
    
      onTextMessage('ModelingRootRespond', async (ctx, user, set, data) => {
        if (CheckException.RegularButtons(keyboards.modelingRoot(SupportLanguage(ctx.from?.language_code)), data.text)){
          ctx.telegram.deleteMessage(ctx?.chat?.id ?? -1, parseInt(user['prev_message']));
          switch (GetGlobalAnswer(keyboards.modelingRoot(SupportLanguage(ctx.from?.language_code)), data.text)!){
            case "solo":
              const message = ctx.reply(script[SupportLanguage(ctx.from?.language_code)].modeling.solo.entire);
              await set('prev_message')(((await message).message_id).toString());
              await set('state')('ModelingSoloRespondPrompt');
              break;
            case "help":
              const _message = ctx.reply(script[SupportLanguage(ctx.from?.language_code)].modeling.help.entire);
              await set('prev_message')(((await _message).message_id).toString());
              await set('state')('ModelingHelpRespondPrompt');
              break;
            default:
              const __message = ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError);
              await set('prev_message')(((await __message).message_id).toString());
              break;
          }
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            keyboard: keyboards.modelingRoot(SupportLanguage(ctx.from?.language_code)),
          }
        })
      })
    
      onTextMessage('ModelingSoloRespondPrompt', async (ctx, user, set, data) => {
        if (CheckException.TextException(data)){
          await set('modelingPromptActual')(data.text);
          await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].modeling.solo.thanks);
          const card = getRandomInt(1, 78),
            description = await gpt(ModelingDescriptionPrompt(1, SupportLanguage(ctx?.from?.language_code), cards[card].name[SupportLanguage(ctx?.from?.language_code)], user['modelingReason'])!);
    
          await ctx.reply(description?.toString() ?? 'Click on button below', {
            reply_markup: {
              inline_keyboard: [
                [{ text: 'Посмотреть карту', web_app: { url: `${link}/modeling?userId=${ ctx?.chat?.id }&card=${card}&lang=${SupportLanguage(ctx.from?.language_code)}&stage=${2}&nextState=${'ModelingLastStage'}&idForm=${await idForm(mongo)}` } }]
              ]
            }
          })
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.textError);
      })
    
      onTextMessage('ModelingLastStage', async (ctx, user, set, data) => {
        if (CheckException.RegularButtons(keyboards.getCard(SupportLanguage(ctx.from?.language_code)), data.text)){
          const card = getRandomInt(1, 78),
            description = await gpt(ModelingDescriptionPrompt(2, SupportLanguage(ctx?.from?.language_code), cards[card].name[SupportLanguage(ctx?.from?.language_code)], '', user['modelingPromptFirst'])!);
    
          await ctx.reply(description?.toString() ?? 'Click on button below', {
            reply_markup: {
              inline_keyboard: [
                [{ text: 'Посмотреть карту', web_app: { url: `${link}/modeling?userId=${ ctx?.chat?.id }&card=${card}&lang=${SupportLanguage(ctx.from?.language_code)}&stage=${3}&idForm=${await idForm(mongo)}` } }]
              ]
            }
          })
    
          await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].modeling.solo.afterCard, {
            reply_markup: {
              one_time_keyboard: true,
              resize_keyboard: true,
              keyboard: keyboards.next(SupportLanguage(ctx.from?.language_code))
            }
          });
    
          await set('state')('ModelingEndOfRootRequest');
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            keyboard: keyboards.getCard(SupportLanguage(ctx.from?.language_code))
          }
        })
      })
    
      onTextMessage('ModelingEndOfRootRequest', async (ctx, user, set, data) => {
        if (CheckException.RegularButtons(keyboards.next(SupportLanguage(ctx.from?.language_code)), data.text)){
          ctx.reply('Выберите дальнейший шаг: перейти к медитации или открыть расширенное сопровождение.', {
            reply_markup: {
              one_time_keyboard: true,
              resize_keyboard: true,
              keyboard: keyboards.modelingSoloEndOfRoot(SupportLanguage(ctx.from?.language_code))
            }
          })
    
          await set('state')('ModelingEndOfRootRespond');
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            keyboard: keyboards.next(SupportLanguage(ctx.from?.language_code))
          }
        })
      })
    
      onTextMessage('ModelingEndOfRootRespond', async (ctx, user, set, data) => {
        if (CheckException.RegularButtons(keyboards.modelingSoloEndOfRoot(SupportLanguage(ctx.from?.language_code)), data.text)){
          switch (GetGlobalAnswer(keyboards.modelingSoloEndOfRoot(SupportLanguage(ctx.from?.language_code)), data.text)!){
            case "meditation":
              const _load_mess = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load);
              await replyWithMediaVideo(ctx, ["meditations", "meditation.MOV"], {
                reply_markup: {
                  keyboard: keyboards.categories(SupportLanguage(ctx.from?.language_code)),
                  one_time_keyboard: true
                }
              });
              ctx.telegram.deleteMessage(ctx?.chat?.id ?? -1, _load_mess.message_id);
              break;
    
            case "vip":
              ctx.reply('Индивидуальная программа сопровождения скоро станет доступна в этом разделе.');
              break;
    
            default:
              ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError,{
                reply_markup: {
                  one_time_keyboard: true,
                  resize_keyboard: true,
                  keyboard: keyboards.modelingSoloEndOfRoot(SupportLanguage(ctx.from?.language_code))
                }
              });
              break;
          }
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
          reply_markup: {
            one_time_keyboard: true,
            resize_keyboard: true,
            keyboard: keyboards.modelingSoloEndOfRoot(SupportLanguage(ctx.from?.language_code))
          }
        })
      })
    
      onTextMessage('ModelingHelpRespondPrompt', async (ctx, user, set, data) => {
        if (CheckException.TextException(data)){
          await set('modelingPromptActual')(data.text);
          ctx.reply(script[SupportLanguage(ctx.from?.language_code)].modeling.solo.thanks);
    
          setTimeout(async () => {
            ctx.reply(script[SupportLanguage(ctx.from?.language_code)].modeling.solo.watchTheCard, {
              reply_markup: {
                one_time_keyboard: true,
                resize_keyboard: true,
                inline_keyboard: [
                  [{ text: 'Посмотреть карту', web_app: { url: `${link}/modeling?userId=${ ctx?.chat?.id }&card=${getRandomInt(1, 78)}&lang=${SupportLanguage(ctx.from?.language_code)}&stage=${2}&nextState=${'ModelingEndOfRootRequest'}&idForm=${await idForm(mongo)}` } }]
                ]
              }
            });
          }, 1200);
    
          await set('state')('ModelingEndOfRootRequest');
        }
        else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.textError);
      })
}