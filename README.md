# @yossidavid/cardcom-sdk

Unofficial TypeScript SDK for the [Cardcom API](https://cardcomapi.zendesk.com/hc/he).

> **Disclaimer:** This is a community package — not affiliated with or endorsed by Cardcom.

## Install

```bash
pnpm add @yossidavid/cardcom-sdk
# or
npm install @yossidavid/cardcom-sdk
```

## Quick start

```typescript
import { Cardcom, Currency, generateTransactionId } from "@yossidavid/cardcom-sdk"

const cardcom = new Cardcom({
  terminalNumber: 1000,
  apiName: "your-api-name",
})

// Step 1 — create payment page
const payment = await cardcom.lowProfile.create({
  Operation: "ChargeOnly",
  Amount: 100,
  ReturnValue: "order-123",
  SuccessRedirectUrl: "https://shop.com/success",
  FailedRedirectUrl: "https://shop.com/fail",
  WebHookUrl: "https://shop.com/api/cardcom/webhook",
  Language: "he",
  ISOCoinId: Currency.ILS,
})

// Redirect user to payment.Url
```

## Payment verification

Cardcom requires a **server-side verification** — never mark an order as paid based on the success redirect page or the webhook body alone.

```
Customer pays → Cardcom webhook → your server
                                      ↓
                              verifyPayment()
                                      ↓
                              GetLpResult (Cardcom API)
                                      ↓
                         isPaymentSuccessful(result)?
```

```typescript
// In your webhook route handler:
const { result, successful, orderId } =
  await cardcom.lowProfile.verifyPayment(webhookBody)

if (successful) {
  await fulfillOrder(orderId, result) // ReturnValue = your order id
}

return new Response("OK", { status: 200 }) // Cardcom retries on non-200
```

| Method | When to use |
|--------|-------------|
| `verifyPayment(body)` | **Recommended** — parse webhook + fetch + check |
| `getResult({ lowProfileId })` | When you already have the ID |
| `isPaymentSuccessful(result)` | After `getResult`, checks charge/token/J5 |
| `isSuccess(response)` | Generic `ResponseCode === 0` |

**Important:**
- Always return HTTP 200 from the webhook (even on decline) unless verification itself failed
- Store `TranzactionId` and mark orders as fulfilled to prevent duplicate processing
- The success redirect page is **not reliable** (user can close the tab)

```typescript
// Step 3 — charge saved token
await cardcom.transactions.chargeToken({
  token: result.TokenInfo!.Token!,
  cardExpirationMMYY: "0628",
  amount: 99,
  externalUniqTranId: generateTransactionId("order-123"),
})
```

## Local development

```bash
cp .env.example .env   # fill in credentials
pnpm install
pnpm build
pnpm example
pnpm example:result -- --lowProfileId <id>
```

## API coverage

| Resource | Method | Endpoint |
|----------|--------|----------|
| `lowProfile` | `create()` | `POST /api/v11/LowProfile/Create` |
| `lowProfile` | `getResult()` | `POST /api/v11/LowProfile/GetLpResult` |
| `lowProfile` | `verifyPayment()` | parse webhook + `getResult` + success check |
| `lowProfile` | `verifyWebhook()` | deprecated — use `verifyPayment` |
| `transactions` | `doTransaction()` | `POST /api/v11/Transactions/Transaction` |
| `transactions` | `chargeToken()` | token charge helper |
| `transactions` | `chargeFrame()` | J5 frame capture |
| `transactions` | `releaseFrame()` | J5 frame release |
| `transactions` | `chargeCard()` | direct interface (PCI required) |

## Error handling

```typescript
import { CardcomError, CardcomHttpError } from "@yossidavid/cardcom-sdk"

try {
  await cardcom.lowProfile.create({ ... })
} catch (err) {
  if (err instanceof CardcomError) {
    console.log(err.responseCode, err.description)
  }
  if (err instanceof CardcomHttpError) {
    console.log(err.status, err.body)
  }
}
```

## Publish

See [PUBLISHING.md](./PUBLISHING.md) for the release checklist.
