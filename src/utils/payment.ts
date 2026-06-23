import type { LowProfileGetResultResponse } from "../types/low-profile.js"

/** J2/J5 validation succeeded (frame capture or card check, not a charge). */
const J_VALIDATE_SUCCESS_CODES = new Set([700, 701])

/**
 * Returns true when Cardcom confirms the low-profile deal completed successfully.
 *
 * Per Cardcom docs: always call `getResult` / `verifyWebhook` first — never rely on
 * the redirect page or the raw webhook payload alone.
 *
 * - `ResponseCode === 0` on the top-level result means the API call succeeded.
 * - For charges (`ChargeOnly`, `ChargeAndCreateToken`), a `TranzactionId` should be present.
 * - For J2/J5 (`SuspendedDeal`, `CreateTokenOnly`), `TranzactionInfo.ResponseCode`
 *   may be 700 or 701 instead of 0.
 */
export function isPaymentSuccessful(
	result: LowProfileGetResultResponse,
): boolean {
	if (result.ResponseCode !== 0) return false

	const txCode = result.TranzactionInfo?.ResponseCode
	if (txCode !== undefined && txCode !== 0) {
		if (!J_VALIDATE_SUCCESS_CODES.has(txCode)) return false
	}

	const chargeOperations = new Set([
		"ChargeOnly",
		"ChargeAndCreateToken",
		"Do3DSAndSubmit",
	])
	if (
		result.Operation &&
		chargeOperations.has(result.Operation) &&
		result.TranzactionId == null &&
		result.TranzactionInfo?.TranzactionId == null
	) {
		return false
	}

	return true
}

/**
 * Extract LowProfileId from a Cardcom webhook notification.
 * Cardcom may send query-string params or a JSON/form body.
 */
export function parseWebhookPayload(
	input: WebhookPayloadInput,
): { lowProfileId: string; returnValue?: string } {
	if (typeof input === "string") {
		return parseWebhookPayload(new URLSearchParams(input))
	}

	if (input instanceof URLSearchParams) {
		const lowProfileId =
			input.get("LowProfileId") ?? input.get("lowProfileId") ?? undefined
		if (!lowProfileId) {
			throw new Error("Webhook is missing LowProfileId")
		}
		const returnValue =
			input.get("ReturnValue") ?? input.get("returnValue") ?? undefined
		return { lowProfileId, ...(returnValue !== undefined && { returnValue }) }
	}

	const lowProfileId = input.LowProfileId ?? input.lowProfileId
	if (!lowProfileId || typeof lowProfileId !== "string") {
		throw new Error("Webhook is missing LowProfileId")
	}

	const returnValue = input.ReturnValue ?? input.returnValue
	return {
		lowProfileId,
		...(typeof returnValue === "string" && { returnValue }),
	}
}

export type WebhookPayloadInput =
	| string
	| URLSearchParams
	| Record<string, unknown>
