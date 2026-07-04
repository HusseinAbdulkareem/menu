import { useState } from "react";
import { Avatar, Button, Drawer, Layout, Menu, Tooltip } from "antd";
import { motion } from "framer-motion";
import {
  Building2,
  ChevronRight,
  Languages,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  Settings,
  ShieldCheck,
  Users as UsersIcon,
} from "lucide-react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";
import { useTranslation } from "@/lib/i18n";

const { Header, Sider, Content } = Layout;

function AdminMenu({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const a = t.admin.sidebar;

  const menuItems = [
    { key: "/admin", label: a.dashboard, icon: LayoutDashboard },
    { key: "/admin/restaurants", label: a.restaurants, icon: Building2 },
    { key: "/admin/users", label: a.users, icon: UsersIcon },
    { key: "/admin/settings", label: a.settings, icon: Settings },
  ];

  const selectedKey =
    menuItems
      .map((item) => item.key)
      .sort((a, b) => b.length - a.length)
      .find((key) =>
        key === "/admin"
          ? pathname === "/admin"
          : pathname === key || pathname.startsWith(`${key}/`),
      ) ?? "/admin";

  return (
    <Menu
      mode="inline"
      selectedKeys={[selectedKey]}
      className="admin-menu border-0 bg-transparent font-bold"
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

function AdminBrand({ collapsed }: { collapsed: boolean }) {
  return (
    <Link
      to="/admin"
      className="flex h-[92px] items-center justify-center gap-3 px-5 text-center"
    >
      {!collapsed ? (
        <span className="min-w-0">
          <span className="block text-2xl font-black leading-none text-brand-rust">
            MenuFlow
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-brand-ink/70">
            Super Admin
          </span>
        </span>
      ) : null}
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-brand-rust text-white shadow-premium">
        <ShieldCheck size={22} strokeWidth={2.4} />
      </span>
    </Link>
  );
}

export function AdminShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const { t, lang, setLang, dir } = useTranslation();
  const a = t.admin.sidebar;

  const avatarLetter = user?.fullName?.charAt(0).toUpperCase() ?? "؟";
  const isRTL = lang === "ar";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <Layout className="min-h-screen bg-brand-surface" dir={dir}>
      <motion.div
        initial={{ x: isRTL ? 28 : -28, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="hidden lg:block"
      >
        <Sider
          width={260}
          collapsedWidth={92}
          collapsed={collapsed}
          className="dashboard-sider !fixed bottom-0 start-0 top-0 z-40 border-e border-brand-line !bg-white"
          trigger={null}
        >
          <AdminBrand collapsed={collapsed} />
          <div className="px-5 py-2">
            <AdminMenu />
          </div>
          <div className="absolute bottom-6 left-5 right-5">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl border border-brand-line bg-brand-surface px-3 py-3 text-start transition hover:border-brand-orange"
            >
              <Avatar size={42} className="bg-brand-rust font-black">
                {avatarLetter}
              </Avatar>
              {!collapsed ? (
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-black text-brand-ink">
                    {user?.fullName || "MenuFlow"}
                  </span>
                  <span className="block truncate text-xs font-bold text-brand-tertiary">
                    {a.logout}
                  </span>
                </span>
              ) : null}
              {!collapsed ? (
                <LogOut size={18} className="text-brand-tertiary" />
              ) : null}
            </button>
          </div>
        </Sider>
      </motion.div>

      <Layout
        className={`min-h-screen min-w-0 transition-all duration-300 ${
          collapsed
            ? "lg:ms-[92px] lg:w-[calc(100%-92px)]"
            : "lg:ms-[260px] lg:w-[calc(100%-260px)]"
        }`}
      >
        <Header className="sticky top-0 z-30 flex h-[66px] min-w-0 items-center justify-between border-b border-brand-line !bg-white/95 px-4 backdrop-blur-2xl sm:px-7">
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

          <div className="flex items-center gap-3">
            <Tooltip title={t.shell.switchLanguage}>
              <Button
                type="default"
                size="small"
                icon={<Languages size={16} />}
                onClick={() => setLang(lang === "ar" ? "en" : "ar")}
                className="rounded-full border-brand-line font-black"
              >
                {t.shell.languageToggle}
              </Button>
            </Tooltip>
            <Avatar className="bg-brand-orange font-black">
              {avatarLetter}
            </Avatar>
            <span className="hidden text-sm font-black text-brand-ink xl:inline">
              {user?.fullName}
            </span>
          </div>
        </Header>

        <Content className="min-w-0 p-4 sm:p-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mx-auto w-full max-w-[1180px] min-w-0"
          >
            <Outlet />
          </motion.div>
        </Content>
      </Layout>

      <Drawer
        title={<AdminBrand collapsed={false} />}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        placement={lang === "ar" ? "right" : "left"}
        size="default"
      >
        <AdminMenu onNavigate={() => setDrawerOpen(false)} />
        <button
          onClick={handleLogout}
          className="mt-4 flex w-full items-center gap-2 rounded-xl border border-brand-line px-3 py-2 text-sm font-bold text-brand-tertiary"
        >
          <LogOut size={16} /> {a.logout}
        </button>
      </Drawer>
    </Layout>
  );
}
