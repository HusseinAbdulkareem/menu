import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import path from "path";
import swaggerUi from "swagger-ui-express";

import { env } from "./config/env";
import { swaggerSpec } from "./config/swagger";
import { errorHandler } from "./middlewares/error.middleware";
import { notFoundHandler } from "./middlewares/notFound.middleware";
import apiRoutes from "./routes";

const app = express();

// Trust the first proxy hop so req.ip reflects the real client address
// (used for analytics IP hashing) instead of the proxy's own address.
app.set("trust proxy", 1);

// Security
app.use(helmet());

// CORS
app.use(
  cors({
    origin: [
      env.CLIENT_URL,
      env.DASHBOARD_URL,
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:5000",
      "http://localhost:5001",
    ],
    credentials: true,
  }),
);

// Compression
app.use(compression());

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Request logging
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

// Swagger docs
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Static file serving for uploads.
// Override helmet's same-origin CORP so browsers on any origin (dashboard, client) can load images.
app.use(
  "/uploads",
  (_req, res, next) => {
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    next();
  },
  express.static(path.join(process.cwd(), "uploads")),
);

// API routes
app.use("/api", apiRoutes);

// 404 — must come after all routes
app.use(notFoundHandler);

// Global error handler — must be last
app.use(errorHandler);

export default app;
