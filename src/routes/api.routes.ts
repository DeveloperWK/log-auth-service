import { Router } from "express";
import { createApiKey } from "../controller/api.controller";

const router = Router();

router.post("/create-key", createApiKey);

export default router;
