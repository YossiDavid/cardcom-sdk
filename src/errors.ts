export class CardcomError extends Error {
	readonly name = "CardcomError"

	constructor(
		readonly responseCode: number,
		readonly description: string,
		readonly raw: unknown,
	) {
		super(description)
	}
}

export class CardcomHttpError extends Error {
	readonly name = "CardcomHttpError"

	constructor(
		readonly status: number,
		readonly statusText: string,
		readonly body: unknown,
	) {
		super(`Cardcom HTTP ${status}: ${statusText}`)
	}
}
