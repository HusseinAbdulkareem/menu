"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  CircleAlert,
  GlassWater,
  HelpCircle,
  Loader2,
  Receipt,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { MenuLang } from "@/client/types/menu";
import {
  sendTableRequest,
  type TableRequestType,
} from "@/client/services/tableRequests.service";

interface TableRequestsProps {
  restaurantSlug: string;
  tableCode: string;
  lang: MenuLang;
}

const COOLDOWN_MS = 60_000;

const REQUEST_TYPES: { type: TableRequestType; icon: LucideIcon }[] = [
  { type: "waiter", icon: Bell },
  { type: "water", icon: GlassWater },
  { type: "bill", icon: Receipt },
  { type: "help", icon: HelpCircle },
];

const copy = {
  ar: {
    heading: "بحاجة إلى شيء؟",
    subheading: "اطلب من فريقنا مباشرة، وسنكون بجانبك خلال لحظات.",
    buttons: { waiter: "النادل", water: "ماء", bill: "الفاتورة", help: "مساعدة" },
    availableIn: (label: string, seconds: number) =>
      `${label} — متاح خلال ${seconds} ثانية`,
    success: {
      title: "✅ تم إرسال طلبك بنجاح",
      body: "سيصل إليك أحد أفراد الطاقم قريباً.",
    },
    error: {
      title: "تعذر إرسال الطلب",
      body: "حاول مرة أخرى.",
    },
    dismiss: "إغلاق",
  },
  en: {
    heading: "Need something?",
    subheading: "Request it directly from our team — we'll be right with you.",
    buttons: { waiter: "Waiter", water: "Water", bill: "Bill", help: "Help" },
    availableIn: (label: string, seconds: number) =>
      `${label} — available in ${seconds}s`,
    success: {
      title: "✅ Request sent successfully",
      body: "A staff member will assist you shortly.",
    },
    error: {
      title: "Unable to send request.",
      body: "Please try again.",
    },
    dismiss: "Dismiss",
  },
};

type ToastState = { kind: "success" | "error"; id: number } | null;

function remainingSeconds(endAt: number | undefined): number {
  if (!endAt) return 0;
  return Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
}

// Customer-facing "call a staff member" card — sits on the public menu page
// and posts directly to the public table-requests endpoint (no auth). Each
// request type owns its own 60s cooldown so a "Water" tap never blocks
// "Bill"/"Waiter"/"Help".
export function TableRequests({
  restaurantSlug,
  tableCode,
  lang,
}: TableRequestsProps) {
  const isRtl = lang === "ar";
  const t = copy[lang];
  const [cooldownEndAt, setCooldownEndAt] = useState<
    Partial<Record<TableRequestType, number>>
  >({});
  const [loading, setLoading] = useState<Partial<Record<TableRequestType, boolean>>>(
    {},
  );
  const [toast, setToast] = useState<ToastState>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (kind: "success" | "error") => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ kind, id: Date.now() });
    toastTimerRef.current = setTimeout(() => setToast(null), 4200);
  };

  const dismissToast = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  };

  const handleRequest = async (type: TableRequestType) => {
    if (loading[type] || remainingSeconds(cooldownEndAt[type]) > 0) return;

    setLoading((prev) => ({ ...prev, [type]: true }));
    try {
      await sendTableRequest({ restaurantSlug, tableCode, type });
      setCooldownEndAt((prev) => ({ ...prev, [type]: Date.now() + COOLDOWN_MS }));
      showToast("success");
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        try {
          navigator.vibrate(80);
        } catch {
          // Unsupported/blocked — ignore silently.
        }
      }
    } catch {
      showToast("error");
    } finally {
      setLoading((prev) => ({ ...prev, [type]: false }));
    }
  };

  return (
    <section
      aria-label={isRtl ? "طلبات الطاولة" : "Table requests"}
      className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8"
    >
      <div className="rounded-[2rem] border border-white bg-white/88 p-5 shadow-sm backdrop-blur-xl sm:p-6">
        <div className="text-start">
          <h2 className="text-lg font-black tracking-tight text-[#151B18] sm:text-xl">
            {t.heading}
          </h2>
          <p className="mt-1 text-xs font-semibold leading-6 text-slate-500 sm:text-sm">
            {t.subheading}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {REQUEST_TYPES.map(({ type, icon }) => (
            <RequestButton
              key={type}
              type={type}
              icon={icon}
              label={t.buttons[type]}
              isRtl={isRtl}
              loading={!!loading[type]}
              cooldownEndAt={cooldownEndAt[type]}
              availableInLabel={t.availableIn}
              onRequest={handleRequest}
            />
          ))}
        </div>
      </div>

      <RequestToast toast={toast} copy={t} isRtl={isRtl} onDismiss={dismissToast} />
    </section>
  );
}

