import { useEffect, useState } from "react";
import { Button, Card, Skeleton, Tag } from "antd";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Ban,
  CheckCircle2,
  Edit3,
  Eye,
  Grid3X3,
  LogIn,
  Package,
  Table2,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { StatCard } from "@/components/DashboardCards";
import { EmptyState } from "@/components/EmptyState";
import { RestaurantEditModal } from "@/components/admin/RestaurantEditModal";
import { useRestaurantAdminActions } from "@/hooks/useRestaurantAdminActions";
import { slideUp, staggerContainer } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useAdminStore } from "@/store/useAdminStore";

export function AdminRestaurantDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, lang } = useTranslation();
  const a = t.admin;
  const navigate = useNavigate();
  const { confirmSuspend, confirmReactivate, confirmLoginAs } = useRestaurantAdminActions();

  const restaurant = useAdminStore((s) => s.selectedRestaurant);
  const isLoading = useAdminStore((s) => s.isLoadingRestaurantDetail);
  const fetchRestaurant = useAdminStore((s) => s.fetchRestaurant);

  const [editModalOpen, setEditModalOpen] = useState(false);

  useEffect(() => {
    if (id) void fetchRestaurant(id);
  }, [id, fetchRestaurant]);

  if (isLoading && !restaurant) {
    return (
      <>
        <DashboardPageHeader title={a.restaurantDetail.pageTitle} description="" />
        <div className="grid gap-5 md:grid-cols-2">
          {[0, 1].map((i) => (
            <Skeleton key={i} active className="rounded-xl" paragraph={{ rows: 5 }} />
          ))}
        </div>
      </>
    );
  }

  if (!restaurant) {
    return (
      <>
        <DashboardPageHeader title={a.restaurantDetail.pageTitle} description="" />
        <EmptyState title={a.restaurantDetail.notFound} description="" />
      </>
    );
  }

  return (
    <>
      <DashboardPageHeader
        title={`${restaurant.nameAr} / ${restaurant.nameEn}`}
        description={restaurant.slug}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Button icon={<ArrowLeft size={16} />} onClick={() => navigate("/admin/restaurants")}>
              {a.restaurantDetail.back}
            </Button>
            <Button icon={<Edit3 size={16} />} onClick={() => setEditModalOpen(true)}>
              {a.restaurantDetail.actions.edit}
            </Button>
            {restaurant.status === "active" ? (
              <Button danger icon={<Ban size={16} />} onClick={() => confirmSuspend(restaurant)}>
                {a.restaurantDetail.actions.suspend}
              </Button>
            ) : (
              <Button icon={<CheckCircle2 size={16} />} onClick={() => confirmReactivate(restaurant)}>
                {a.restaurantDetail.actions.reactivate}
              </Button>
            )}
            <Button icon={<LogIn size={16} />} onClick={() => confirmLoginAs(restaurant)}>
              {a.restaurantDetail.actions.loginAs}
            </Button>
          </div>
        }
      />

      <div className="mb-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={a.restaurantDetail.counts.products}
          value={restaurant.counts.products.toLocaleString()}
          icon={Package}
          tone="bg-orange-50 text-brand-rust"
        />
        <StatCard
          title={a.restaurantDetail.counts.categories}
          value={restaurant.counts.categories.toLocaleString()}
          icon={Grid3X3}
          tone="bg-blue-50 text-blue-600"
        />
        <StatCard
          title={a.restaurantDetail.counts.tables}
          value={restaurant.counts.tables.toLocaleString()}
          icon={Table2}
          tone="bg-slate-100 text-brand-tertiary"
        />
        <StatCard
          title={a.restaurantDetail.counts.menuVisits}
          value={restaurant.counts.menuVisits.toLocaleString()}
          icon={Eye}
          tone="bg-green-50 text-green-600"
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-5 md:grid-cols-2"
      >
        <motion.div variants={slideUp}>
          <Card title={a.restaurantDetail.sections.restaurant} className="border-brand-line shadow-sm">
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-brand-tertiary">{a.restaurantDetail.fields.slug}</dt>
                <dd className="font-black text-brand-ink" dir="ltr">{restaurant.slug}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-brand-tertiary">{a.restaurantDetail.fields.phone}</dt>
                <dd className="font-black text-brand-ink" dir="ltr">{restaurant.phone ?? "—"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-brand-tertiary">{a.restaurantDetail.fields.email}</dt>
                <dd className="font-black text-brand-ink" dir="ltr">{restaurant.email ?? "—"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-brand-tertiary">{a.restaurantDetail.fields.address}</dt>
                <dd className="max-w-[60%] text-end font-black text-brand-ink">
                  {restaurant.address ?? "—"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-brand-tertiary">{a.restaurantDetail.fields.status}</dt>
                <dd>
                  <Tag color={restaurant.status === "active" ? "success" : "error"}>
                    {restaurant.status === "active"
                      ? a.restaurants.status.active
                      : a.restaurants.status.suspended}
                  </Tag>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-brand-tertiary">{a.restaurantDetail.fields.createdAt}</dt>
                <dd className="font-black text-brand-ink" dir="ltr">
                  {new Date(restaurant.createdAt).toLocaleDateString(
                    lang === "ar" ? "ar" : "en",
                    { year: "numeric", month: "short", day: "numeric" },
                  )}
                </dd>
              </div>
            </dl>
          </Card>
        </motion.div>

        <motion.div variants={slideUp}>
          <Card title={a.restaurantDetail.sections.owner} className="border-brand-line shadow-sm">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-rust text-lg font-black text-white">
                {restaurant.owner.fullName.charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate font-black text-brand-ink">{restaurant.owner.fullName}</p>
                <p className="truncate text-sm font-semibold text-brand-tertiary" dir="ltr">
                  {restaurant.owner.email}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <RestaurantEditModal
        open={editModalOpen}
        restaurant={restaurant}
        onClose={() => setEditModalOpen(false)}
      />
    </>
  );
}
