import { Card } from "antd";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: ReactNode;
  icon: LucideIcon;
  tone?: string;
  detail?: ReactNode;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  tone = "bg-orange-50 text-brand-rust",
  detail,
}: StatCardProps) {
  return (
    <Card className="border-brand-line shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          {detail ? (
            <div className="mb-5 text-xs font-black text-brand-tertiary">
              {detail}
            </div>
          ) : null}
          <p className="text-sm font-bold text-brand-tertiary">{title}</p>
          <p className="mt-1 text-2xl font-black tabular-nums text-brand-ink">
            {value}
          </p>
        </div>
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${tone}`}>
          <Icon size={21} />
        </span>
      </div>
    </Card>
  );
}
