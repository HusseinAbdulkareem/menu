import { Sparkles } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50" dir="rtl">
      <div className="flex flex-col items-center gap-4">
        <span className="grid h-14 w-14 animate-pulse place-items-center rounded-2xl bg-brand-ink text-brand-amber shadow-premium">
          <Sparkles size={26} />
        </span>
        <p className="text-sm font-bold text-slate-500">MenuFlow</p>
      </div>
    </div>
  );
}
