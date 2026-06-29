import Link from "next/link";
import { Sparkles } from "lucide-react";

export function RestaurantFooter() {
  return (
    <footer className="mt-4 border-t border-slate-950/5 bg-white py-8 text-center">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 transition hover:text-brand-orange"
      >
        <span className="grid h-6 w-6 place-items-center rounded-lg bg-brand-ink text-white">
          <Sparkles size={12} />
        </span>
        Powered by MenuFlow
      </Link>
    </footer>
  );
}
