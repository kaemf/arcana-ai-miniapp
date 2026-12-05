import { MongoClient } from "mongodb";
import { config } from "../config";

export default async function connectMongodb(): Promise<MongoClient> {
  try {
    console.log("Connecting to MongoDB...");
    const client = new MongoClient(config.mongodbUri);

    await client.connect();

    console.log("MongoDB connected.");
    return client;
  } catch (error) {
    console.error("\n\nFatal error connecting to MongoDB:\n", error);
    process.exit(1);
  }
}
