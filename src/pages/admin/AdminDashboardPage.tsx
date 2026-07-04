import { useEffect, useState } from "react";
import { Button, Card, Skeleton } from "antd";
import { motion } from "framer-motion";
import { ArrowRight, Building2, CheckCircle2, Users, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { StatCard } from "@/components/DashboardCards";
import { slideUp, staggerContainer } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { adminService } from "@/services/admin.service";

interface DashboardStats {
  total: number;
  active: number;
  suspended: number;
  users: number;
}

export function AdminDashboardPage() {
  const { t } = useTranslation();
  const a = t.admin;
  const navigate = useNavigate();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      setIsLoading(true);
      try {
        const [totalRes, activeRes, suspendedRes, users] = await Promise.all([
          adminService.getRestaurants({ limit: 1 }),
          adminService.getRestaurants({ status: "active", limit: 1 }),
          adminService.getRestaurants({ status: "suspended", limit: 1 }),
          adminService.getUsers(),
        ]);
        if (!cancelled) {
          setStats({
            total: totalRes.pagination.total,
            active: activeRes.pagination.total,
            suspended: suspendedRes.pagination.total,
            users: users.length,
          });
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <DashboardPageHeader
        title={a.dashboard.pageTitle}
        description={a.dashboard.pageDescription}
      />

      <div className="mb-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {isLoading ? (
          [0, 1, 2, 3].map((i) => (
            <Card key={i} className="border-brand-line shadow-sm">
              <Skeleton active paragraph={{ rows: 1 }} />
            </Card>
          ))
        ) : (
          <>
            <StatCard
              title={a.dashboard.stats.totalRestaurants}
              value={(stats?.total ?? 0).toLocaleString()}
              icon={Building2}
              tone="bg-orange-50 text-brand-rust"
            />
            <StatCard
              title={a.dashboard.stats.activeRestaurants}
              value={(stats?.active ?? 0).toLocaleString()}
              icon={CheckCircle2}
              tone="bg-green-50 text-green-600"
            />
            <StatCard
              title={a.dashboard.stats.suspendedRestaurants}
              value={(stats?.suspended ?? 0).toLocaleString()}
              icon={XCircle}
              tone="bg-red-50 text-red-600"
            />
            <StatCard
              title={a.dashboard.stats.totalUsers}
              value={(stats?.users ?? 0).toLocaleString()}
              icon={Users}
              tone="bg-slate-100 text-brand-tertiary"
            />
          </>
        )}
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-5 md:grid-cols-2"
      >
        <motion.div variants={slideUp}>
          <Card className="border-brand-line shadow-sm">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-brand-rust">
                <Building2 size={22} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-black text-brand-ink">
                  {a.dashboard.quickActions.restaurantsTitle}
                </p>
                <p className="mt-1 text-sm font-semibold leading-6 text-brand-tertiary">
                  {a.dashboard.quickActions.restaurantsDescription}
                </p>
                <Button
                  type="primary"
                  className="mt-4"
                  icon={<ArrowRight size={16} />}
                  iconPlacement="end"
                  onClick={() => navigate("/admin/restaurants")}
                >
                  {a.dashboard.quickActions.restaurantsButton}
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={slideUp}>
          <Card className="border-brand-line shadow-sm">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-100 text-brand-tertiary">
                <Users size={22} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-black text-brand-ink">
                  {a.dashboard.quickActions.usersTitle}
                </p>
                <p className="mt-1 text-sm font-semibold leading-6 text-brand-tertiary">
                  {a.dashboard.quickActions.usersDescription}
                </p>
                <Button
                  className="mt-4"
                  icon={<ArrowRight size={16} />}
                  iconPlacement="end"
                  onClick={() => navigate("/admin/users")}
                >
                  {a.dashboard.quickActions.usersButton}
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </>
  );
}
