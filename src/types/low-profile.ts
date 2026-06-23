import type {
	CurrencyId,
	CustomField,
	Document,
	Language,
	Operation,
} from "./common.js"

export interface UIDefinition {
	IsHideCardOwnerName?: boolean
	CardOwnerNameValue?: string
	CardOwnerIdValue?: string | null
	IsHideCardOwnerPhone?: boolean
	CardOwnerPhoneValue?: string
	IsCardOwnerPhoneRequired?: boolean
	CardOwnerEmailValue?: string
	IsHideCardOwnerEmail?: boolean
	IsCardOwnerEmailRequired?: boolean
	IsHideCardOwnerIdentityNumber?: boolean
	IsHideCVV?: boolean
	CSSUrl?: string
	CustomFields?: CustomField[]
}

export interface LowProfileAdvancedDefinition {
	VirtualTerminal?: {
		IsEnable?: boolean
		IsOpenSum?: boolean
		ChargeOnSwipe?: boolean
	}
	JValidateType?: 1 | 2 | 5 | 6
	IsAVSEnable?: boolean
	SapakMutav?: string
	CreditType?: number
	IsRefundDeal?: boolean
	ApiPassword?: string
	ISOCoinName?: string
	MinNumOfPayments?: number
	MaxNumOfPayments?: number
	SelectedNumOfPayments?: number
	FirstPayment?: number
	ConstPayment?: number
	Token?: string
	CardExpirationYear?: string
	CardExpirationMonth?: string
	CardNumber?: string
	CVV?: string
	ThreeDSecureState?: "Auto" | "Enabled" | "Disabled"
	ShouldOpenPinpad?: boolean
	OnPageLoad?: boolean
	IsExternal?: boolean
}

export interface UTM {
	Source?: string | null
	Medium?: string | null
	Campaign?: string | null
	Content?: string | null
	Term?: string | null
}

export interface LowProfileCreateRequest {
	Operation: Operation
	Amount: number
	ReturnValue: string
	SuccessRedirectUrl: string
	FailedRedirectUrl: string
	WebHookUrl: string
	Language: Language
	ProductName?: string
	ISOCoinId?: CurrencyId
	Document?: Document
	UIDefinition?: UIDefinition
	AdvancedDefinition?: LowProfileAdvancedDefinition
	UTM?: UTM
}

export interface LowProfileCreateResponse {
	ResponseCode: number
	Description: string
	LowProfileId?: string
	Url?: string
	UrlToPayPal?: string
	UrlToBit?: string
}

export interface LowProfileGetResultRequest {
	lowProfileId: string
}

export interface TokenInfo {
	Token?: string
	TokenExDate?: string
	CardYear?: string
	CardMonth?: string
	TokenApprovalNumber?: string
	CardOwnerIdentityNumber?: string
}

export interface TranzactionInfo {
	ResponseCode?: number
	Description?: string
	TranzactionId?: number | string
	TerminalNumber?: number
	Amount?: number
	CoinId?: number
	ApprovalNumber?: string
	NumberOfPayments?: number
	CardOwnerName?: string
	CardOwnerPhone?: string
	CardOwnerEmail?: string
	CardOwnerIdentityNumber?: string
	Last4CardDigits?: number | string
	Last4CardDigitsString?: string
	Token?: string
	IsAbroadCard?: boolean
}

export interface DocumentInfo {
	ResponseCode?: number
	Description?: string
	DocumentType?: string
	DocumentNumber?: number
	AccountId?: number
	ForeignAccountNumber?: string
	SiteUniqueId?: string
	DocumentUrl?: string
}

export interface UIValues {
	CardOwnerEmail?: string
	CardOwnerName?: string
	CardOwnerPhone?: string
	CardOwnerIdentityNumber?: string
	NumOfPayments?: number
	CardYear?: string
	CardMonth?: string
	CustomFields?: CustomField[]
	IsAbroadCard?: boolean
}

export interface LowProfileGetResultResponse {
	ResponseCode: number
	Description: string
	TerminalNumber?: number
	LowProfileId?: string
	TranzactionId?: number | string
	ReturnValue?: string
	Operation?: Operation
	SuspendedDealId?: number
	ExternalPaymentVector?: number
	Country?: string
	UIValues?: UIValues
	DocumentInfo?: DocumentInfo
	TokenInfo?: TokenInfo
	TranzactionInfo?: TranzactionInfo
}

export interface WebhookPayload {
	LowProfileId?: string
	ReturnValue?: string
	[key: string]: unknown
}
