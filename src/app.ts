import express, { type Request, type Response } from "express";
import morgan from "morgan";
import { get_users_db } from "./db/db_operation";
import apiKeyRoutes from "./routes/api.routes";
import authRoutes from "./routes/auth.routes";

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use("/service/auth/api/v1/users", authRoutes);
app.use("/service/auth/api/v1/api-keys", apiKeyRoutes);

app.get("/", async (req: Request, res: Response) => {
	const result = await get_users_db();

	res.json(result.rows);
});

export default app;
