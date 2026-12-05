import { RedisWrapper } from "./init";

export default async function Subscription(redis: RedisWrapper) {
  class SubscriptionService {
    async CheckSubscription(userID: number): Promise<boolean> {
      const subs = await redis.get(userID)("subs");
      if (!subs) return false;

      const expiresAt = new Date(subs);
      if (Number.isNaN(expiresAt.getTime()) || expiresAt <= new Date()) {
        await redis.set(userID)("subs")("");
        return false;
      }

      return true;
    }

    async SetSubscription(userID: number, dateExpired: Date): Promise<void> {
      await redis.set(userID)("subs")(dateExpired.toISOString());
    }

    async DeleteSubscription(userID: number): Promise<void> {
      await redis.set(userID)("subs")("");
    }
  }

  return new SubscriptionService();
}
