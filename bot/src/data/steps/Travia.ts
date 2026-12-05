import script from "../text";
import SupportLanguage from "../language";
import keyboards from "../keyboards";
import { CheckException } from "../../base/check";
import { Message } from "./types";
import GetGlobalAnswer from "../../base/GlobalAnswer";
import Cards from "./travia/cards";
import YesNo from "./travia/yesNo";

export default async function Travia(onTextMessage: Message, db: any, mongo: any, referal: any) {
  onTextMessage('TrivialRootChoose', async (ctx, user, set, data) => {
    if (CheckException.RegularButtons(keyboards.underFunctionTrivia(SupportLanguage(ctx.from?.language_code)), data.text)) {
      switch (GetGlobalAnswer(keyboards.underFunctionTrivia(SupportLanguage(ctx.from?.language_code)), data.text)) {
        case "cards":
          ctx.reply(script[SupportLanguage(ctx.from?.language_code)].gadanie.writeYourQuestion);
          await set('state')('RespondPromptAndGetAnswer');
          break;

        case "yesNo":
          ctx.reply(script[SupportLanguage(ctx.from?.language_code)].gadanie.writeYourQuestion);
          await set('state')('RespondPromptAndGoToYesNo');
          break;

        default:
          ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
            reply_markup: {
              keyboard: keyboards.underFunctionTrivia(SupportLanguage(ctx.from?.language_code)),
            }
          })
          break;
      }
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.buttonError, {
      reply_markup: {
        keyboard: keyboards.underFunctionTrivia(SupportLanguage(ctx.from?.language_code)),
      }
    })
  })

  await Cards(onTextMessage, db, mongo, referal);
  await YesNo(onTextMessage, db, mongo, referal);
}