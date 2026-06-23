import "dotenv/config"
import { Cardcom } from "../src/index.js"

function parseLowProfileId(): string {
	const args = process.argv.slice(2)

	for (let i = 0; i < args.length; i++) {
		const arg = args[i]
		if (arg === "--lowProfileId" || arg === "-i") {
			const value = args[i + 1]
			if (!value) {
				throw new Error("Missing value for --lowProfileId / -i")
			}
			return value
		}
		if (arg.startsWith("--lowProfileId=")) {
			const value = arg.slice("--lowProfileId=".length)
			if (!value) {
				throw new Error("Missing value for --lowProfileId=")
			}
			return value
		}
	}

	const fromEnv = process.env.LOW_PROFILE_ID
	if (fromEnv) return fromEnv

	console.error(`Usage:
  pnpm example:result -- --lowProfileId <id>
  pnpm example:result -- -i <id>
  LOW_PROFILE_ID=<id> pnpm example:result

Example:
  pnpm example:result -- --lowProfileId 9e26b925-9040-4f06-8644-8f92e036f3f8
`)
	process.exit(1)
}

const lowProfileId = parseLowProfileId()

const cardcom = new Cardcom({
	terminalNumber: Number(process.env.CARDCOM_TERMINAL_NUMBER),
	apiName: process.env.CARDCOM_API_NAME!,
})

console.log("Fetching LowProfile result for:", lowProfileId)
console.log("---")

const result = await cardcom.lowProfile.getResult({ lowProfileId })

console.log("Successful payment:", cardcom.isPaymentSuccessful(result))
console.log("ResponseCode:", result.ResponseCode)
console.log("Description:", result.Description)

if (result.ReturnValue) console.log("ReturnValue (order id):", result.ReturnValue)
if (result.Operation) console.log("Operation:", result.Operation)
if (result.TranzactionId != null)
	console.log("TranzactionId:", result.TranzactionId)

if (result.TokenInfo?.Token) {
	console.log("Token:", result.TokenInfo.Token)
	console.log("TokenExDate:", result.TokenInfo.TokenExDate)
}

if (result.DocumentInfo?.DocumentNumber != null) {
	console.log(
		"Document:",
		result.DocumentInfo.DocumentType,
		"#" + result.DocumentInfo.DocumentNumber,
	)
}

console.log("---")
console.log("Full response:")
console.log(JSON.stringify(result, null, 2))
