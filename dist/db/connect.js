"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const dotenv_1 = require("dotenv");
const pg_1 = __importDefault(require("pg"));
const { Pool } = pg_1.default;
(0, dotenv_1.configDotenv)();
exports.db = new Pool({
    connectionString: process.env.DATABASE_URL
});
