import express from "express";
import cors from "cors";
import helmet from "helmet";
import db from "./config/connectDB.js";
import indexRoutes from "./routes/index.routes.js";
import authRoutes from "./routes/auth.routes.js";
import peopleRoutes from "./routes/people.routes.js";
import clubsRoutes from "./routes/clubs.routes.js";
import eventsRoutes from "./routes/events.routes.js";
import blogRoutes from "./routes/blog.routes.js";
import galleryRoutes from "./routes/gallery.routes.js";
import videosRoutes from "./routes/videos.routes.js";
import sponsorsRoutes from "./routes/sponsors.routes.js";
import programsRoutes from "./routes/programs.routes.js";
import settingsRoutes from "./routes/settings.routes.js";
import emailRoutes from "./routes/email.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

// ======================
// Security
// ======================

app.use(
    helmet({
        crossOriginResourcePolicy: false,
    })
);

// ======================
// CORS
// ======================

app.use(
    cors({
        origin: ["http://localhost:5173"],
        credentials: true,
    })
);

// ======================
// Body Parsers
// ======================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======================
// Logger
// ======================

app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

// ======================
// Routes
// ======================
app.use("/", indexRoutes);
app.use("/auth", authRoutes);
// app.use("/people", peopleRoutes);
app.use("/api/people", peopleRoutes);
app.use("/api/clubs", clubsRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/videos", videosRoutes);
app.use("/api/sponsors", sponsorsRoutes);
app.use("/api/programs", programsRoutes);
app.use("/settings", settingsRoutes);
app.use("/email", emailRoutes);
app.use(errorMiddleware);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Manifest Squash API Running",
    });
});

// Temporary DB Test Route



app.get("/test-db", async (req, res) => {
    try {

        const result = await db.query("SELECT NOW()");

        res.json({
            success: true,
            data: result.rows[0],
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message,
        });

    }
});

// ======================
// 404
// ======================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found",
    });
});

export default app;