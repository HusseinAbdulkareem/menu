import { useEffect } from "react";
import { Button, Card, Skeleton, Tag, message } from "antd";
import { motion } from "framer-motion";
import { CheckCircle2, Palette } from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { templates } from "@/data/templates";
import { cardHover, slideUp, staggerContainer } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useRestaurantSettingsStore } from "@/store/useRestaurantSettingsStore";

export function TemplatesPage() {
  const { t, lang } = useTranslation();
  const tm = t.templates;

  const restaurant = useRestaurantSettingsStore((s) => s.restaurant);
  const isLoading = useRestaurantSettingsStore((s) => s.isLoading);
  const isSaving = useRestaurantSettingsStore((s) => s.isSaving);
  const fetchRestaurant = useRestaurantSettingsStore((s) => s.fetchRestaurant);
  const updateRestaurant = useRestaurantSettingsStore((s) => s.updateRestaurant);

  useEffect(() => {
    void fetchRestaurant();
  }, [fetchRestaurant]);

  const selectedTemplateId = restaurant?.selectedTemplateId ?? null;

  const handleSelect = async (slug: string) => {
    if (slug === selectedTemplateId) return;
    try {
      await updateRestaurant({ selectedTemplateId: slug });
      void message.success(tm.toast.applied);
    } catch {
      void message.error(t.errors.generic);
    }
  };

  if (isLoading && !restaurant) {
    return (
      <>
        <DashboardPageHeader title={tm.pageTitle} description={tm.pageDesc} />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} active className="rounded-3xl" />
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <DashboardPageHeader title={tm.pageTitle} description={tm.pageDesc} />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      >
        {templates.map((template) => {
          const active = selectedTemplateId === template.slug;
          const desc = lang === "ar" ? template.description : template.descriptionEn;
          return (
            <motion.div key={template.slug} variants={slideUp} whileHover={cardHover}>
              <Card
                className={`h-full border-slate-950/5 shadow-sm transition ${active ? "ring-2 ring-brand-orange" : ""}`}
              >
                {/* Template preview swatch */}
                <div
                  className={`relative h-52 overflow-hidden rounded-[22px] bg-gradient-to-br ${template.colors.palette} p-5 text-white`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(255,255,255,0.28),transparent_30%)]" />
                  <div className="relative flex h-full flex-col justify-between rounded-[18px] border border-white/20 bg-white/12 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black">{template.category}</span>
                      <Palette size={22} />
                    </div>
                    <div>
                      <p className="text-2xl font-black">{template.name}</p>
                      <div className="mt-3 h-2 w-28 rounded-full bg-white/70" />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="mt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-black text-brand-ink">{template.name}</h3>
                    {active && (
                      <Tag className="m-0 rounded-full border-orange-100 bg-orange-50 font-black text-brand-orange">
                        <CheckCircle2 size={14} className="me-1 inline" />
                        {tm.active}
                      </Tag>
                    )}
                  </div>
                  <p className="mt-3 leading-7 text-slate-600">{desc}</p>
                </div>

                <Button
                  className="mt-6"
                  block
                  type={active ? "default" : "primary"}
                  loading={isSaving}
                  onClick={() => handleSelect(template.slug)}
                >
                  {active ? tm.currentTemplate : tm.useTemplate}
                </Button>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </>
  );
}
