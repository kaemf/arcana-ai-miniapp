import axios from "axios";
import { config } from "./config";
import { RedisWrapper } from "./init";

export default async function Payment(redis: RedisWrapper) {
  class PaymentService {
    async CreatePayment(userID: number, email: string, offerId?: string): Promise<string | null> {
      const resolvedOfferId = offerId ?? config.lavaOfferId;
      if (!config.lavaApiKey || !resolvedOfferId) {
        console.error("Payment provider credentials (LAVA_API_KEY / LAVA_OFFER_ID) are not configured.");
        return null;
      }

      try {
        const response = await axios.post(
          `${config.lavaApiUrl}/api/v2/invoice`,
          {
            email,
            offerId: resolvedOfferId,
            currency: "RUB",
            paymentMethod: "BANK131",
          },
          {
            headers: {
              "X-Api-Key": config.lavaApiKey,
            },
            timeout: 15000,
          }
        );

        await redis.set(userID)("active_payment_id")(String(response.data.id));
        return response.data.paymentUrl ?? null;
      } catch (error) {
        console.error("Error creating payment invoice:", error);
        return null;
      }
    }

    async CheckPayment(paymentId: string): Promise<string> {
      if (!paymentId || !config.lavaApiKey) {
        return "failed";
      }

      try {
        const response = await axios.get(`${config.lavaApiUrl}/api/v1/invoice`, {
          params: { id: paymentId },
          headers: {
            "X-Api-Key": config.lavaApiKey,
          },
          timeout: 15000,
        });

        return response.data.status ?? "failed";
      } catch (error) {
        console.error("Error checking payment status:", error);
        return "failed";
      }
    }
  }

  return new PaymentService();
}
