import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Drawer,
  Dropdown,
  Layout,
  Menu,
  Tooltip,
} from "antd";
import type { MenuProps } from "antd";
import { motion } from "framer-motion";
import {
  Bell,
  ChevronRight,
  CircleX,
  Grid3X3,
  Languages,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  Package,
  Palette,
  QrCode,
  Search,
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
      .find((key) =>
        key === "/"
          ? pathname === "/"
          : pathname === key || pathname.startsWith(`${key}/`),
      ) ?? "/";

  return (
    <Menu
      mode="inline"
      selectedKeys={[selectedKey]}
      className="dashboard-menu border-0 bg-transparent font-bold"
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
    <Link
      to="/"
      className="flex h-[92px] items-center justify-center gap-3 px-5 text-center"
    >
      {!collapsed ? (
        <span className="min-w-0">
          <span className="block text-2xl font-black leading-none text-brand-rust">
            MenuFlow
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-brand-ink/70">
            Culinary SaaS
          </span>
        </span>
      ) : null}
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-brand-rust text-white shadow-premium">
        <CircleX size={25} strokeWidth={3} />
      </span>
    </Link>
  );
}

export function DashboardShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const { t, lang, setLang, dir } = useTranslation();

  const avatarLetter = user?.fullName?.charAt(0).toUpperCase() ?? "؟";
  const displayName = user?.fullName ?? "";

  const profileItems: MenuProps["items"] = [
    { key: "profile", icon: <UserRound size={16} />, label: t.shell.profile },
    {
      key: "settings",
      icon: <Settings size={16} />,
      label: <Link to="/settings">{t.sidebar.settings}</Link>,
    },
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
    <Layout className="min-h-screen bg-brand-surface" dir={dir}>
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
          className="dashboard-sider !fixed bottom-0 start-0 top-0 z-40 border-e border-brand-line !bg-white"
          trigger={null}
        >
          <SidebarBrand collapsed={collapsed} />
          <div className="px-5 py-2">
            <DashboardMenu />
          </div>
          <div className="absolute bottom-6 left-5 right-5">
            <Dropdown
              menu={{ items: profileItems }}
              placement="top"
              trigger={["click"]}
            >
              <button className="flex w-full items-center gap-3 rounded-xl border border-brand-line bg-brand-surface px-3 py-3 text-start transition hover:border-brand-orange">
                <Avatar size={42} className="bg-brand-rust font-black">
                  {avatarLetter}
                </Avatar>
                {!collapsed ? (
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-black text-brand-ink">
                      {displayName || "MenuFlow"}
                    </span>
                    <span className="block truncate text-xs font-bold text-brand-tertiary">
                      {t.shell.profile}
                    </span>
                  </span>
                ) : null}
                {!collapsed ? (
                  <LogOut size={18} className="text-brand-tertiary" />
                ) : null}
              </button>
            </Dropdown>
          </div>
        </Sider>
      </motion.div>

      <Layout
        className={`min-h-screen transition-all duration-300 ${collapsed ? "lg:ms-[92px]" : "lg:ms-[276px]"}`}
      >
        <Header className="sticky top-0 z-30 flex h-[66px] items-center justify-between border-b border-brand-line !bg-white/95 px-4 backdrop-blur-2xl sm:px-7">
          <div className="flex items-center gap-2">
            <Button
              className="lg:hidden"
              type="text"
              icon={<MenuIcon size={22} />}
              onClick={() => setDrawerOpen(true)}
              aria-label={t.shell.openMenu}
            />
            <Tooltip
              title={collapsed ? t.shell.expandMenu : t.shell.collapseMenu}
            >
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
          </div>

          <div className="mx-3 hidden max-w-md flex-1 lg:block">
            <div className="flex h-11 items-center gap-3 rounded-full border border-transparent bg-brand-surface px-5 text-sm font-bold text-brand-tertiary">
              <Search size={18} />
              <span>
                {lang === "ar"
                  ? "البحث عن منتج أو طاولة..."
                  : "Search for a product or table..."}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Tooltip
              title={lang === "ar" ? "Switch to English" : "التبديل للعربية"}
            >
              <Button
                type="default"
                size="small"
                icon={<Languages size={16} />}
                onClick={() => setLang(lang === "ar" ? "en" : "ar")}
                className="rounded-full border-brand-line font-black"
              >
                {lang === "ar" ? "English" : "العربية"}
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
            <Dropdown
              menu={{ items: profileItems }}
              placement="bottomLeft"
              trigger={["click"]}
            >
              <button className="flex items-center gap-3 rounded-full border border-slate-950/5 bg-white px-2 py-1 shadow-sm transition hover:shadow-premium">
                <Avatar className="bg-brand-orange font-black">
                  {avatarLetter}
                </Avatar>
                <span className="hidden text-sm font-black text-brand-ink xl:inline">
                  {displayName}
                </span>
              </button>
            </Dropdown>
          </div>
        </Header>

        <Content className="p-4 sm:p-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mx-auto max-w-[1180px]"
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
