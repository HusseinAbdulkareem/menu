import { Button, Card } from "antd";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { cardHover } from "@/lib/animations";
import type { MenuTemplate } from "@/data/templates";

interface TemplateCardProps {
  template: MenuTemplate;
  description: string;
  isSelected: boolean;
  isPending: boolean;
  isSelectDisabled: boolean;
  onPreview: () => void;
  onSelect: () => void;
  previewLabel: string;
  selectLabel: string;
  currentLabel: string;
}

export function TemplateCard({
  template,
  description,
  isSelected,
  isPending,
  isSelectDisabled,
  onPreview,
  onSelect,
  previewLabel,
  selectLabel,
  currentLabel,
}: TemplateCardProps) {
  return (
    <motion.div whileHover={cardHover} className="h-full">
      <Card
        className={`h-full overflow-hidden shadow-sm transition ${
          isSelected
            ? "border-2 border-brand-orange ring-2 ring-brand-orange/25"
            : "border-brand-line"
        }`}
        styles={{ body: { padding: 0 } }}
      >
        <div className={`h-40 bg-gradient-to-br ${template.colors.palette}`} />
        <div className="p-5">
          <div className="flex items-center gap-2">
            <h3 className="min-w-0 flex-1 truncate text-lg font-black text-brand-ink">
              {template.name}
            </h3>
            {isSelected ? (
              <CheckCircle2 size={18} className="shrink-0 text-brand-rust" />
            ) : null}
          </div>
          <p className="mt-2 line-clamp-2 text-sm font-semibold leading-6 text-brand-tertiary">
            {description}
          </p>
          <div className="mt-5 flex gap-3">
            <Button className="flex-1" onClick={onPreview}>
              {previewLabel}
            </Button>
            <Button
              className="flex-1"
              type={isSelected ? "default" : "primary"}
              disabled={isSelected || isSelectDisabled}
              loading={isPending}
              onClick={onSelect}
            >
              {isSelected ? currentLabel : selectLabel}
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
