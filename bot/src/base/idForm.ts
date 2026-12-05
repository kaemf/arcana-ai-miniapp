import crypto from "crypto";
import { MongoClient } from "mongodb";
import BaseOperation from "./database";

export default async function idForm(mongo: MongoClient): Promise<string> {
  const operation = await BaseOperation(mongo);

  for (let attempt = 0; attempt < 10; attempt++) {
    const code = crypto.randomBytes(6).toString("base64url").slice(0, 8);
    const exists = await operation.AnswerAlreadyExists(code);
    if (!exists) {
      return code;
    }
  }

  return crypto.randomBytes(8).toString("hex");
}
