export const Currency = {
	ILS: 1,
	USD: 2,
	EUR: 3,
} as const

export type CurrencyId = (typeof Currency)[keyof typeof Currency]

export type Language = "he" | "en" | "ru" | "ar"

export type Operation =
	| "ChargeOnly"
	| "ChargeAndCreateToken"
	| "CreateTokenOnly"
	| "SuspendedDeal"
	| "Do3DSAndSubmit"

export type DocumentTypeToCreate =
	| "Auto"
	| "TaxInvoiceAndReceipt"
	| "TaxInvoiceAndReceiptRefund"
	| "Receipt"
	| "ReceiptRefund"
	| "Quote"
	| "Order"
	| "OrderConfirmation"
	| "OrderConfirmationRefund"
	| "DeliveryNote"
	| "DeliveryNoteRefund"
	| "ProformaInvoice"
	| "DemandForPayment"
	| "DemandForPaymentRefund"
	| "ProformaDealInvoice"
	| "ProformaDealInvoiceRefund"
	| "TaxInvoice"
	| "ProformaInvoiceRefund"
	| "TaxInvoiceRefund"
	| "ReceiptForTaxInvoice"
	| "DonationReceipt"
	| "DonationReceiptRefund"
	| "ReceiptForTaxInvoiceRefund"

export interface CardcomApiResponse {
	ResponseCode: number
	Description: string
}

export interface CustomField {
	Id: number
	Value: string
}

export interface DocumentProduct {
	Description: string
	UnitCost: number
	Quantity?: number
	ProductID?: string
	TotalLineCost?: number
	IsVatFree?: boolean
}

export interface DocumentAdvancedDefinition {
	IsAutoCreateUpdateAccount?: boolean
	AccountForeignKey?: string
	SiteUniqueId?: string
	AccountID?: number
	IsLoadInfoFromAccountID?: boolean
}

export interface Document {
	DocumentTypeToCreate: DocumentTypeToCreate
	Name: string
	Email: string
	Products: DocumentProduct[]
	TaxId?: string
	IsSendByEmail?: boolean
	AddressLine1?: string
	AddressLine2?: string
	City?: string
	Mobile?: string
	Phone?: string
	Comments?: string
	IsVatFree?: boolean
	DepartmentId?: number
	ExternalId?: string
	IsAllowEditDocument?: boolean
	IsShowOnlyDocument?: boolean
	Language?: Language
	AdvancedDefinition?: DocumentAdvancedDefinition
}
