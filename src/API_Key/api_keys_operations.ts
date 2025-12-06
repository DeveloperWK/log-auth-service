import * as crypto from "node:crypto";
import type { ApiKeyOptions } from "../types";
export const generateRandomuniqueIdentifier = (length: number): string => {
	return crypto
		.randomBytes(Math.ceil(length / 2))
		.toString("hex")
		.slice(0, length);
};

export const generateApiKey = ({
	uniqueIdentifier,
	secret,
}: ApiKeyOptions): string => {
	const hmac = crypto.createHmac("sha256", secret);
	hmac.update(uniqueIdentifier);
	const signature = hmac.digest("hex");
	const apiKey = `${uniqueIdentifier}.${signature}`;
	return apiKey;
};
export function validateApiKey(apiKey: string, secret: string): boolean {
	const parts = apiKey.split(".");
	if (parts.length !== 2) {
		return false;
	}
	const [uniqueIdentifier, clientSignature] = parts;
	const expectedHmac = crypto.createHmac("sha256", secret);
	expectedHmac.update(uniqueIdentifier);
	const expectedSignature = expectedHmac.digest("hex");
	try {
		return crypto.timingSafeEqual(
			Buffer.from(clientSignature, "hex"),
			Buffer.from(expectedSignature, "hex"),
		);
	} catch (_e) {
		return false;
	}
}
