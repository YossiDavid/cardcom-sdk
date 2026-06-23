import { randomUUID } from "node:crypto"
import { cardcomPost } from "../http.js"
import type { Cardcom } from "../client.js"
import type {
	LowProfileCreateRequest,
	LowProfileCreateResponse,
	LowProfileGetResultRequest,
	LowProfileGetResultResponse,
	WebhookPayload,
} from "../types/low-profile.js"
import {
	isPaymentSuccessful,
	parseWebhookPayload,
	type WebhookPayloadInput,
} from "../utils/payment.js"

export class LowProfileResource {
	constructor(private readonly client: Cardcom) {}

	async create(
		request: LowProfileCreateRequest,
	): Promise<LowProfileCreateResponse> {
		return cardcomPost<LowProfileCreateResponse>(
			this.client.config,
			"/api/v11/LowProfile/Create",
			request,
		)
	}

	/**
	 * Fetch the authoritative transaction result from Cardcom servers.
	 * Call this after receiving a webhook — never trust the webhook body alone.
	 */
	async getResult(
		request: LowProfileGetResultRequest,
	): Promise<LowProfileGetResultResponse> {
		return cardcomPost<LowProfileGetResultResponse>(
			this.client.config,
			"/api/v11/LowProfile/GetLpResult",
			{ LowProfileId: request.lowProfileId },
		)
	}

	/**
	 * Verify a payment end-to-end: parse webhook → fetch result from Cardcom → check success.
	 *
	 * Returns `{ result, successful, orderId }` where `orderId` is your `ReturnValue`.
	 * Mark the order as fulfilled in your DB to prevent duplicate processing on webhook retries.
	 */
	async verifyPayment(input: WebhookPayloadInput | string): Promise<{
		result: LowProfileGetResultResponse
		successful: boolean
		orderId?: string
		lowProfileId: string
	}> {
		const payload =
			typeof input === "string" && !input.includes("=")
				? { lowProfileId: input }
				: parseWebhookPayload(input)

		const result = await this.getResult({
			lowProfileId: payload.lowProfileId,
		})

		return {
			result,
			successful: isPaymentSuccessful(result),
			lowProfileId: payload.lowProfileId,
			...(result.ReturnValue !== undefined && { orderId: result.ReturnValue }),
			...(result.ReturnValue === undefined &&
				payload.returnValue !== undefined && { orderId: payload.returnValue }),
		}
	}

	/** @deprecated Use `verifyPayment` instead */
	async verifyWebhook(
		payload: WebhookPayload,
	): Promise<LowProfileGetResultResponse> {
		const { lowProfileId } = parseWebhookPayload(payload)
		return this.getResult({ lowProfileId })
	}
}

export function generateTransactionId(prefix?: string): string {
	return prefix ? `${prefix}-${randomUUID()}` : randomUUID()
}
