import { cardcomPost } from "../http.js"
import type { Cardcom } from "../client.js"
import type {
	ChargeCardRequest,
	ChargeFrameRequest,
	ChargeTokenRequest,
	ReleaseFrameRequest,
	TransactionRequest,
	TransactionResponse,
} from "../types/transactions.js"

function toTransactionBody(request: TransactionRequest): Record<string, unknown> {
	return {
		Amount: request.Amount,
		ExternalUniqTranId: request.ExternalUniqTranId,
		...(request.ExternalUniqUniqTranIdResponse !== undefined && {
			ExternalUniqUniqTranIdResponse: request.ExternalUniqUniqTranIdResponse,
		}),
		...(request.NumOfPayments !== undefined && {
			NumOfPayments: request.NumOfPayments,
		}),
		...(request.ISOCoinId !== undefined && { ISOCoinId: request.ISOCoinId }),
		...(request.Token !== undefined && { Token: request.Token }),
		...(request.CardExpirationMMYY !== undefined && {
			CardExpirationMMYY: request.CardExpirationMMYY,
		}),
		...(request.CardNumber !== undefined && {
			CardNumber: request.CardNumber,
		}),
		...(request.CVV2 !== undefined && { CVV2: request.CVV2 }),
		...(request.CardOwnerInformation !== undefined && {
			CardOwnerInformation: request.CardOwnerInformation,
		}),
		...(request.Document !== undefined && { Document: request.Document }),
		...(request.Advanced !== undefined && { Advanced: request.Advanced }),
	}
}

function chargeTokenToBody(request: ChargeTokenRequest): TransactionRequest {
	return {
		Amount: request.amount,
		ExternalUniqTranId: request.externalUniqTranId,
		Token: request.token,
		CardExpirationMMYY: request.cardExpirationMMYY,
		...(request.numOfPayments !== undefined && {
			NumOfPayments: request.numOfPayments,
		}),
		...(request.isoCoinId !== undefined && { ISOCoinId: request.isoCoinId }),
		...(request.externalUniqUniqTranIdResponse !== undefined && {
			ExternalUniqUniqTranIdResponse: request.externalUniqUniqTranIdResponse,
		}),
		...(request.document !== undefined && { Document: request.document }),
		...(request.advanced !== undefined && { Advanced: request.advanced }),
	}
}

export class TransactionsResource {
	constructor(private readonly client: Cardcom) {}

	async doTransaction(
		request: TransactionRequest,
	): Promise<TransactionResponse> {
		return cardcomPost<TransactionResponse>(
			this.client.config,
			"/api/v11/Transactions/Transaction",
			toTransactionBody(request),
		)
	}

	async chargeToken(request: ChargeTokenRequest): Promise<TransactionResponse> {
		return this.doTransaction(chargeTokenToBody(request))
	}

	async chargeFrame(request: ChargeFrameRequest): Promise<TransactionResponse> {
		const body = chargeTokenToBody(request)
		return this.doTransaction({
			...body,
			Advanced: {
				...request.advanced,
				ApprovalNumber: request.approvalNumber,
			},
		})
	}

	async releaseFrame(
		request: ReleaseFrameRequest,
	): Promise<TransactionResponse> {
		const body = chargeTokenToBody(request)
		return this.doTransaction({
			...body,
			Advanced: {
				...request.advanced,
				ApprovalNumber: request.approvalNumber,
				MTI: request.mti ?? 420,
			},
		})
	}

	async chargeCard(request: ChargeCardRequest): Promise<TransactionResponse> {
		return this.doTransaction({
			Amount: request.amount,
			ExternalUniqTranId: request.externalUniqTranId,
			CardNumber: request.cardNumber,
			CardExpirationMMYY: request.cardExpirationMMYY,
			CVV2: request.cvv2,
			...(request.numOfPayments !== undefined && {
				NumOfPayments: request.numOfPayments,
			}),
			...(request.isoCoinId !== undefined && {
				ISOCoinId: request.isoCoinId,
			}),
			...(request.externalUniqUniqTranIdResponse !== undefined && {
				ExternalUniqUniqTranIdResponse:
					request.externalUniqUniqTranIdResponse,
			}),
			...(request.cardOwnerInformation !== undefined && {
				CardOwnerInformation: request.cardOwnerInformation,
			}),
			...(request.document !== undefined && { Document: request.document }),
			...(request.advanced !== undefined && { Advanced: request.advanced }),
		})
	}
}
