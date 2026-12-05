import script from "../text";
import SupportLanguage from "../language";
import keyboards from "../keyboards";
import { CheckException } from "../../base/check";
import { Message } from "./types";

export default async function ReferalHandler(onTextMessage: Message, db: any, mongo: any, referal: any) {
    onTextMessage('ReferalWithdrawMoney', async (ctx, user, set, data) => {
        if (CheckException.RegularButtons(keyboards.giveAMoney(SupportLanguage(ctx.from?.language_code)), data.text)) {
          const balance = (await referal.ShowReferalData(ctx?.chat?.id ?? -1)).Balance;
    
          if (balance >= 100){
            ctx.reply(script[SupportLanguage(ctx.from?.language_code)].referal.withdrawMoney.success)
          }
          else ctx.reply(script[SupportLanguage(ctx.from?.language_code)].referal.withdrawMoney.failed);
        }
    })
}