"use client";

import { useEffect, useState } from "react";
import { Button, Drawer } from "antd";
import { motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "المزايا", href: "/#features" },
  { label: "القوالب", href: "/templates" },
  { label: "طريقة العمل", href: "/#how-it-works" },
  { label: "الأسعار", href: "/pricing" },
  { label: "الديمو", href: "/demo" },
  { label: "الأسئلة", href: "/#faq" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const isActive = (href: string) => {
    if (href.includes("#")) {
      return pathname === "/" && hash === href.slice(1);
    }

    if (href === "/templates") {
      return pathname === "/templates" || pathname.startsWith("/template/");
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-slate-950/5 bg-white/78 backdrop-blur-2xl"
    >
      <nav className="section-shell flex h-20 items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-3" aria-label="MenuFlow">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-ink text-white shadow-premium">
            <Sparkles size={21} className="text-brand-amber" />
          </span>
          <span className="text-xl font-black tracking-normal text-brand-ink">MenuFlow</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-bold transition hover:text-brand-orange ${
                isActive(item.href) ? "text-brand-orange" : "text-slate-600"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/auth/login">
            <Button type="text">تسجيل الدخول</Button>
          </Link>
          <Link href="/auth/register">
            <Button type="primary">ابدأ الآن</Button>
          </Link>
        </div>

        <Button
          className="lg:hidden"
          type="text"
          icon={<Menu size={22} />}
          aria-label="فتح القائمة"
          onClick={() => setOpen(true)}
        />
      </nav>

      <Drawer
        title={
          <Link href="/" onClick={() => setOpen(false)} className="font-black text-brand-ink">
            MenuFlow
          </Link>
        }
        open={open}
        onClose={() => setOpen(false)}
        closeIcon={<X size={20} />}
        placement="right"
        size="default"
      >
        <div className="flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`rounded-2xl px-4 py-3 text-base font-bold transition hover:bg-orange-50 hover:text-brand-orange ${
                isActive(item.href) ? "bg-orange-50 text-brand-orange" : "text-slate-700"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-5 grid gap-3">
            <Link href="/auth/login" onClick={() => setOpen(false)}>
              <Button block>تسجيل الدخول</Button>
            </Link>
            <Link href="/auth/register" onClick={() => setOpen(false)}>
              <Button block type="primary">
                ابدأ الآن
              </Button>
            </Link>
          </div>
        </div>
      </Drawer>
    </motion.header>
  );
}
