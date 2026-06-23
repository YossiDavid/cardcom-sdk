import { CardcomError, CardcomHttpError } from "./errors.js"
import type { CardcomConfig } from "./types/config.js"
import { DEFAULT_BASE_URL } from "./types/config.js"
import type { CardcomApiResponse } from "./types/common.js"

export interface PostOptions {
	/** When false, a non-zero ResponseCode won't throw. Default: true */
	throwOnApiError?: boolean
}

export async function cardcomPost<T extends CardcomApiResponse>(
	config: CardcomConfig,
	path: string,
	body: object,
	options: PostOptions = {},
): Promise<T> {
	const { throwOnApiError = true } = options
	const baseUrl = config.baseUrl ?? DEFAULT_BASE_URL

	const response = await fetch(`${baseUrl}${path}`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			TerminalNumber: config.terminalNumber,
			ApiName: config.apiName,
			...body,
		}),
	})

	const raw = await response.json().catch(() => null)

	if (!response.ok) {
		throw new CardcomHttpError(response.status, response.statusText, raw)
	}

	const data = raw as T

	if (throwOnApiError && data.ResponseCode !== 0) {
		throw new CardcomError(data.ResponseCode, data.Description, data)
	}

	return data
}
