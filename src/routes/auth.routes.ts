import { Router } from "express";
import { login, register } from "../controller/auth.controller";

const router = Router();

router.post("/login", login).post("/register", register);

export default router;
