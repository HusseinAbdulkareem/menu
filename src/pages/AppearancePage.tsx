import { useEffect, useState } from "react";
import { Modal, Skeleton, message } from "antd";
import axios from "axios";
import { motion } from "framer-motion";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { TemplateCard } from "@/components/TemplateCard";
import { TEMPLATE_TO_MENU_THEME } from "@/data/menuThemeMap";
import { templates, type MenuTemplate } from "@/data/templates";
import { slideUp, staggerContainer } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useAppearanceStore } from "@/store/useAppearanceStore";
import { useRestaurantSettingsStore } from "@/store/useRestaurantSettingsStore";

export function AppearancePage() {
  const { t, lang } = useTranslation();
  const ta = t.appearance;

  const [previewTemplate, setPreviewTemplate] = useState<MenuTemplate | null>(null);

  const restaurant = useRestaurantSettingsStore((s) => s.restaurant);
  const isLoadingRestaurant = useRestaurantSettingsStore((s) => s.isLoading);
  const fetchRestaurant = useRestaurantSettingsStore((s) => s.fetchRestaurant);

  const currentMenuTheme = useAppearanceStore((s) => s.currentMenuTheme);
  const isInitialized = useAppearanceStore((s) => s.isInitialized);
  const pendingSlug = useAppearanceStore((s) => s.pendingSlug);
  const initializeFromServer = useAppearanceStore((s) => s.initializeFromServer);
  const selectTemplate = useAppearanceStore((s) => s.selectTemplate);

  useEffect(() => {
    void fetchRestaurant();
  }, [fetchRestaurant]);

  useEffect(() => {
    if (restaurant) initializeFromServer(restaurant.menuTheme);
  }, [restaurant, initializeFromServer]);

  const handleSelect = async (template: MenuTemplate) => {
    const menuTheme = TEMPLATE_TO_MENU_THEME[template.slug];
    try {
      await selectTemplate(template.slug, menuTheme);
      void message.success(ta.toast.selected);
    } catch (err) {
      let msg: string = ta.toast.serverError;
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          msg = ta.toast.networkError;
        } else if (err.response.status === 401) {
          msg = ta.toast.unauthorized;
        } else if (err.response.status === 400) {
          const apiErrors = err.response.data?.errors as Array<{ message: string }> | undefined;
          msg = apiErrors?.[0]?.message ?? err.response.data?.message ?? ta.toast.validationError;
        } else {
          msg = err.response.data?.message ?? ta.toast.serverError;
        }
      }
      void message.error(msg);
    }
  };

  const isLoading = isLoadingRestaurant && !isInitialized;

  return (
    <>
      <DashboardPageHeader title={ta.pageTitle} description={ta.pageDesc} />

      {isLoading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} active className="rounded-xl" />
          ))}
        </div>
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {templates.map((template) => {
            const menuTheme = TEMPLATE_TO_MENU_THEME[template.slug];
            return (
              <motion.div key={template.slug} variants={slideUp} className="h-full">
                <TemplateCard
                  template={template}
                  description={lang === "ar" ? template.description : template.descriptionEn}
                  isSelected={isInitialized && currentMenuTheme === menuTheme}
                  isPending={pendingSlug === template.slug}
                  isSelectDisabled={pendingSlug !== null}
                  onPreview={() => setPreviewTemplate(template)}
                  onSelect={() => void handleSelect(template)}
                  previewLabel={ta.previewButton}
                  selectLabel={ta.selectButton}
                  currentLabel={ta.currentTemplate}
                />
              </motion.div>
            );
          })}
        </motion.div>
      )}

      <Modal
        open={previewTemplate !== null}
        onCancel={() => setPreviewTemplate(null)}
        footer={null}
        title={previewTemplate?.name}
        width={560}
      >
        {previewTemplate ? (
          <div>
            <div className={`h-32 rounded-xl bg-gradient-to-br ${previewTemplate.colors.palette}`} />
            <p className="mt-4 text-sm font-semibold leading-6 text-brand-tertiary">
              {lang === "ar" ? previewTemplate.description : previewTemplate.descriptionEn}
            </p>
            <div className="mt-5 space-y-4">
              {previewTemplate.sections.map((section) => (
                <div key={section.name}>
                  <h4 className="text-sm font-black text-brand-ink">{section.name}</h4>
                  <ul className="mt-2 space-y-1.5">
                    {section.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between text-sm font-semibold text-brand-tertiary"
                      >
                        <span>{item.name}</span>
                        <span>${item.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
