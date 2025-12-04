"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const connect_1 = require("./db/connect");
const PORT = 5555;
connect_1.db.connect().then(() => console.log("📌 PostgreSQL Connected"))
    .catch((err) => console.error("❌ PostgreSQL Connection Error:", err));
app_1.default.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
