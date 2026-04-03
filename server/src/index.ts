import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import bookingsRouter  from "./routes/bookings";
import contactRouter   from "./routes/contact";
import pricesRouter    from "./routes/prices";
import projectsRouter  from "./routes/projects";
import documentsRouter from "./routes/documents";
import usersRouter     from "./routes/users";

const app  = express();
const PORT = process.env.PORT || 4000;

// ── Security middleware ───────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin: [
    process.env.CLIENT_ORIGIN || "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:4173",
    "http://127.0.0.1:5173",
  ],
  methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "x-admin-secret"],
}));
app.use(express.json({ limit: "50kb" }));

// Global rate limit — 100 requests per 15 min per IP
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
}));

// Stricter limit on write endpoints
const writeLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20,
  message: { success: false, message: "Too many requests, please try again later." },
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/api/bookings",  writeLimiter, bookingsRouter);
app.use("/api/contact",   writeLimiter, contactRouter);
app.use("/api/prices",    pricesRouter);
app.use("/api/projects",  projectsRouter);
app.use("/api/documents", documentsRouter);
app.use("/api/users",     usersRouter);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404 fallback
app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Not found" });
});

app.listen(PORT, () => {
  console.log(`✓ Olusam API running on port ${PORT}`);
});
