import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { seedDB } from "./models.js";

import authRouter from "./routes/auth.js";
import ticketsRouter from "./routes/tickets.js";
import newsRouter from "./routes/news.js";
import usersRouter from "./routes/users.js";
import staffRouter from "./routes/staff.js";
import statisticsRouter from "./routes/statistics.js";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "10mb" }));

// Routes
app.use("/api/auth", authRouter);
app.use("/api/tickets", ticketsRouter);
app.use("/api/news", newsRouter);
app.use("/api/users", usersRouter);
app.use("/api/staff", staffRouter);
app.use("/api/statistics", statisticsRouter);

// Health check
app.get("/api/health", (_, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 404
app.use((_, res) => res.status(404).json({ error: "Route not found" }));

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

const DEFAULT_MONGO_URI = "mongodb://127.0.0.1:27017/adminbackend";
const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI || DEFAULT_MONGO_URI;

if (!process.env.MONGO_URI && !process.env.MONGODB_URI) {
  console.warn(
    `⚠️  MONGO_URI is not set. Falling back to ${DEFAULT_MONGO_URI}. ` +
      "Create adminbackend/.env to use your own MongoDB connection string.",
  );
}

// MongoDB connect -> seed -> listen
mongoose
  .connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
    family: 4,
  })
  .then(async () => {
    console.log("✅ MongoDB connected");
    await seedDB();
    app.listen(PORT, () => {
      console.log(`\n🚀 Backend running on http://localhost:${PORT}`);
      console.log("   POST /api/auth/login");
      console.log("   GET  /api/tickets");
      console.log("   GET  /api/news");
      console.log("   GET  /api/users");
      console.log("   GET  /api/staff");
      console.log("   GET  /api/statistics\n");
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    if (mongoUri === DEFAULT_MONGO_URI) {
      console.error("   Start local MongoDB or set MONGO_URI in adminbackend/.env.");
    } else {
      console.error("   Check your MONGO_URI/MONGODB_URI value in adminbackend/.env.");
    }
    process.exit(1);
  });
