import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default("4000"),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  JWT_SECRET: z.string().min(1, "JWT_SECRET is required"),
  CLIENT_URL: z.string().default("http://localhost:3000"),
  DASHBOARD_URL: z.string().default("http://localhost:5173"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌  Missing or invalid environment variables:");
  console.error(JSON.stringify(parsed.error.issues, null, 2));
  process.exit(1);
}

export const env = parsed.data;

/**
 * Single source of truth for allowed browser origins. Express (REST) and
 * Socket.IO must both use this exact list — previously Socket.IO only
 * whitelisted CLIENT_URL/DASHBOARD_URL while Express also allowed local dev
 * ports, so the dashboard's websocket handshake was silently CORS-rejected
 * in local dev even though REST calls worked fine (real-time never fired,
 * but a refresh's REST fetch always showed the latest data).
 */
export const corsOrigins = [
  env.CLIENT_URL,
  env.DASHBOARD_URL,
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:5000",
  "http://localhost:5001",
];
