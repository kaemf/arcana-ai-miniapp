import OpenAI from "openai";
import { config } from "./config";

let cachedClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!config.openaiApiKey) {
    throw new Error("OPENAI_API_KEY (or GPT) environment variable is not configured.");
  }
  if (!cachedClient) {
    cachedClient = new OpenAI({ apiKey: config.openaiApiKey });
  }
  return cachedClient;
}

export default async function askChatGPT(prompt: string): Promise<string> {
  const client = getOpenAIClient();

  const response = await client.chat.completions.create({
    model: config.openaiModel,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const content = response.choices?.[0]?.message?.content;
  return content ?? "No response";
}
