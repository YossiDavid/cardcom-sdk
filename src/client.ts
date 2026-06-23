import { LowProfileResource } from "./resources/low-profile.js"
import { TransactionsResource } from "./resources/transactions.js"
import type { CardcomConfig } from "./types/config.js"
import type { CardcomApiResponse } from "./types/common.js"
import type { LowProfileGetResultResponse } from "./types/low-profile.js"
import { isPaymentSuccessful } from "./utils/payment.js"

export class Cardcom {
	readonly lowProfile: LowProfileResource
	readonly transactions: TransactionsResource

	constructor(readonly config: CardcomConfig) {
		this.lowProfile = new LowProfileResource(this)
		this.transactions = new TransactionsResource(this)
	}

	/** True when Cardcom API returned ResponseCode 0. */
	isSuccess(response: CardcomApiResponse): boolean {
		return response.ResponseCode === 0
	}

	/** True when a low-profile payment actually completed (charge, token, or J5 frame). */
	isPaymentSuccessful(result: LowProfileGetResultResponse): boolean {
		return isPaymentSuccessful(result)
	}
}
