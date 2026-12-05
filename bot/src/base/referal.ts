import crypto from "crypto";
import { MongoClient } from "mongodb";
import BaseOperation from "./database";
import { config } from "./config";
import { RedisWrapper } from "./init";

export default async function Referal(mongo: MongoClient, redis: RedisWrapper) {
  const operation = await BaseOperation(mongo);

  class ReferalService {
    private readonly link = `https://t.me/${config.botUsername}?start=`;

    private async GenerateReferalCode(): Promise<string> {
      for (let attempt = 0; attempt < 10; attempt++) {
        const referralCode = crypto.randomBytes(6).toString("base64url").slice(0, 8);
        const existing = await operation.FindReferalByCode(referralCode);
        if (!existing) {
          return referralCode;
        }
      }
      return crypto.randomBytes(8).toString("hex");
    }

    private async CreateReferal(idUser: number): Promise<string> {
      const existing = await operation.GetActualReferal(idUser);
      if (existing) {
        await redis.set(idUser)("referal")(existing.code);
        return existing.code;
      }

      const code = await this.GenerateReferalCode();
      await redis.set(idUser)("referal")(code);
      await operation.CreateReferal({ parentID: idUser, code });
      return code;
    }

    private async CheckIfReferalUsedByUser(parentID: number, refID: number): Promise<boolean> {
      const actualReferal = await operation.GetActualReferal(parentID);
      return Boolean(actualReferal?.refIDs?.includes(refID));
    }

    private async UserAlreadyUsedReferal(refID: number): Promise<boolean> {
      return operation.HasUserUsedAnyReferal(refID);
    }

    private async UserNoUseReferalButAlreadyUseBot(refID: number): Promise<boolean> {
      const usedReferal = await this.UserAlreadyUsedReferal(refID);
      const registered = await redis.get(refID)("register");
      return !usedReferal && registered === "true";
    }

    private async YourSelfReferal(code: string, refID: number): Promise<boolean> {
      const ownCode = await redis.get(refID)("referal");
      return code === ownCode;
    }

    async ShowReferalData(idUser: number) {
      let referal = await operation.GetActualReferal(idUser);
      if (!referal) {
        await this.CreateReferal(idUser);
        referal = await operation.GetActualReferal(idUser);
      }

      const code = referal?.code ?? "";
      if (code) {
        await redis.set(idUser)("referal")(code);
      }

      return {
        RefIDsCount: referal?.refIDs?.length ?? 0,
        Referal: `${this.link}${code}`,
        Balance: referal?.balance ?? 0,
      };
    }

    async GetReferal(idUser: number): Promise<string> {
      const existingCode = await redis.get(idUser)("referal");
      const code = existingCode || (await this.CreateReferal(idUser));
      return `${this.link}${code}`;
    }

    async AddRefIDs(code: string, refID: number): Promise<boolean> {
      const actualReferal = await operation.FindReferalByCode(code);
      if (!actualReferal) return false;

      const parentID = actualReferal.parentID;
      if (parentID === refID) return false;

      if (
        !(await this.CheckIfReferalUsedByUser(parentID, refID)) &&
        !(await this.UserAlreadyUsedReferal(refID)) &&
        !(await this.UserNoUseReferalButAlreadyUseBot(refID)) &&
        !(await this.YourSelfReferal(code, refID))
      ) {
        await operation.AddRefID(parentID, refID);
        return true;
      }

      return false;
    }
  }

  return new ReferalService();
}
