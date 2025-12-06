import { CreateUser } from "../types";
import { db } from "./connect";

export const get_users_db = async () => {
	const result = await db.query("SELECT * from users");
	return result;
};

export const createUser = async (user: CreateUser) => {
	try {
		const result = await db.query(
			`INSERT INTO users (email,phone,full_name,username,avatar_url,password_hash,organization_id)
			VALUES($1,$2,$3,$4,$5,$6,$7)
			RETURNING *`,
			[
				user.email,
				user.phone,
				user.full_name,
				user.username,
				user.avatar_url,
				user.password_hash,
				user.organization_id,
			],
		);
		return result.rows[0];
	} catch (e) {
		throw e;
	}
};
