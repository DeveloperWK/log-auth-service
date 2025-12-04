import app from "./app"
import { db } from "./db/connect"

const PORT = 5555

db.connect().then(() => console.log("📌 PostgreSQL Connected"))
    .catch((err) => console.error("❌ PostgreSQL Connection Error:", err));
app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`)
})