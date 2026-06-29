import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { slideUp } from "@/lib/animations";

interface DashboardPageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function DashboardPageHeader({ title, description, action }: DashboardPageHeaderProps) {
  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      animate="visible"
      className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
    >
      <div>
        <h2 className="text-3xl font-black text-brand-ink sm:text-4xl">{title}</h2>
        <p className="mt-2 max-w-2xl leading-7 text-slate-600">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </motion.div>
  );
}
