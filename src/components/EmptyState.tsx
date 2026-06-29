import type { ReactNode } from "react";
import { Button } from "antd";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  };
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-slate-100 text-slate-400">
        <Inbox size={32} />
      </div>
      <h3 className="text-lg font-black text-brand-ink">{title}</h3>
      <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">{description}</p>
      {action && (
        <Button
          type="primary"
          className="mt-6"
          icon={action.icon}
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
