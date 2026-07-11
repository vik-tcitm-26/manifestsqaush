import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";
import db from "./config/connectDB.js";

const PORT = process.env.PORT || 5001;

async function startServer() {
    try {

        await db.query("SELECT NOW()");

        console.log("✅ PostgreSQL Connected");

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });

    } catch (err) {

        console.error("❌ Failed to start server");
        console.error(err);

        process.exit(1);

    }
}

startServer();