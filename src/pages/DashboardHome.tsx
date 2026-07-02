import { useEffect } from "react";
import { Button, Card, Tag } from "antd";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ClipboardCheck,
  Grid3X3,
  Package,
  Palette,
  QrCode,
  ScanLine,
  ShoppingBag,
  Table2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { StatCard } from "@/components/DashboardCards";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { MenuAnalyticsSection } from "@/components/MenuAnalyticsSection";
import {
  cardHover,
  slideUp,
  staggerContainer,
  viewport,
} from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useAuthStore } from "@/store/useAuthStore";
import { useCategoriesStore } from "@/store/useCategoriesStore";
import { useProductsStore } from "@/store/useProductsStore";
import { useTablesStore } from "@/store/useTablesStore";

export function DashboardHome() {
  const { t, lang } = useTranslation();
  const h = t.home;

  const restaurant = useAuthStore((s) => s.restaurant);
  const categories = useCategoriesStore((s) => s.categories);
  const fetchCategories = useCategoriesStore((s) => s.fetchCategories);
  const products = useProductsStore((s) => s.products);
  const fetchProducts = useProductsStore((s) => s.fetchProducts);
  const tables = useTablesStore((s) => s.tables);
  const fetchTables = useTablesStore((s) => s.fetchTables);

  useEffect(() => {
    void fetchCategories();
    void fetchProducts();
    void fetchTables();
  }, [fetchCategories, fetchProducts, fetchTables]);

  const restaurantName = restaurant?.nameAr ?? restaurant?.nameEn ?? "MenuFlow";
  const formatCurrency = (value: number) => {
    try {
      return new Intl.NumberFormat(lang === "ar" ? "ar-IQ" : "en-US", {
        style: "currency",
        currency: restaurant?.currency || "USD",
        maximumFractionDigits: 0,
      }).format(value);
    } catch {
      return value.toLocaleString();
    }
  };
  const totalScans = tables.reduce((sum, tb) => sum + tb.scanCount, 0);
  const activeTables = tables.filter((table) => table.isActive).length;
  const activeProducts = products.filter(
    (product) => product.isAvailable,
  ).length;
  const topTables = [...tables]
    .sort((a, b) => b.scanCount - a.scanCount)
    .slice(0, 4);

  const stats = [
    {
      title: h.stats.categories,
      value: categories.length,
      icon: Grid3X3,
      tone: "bg-orange-50 text-brand-rust",
      link: "/categories",
    },
    {
      title: h.stats.products,
      value: activeProducts,
      icon: ClipboardCheck,
      tone: "bg-blue-50 text-blue-600",
      link: "/products",
    },
    {
      title: h.stats.tables,
      value: activeTables,
      icon: Table2,
      tone: "bg-slate-100 text-brand-tertiary",
      link: "/tables",
    },
    {
      title: h.stats.qrScans,
      value: totalScans,
      icon: ScanLine,
      tone: "bg-orange-50 text-brand-orange",
      link: "/qr",
    },
  ];

  return (
    <>
      <div className="mb-7 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <DashboardPageHeader
          title={`${h.welcome}، ${restaurantName} 👋`}
          description={h.overviewDesc}
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              variants={slideUp}
              whileHover={cardHover}
            >
              <Link to={stat.link}>
                <StatCard
                  title={stat.title}
                  value={stat.value.toLocaleString()}
                  icon={Icon}
                  tone={stat.tone}
                />
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-7 grid min-w-0 gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <Card
            title={<span className="font-black">{h.latestProducts.title}</span>}
            className="border-brand-line shadow-sm"
            extra={
              <Link to="/products">
                <Button type="link" className="text-brand-rust">
                  {h.latestProducts.viewAll}
                </Button>
              </Link>
            }
          >
            {products.length === 0 ? (
              <div className="py-8 text-center text-slate-400">
                {h.latestProducts.empty}
              </div>
            ) : (
              <div className="grid gap-5">
                {products.slice(0, 4).map((product) => (
                  <div key={product.id} className="flex items-center gap-4">
                    {product.image ? (
                      <div
                        className="h-14 w-14 shrink-0 rounded-lg bg-cover bg-center"
                        style={{ backgroundImage: `url(${product.image})` }}
                      />
                    ) : (
                      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-orange-50 text-brand-rust">
                        <ShoppingBag size={18} />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-black text-brand-ink">
                        {product.nameAr}
                      </p>
                      <p
                        className="truncate text-xs font-semibold text-brand-tertiary"
                        dir="ltr"
                      >
                        {product.nameEn}
                      </p>
                    </div>
                    <span className="font-black tabular-nums text-brand-ink">
                      {formatCurrency(product.price)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>

        <div className="min-w-0">
          <MenuAnalyticsSection compact />
        </div>
      </div>

      <div className="mt-7 grid gap-6 xl:grid-cols-2">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <Card className="overflow-hidden border-brand-line bg-[#FFF3EC] shadow-sm">
            <div className="flex items-center justify-between gap-5">
              <div>
                <h3 className="text-xl font-black text-brand-rust">
                  {h.foodUpdate.title}
                </h3>
                <p className="mt-2 text-sm font-semibold leading-7 text-brand-tertiary">
                  {h.foodUpdate.description}
                </p>
              </div>
              <Link to="/menu-builder">
                <Button type="primary">{h.quickActions.manageProducts}</Button>
              </Link>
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
            title={<span className="font-black">{h.quickActions.title}</span>}
            className="border-brand-line shadow-sm"
            extra={<ArrowUpRight size={18} className="text-brand-rust" />}
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <Link to="/products">
                <Button block icon={<Package size={18} />}>
                  {h.quickActions.manageProducts}
                </Button>
              </Link>
              <Link to="/tables">
                <Button block icon={<QrCode size={18} />}>
                  {h.quickActions.qrTables}
                </Button>
              </Link>
              <Link to="/templates">
                <Button block icon={<Palette size={18} />}>
                  {h.quickActions.chooseTemplate}
                </Button>
              </Link>
            </div>
            {topTables.length ? (
              <div className="mt-5 grid gap-2">
                {topTables.map((table) => (
                  <div
                    key={table.id}
                    className="flex items-center justify-between rounded-lg bg-brand-surface px-3 py-2"
                  >
                    <span className="font-bold text-brand-ink">
                      {table.name}
                    </span>
                    <Tag
                      color={table.isActive ? "success" : "default"}
                      className="m-0"
                    >
                      {table.scanCount.toLocaleString()}
                    </Tag>
                  </div>
                ))}
              </div>
            ) : null}
          </Card>
        </motion.div>
      </div>
    </>
  );
}
