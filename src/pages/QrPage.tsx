import { useEffect, useRef, useState } from "react";
import { Alert, Button, Card, Input, Skeleton, message } from "antd";
import { motion } from "framer-motion";
import { Copy, Download, ExternalLink, FileCode2, Info, Printer } from "lucide-react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { slideUp, staggerContainer } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useRestaurantSettingsStore } from "@/store/useRestaurantSettingsStore";

const CLIENT_URL = (import.meta.env.VITE_CLIENT_URL as string | undefined) ?? "http://localhost:3000";

export function QrPage() {
  const { t } = useTranslation();
  const tq = t.qr;

  // useRestaurantSettingsStore always fetches fresh data from GET /restaurants/me,
  // so restaurant.slug is guaranteed to reflect the current value in the database.
  const restaurant = useRestaurantSettingsStore((s) => s.restaurant);
  const isLoading = useRestaurantSettingsStore((s) => s.isLoading);
  const fetchRestaurant = useRestaurantSettingsStore((s) => s.fetchRestaurant);

  useEffect(() => {
    void fetchRestaurant();
  }, [fetchRestaurant]);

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

  const openMenu = () => {
    if (menuUrl) window.open(menuUrl, "_blank");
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
          <title>QR Code — ${restaurantName}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
              background: #fff;
              gap: 20px;
            }
            .name { font-size: 26px; font-weight: 900; color: #111827; }
            .url { font-size: 11px; color: #64748b; max-width: 280px; text-align: center; word-break: break-all; }
            .hint { font-size: 12px; color: #94a3b8; }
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

  if (isLoading && !restaurant) {
    return (
      <>
        <DashboardPageHeader title={tq.pageTitle} description={tq.pageDescription} />
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <Skeleton active className="rounded-3xl" paragraph={{ rows: 3 }} />
            <Skeleton active className="rounded-3xl" paragraph={{ rows: 4 }} />
          </div>
          <div className="space-y-6">
            <Skeleton active className="rounded-3xl" paragraph={{ rows: 6 }} />
            <Skeleton active className="rounded-3xl" paragraph={{ rows: 4 }} />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <DashboardPageHeader title={tq.pageTitle} description={tq.pageDescription} />

      {!isLoading && !slug && (
        <Alert
          type="warning"
          showIcon
          message={tq.noSlug}
          className="mb-6 rounded-2xl"
        />
      )}

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-6 lg:grid-cols-[1fr_320px]"
      >
        {/* Left column: URL + Instructions */}
        <div className="space-y-6">
          {/* Section 1 — Restaurant URL */}
          <motion.div variants={slideUp}>
            <Card className="border-slate-950/5 shadow-sm" styles={{ body: { padding: 24 } }}>
              <p className="mb-4 text-lg font-black text-brand-ink">{tq.urlSectionTitle}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Input
                  value={menuUrl}
                  readOnly
                  size="large"
                  className="flex-1 rounded-xl font-mono text-sm"
                />
                <Button
                  size="large"
                  icon={<Copy size={16} />}
                  loading={copying}
                  disabled={!menuUrl}
                  onClick={() => void copyLink()}
                >
                  {tq.copyLink}
                </Button>
                <Button
                  size="large"
                  type="primary"
                  icon={<ExternalLink size={16} />}
                  disabled={!menuUrl}
                  onClick={openMenu}
                >
                  {tq.openMenu}
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Section 4 — Instructions */}
          <motion.div variants={slideUp}>
            <Card
              className="border-slate-950/5 shadow-sm"
              styles={{ body: { padding: 24, background: "rgba(249,115,22,0.04)" } }}
            >
              <div className="flex gap-4">
                <Info size={20} className="mt-0.5 shrink-0 text-brand-orange" />
                <div>
                  <p className="font-black text-brand-ink">{tq.instructionsTitle}</p>
                  <p className="mt-3 leading-7 text-slate-700" dir="rtl">
                    {tq.instructionsBodyAr}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-500" dir="ltr">
                    {tq.instructionsBodyEn}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Right column: QR Preview + Actions */}
        <div className="space-y-6">
          {/* Section 2 — QR Preview */}
          <motion.div variants={slideUp}>
            <Card className="border-slate-950/5 shadow-sm" styles={{ body: { padding: 24 } }}>
              <p className="mb-4 text-center text-lg font-black text-brand-ink">
                {tq.qrPreviewTitle}
              </p>
              {menuUrl ? (
                <>
                  <div
                    ref={canvasWrapRef}
                    className="grid place-items-center rounded-2xl bg-slate-50 p-6"
                  >
                    <QRCodeCanvas
                      value={menuUrl}
                      size={220}
                      bgColor="#ffffff"
                      fgColor="#111827"
                      includeMargin
                    />
                  </div>

                  {/* Hidden SVG used only for SVG download */}
                  <div ref={svgWrapRef} className="hidden">
                    <QRCodeSVG
                      value={menuUrl}
                      size={220}
                      bgColor="#ffffff"
                      fgColor="#111827"
                      includeMargin
                    />
                  </div>

                  {restaurantName && (
                    <p className="mt-3 text-center text-sm font-bold text-slate-500">
                      {restaurantName}
                    </p>
                  )}
                </>
              ) : (
                <div className="grid place-items-center rounded-2xl bg-slate-50 py-14">
                  <div className="h-[220px] w-[220px] rounded-2xl bg-slate-200" />
                </div>
              )}
            </Card>
          </motion.div>

          {/* Section 3 — Actions */}
          <motion.div variants={slideUp}>
            <Card className="border-slate-950/5 shadow-sm" styles={{ body: { padding: 24 } }}>
              <p className="mb-4 text-lg font-black text-brand-ink">{tq.actionsTitle}</p>
              <div className="grid gap-3">
                <Button
                  block
                  size="large"
                  icon={<Download size={16} />}
                  disabled={!menuUrl}
                  onClick={downloadPng}
                >
                  {tq.downloadPng}
                </Button>
                <Button
                  block
                  size="large"
                  icon={<FileCode2 size={16} />}
                  disabled={!menuUrl}
                  onClick={downloadSvg}
                >
                  {tq.downloadSvg}
                </Button>
                <Button
                  block
                  size="large"
                  icon={<Printer size={16} />}
                  disabled={!menuUrl}
                  onClick={printQr}
                >
                  {tq.print}
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
