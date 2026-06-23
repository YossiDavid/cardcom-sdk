import type { CurrencyId, Document } from "./common.js"

export interface CardOwnerInformation {
	Phone?: string
	FullName?: string
	IdentityNumber?: string
	CardOwnerEmail?: string
	AvsZip?: string
	AvsAddress?: string
	AvsCity?: string
}

export interface TransactionAdvanced {
	ApiPassword?: string
	IsRefund?: boolean
	ISOCoinName?: string
	JValidateType?: 1 | 2 | 5 | 6
	SapakMutav?: string
	CreditType?: number
	MTI?: number
	AccountIdToGetCardNumber?: number
	ApprovalNumber?: number | string
	FirstPayment?: number
	ConstPayment?: number
	IsAutoRecurringPayment?: boolean
	IsCreateToken?: boolean
	SendNote?: boolean
}

export interface TransactionRequest {
	Amount: number
	ExternalUniqTranId: string
	ExternalUniqUniqTranIdResponse?: boolean
	NumOfPayments?: number
	ISOCoinId?: CurrencyId
	Token?: string
	CardExpirationMMYY?: string
	CardNumber?: string
	CVV2?: string
	CardOwnerInformation?: CardOwnerInformation
	Document?: Document
	Advanced?: TransactionAdvanced
}

export interface TransactionResponse {
	ResponseCode: number
	Description: string
	TranzactionId?: number | string
	TerminalNumber?: number
	Amount?: number
	CoinId?: number
	CouponNumber?: string
	CreateDate?: string
	Last4CardDigits?: number
	Last4CardDigitsString?: string
	FirstCardDigits?: string
	JParameter?: string
	CardMonth?: number
	CardYear?: number
	ApprovalNumber?: string
	FirstPaymentAmount?: number
	ConstPaymentAmount?: number
	NumberOfPayments?: number
	CardInfo?: string
	CardOwnerName?: string
	CardOwnerPhone?: string
	CardOwnerEmail?: string
	CardOwnerIdentityNumber?: string
	Token?: string
	CardName?: string
	SapakMutav?: string
	Uid?: string
	ConcentrationNumber?: string
	DocumentNumber?: number
	DocumentType?: string
	Rrn?: string
	Brand?: string
	Acquire?: string
	Issuer?: string
	PaymentType?: string
	CardNumberEntryMode?: string
	DealType?: string
	IsRefund?: boolean
	DocumentUrl?: string
	IsAbroadCard?: boolean
}

export interface ChargeTokenRequest {
	token: string
	cardExpirationMMYY: string
	amount: number
	externalUniqTranId: string
	numOfPayments?: number
	isoCoinId?: CurrencyId
	externalUniqUniqTranIdResponse?: boolean
	document?: Document
	advanced?: TransactionAdvanced
}

export interface ChargeFrameRequest extends ChargeTokenRequest {
	approvalNumber: number | string
}

export interface ReleaseFrameRequest extends ChargeFrameRequest {
	mti?: number
}

export interface ChargeCardRequest {
	cardNumber: string
	cardExpirationMMYY: string
	cvv2: string
	amount: number
	externalUniqTranId: string
	numOfPayments?: number
	isoCoinId?: CurrencyId
	externalUniqUniqTranIdResponse?: boolean
	cardOwnerInformation?: CardOwnerInformation
	document?: Document
	advanced?: TransactionAdvanced
}
