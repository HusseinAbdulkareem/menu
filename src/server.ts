import http from "http";
import { env } from "./config/env";
import { prisma } from "./database";
import { logger } from "./utils/logger";
import { initSocket } from "./realtime/socket";
import app from "./app";

const PORT = parseInt(env.PORT, 10);

async function bootstrap() {
  try {
    await prisma.$connect();
    logger.info("Database connected");

    const httpServer = http.createServer(app);
    initSocket(httpServer);

    httpServer.listen(PORT, () => {
      logger.info(`MenuFlow API running → http://localhost:${PORT}`);
      logger.info(`Swagger docs       → http://localhost:${PORT}/docs`);
      logger.info(`Health check       → http://localhost:${PORT}/health`);
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

bootstrap();
