import script from "../../text";
import SupportLanguage, { GuideLanguageSupport } from "../../language";
import keyboards from "../../keyboards";
import { CheckException } from "../../../base/check";
import { Message } from "../types";
import GetGlobalAnswer from "../../../base/GlobalAnswer";
import GetCardCombination from "../../../base/CardCombination";
import idForm from "../../../base/idForm";
import link from "../../link";
import { startDeferredTimerDay } from "../../../base/deferred";
import getRandomInt from "../../../base/getRandomInt";
import cards from "../../cards";
import gpt from "../../../base/gpt";
import promptGPT from "../../yesNoPrompt";

export default async function YesNo(onTextMessage: Message, db: any, mongo: any, referal: any) {
  onTextMessage('RespondPromptAndGoToYesNo', async (ctx, user, set, data) => {
    if (CheckException.TextException(data)) {
      const card = getRandomInt(1, 78);
      await set('f_card_yesNo')(card.toString());
      await set('user_prompt')(data.text);

      const temp_mess = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load)

      await ctx.replyWithPhoto({
        source: `./src/base/public/source/card_${String(card).padStart(2, '0')}.webp`
      }, {
        caption: 'Что вы чувствуете, смотря на эту карту?',
        reply_markup: {remove_keyboard: true}
      })

      await ctx.deleteMessage(temp_mess.message_id);

      await set('state')('RespondFirstFeedbackAndRequestSecondYesNo')
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.textError)
  })

  onTextMessage('RespondFirstFeedbackAndRequestSecondYesNo', async (ctx, user, set, data) => {
    if (CheckException.TextException(data)) {
      await set('first_feedback_yesno')(data.text);

      const firstCard = Number.parseInt(user['f_card_yesNo'], 10);
      let card = getRandomInt(1, 78);
      while (card === firstCard) {
        card = getRandomInt(1, 78);
      }
      await set('s_card_yesNo')(card.toString());
      
      const temp_mess = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load);

      await ctx.replyWithPhoto({
        source: `./src/base/public/source/card_${String(card).padStart(2, '0')}.webp`
      }, {
        caption: 'А на эту?',
        reply_markup: {remove_keyboard: true}
      })

      await ctx.deleteMessage(temp_mess.message_id);

      await set('state')('RespondSecondFeedbackAndRespondGPTAnswerYesNo')
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.textError)
  })

  onTextMessage('RespondSecondFeedbackAndRespondGPTAnswerYesNo', async (ctx, user, set, data) => {
    if (CheckException.TextException(data)) {
      const _cards: string[] = [cards[user['f_card_yesNo']].name[SupportLanguage(ctx.from?.language_code)], cards[user['s_card_yesNo']].name[SupportLanguage(ctx.from?.language_code)]],
        feels: string[] = [user['first_feedback_yesno'], data.text];

      const temp_mess = await ctx.reply(script[SupportLanguage(ctx.from?.language_code)].system.load);
      const answer = await gpt(promptGPT(SupportLanguage(ctx.from?.language_code), user['user_prompt'], _cards, feels));

      await ctx.reply(answer?.toString() ?? `Приносим свои извинения, но произошла ошибка: ${answer}`, {
        reply_markup: {
          keyboard: keyboards.keyboardContinue(SupportLanguage(ctx.from?.language_code))
        }
      })

      await ctx.deleteMessage(temp_mess.message_id);
      await set('state')('FinalRootChoose');
    }
    else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].error.textError)
  })
}