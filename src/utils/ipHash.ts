import crypto from "crypto";
import { env } from "../config/env";

/**
 * One-way hashes a client IP so we can dedupe/analyze traffic without ever
 * persisting the raw address. JWT_SECRET is reused as a pepper — it's already
 * a private per-deployment secret, so no new env var is needed.
 */
export function hashIp(ip?: string | null): string | null {
  if (!ip) return null;
  return crypto.createHash("sha256").update(`${ip}:${env.JWT_SECRET}`).digest("hex");
}
