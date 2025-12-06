import type { Request, Response } from "express";
import { createUser } from "../db/db_operation";
import { hashPasswoard } from "../utils/password_hash";

const login = (req: Request, res: Response) => {};
const register = async (req: Request, res: Response) => {
	try {
		const {
			email,
			phone,
			full_name,
			username,
			avatar_url,
			password,
			organization_id,
		} = req.body;
		const hashPass = await hashPasswoard(password);
		const result = await createUser({
			email,
			phone,
			full_name,
			username,
			avatar_url,
			password_hash: hashPass,
			organization_id,
		});

		res.status(201).json({
			message: "User Create Successful",
			result,
		});
	} catch (err: any) {
		const errorCode = err.code;
		res.status(500).json({
			message: "Internal Server Error",
			errorCode,
		});
	}
};
export { login, register };
