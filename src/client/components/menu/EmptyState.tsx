import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { SearchX } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface EmptyStateProps {
  icon?: LucideIcon;
  title: ReactNode;
  description?: ReactNode;
  action?: EmptyStateAction;
  className?: string;
}

// Shared premium empty state: same card treatment (icon chip, radial glow,
// title, description, optional action) used for every "nothing here" moment
// across the public menu — no products, no search results, empty category,
// restaurant not found, and the network-error boundary.
export function EmptyState({
  icon: Icon = SearchX,
  title,
  description,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className={`relative overflow-hidden rounded-[2rem] border border-white bg-white/88 p-8 text-center shadow-sm backdrop-blur-xl sm:p-10 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(10,79,57,0.1)_0%,rgba(10,79,57,0)_70%)]"
      />
      <div
        aria-hidden="true"
        className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#0A4F39] text-[#FFD85C] shadow-sm"
      >
        <Icon size={26} />
      </div>

      <p className="relative mx-auto mt-5 max-w-md text-xl font-black leading-tight text-[#083D2E] sm:text-2xl">
        {title}
      </p>

      {description && (
        <p className="relative mx-auto mt-2 max-w-md text-sm font-semibold leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}

      {action &&
        (action.href ? (
          <Link
            href={action.href}
            className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#0A4F39] px-6 py-3 text-sm font-black text-white shadow-sm transition-colors duration-150 hover:bg-[#083D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2"
          >
            {action.label}
          </Link>
        ) : (
          <button
            type="button"
            onClick={action.onClick}
            className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#0A4F39] px-6 py-3 text-sm font-black text-white shadow-sm transition-colors duration-150 hover:bg-[#083D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2"
          >
            {action.label}
          </button>
        ))}
    </div>
  );
}
