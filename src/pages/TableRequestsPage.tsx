import { useEffect, useState } from "react";
import { Badge, Button, Radio, Skeleton, Tag, Tooltip, message } from "antd";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import {
  Bell,
  ConciergeBell,
  GlassWater,
  LifeBuoy,
  Receipt,
  Volume2,
  VolumeX,
} from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { EmptyState } from "@/components/EmptyState";
import { useTranslation } from "@/lib/i18n";
import { slideUp, staggerContainer } from "@/lib/animations";
import { formatRelativeTime } from "@/lib/relativeTime";
import { useTableRequestsStore } from "@/store/useTableRequestsStore";
import type {
  TableRequest,
  TableRequestStatus,
} from "@/services/tableRequests.service";

const typeIcons: Record<TableRequest["type"], LucideIcon> = {
  waiter: ConciergeBell,
  water: GlassWater,
  bill: Receipt,
  help: LifeBuoy,
};

const statusColors: Record<TableRequestStatus, string> = {
  pending: "warning",
  in_progress: "processing",
  completed: "success",
};

const statusLabelKeys: Record<
  TableRequestStatus,
  "pending" | "inProgress" | "completed"
> = {
  pending: "pending",
  in_progress: "inProgress",
  completed: "completed",
};

type FilterValue = "all" | TableRequestStatus;

export function TableRequestsPage() {
  const { t, lang } = useTranslation();
  const tr = t.tableRequests;

  const requests = useTableRequestsStore((s) => s.requests);
  const isLoading = useTableRequestsStore((s) => s.isLoading);
  const isUpdating = useTableRequestsStore((s) => s.isUpdating);
  const isSoundMuted = useTableRequestsStore((s) => s.isSoundMuted);
  const socketConnected = useTableRequestsStore((s) => s.socketConnected);
  const fetchRequests = useTableRequestsStore((s) => s.fetchRequests);
  const markInProgress = useTableRequestsStore((s) => s.markInProgress);
  const markCompleted = useTableRequestsStore((s) => s.markCompleted);
  const toggleSound = useTableRequestsStore((s) => s.toggleSound);
  const resetUnreadCount = useTableRequestsStore((s) => s.resetUnreadCount);

  const [filter, setFilter] = useState<FilterValue>("all");
  const [, setTick] = useState(0);

  useEffect(() => {
    void fetchRequests();
    resetUnreadCount();
  }, [fetchRequests, resetUnreadCount]);

  // Force a re-render periodically so relative timestamps stay fresh.
  useEffect(() => {
    const timer = setInterval(() => setTick((v) => v + 1), 30_000);
    return () => clearInterval(timer);
  }, []);

  const sorted = [...requests].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  const filtered =
    filter === "all" ? sorted : sorted.filter((r) => r.status === filter);

  const handleMarkInProgress = async (id: string) => {
    try {
      await markInProgress(id);
    } catch {
      void message.error(t.errors.generic);
    }
  };

  const handleMarkCompleted = async (id: string) => {
    try {
      await markCompleted(id);
    } catch {
      void message.error(t.errors.generic);
    }
  };

  return (
    <>
      <DashboardPageHeader
        title={tr.pageTitle}
        description={tr.pageDescription}
        action={
          <div className="flex items-center gap-3">
            <Tooltip
              title={
                socketConnected
                  ? tr.connection.connected
                  : tr.connection.disconnected
              }
            >
              <Badge
                status={socketConnected ? "success" : "error"}
                text={
                  <span className="text-sm font-bold text-brand-tertiary">
                    {socketConnected
                      ? tr.connection.connected
                      : tr.connection.disconnected}
                  </span>
                }
              />
            </Tooltip>
            <Tooltip title={isSoundMuted ? tr.sound.unmute : tr.sound.mute}>
              <Button
                shape="circle"
                type="default"
                onClick={toggleSound}
                aria-label={isSoundMuted ? tr.sound.unmute : tr.sound.mute}
                icon={
                  isSoundMuted ? <VolumeX size={18} /> : <Volume2 size={18} />
                }
              />
            </Tooltip>
          </div>
        }
      />

      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="rounded-xl border border-brand-line bg-white p-5 shadow-sm"
      >
        <div className="mb-5">
          <Radio.Group
            value={filter}
            onChange={(e) => setFilter(e.target.value as FilterValue)}
            optionType="button"
            buttonStyle="solid"
          >
            <Radio.Button value="all">{tr.filters.all}</Radio.Button>
            <Radio.Button value="pending">{tr.filters.pending}</Radio.Button>
            <Radio.Button value="in_progress">
              {tr.filters.inProgress}
            </Radio.Button>
            <Radio.Button value="completed">
              {tr.filters.completed}
            </Radio.Button>
          </Radio.Group>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} active paragraph={{ rows: 1 }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            title={filter === "all" ? tr.empty.title : tr.noFilterResults}
            description={tr.empty.description}
          />
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
          >
            {filtered.map((request) => {
              const Icon = typeIcons[request.type];
              return (
                <motion.div
                  key={request.id}
                  variants={slideUp}
                  className="flex flex-col gap-3 rounded-xl border border-brand-line bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-50 text-brand-rust">
                        <Icon size={20} />
                      </span>
                      <div>
                        <p className="font-black text-brand-ink">
                          {tr.types[request.type]}
                        </p>
                        <p className="text-xs font-bold text-brand-tertiary">
                          {formatRelativeTime(request.createdAt, lang)}
                        </p>
                      </div>
                    </div>
                    <Tag color={statusColors[request.status]}>
                      {tr.statuses[statusLabelKeys[request.status]]}
                    </Tag>
                  </div>

                  <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                    <Bell size={14} className="text-brand-tertiary" />
                    <span dir="ltr">{request.tableCode}</span>
                  </div>

                  {request.status !== "completed" && (
                    <div className="mt-1 flex gap-2">
                      {request.status === "pending" && (
                        <Button
                          size="small"
                          onClick={() => void handleMarkInProgress(request.id)}
                          disabled={isUpdating}
                        >
                          {tr.actions.markInProgress}
                        </Button>
                      )}
                      <Button
                        size="small"
                        type="primary"
                        onClick={() => void handleMarkCompleted(request.id)}
                        disabled={isUpdating}
                      >
                        {tr.actions.markCompleted}
                      </Button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </motion.div>
    </>
  );
}
