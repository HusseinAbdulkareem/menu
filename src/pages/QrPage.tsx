import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Input,
  Radio,
  Skeleton,
  Switch,
  Tag,
  message,
} from "antd";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Copy,
  Download,
  Eye,
  FileCode2,
  Info,
  Printer,
} from "lucide-react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { slideUp, staggerContainer } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useRestaurantSettingsStore } from "@/store/useRestaurantSettingsStore";

const CLIENT_URL =
  (import.meta.env.VITE_CLIENT_URL as string | undefined) ??
  "http://localhost:3000";

export function QrPage() {
  const { t, lang } = useTranslation();
  const tq = t.qr;
  const copy =
    lang === "ar"
      ? {
          pageTitle: "إدارة رمز QR",
          pageDescription: "صمّم وخصص وأدر الوصول إلى قوائمك الرقمية.",
          primaryUrl: "رابط القائمة الرئيسي",
          statusTitle: "حالة رمز QR",
          statusDesc: "نشط ويتابع عمليات المسح",
          active: "نشط",
          howTo: "كيفية استخدام رمز QR",
          designStyle: "نمط التصميم",
          classicSquare: "مربع كلاسيكي",
          roundedDots: "نقاط مستديرة",
          branding: "الهوية",
          showLogo: "إظهار الشعار في الوسط",
          usePrimary: "استخدام اللون الأساسي",
          customLabel: "تسمية مخصصة للمسح",
          scans: "2,482 عملية مسح",
          scansDesc:
            "إجمالي عمليات المسح خلال آخر 30 يوماً. زيادة 12% عن الشهر الماضي.",
          steps: [
            [
              "1",
              "تنزيل الملفات",
              "اختر PNG أو SVG للحصول على ملفات عالية الجودة للطباعة.",
            ],
            [
              "2",
              "تصميم المطبوعات",
              "ضع رمز QR على الطاولات أو الملصقات أو بطاقات القائمة الورقية.",
            ],
            [
              "3",
              "اختبار الوضوح",
              "تأكد من وجود تباين وإضاءة كافية حتى تلتقط الكاميرات الرمز.",
            ],
            [
              "4",
              "متابعة المسح",
              "راقب لوحة التحكم لمعرفة بيانات التفاعل مع القائمة لحظياً.",
            ],
          ],
        }
      : {
          pageTitle: "QR Code Management",
          pageDescription:
            "Design, customize, and manage access to your digital menus.",
          primaryUrl: "Primary Menu URL",
          statusTitle: "QR Code Status",
          statusDesc: "Active and tracking scans",
          active: "ACTIVE",
          howTo: "How to use your QR Code",
          designStyle: "Design Style",
          classicSquare: "Classic Square",
          roundedDots: "Rounded Dots",
          branding: "Branding",
          showLogo: "Show Logo in center",
          usePrimary: "Use Primary Color",
          customLabel: "Custom Scan Label",
          scans: "2,482 Scans",
          scansDesc:
            "Total scans in the last 30 days. Increasing by 12% from last month.",
          steps: [
            [
              "1",
              "Download Assets",
              "Select between PNG or SVG for high-quality print formats.",
            ],
            [
              "2",
              "Design Printables",
              "Place the QR code on table tents, window stickers, or physical menu cards.",
            ],
            [
              "3",
              "Test Visibility",
              "Ensure there is enough contrast and light for cameras to detect the code.",
            ],
            [
              "4",
              "Track Scans",
              "Monitor your dashboard to see real-time data on menu interactions.",
            ],
          ],
        };

  const restaurant = useRestaurantSettingsStore((s) => s.restaurant);
  const isLoading = useRestaurantSettingsStore((s) => s.isLoading);
  const fetchRestaurant = useRestaurantSettingsStore((s) => s.fetchRestaurant);

  useEffect(() => {
    void fetchRestaurant();
  }, [fetchRestaurant]);

  const slug = restaurant?.slug ?? "";
  const restaurantName = restaurant?.nameAr ?? restaurant?.nameEn ?? "";
  const menuUrl = slug ? `${CLIENT_URL}/menu/${slug}` : "";
  const displayUrl = slug ? `menuflow.app/${slug}` : "menuflow.app/menu";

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

  if (isLoading && !restaurant) {
    return (
      <>
        <DashboardPageHeader
          title={tq.pageTitle}
          description={tq.pageDescription}
        />
        <div className="grid gap-6 lg:grid-cols-[330px_1fr]">
          {[0, 1, 2].map((i) => (
            <Skeleton
              key={i}
              active
              className="rounded-xl"
              paragraph={{ rows: 5 }}
            />
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <DashboardPageHeader
        title={copy.pageTitle}
        description={copy.pageDescription}
      />

      {!isLoading && !slug && (
        <Alert
          type="warning"
          showIcon
          message={tq.noSlug}
          className="mb-6 rounded-xl"
        />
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
                {copy.primaryUrl}
              </p>
              <Input
                value={displayUrl}
                readOnly
                suffix={
                  <Button
                    type="text"
                    size="small"
                    icon={<Copy size={15} />}
                    loading={copying}
                    onClick={() => void copyLink()}
                  />
                }
                className="mt-3 text-center font-black text-brand-rust"
                dir="ltr"
              />
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Button
                  type="primary"
                  icon={<Download size={16} />}
                  disabled={!menuUrl}
                  onClick={downloadPng}
                >
                  PNG
                </Button>
                <Button
                  icon={<FileCode2 size={16} />}
                  disabled={!menuUrl}
                  onClick={downloadSvg}
                >
                  SVG
                </Button>
              </div>
              <Button
                className="mt-3"
                block
                icon={<Printer size={16} />}
                disabled={!menuUrl}
                onClick={printQr}
              >
                {tq.print}
              </Button>
            </Card>
          </motion.div>

          <motion.div variants={slideUp}>
            <Card className="border-brand-line shadow-sm"></Card>
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div variants={slideUp}>
            <Card
              title={
                <span className="flex items-center gap-2 font-black">
                  <Info size={17} className="text-brand-rust" /> {copy.howTo}
                </span>
              }
              className="border-brand-line shadow-sm"
            >
              <div className="grid gap-6 md:grid-cols-2">
                {copy.steps.map(([num, title, desc]) => (
                  <div key={num} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-orange-100 font-black text-brand-rust">
                      {num}
                    </span>
                    <div>
                      <p className="font-black text-brand-ink">{title}</p>
                      <p className="mt-1 text-sm font-semibold leading-6 text-brand-tertiary">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
