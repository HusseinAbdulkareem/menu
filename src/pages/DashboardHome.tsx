import { useEffect } from "react";
import { Button, Card, Tag } from "antd";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Grid3X3,
  Package,
  Palette,
  Plus,
  QrCode,
  ScanLine,
  ShoppingBag,
  Table2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { MenuAnalyticsSection } from "@/components/MenuAnalyticsSection";
import { cardHover, slideUp, staggerContainer, viewport } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useAuthStore } from "@/store/useAuthStore";
import { useCategoriesStore } from "@/store/useCategoriesStore";
import { useProductsStore } from "@/store/useProductsStore";
import { useTablesStore } from "@/store/useTablesStore";

export function DashboardHome() {
  const { t } = useTranslation();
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
  const restaurantDesc = restaurant?.descriptionAr ?? restaurant?.descriptionEn ?? "";
  const totalScans = tables.reduce((sum, tb) => sum + tb.scanCount, 0);

  const stats = [
    { title: h.stats.products, value: products.length, icon: Package, tone: "bg-orange-50 text-brand-orange", link: "/products" },
    { title: h.stats.categories, value: categories.length, icon: Grid3X3, tone: "bg-emerald-50 text-emerald-700", link: "/categories" },
    { title: h.stats.tables, value: tables.length, icon: Table2, tone: "bg-sky-50 text-sky-700", link: "/tables" },
    { title: h.stats.qrScans, value: totalScans, icon: ScanLine, tone: "bg-amber-50 text-amber-700", link: "/tables" },
  ];

  const topTables = [...tables].sort((a, b) => b.scanCount - a.scanCount).slice(0, 4);

  return (
    <>
      {/* Welcome Banner */}
      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-ink via-slate-800 to-brand-orange p-7 text-white shadow-premium"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-white/60">{h.welcome} 👋</p>
            <h2 className="mt-1 text-3xl font-black">{restaurantName}</h2>
            {restaurantDesc && (
              <p className="mt-2 max-w-lg leading-7 text-white/70">{restaurantDesc}</p>
            )}
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link to="/products">
              <Button
                icon={<Plus size={16} />}
                className="border-white/30 bg-white/10 font-black text-white hover:border-white/60 hover:bg-white/20"
              >
                {h.addProduct}
              </Button>
            </Link>
            <Link to="/templates">
              <Button
                icon={<Palette size={16} />}
                className="border-white/30 bg-white/10 font-black text-white hover:border-white/60 hover:bg-white/20"
              >
                {h.changeTemplate}
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>

      <DashboardPageHeader title={h.overviewTitle} description={h.overviewDesc} />

      {/* Stats Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div key={stat.title} variants={slideUp} whileHover={cardHover}>
              <Link to={stat.link}>
                <Card className="border-slate-950/5 shadow-sm transition hover:shadow-premium">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-slate-500">{stat.title}</p>
                      <p className="mt-2 text-4xl font-black tabular-nums leading-none text-brand-ink">
                        {stat.value.toLocaleString()}
                      </p>
                    </div>
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${stat.tone}`}>
                      <Icon size={22} />
                    </span>
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions + Restaurant Info */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <motion.div variants={slideUp} initial="hidden" whileInView="visible" viewport={viewport}>
          <Card
            title={<span className="font-black">{h.quickActions.title}</span>}
            className="border-slate-950/5 shadow-sm"
          >
            <div className="grid gap-3">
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
                <Button block type="primary">
                  {h.quickActions.chooseTemplate}
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={slideUp} initial="hidden" whileInView="visible" viewport={viewport}>
          <Card
            title={<span className="font-black">{h.restaurantInfo.title}</span>}
            className="border-slate-950/5 shadow-sm"
          >
            <h3 className="text-xl font-black text-brand-ink">{restaurantName}</h3>
            {restaurantDesc && (
              <p className="mt-2 line-clamp-3 leading-7 text-slate-600">{restaurantDesc}</p>
            )}
            <div className="mt-4 grid gap-2 text-sm font-bold text-slate-500">
              {restaurant?.phone && <span dir="ltr">{restaurant.phone}</span>}
              {restaurant?.email && <span dir="ltr">{restaurant.email}</span>}
              {restaurant?.address && <span>{restaurant.address}</span>}
            </div>
            <Link to="/settings">
              <Button className="mt-4" block icon={<ArrowUpRight size={16} />}>
                {h.restaurantInfo.editSettings}
              </Button>
            </Link>
          </Card>
        </motion.div>
      </div>

      {/* Latest Products + Top Tables */}
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <motion.div variants={slideUp} initial="hidden" whileInView="visible" viewport={viewport}>
          <Card
            title={<span className="font-black">{h.latestProducts.title}</span>}
            className="border-slate-950/5 shadow-sm"
            extra={
              <Link to="/products">
                <Button type="link" icon={<ArrowUpRight size={16} />}>
                  {h.latestProducts.viewAll}
                </Button>
              </Link>
            }
          >
            {products.length === 0 ? (
              <div className="py-8 text-center text-slate-400">{h.latestProducts.empty}</div>
            ) : (
              <div className="grid gap-3">
                {products.slice(0, 5).map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-slate-50"
                  >
                    {product.image ? (
                      <div
                        className="h-10 w-10 shrink-0 rounded-xl bg-cover bg-center"
                        style={{ backgroundImage: `url(${product.image})` }}
                      />
                    ) : (
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-orange to-brand-amber text-white">
                        <ShoppingBag size={16} />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-black text-brand-ink">{product.nameAr}</p>
                      <p className="truncate text-xs text-slate-500" dir="ltr">{product.nameEn}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-black tabular-nums text-brand-ink">
                        {product.price.toFixed(2)}
                      </span>
                      <Tag color={product.isAvailable ? "success" : "warning"} className="m-0">
                        {product.isAvailable ? h.latestProducts.available : h.latestProducts.hidden}
                      </Tag>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>

        <motion.div variants={slideUp} initial="hidden" whileInView="visible" viewport={viewport}>
          <Card
            title={<span className="font-black">{h.topTables.title}</span>}
            className="border-slate-950/5 shadow-sm"
            extra={
              <Link to="/tables">
                <Button type="link" icon={<ArrowUpRight size={16} />}>
                  {h.topTables.viewAll}
                </Button>
              </Link>
            }
          >
            {topTables.length === 0 ? (
              <div className="py-8 text-center text-slate-400">{h.topTables.empty}</div>
            ) : (
              <div className="grid gap-3">
                {topTables.map((table, index) => (
                  <div
                    key={table.id}
                    className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-slate-50"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-50 text-xl font-black text-sky-700">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-black text-brand-ink">{table.name}</p>
                      <Tag color={table.isActive ? "success" : "default"} className="m-0 mt-1">
                        {table.isActive ? h.topTables.active : h.topTables.inactive}
                      </Tag>
                    </div>
                    <div className="shrink-0 text-end">
                      <p className="text-lg font-black tabular-nums text-brand-ink">
                        {table.scanCount.toLocaleString()}
                      </p>
                      <p className="text-xs font-bold text-slate-400">{h.topTables.qrScan}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      <MenuAnalyticsSection />
    </>
  );
}
