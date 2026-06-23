import "dotenv/config"
import { Cardcom, Currency } from "../src/index.js"

const cardcom = new Cardcom({
	terminalNumber: Number(process.env.CARDCOM_TERMINAL_NUMBER),
	apiName: process.env.CARDCOM_API_NAME!,
})

const payment = await cardcom.lowProfile.create({
	Operation: "ChargeOnly",
	Amount: 100,
	ReturnValue: "order-123",
	SuccessRedirectUrl: "https://example.com/success",
	FailedRedirectUrl: "https://example.com/fail",
	WebHookUrl: "https://example.com/webhook",
	Language: "he",
	ISOCoinId: Currency.ILS,
	ProductName: "הזמנה #123",
	Document: {
		DocumentTypeToCreate: "Order",
		Name: "John Doe",
		Email: "john.doe@example.com",
		Products: [
			{
				Description: "Test product",
				UnitCost: 100,
				Quantity: 1,
			},
		],
	},
})

console.log("Payment page URL:", payment.Url)
console.log("LowProfileId:", payment.LowProfileId)

// Example: verify webhook (call from your webhook handler)
// const result = await cardcom.lowProfile.verifyWebhook(webhookPayload)
// if (cardcom.isSuccess(result)) { ... }
