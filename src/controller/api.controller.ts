import type { Request, Response } from "express";
import {
	generateApiKey,
	generateRandomuniqueIdentifier,
} from "../API_Key/api_keys_operations";
import { db } from "../db/connect";

const API_KEY_PREFIX = "logs";
export const createApiKey = async (req: Request, res: Response) => {
	try {
		const { userid, description } = req.body;
		const ip = req.ip;
		console.log(ip);
		const user = await db.query(`SELECT * FROM users WHERE id = $1 `, [
			userid,
		]);
		if (user) {
			const uniqueIdentifier = `${API_KEY_PREFIX}_${generateRandomuniqueIdentifier(15)}`;
			const apiKey = generateApiKey({
				uniqueIdentifier,
				secret: process.env.HMAC_SECRET as string,
			});
			await db.query(
				`INSERT INTO api_keys(key_id,user_id,last_used_ip,description)
				VALUES($1,$2,$3,$4)
				RETURNING *`,
				[uniqueIdentifier, userid, ip, description],
			);
			res.status(201).json({
				"api-key": apiKey,
			});
		}
	} catch (e) {
		res.status(500).json({
			message: "Internal Server error",
			e,
		});
	}
};
