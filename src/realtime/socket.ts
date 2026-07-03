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
  });

  socket.on("connect", () => {
    useTableRequestsStore.setState({ socketConnected: true });
  });

  socket.on("disconnect", () => {
    useTableRequestsStore.setState({ socketConnected: false });
  });

  socket.on("connect_error", () => {
    useTableRequestsStore.setState({ socketConnected: false });
  });

  socket.on("table-request:new", (request: TableRequest) => {
    useTableRequestsStore.getState().addRealtimeRequest(request);
    notifyNewRequest(request);
  });

  socket.on("table-request:update", (request: TableRequest) => {
    useTableRequestsStore.getState().updateRealtimeRequest(request);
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
