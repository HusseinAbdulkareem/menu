import { useEffect } from "react";
import { Button, Card, Skeleton, Tag, message } from "antd";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Filter, Plus } from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { templates } from "@/data/templates";
import { cardHover, slideUp, staggerContainer } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useRestaurantSettingsStore } from "@/store/useRestaurantSettingsStore";

export function TemplatesPage() {
  const { t, lang } = useTranslation();
  const tm = t.templates;
  const copy = lang === "ar"
    ? {
        pageTitle: "قوالب المنيو",
        pageDesc: "اختر قالباً احترافياً للبدء بسرعة. كل قالب قابل للتخصيص بالكامل ليناسب هوية مطعمك.",
        filter: "فلترة",
        customCanvas: "تصميم مخصص",
        trending: "رائج",
        heroTitle: "متوسطي عصري",
        heroDesc: "تخطيط واضح عالي التباين مناسب للأطباق المشتركة والصور الحيوية.",
        useTemplate: "استخدام القالب",
        livePreview: "معاينة مباشرة",
        layouts: "تخطيطات",
        getStarted: "ابدأ الآن",
        uniquePrefix: "تحتاج شيئاً مخصصاً بالكامل؟",
        uniqueLink: "تواصل مع فريق التصميم",
        uniqueSuffix: "لبناء قالب خاص مطابق لإرشادات علامتك.",
      }
    : {
        pageTitle: "Menu Templates",
        pageDesc: "Select a professionally designed base to jumpstart your menu creation. Each template is fully customizable to your brand's unique flavor.",
        filter: "Filter",
        customCanvas: "Custom Canvas",
        trending: "Trending",
        heroTitle: "Modern Mediterranean",
        heroDesc: "A clean, high-contrast layout optimized for artisanal sharing plates and vibrant culinary photography.",
        useTemplate: "Use Template",
        livePreview: "Live Preview",
        layouts: "Layouts",
        getStarted: "Get Started",
        uniquePrefix: "Need something completely unique?",
        uniqueLink: "Contact our design studio",
        uniqueSuffix: "to build a bespoke template tailored precisely to your brand guidelines.",
      };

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
            <Skeleton key={i} active className="rounded-xl" />
          ))}
        </div>
      </>
    );
  }

  const heroTemplate = templates[0];
  const sideTemplates = templates.slice(1, 3);

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <DashboardPageHeader title={copy.pageTitle} description={copy.pageDesc} />
        <div className="flex shrink-0 gap-3">
          <Button size="large" icon={<Filter size={17} />} className="bg-brand-ink text-white hover:!border-brand-ink hover:!text-brand-ink">
            {copy.filter}
          </Button>
          <Button type="primary" size="large" icon={<Plus size={17} />}>
            {copy.customCanvas}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_250px]">
        <motion.div variants={slideUp} initial="hidden" animate="visible">
          <Card className="overflow-hidden border-brand-line shadow-sm" styles={{ body: { padding: 0 } }}>
            <div className={`relative min-h-[285px] overflow-hidden bg-gradient-to-br ${heroTemplate.colors.palette} p-8 text-white`}>
              <div className="absolute inset-0 bg-black/25" />
              <div className="absolute inset-x-10 bottom-7 grid grid-cols-4 gap-4 opacity-45">
                {templates.slice(0, 4).map((template) => (
                  <div key={template.slug} className={`h-20 rounded-lg bg-gradient-to-br ${template.colors.palette}`} />
                ))}
              </div>
              <div className="relative flex min-h-[220px] max-w-2xl flex-col justify-end">
                <Tag className="mb-4 w-fit rounded-full border-white/20 bg-brand-rust font-black text-white">{copy.trending}</Tag>
                <h3 className="text-4xl font-black tracking-tight">{copy.heroTitle}</h3>
                <p className="mt-2 max-w-xl text-base font-bold leading-7 text-white/90">
                  {copy.heroDesc}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button className="min-w-40" onClick={() => void handleSelect(heroTemplate.slug)} loading={isSaving}>
                    {copy.useTemplate}
                  </Button>
                  <Button className="min-w-40 border-white/40 bg-white/15 text-white hover:!border-white hover:!text-white">
                    {copy.livePreview}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid gap-5">
          {sideTemplates.map((template, index) => (
            <motion.div key={template.slug} variants={slideUp} initial="hidden" animate="visible">
              <Card className="border-brand-line shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <span className={`grid h-11 w-11 place-items-center rounded-xl bg-orange-50 text-brand-rust`}>
                    {index === 0 ? "☕" : "🍽"}
                  </span>
                  <span className="text-xs font-black text-brand-tertiary">{index === 0 ? 12 : 8} {copy.layouts}</span>
                </div>
                <h3 className="text-lg font-black text-brand-ink">{template.name}</h3>
                <p className="mt-2 line-clamp-3 text-sm font-semibold leading-6 text-brand-tertiary">
                  {lang === "ar" ? template.description : template.descriptionEn}
                </p>
                <Button type="link" className="mt-3 p-0 font-black text-brand-rust">
                  {copy.getStarted} <ArrowRight size={15} />
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
      >
        {templates.map((template) => {
          const active = selectedTemplateId === template.slug;
          const desc = lang === "ar" ? template.description : template.descriptionEn;
          return (
            <motion.div key={template.slug} variants={slideUp} whileHover={cardHover}>
              <Card className={`h-full overflow-hidden border-brand-line shadow-sm transition ${active ? "ring-2 ring-brand-orange" : ""}`} styles={{ body: { padding: 0 } }}>
                <div className={`h-40 bg-gradient-to-br ${template.colors.palette} p-4`}>
                  <div className="grid h-full grid-cols-[0.9fr_1.1fr] gap-3 rounded-lg bg-white/20 p-3 backdrop-blur-sm">
                    <div className="space-y-2 rounded bg-white/80 p-2">
                      <div className="h-3 rounded bg-slate-300" />
                      <div className="h-3 w-3/4 rounded bg-slate-300" />
                      <div className="mt-6 h-12 rounded bg-white" />
                    </div>
                    <div className="space-y-2 rounded bg-white/90 p-2">
                      <div className="h-3 rounded bg-slate-300" />
                      <div className="h-3 rounded bg-slate-200" />
                      <div className="h-3 w-2/3 rounded bg-slate-200" />
                      <div className="mt-4 h-10 rounded bg-slate-100" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <h3 className="min-w-0 flex-1 truncate text-lg font-black text-brand-ink">{template.name}</h3>
                    {active && <CheckCircle2 size={18} className="shrink-0 text-brand-rust" />}
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm font-semibold leading-6 text-brand-tertiary">{desc}</p>
                  <Button
                    className="mt-5"
                    block
                    type={active ? "default" : "default"}
                    loading={isSaving}
                    onClick={() => void handleSelect(template.slug)}
                  >
                    {active ? tm.currentTemplate : copy.useTemplate}
                  </Button>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-8 flex items-center justify-center gap-2">
        {[1, 2, 3].map((page) => (
          <Button key={page} type={page === 1 ? "primary" : "default"}>{page}</Button>
        ))}
      </div>
      <p className="mt-5 text-center text-sm font-semibold text-brand-tertiary">
        {copy.uniquePrefix} <span className="font-black text-brand-rust">{copy.uniqueLink}</span> {copy.uniqueSuffix}
      </p>
    </>
  );
}
