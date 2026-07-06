import type { Server as HttpServer } from "http";
import { Server as SocketIOServer, type Socket } from "socket.io";
import { corsOrigins } from "../config/env";
import { verifyToken } from "../utils/jwt";
import { logger } from "../utils/logger";
import { restaurantsRepository } from "../modules/restaurants/restaurants.repository";

let io: SocketIOServer | undefined;

export function restaurantRoom(restaurantId: string): string {
  return `restaurant:${restaurantId}`;
}

/**
 * Dashboard sockets authenticate with the same JWT used for REST calls, sent
 * either as `auth: { token }` (socket.io-client's supported channel) or as a
 * Bearer Authorization header. On success the socket joins its restaurant's
 * room so table-request events only reach that restaurant's dashboard.
 */
async function authenticateSocket(socket: Socket): Promise<string> {
  const authToken = socket.handshake.auth?.token as string | undefined;
  const headerToken = socket.handshake.headers.authorization?.replace(/^Bearer\s+/i, "");
  const token = authToken ?? headerToken;

  if (!token) {
    throw new Error("Missing authentication token");
  }

  const payload = verifyToken(token);
  const restaurant = await restaurantsRepository.findByUserId(payload.userId);

  if (!restaurant) {
    throw new Error("Restaurant not found");
  }

  return restaurant.id;
}

export function initSocket(httpServer: HttpServer): SocketIOServer {
  io = new SocketIOServer(httpServer, {
    // Must match Express's REST CORS list exactly — see corsOrigins for why
    // this used to be a narrower, out-of-sync list.
    cors: {
      origin: corsOrigins,
      credentials: true,
    },
  });

  io.use((socket, next) => {
    authenticateSocket(socket)
      .then((restaurantId) => {
        socket.data.restaurantId = restaurantId;
        next();
      })
      .catch((err: Error) => {
        logger.debug("Socket auth rejected:", err.message);
        next(new Error("Unauthorized"));
      });
  });

  io.on("connection", (socket) => {
    const restaurantId = socket.data.restaurantId as string;
    const room = restaurantRoom(restaurantId);
    socket.join(room);
    logger.debug(`Socket connected: ${socket.id} (restaurant ${restaurantId})`);
    logger.debug(`Room joined: ${room}`);

    socket.on("disconnect", (reason) => {
      logger.debug(`Socket disconnected: ${socket.id} (${reason})`);
    });
  });

  logger.info("Socket.IO initialized");
  return io;
}

/** No-op if Socket.IO hasn't been initialized (e.g. in tests) — never throws. */
export function emitToRestaurant(restaurantId: string, event: string, payload: unknown): void {
  const room = restaurantRoom(restaurantId);
  logger.debug(`Emit event: "${event}" -> room ${room}`);
  io?.to(room).emit(event, payload);
}
