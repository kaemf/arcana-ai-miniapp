import { Collection, MongoClient } from "mongodb";
import { config } from "./config";

export interface ReferralDocument {
  parentID: number;
  code: string;
  refIDs?: number[];
  balance?: number;
}

export interface GptAnswerDocument {
  id: string;
  gpt: string;
  createdAt: Date;
}

export interface DeferredMessageDocument {
  id: number;
  type: "day";
  date: Date;
  lang?: string;
}

let ttlIndexInitialized = false;

export default async function BaseOperation(mongo: MongoClient) {
  const db = mongo.db(config.mongodbDbName);

  class BaseOperationImpl {
    private referals: Collection<ReferralDocument> = db.collection<ReferralDocument>("referals");
    private gptAnswers: Collection<GptAnswerDocument> = db.collection<GptAnswerDocument>("gptAnswers");
    private deferredMessages: Collection<DeferredMessageDocument> =
      db.collection<DeferredMessageDocument>("deferredMessages");

    async GetReferal() {
      return this.referals.find({}).toArray();
    }

    async CreateReferal(data: { parentID: number; code: string }) {
      return this.referals.insertOne({ ...data, refIDs: [], balance: 0 });
    }

    async GetActualReferal(parentID: number) {
      return this.referals.findOne({ parentID });
    }

    async FindReferalByCode(code: string) {
      return this.referals.findOne({ code });
    }

    async HasUserUsedAnyReferal(refID: number): Promise<boolean> {
      const existing = await this.referals.findOne({ refIDs: refID });
      return existing !== null;
    }

    async AddRefID(parentID: number, refID: number) {
      return this.referals.updateOne({ parentID }, { $addToSet: { refIDs: refID } });
    }

    private async ensureGptTtlIndex() {
      if (ttlIndexInitialized) return;
      const indexes = await this.gptAnswers.listIndexes().toArray();
      const ttlIndexExists = indexes.some((index) =>
        Object.prototype.hasOwnProperty.call(index.key, "createdAt")
      );

      if (!ttlIndexExists) {
        await this.gptAnswers.createIndex({ createdAt: 1 }, { expireAfterSeconds: 86400 });
        console.log("MongoDB TTL index created for gptAnswers (24h).");
      }
      ttlIndexInitialized = true;
    }

    async AnswerAlreadyExists(id: string) {
      return this.gptAnswers.findOne({ id });
    }

    async GetAllGPTAnswers() {
      return this.gptAnswers.find({}).toArray();
    }

    async WriteNewGPTAnswer(data: { id: string; gpt: string }) {
      await this.ensureGptTtlIndex();
      return this.gptAnswers.insertOne({ ...data, createdAt: new Date() });
    }

    async WriteNewDeferredMessage(id: number, type: "day", lang?: string) {
      return this.deferredMessages.insertOne({
        id,
        type,
        lang,
        date: new Date(Date.now() + config.deferredMessageDelayMs),
      });
    }

    async GetAllDeferredMessages() {
      return this.deferredMessages.find({}).toArray();
    }

    async CancelDeferredMessage(id: number) {
      return this.deferredMessages.deleteMany({ id });
    }
  }

  return new BaseOperationImpl();
}
