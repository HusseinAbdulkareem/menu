import { useEffect, useRef, useState } from "react";
import { Alert, Button, Card, Input, Skeleton, Switch, Tag, message } from "antd";
import { motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  FileCode2,
  Info,
  Palette,
  Printer,
} from "lucide-react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { StatCard } from "@/components/DashboardCards";
import { slideUp, staggerContainer } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useAnalyticsStore } from "@/store/useAnalyticsStore";
import { useRestaurantSettingsStore } from "@/store/useRestaurantSettingsStore";

const CLIENT_URL =
  (import.meta.env.VITE_CLIENT_URL as string | undefined) ??
  "http://localhost:3000";

export function QrPage() {
  const { t } = useTranslation();
  const tq = t.qr;
  const q = tq.management;

  const restaurant = useRestaurantSettingsStore((s) => s.restaurant);
  const isLoadingRestaurant = useRestaurantSettingsStore((s) => s.isLoading);
  const fetchRestaurant = useRestaurantSettingsStore((s) => s.fetchRestaurant);

  const summary = useAnalyticsStore((s) => s.summary);
  const isLoadingAnalytics = useAnalyticsStore((s) => s.isLoading);
  const fetchMenuVisits = useAnalyticsStore((s) => s.fetchMenuVisits);

  useEffect(() => {
    void fetchRestaurant();
    void fetchMenuVisits(30);
  }, [fetchMenuVisits, fetchRestaurant]);

  const slug = restaurant?.slug ?? "";
  const restaurantName = restaurant?.nameAr ?? restaurant?.nameEn ?? "";
  const menuUrl = slug ? `${CLIENT_URL}/menu/${slug}` : "";

  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const [copying, setCopying] = useState(false);

  const copyLink = async () => {
    if (!menuUrl) return;
    setCopying(true);
    try {
      await navigator.clipboard.writeText(menuUrl);
      void message.success(tq.toast.copied);
    } finally {
      setCopying(false);
    }
  };

  const downloadPng = () => {
    const canvas = canvasWrapRef.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `${slug}-qr.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const downloadSvg = () => {
    const svgEl = svgWrapRef.current?.querySelector("svg");
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgEl);
    const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = `${slug}-qr.svg`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  const printQr = () => {
    const canvas = canvasWrapRef.current?.querySelector("canvas");
    if (!canvas) return;
    const imgData = canvas.toDataURL("image/png");
    const win = window.open("", "_blank", "width=600,height=700");
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>QR Code - ${restaurantName}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: Arial, sans-serif; gap: 20px; }
            .name { font-size: 26px; font-weight: 900; color: #1A1C1E; }
            .url { font-size: 11px; color: #6B7280; max-width: 280px; text-align: center; word-break: break-all; }
            .hint { font-size: 12px; color: #9CA3AF; }
            img { width: 280px; height: 280px; display: block; }
          </style>
        </head>
        <body>
          <p class="name">${restaurantName}</p>
          <img src="${imgData}" alt="QR Code" />
          <p class="url">${menuUrl}</p>
          <p class="hint">${tq.printScan}</p>
          <script>window.onload = function() { window.print(); }</script>
        </body>
      </html>
    `);
    win.document.close();
  };

  if (isLoadingRestaurant && !restaurant) {
    return (
      <>
        <DashboardPageHeader title={q.pageTitle} description={q.pageDescription} />
        <div className="grid gap-6 lg:grid-cols-[330px_1fr]">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} active className="rounded-xl" paragraph={{ rows: 5 }} />
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <DashboardPageHeader title={q.pageTitle} description={q.pageDescription} />

      {!isLoadingRestaurant && !slug && (
        <Alert type="warning" showIcon message={tq.noSlug} className="mb-6 rounded-xl" />
      )}

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-6 xl:grid-cols-[330px_1fr]"
      >
        <div className="space-y-6">
          <motion.div variants={slideUp}>
            <Card className="border-brand-line shadow-sm">
              <div className="rounded-xl border border-brand-line bg-[#FFF9F5] p-5">
                <div
                  ref={canvasWrapRef}
                  className="grid min-h-[230px] place-items-center rounded-lg border border-dashed border-brand-orange/45 bg-white"
                >
                  {menuUrl ? (
                    <QRCodeCanvas
                      value={menuUrl}
                      size={172}
                      bgColor="#ffffff"
                      fgColor="#1A1C1E"
                      includeMargin
                    />
                  ) : (
                    <div className="h-[172px] w-[172px] rounded-lg bg-slate-100" />
                  )}
                </div>
                <div ref={svgWrapRef} className="hidden">
                  {menuUrl ? (
                    <QRCodeSVG
                      value={menuUrl}
                      size={172}
                      bgColor="#ffffff"
                      fgColor="#1A1C1E"
                      includeMargin
                    />
                  ) : null}
                </div>
              </div>

              <p className="mt-5 text-center text-xs font-black uppercase tracking-widest text-brand-tertiary">
                {q.primaryUrl}
              </p>
              <Input
                value={menuUrl}
                readOnly
                suffix={
                  <Button
                    type="text"
                    size="small"
                    icon={<Copy size={15} />}
                    loading={copying}
                    disabled={!menuUrl}
                    onClick={() => void copyLink()}
                  />
                }
                className="mt-3 text-center font-black text-brand-rust"
                dir="ltr"
              />
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Button type="primary" icon={<Download size={16} />} disabled={!menuUrl} onClick={downloadPng}>
                  PNG
                </Button>
                <Button icon={<FileCode2 size={16} />} disabled={!menuUrl} onClick={downloadSvg}>
                  SVG
                </Button>
              </div>
              <Button className="mt-3" block icon={<Printer size={16} />} disabled={!menuUrl} onClick={printQr}>
                {tq.print}
              </Button>
            </Card>
          </motion.div>

          <motion.div variants={slideUp}>
            <Card className="border-brand-line shadow-sm">
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-green-50 text-green-600">
                  <CheckCircle2 size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-black text-brand-ink">{q.statusTitle}</p>
                  <p className="truncate text-sm font-semibold text-brand-tertiary" dir="ltr">
                    {menuUrl || tq.noSlug}
                  </p>
                </div>
                {menuUrl ? <Tag color="success" className="m-0 font-black">{q.statusActive}</Tag> : null}
              </div>
            </Card>
          </motion.div>
        </div>

        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-3">
            {isLoadingAnalytics && !summary ? (
              [0, 1, 2].map((i) => (
                <Card key={i} className="border-brand-line shadow-sm">
                  <Skeleton active paragraph={{ rows: 1 }} />
                </Card>
              ))
            ) : (
              <>
                <StatCard title={q.totalVisits} value={(summary?.total ?? 0).toLocaleString()} icon={Eye} />
                <StatCard title={q.today} value={(summary?.today ?? 0).toLocaleString()} icon={CalendarDays} tone="bg-blue-50 text-blue-600" />
                <StatCard title={q.thisMonth} value={(summary?.thisMonth ?? 0).toLocaleString()} icon={CalendarDays} tone="bg-green-50 text-green-600" />
              </>
            )}
          </div>

          <motion.div variants={slideUp}>
            <Card
              title={<span className="flex items-center gap-2 font-black"><Info size={17} className="text-brand-rust" /> {q.howTo}</span>}
              className="border-brand-line shadow-sm"
            >
              <div className="grid gap-6 md:grid-cols-2">
                {q.steps.map(([num, title, desc]) => (
                  <div key={num} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-orange-100 font-black text-brand-rust">
                      {num}
                    </span>
                    <div>
                      <p className="font-black text-brand-ink">{title}</p>
                      <p className="mt-1 text-sm font-semibold leading-6 text-brand-tertiary">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div variants={slideUp}>
            <Card
              title={
                <span className="flex items-center gap-2 font-black">
                  <Palette size={17} className="text-brand-rust" />
                  {q.customizationTitle}
                  <Tag className="m-0 ms-2" color="default">{q.comingSoon}</Tag>
                </span>
              }
              className="border-brand-line shadow-sm"
            >
              <p className="mb-4 text-sm font-semibold leading-6 text-brand-tertiary">
                {q.customizationDescription}
              </p>
              <div className="grid gap-4 text-sm font-bold text-brand-ink md:grid-cols-3">
                <label className="flex items-center justify-between gap-3 rounded-lg border border-brand-line p-3">
                  {q.statusActive}
                  <Switch disabled />
                </label>
                <label className="flex items-center justify-between gap-3 rounded-lg border border-brand-line p-3">
                  PNG
                  <Switch disabled />
                </label>
                <label className="flex items-center justify-between gap-3 rounded-lg border border-brand-line p-3">
                  SVG
                  <Switch disabled />
                </label>
              </div>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
