import "dotenv/config"
import { Cardcom } from "../src/index.js"

const cardcom = new Cardcom({
	terminalNumber: Number(process.env.CARDCOM_TERMINAL_NUMBER),
	apiName: process.env.CARDCOM_API_NAME!,
})

/**
 * Example webhook handler (adapt to Express / Next.js / Hono).
 *
 * Flow per Cardcom docs:
 * 1. Cardcom POSTs to your WebHookUrl after payment
 * 2. You MUST call GetLpResult — do NOT trust the webhook body or success redirect
 * 3. If successful, fulfill the order (ReturnValue = your order id)
 * 4. Return HTTP 200 so Cardcom stops retrying (up to 7 times)
 * 5. Mark order as fulfilled in DB to prevent duplicate processing
 */
export async function handleCardcomWebhook(
	body: Record<string, unknown> | URLSearchParams,
): Promise<Response> {
	try {
		const { result, successful, orderId, lowProfileId } =
			await cardcom.lowProfile.verifyPayment(body)

		if (!successful) {
			console.log("Payment failed or declined:", result.Description)
			// Still return 200 — Cardcom should not retry a declined payment
			return new Response("OK", { status: 200 })
		}

		// TODO: check DB — skip if order already fulfilled (idempotency)
		console.log("Payment successful!", {
			orderId,
			lowProfileId,
			tranzactionId: result.TranzactionId,
			token: result.TokenInfo?.Token,
		})

		// await fulfillOrder(orderId, result)

		return new Response("OK", { status: 200 })
	} catch (err) {
		console.error("Webhook verification failed:", err)
		// Return 500 so Cardcom retries the webhook
		return new Response("Verification failed", { status: 500 })
	}
}

// Manual verification by LowProfileId (e.g. from success page — less reliable)
async function verifyById(lowProfileId: string) {
	const result = await cardcom.lowProfile.getResult({ lowProfileId })

	if (cardcom.isPaymentSuccessful(result)) {
		console.log("Paid:", result.ReturnValue, result.TranzactionId)
	} else {
		console.log("Not paid:", result.Description)
	}
}
