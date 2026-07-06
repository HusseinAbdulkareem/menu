import { io, type Socket } from "socket.io-client";
import { notification } from "antd";
import { TOKEN_KEY } from "@/services/api";
import type { TableRequest } from "@/services/tableRequests.service";
import { useTableRequestsStore } from "@/store/useTableRequestsStore";
import { useLangStore } from "@/store/useLangStore";
import { translations } from "@/lib/i18n";
import { playNewRequestSound } from "./sound";

let socket: Socket | null = null;

function getSocketUrl(): string {
  const apiUrl = import.meta.env.VITE_API_URL ?? "";
  return apiUrl.replace(/\/api\/?$/, "");
}

function notifyNewRequest(request: TableRequest): void {
  const lang = useLangStore.getState().lang;
  const t = translations[lang]?.tableRequests ?? translations.ar.tableRequests;

  notification.open({
    message: t.toast.title,
    description: `${t.types[request.type]} — ${t.toast.table(request.tableCode)}`,
    placement: lang === "ar" ? "topLeft" : "topRight",
  });

  if (!useTableRequestsStore.getState().isSoundMuted) {
    playNewRequestSound(request.type);
  }
}

export function connectSocket(): void {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return;
  if (socket) disconnectSocket();

  socket = io(getSocketUrl(), {
    auth: { token },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    transports: ["websocket", "polling"],
  });

  socket.on("connect", () => {
    console.debug("[socket] connected", socket?.id);
    useTableRequestsStore.setState({ socketConnected: true });
  });

  socket.on("disconnect", (reason) => {
    console.debug("[socket] disconnected:", reason);
    useTableRequestsStore.setState({ socketConnected: false });
  });

  socket.on("connect_error", (err) => {
    console.debug("[socket] connect_error:", err.message);
    useTableRequestsStore.setState({ socketConnected: false });
  });

  socket.on("table-request:new", (request: TableRequest) => {
    console.debug("[socket] received table-request:new", request.id);
    useTableRequestsStore.getState().addRealtimeRequest(request);
    console.debug("[socket] state updated: requests +1");
    notifyNewRequest(request);
  });

  socket.on("table-request:update", (request: TableRequest) => {
    console.debug("[socket] received table-request:update", request.id);
    useTableRequestsStore.getState().updateRealtimeRequest(request);
    console.debug("[socket] state updated:", request.id);
  });
}

export function disconnectSocket(): void {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
  useTableRequestsStore.setState({ socketConnected: false });
}
