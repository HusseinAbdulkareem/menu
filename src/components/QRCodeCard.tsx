import { useRef } from "react";
import { Button, message } from "antd";
import { Copy, Download, QrCode } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { useTranslation } from "@/lib/i18n";

interface QRCodeCardProps {
  title: string;
  url: string;
}

export function QRCodeCard({ title, url }: QRCodeCardProps) {
  const { t } = useTranslation();
  const q = t.qr;
  const canvasRef = useRef<HTMLDivElement>(null);

  const downloadQr = () => {
    const canvas = canvasRef.current?.querySelector("canvas");
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `${title.replace(/\s+/g, "-").toLowerCase()}-qr.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const copyUrl = async () => {
    await navigator.clipboard.writeText(url);
    message.success(q.toast.copied);
  };

  return (
    <div className="rounded-[24px] border border-slate-950/5 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="font-black text-brand-ink">{title}</p>
          <p className="mt-1 max-w-56 truncate text-xs font-bold text-slate-500">{url}</p>
        </div>
        <QrCode className="text-brand-orange" size={22} />
      </div>
      <div ref={canvasRef} className="grid place-items-center rounded-2xl bg-slate-50 p-4">
        <QRCodeCanvas value={url} size={132} bgColor="#ffffff" fgColor="#111827" includeMargin />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button icon={<Download size={16} />} onClick={downloadQr}>
          {q.downloadQr}
        </Button>
        <Button icon={<Copy size={16} />} onClick={copyUrl}>
          {q.copyLink}
        </Button>
      </div>
    </div>
  );
}
