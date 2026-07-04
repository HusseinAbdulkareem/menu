import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { EmptyState } from "@/components/EmptyState";
import { useTranslation } from "@/lib/i18n";

export function AdminSettingsPage() {
  const { t } = useTranslation();
  const a = t.admin;

  return (
    <>
      <DashboardPageHeader
        title={a.settings.pageTitle}
        description={a.settings.pageDescription}
      />
      <div className="rounded-xl border border-brand-line bg-white p-5 shadow-sm">
        <EmptyState
          title={a.settings.placeholderTitle}
          description={a.settings.placeholderDescription}
        />
      </div>
    </>
  );
}
