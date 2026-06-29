import { useState } from "react";
import { Avatar, Badge, Button, Drawer, Dropdown, Layout, Menu, Tooltip } from "antd";
import type { MenuProps } from "antd";
import { motion } from "framer-motion";
import {
  Bell,
  ChevronRight,
  Grid3X3,
  Languages,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  Package,
  Palette,
  QrCode,
  Settings,
  Sparkles,
  Table2,
  UserRound,
} from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";
import { useTranslation } from "@/lib/i18n";

const { Header, Sider, Content } = Layout;

function DashboardMenu({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  const menuItems = [
    { key: "/", label: t.sidebar.dashboard, icon: LayoutDashboard },
    { key: "/menu-builder", label: t.sidebar.menuBuilder, icon: Sparkles },
    { key: "/products", label: t.sidebar.products, icon: Package },
    { key: "/categories", label: t.sidebar.categories, icon: Grid3X3 },
    { key: "/tables", label: t.sidebar.tables, icon: Table2 },
    { key: "/templates", label: t.sidebar.templates, icon: Palette },
    { key: "/qr", label: t.sidebar.qrCode, icon: QrCode },
    { key: "/settings", label: t.sidebar.settings, icon: Settings },
  ];

  const selectedKey =
    menuItems
      .map((item) => item.key)
      .sort((a, b) => b.length - a.length)
      .find((key) => (key === "/" ? pathname === "/" : pathname === key || pathname.startsWith(`${key}/`))) ?? "/";

  return (
    <Menu
      mode="inline"
      selectedKeys={[selectedKey]}
      className="border-0 bg-transparent font-bold"
      items={menuItems.map((item) => {
        const Icon = item.icon;
        return {
          key: item.key,
          icon: <Icon size={18} />,
          label: (
            <Link to={item.key} onClick={onNavigate}>
              {item.label}
            </Link>
          ),
        };
      })}
    />
  );
}

function SidebarBrand({ collapsed }: { collapsed: boolean }) {
  return (
    <Link to="/" className="flex h-16 items-center gap-3 px-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-ink text-brand-amber shadow-premium">
        <Sparkles size={21} />
      </span>
      {!collapsed ? <span className="text-xl font-black text-brand-ink">MenuFlow</span> : null}
    </Link>
  );
}

export function DashboardShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const user = useAuthStore((s) => s.user);
  const restaurant = useAuthStore((s) => s.restaurant);
  const logout = useAuthStore((s) => s.logout);

  const { t, lang, setLang, dir } = useTranslation();

  const avatarLetter = user?.fullName?.charAt(0).toUpperCase() ?? "؟";
  const displayName = user?.fullName ?? "";
  const restaurantName = restaurant?.nameAr ?? restaurant?.nameEn ?? "MenuFlow";

  const profileItems: MenuProps["items"] = [
    { key: "profile", icon: <UserRound size={16} />, label: t.shell.profile },
    { key: "settings", icon: <Settings size={16} />, label: <Link to="/settings">{t.sidebar.settings}</Link> },
    { type: "divider" },
    {
      key: "logout",
      icon: <LogOut size={16} />,
      label: t.shell.logout,
      onClick: () => logout(),
    },
  ];

  const isRTL = lang === "ar";

  return (
    <Layout className="min-h-screen bg-slate-50" dir={dir}>
      <motion.div
        initial={{ x: isRTL ? 28 : -28, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="hidden lg:block"
      >
        <Sider
          width={276}
          collapsedWidth={92}
          collapsed={collapsed}
          className="!fixed bottom-0 start-0 top-0 z-40 border-e border-slate-950/5 !bg-white"
          trigger={null}
        >
          <SidebarBrand collapsed={collapsed} />
          <div className="px-3 py-4">
            <DashboardMenu />
          </div>
        </Sider>
      </motion.div>

      <Layout className={`min-h-screen transition-all duration-300 ${collapsed ? "lg:ms-[92px]" : "lg:ms-[276px]"}`}>
        <Header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-950/5 !bg-white/90 px-4 backdrop-blur-2xl sm:px-6">
          <div className="flex items-center gap-2">
            <Button
              className="lg:hidden"
              type="text"
              icon={<MenuIcon size={22} />}
              onClick={() => setDrawerOpen(true)}
              aria-label={t.shell.openMenu}
            />
            <Tooltip title={collapsed ? t.shell.expandMenu : t.shell.collapseMenu}>
              <Button
                className="hidden lg:inline-flex"
                type="text"
                icon={
                  <ChevronRight
                    className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`}
                    size={20}
                  />
                }
                onClick={() => setCollapsed((v) => !v)}
                aria-label={t.shell.collapseMenu}
              />
            </Tooltip>
            <div className="flex flex-col leading-none">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange">
                {t.sidebar.header}
              </span>
              <h1 className="mt-0.5 text-base font-black text-brand-ink sm:text-lg">
                {restaurantName}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Tooltip title={lang === "ar" ? "Switch to English" : "التبديل للعربية"}>
              <Button
                type="text"
                size="small"
                icon={<Languages size={16} />}
                onClick={() => setLang(lang === "ar" ? "en" : "ar")}
                className="font-black"
              >
                {lang === "ar" ? "EN" : "عر"}
              </Button>
            </Tooltip>
            <Tooltip title={t.shell.notifications}>
              <Button
                shape="circle"
                type="text"
                icon={
                  <Badge dot offset={[-2, 4]}>
                    <Bell size={20} />
                  </Badge>
                }
                aria-label={t.shell.notifications}
              />
            </Tooltip>
            <Dropdown menu={{ items: profileItems }} placement="bottomLeft" trigger={["click"]}>
              <button className="flex items-center gap-3 rounded-full border border-slate-950/5 bg-white px-2 py-1 shadow-sm transition hover:shadow-premium">
                <Avatar className="bg-brand-orange font-black">{avatarLetter}</Avatar>
                <span className="hidden text-sm font-black text-brand-ink sm:inline">{displayName}</span>
              </button>
            </Dropdown>
          </div>
        </Header>

        <Content className="p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mx-auto max-w-7xl"
          >
            <Outlet />
          </motion.div>
        </Content>
      </Layout>

      <Drawer
        title={<SidebarBrand collapsed={false} />}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        placement={lang === "ar" ? "right" : "left"}
        size="default"
      >
        <DashboardMenu onNavigate={() => setDrawerOpen(false)} />
      </Drawer>
    </Layout>
  );
}
