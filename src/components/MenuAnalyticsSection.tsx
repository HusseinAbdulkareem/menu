import { useEffect } from "react";
import { Card, Select, Skeleton, Tooltip } from "antd";
import { motion } from "framer-motion";
import { Eye, HelpCircle, Monitor, Smartphone, Tablet, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { slideUp, staggerContainer, viewport } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useAnalyticsStore } from "@/store/useAnalyticsStore";
import type { DeviceType } from "@/services/analytics.service";

const DEVICE_TYPES: DeviceType[] = ["mobile", "tablet", "desktop", "unknown"];

const DEVICE_ICONS: Record<DeviceType, LucideIcon> = {
  mobile: Smartphone,
  tablet: Tablet,
  desktop: Monitor,
  unknown: HelpCircle,
};

const DEVICE_TONES: Record<DeviceType, string> = {
  mobile: "bg-orange-50 text-brand-orange",
  tablet: "bg-sky-50 text-sky-700",
  desktop: "bg-emerald-50 text-emerald-700",
  unknown: "bg-slate-100 text-slate-500",
};

const DEVICE_BAR_COLORS: Record<DeviceType, string> = {
  mobile: "#f97316",
  tablet: "#0284c7",
  desktop: "#059669",
  unknown: "#94a3b8",
};

interface MenuAnalyticsSectionProps {
  compact?: boolean;
}

export function MenuAnalyticsSection({ compact = false }: MenuAnalyticsSectionProps) {
  const { t } = useTranslation();
  const a = t.analytics;

  const summary = useAnalyticsStore((s) => s.summary);
  const daily = useAnalyticsStore((s) => s.daily);
  const devices = useAnalyticsStore((s) => s.devices);
  const days = useAnalyticsStore((s) => s.days);
  const isLoading = useAnalyticsStore((s) => s.isLoading);
  const fetchMenuVisits = useAnalyticsStore((s) => s.fetchMenuVisits);

  useEffect(() => {
    void fetchMenuVisits(30);
  }, [fetchMenuVisits]);

  const summaryCards = summary
    ? [
        { title: a.summary.total, value: summary.total },
        { title: a.summary.today, value: summary.today },
        { title: a.summary.thisWeek, value: summary.thisWeek },
        { title: a.summary.thisMonth, value: summary.thisMonth },
      ]
    : [];

  const maxViews = Math.max(1, ...daily.map((d) => d.views));

  const deviceViewsByType = new Map(devices.map((d) => [d.deviceType, d.views]));
  const totalDeviceViews = devices.reduce((sum, d) => sum + d.views, 0);

  const isEmpty = summary?.total === 0;

  return (
    <div className={compact ? "min-w-0" : "mt-6"}>
      <DashboardPageHeader
        title={a.sectionTitle}
        description={a.sectionDescription}
        action={
          <Select
            size="large"
            value={days}
            className="w-44"
            onChange={(value: number) => void fetchMenuVisits(value)}
            disabled={isLoading}
            options={[
              { label: a.range7, value: 7 },
              { label: a.range30, value: 30 },
              { label: a.range90, value: 90 },
            ]}
          />
        }
      />

      {isLoading ? (
        <div className="grid gap-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <Card key={i} className="border-slate-950/5 shadow-sm">
                <Skeleton active paragraph={{ rows: 1 }} title={{ width: "60%" }} />
              </Card>
            ))}
          </div>
          <Card className="border-slate-950/5 shadow-sm">
            <Skeleton active paragraph={{ rows: 4 }} />
          </Card>
          <Card className="border-slate-950/5 shadow-sm">
            <Skeleton active paragraph={{ rows: 4 }} />
          </Card>
        </div>
      ) : (
        <>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className={`grid gap-4 md:grid-cols-2 ${compact ? "" : "xl:grid-cols-4"}`}
          >
            {summaryCards.map((stat) => (
              <motion.div key={stat.title} variants={slideUp}>
                <Card className="border-slate-950/5 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-slate-500">{stat.title}</p>
                      <p className="mt-2 text-4xl font-black tabular-nums leading-none text-brand-ink">
                        {stat.value.toLocaleString()}
                      </p>
                    </div>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-orange-50 text-brand-orange">
                      <Eye size={22} />
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {isEmpty ? (
            <motion.div
              variants={slideUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-6"
            >
              <Card className="border-slate-950/5 shadow-sm">
                <EmptyState title={a.empty.title} description={a.empty.description} />
              </Card>
            </motion.div>
          ) : (
            <div className={`mt-6 grid gap-6 ${compact ? "" : "xl:grid-cols-[1.6fr_1fr]"}`}>
              <motion.div
                variants={slideUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
              >
                <Card
                  title={
                    <span className="flex items-center gap-2 font-black">
                      <TrendingUp size={18} className="text-brand-orange" />
                      {a.chart.title}
                    </span>
                  }
                  className="border-slate-950/5 shadow-sm"
                >
                  <div className="flex h-48 items-end gap-1 overflow-x-auto pb-1">
                    {daily.map((d) => {
                      const heightPct = (d.views / maxViews) * 100;
                      return (
                        <Tooltip key={d.date} title={`${d.date} · ${d.views} ${a.chart.views}`}>
                          <div className="flex h-full min-w-[6px] flex-1 flex-col justify-end">
                            <div
                              className="w-full rounded-t-md bg-gradient-to-t from-brand-orange to-brand-amber transition-all"
                              style={{ height: `${Math.max(heightPct, d.views > 0 ? 4 : 1)}%` }}
                            />
                          </div>
                        </Tooltip>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex justify-between text-xs font-bold text-slate-400">
                    <span>{daily[0]?.date}</span>
                    <span>{daily[daily.length - 1]?.date}</span>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                variants={slideUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
              >
                <Card
                  title={<span className="font-black">{a.devices.title}</span>}
                  className="border-slate-950/5 shadow-sm"
                >
                  <div className="grid gap-4">
                    {DEVICE_TYPES.map((deviceType) => {
                      const Icon = DEVICE_ICONS[deviceType];
                      const views = deviceViewsByType.get(deviceType) ?? 0;
                      const pct = totalDeviceViews > 0 ? (views / totalDeviceViews) * 100 : 0;
                      return (
                        <div key={deviceType} className="flex items-center gap-3">
                          <span
                            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${DEVICE_TONES[deviceType]}`}
                          >
                            <Icon size={18} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                              <span className="font-bold text-brand-ink">
                                {a.devices[deviceType]}
                              </span>
                              <span className="shrink-0 font-black tabular-nums text-slate-500">
                                {views.toLocaleString()} {a.devices.views}
                              </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full transition-all"
                                style={{
                                  width: `${pct}%`,
                                  backgroundColor: DEVICE_BAR_COLORS[deviceType],
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </motion.div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