interface RequestButtonProps {
  type: TableRequestType;
  icon: LucideIcon;
  label: string;
  isRtl: boolean;
  loading: boolean;
  cooldownEndAt: number | undefined;
  availableInLabel: (label: string, seconds: number) => string;
  onRequest: (type: TableRequestType) => void;
}

// Isolated so its own 1s cooldown tick only re-renders this one button —
// the other three request buttons never re-render while this one counts down.
function RequestButton({
  type,
  icon: Icon,
  label,
  loading,
  cooldownEndAt,
  availableInLabel,
  onRequest,
}: RequestButtonProps) {
  const [remaining, setRemaining] = useState(() => remainingSeconds(cooldownEndAt));

  useEffect(() => {
    setRemaining(remainingSeconds(cooldownEndAt));
    if (!cooldownEndAt) return;

    const interval = setInterval(() => {
      const next = remainingSeconds(cooldownEndAt);
      setRemaining(next);
      if (next <= 0) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, [cooldownEndAt]);

  const onCooldown = remaining > 0;
  const isDisabled = onCooldown || loading;

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading}
      aria-label={onCooldown ? availableInLabel(label, remaining) : label}
      onClick={() => onRequest(type)}
      className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border px-3 py-3.5 text-xs font-black outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2 ${
        isDisabled
          ? "cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400"
          : "border-slate-200 bg-white text-[#10231D] hover:border-[#0A4F39]/30 hover:bg-[#0A4F39]/5"
      }`}
    >
      {loading ? (
        <Loader2 size={20} className="animate-spin" aria-hidden="true" />
      ) : onCooldown ? (
        <span dir="ltr" className="tabular-nums">
          {remaining}s
        </span>
      ) : (
        <>
          <Icon size={20} aria-hidden="true" />
          {label}
        </>
      )}
    </button>
  );
}

interface RequestToastProps {
  toast: ToastState;
  copy: (typeof copy)["ar"];
  isRtl: boolean;
  onDismiss: () => void;
}

function RequestToast({ toast, copy: t, isRtl, onDismiss }: RequestToastProps) {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center px-4"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 16px)" }}
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            dir={isRtl ? "rtl" : "ltr"}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border p-4 shadow-premium backdrop-blur-xl ${
              toast.kind === "success"
                ? "border-emerald-100 bg-white/95"
                : "border-rose-100 bg-white/95"
            }`}
          >
            <span
              aria-hidden="true"
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                toast.kind === "success"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-rose-50 text-rose-600"
              }`}
            >
              {toast.kind === "success" ? (
                <SuccessCheckIcon />
              ) : (
                <CircleAlert size={18} />
              )}
            </span>

            <div className="min-w-0 flex-1 text-start">
              <p className="text-sm font-black leading-tight text-[#151B18]">
                {toast.kind === "success" ? t.success.title : t.error.title}
              </p>
              <p className="mt-1 text-xs font-semibold leading-5 text-slate-500">
                {toast.kind === "success" ? t.success.body : t.error.body}
              </p>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label={t.dismiss}
              className="shrink-0 rounded-full p-1 text-slate-400 outline-none transition-colors duration-150 hover:bg-slate-100 hover:text-slate-600 focus-visible:ring-2 focus-visible:ring-[#0A4F39]"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Small draw-on checkmark — pure SVG + framer-motion, no external animation
// library. Respects prefers-reduced-motion globally via globals.css, which
// forces all animation/transition durations to ~0 for */*::before/*::after.
function SuccessCheckIcon() {
  return (
    <motion.svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      initial="hidden"
      animate="visible"
    >
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="2"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 0.4, ease: "easeOut" },
          },
        }}
      />
      <motion.path
        d="M7.5 12.5l3 3 6-6.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0 },
          visible: {
            pathLength: 1,
            transition: { duration: 0.35, ease: "easeOut", delay: 0.25 },
          },
        }}
      />
    </motion.svg>
  );
}
