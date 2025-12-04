import { configDotenv } from "dotenv";
import pkg from "pg";
const { Pool } = pkg;
configDotenv();
export const db = new Pool({
	connectionString: process.env.DATABASE_URL,
});
