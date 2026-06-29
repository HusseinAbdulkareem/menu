"use client";

import { motion } from "framer-motion";
import { Globe2, Mail, MessageCircle, Send, Sparkles } from "lucide-react";
import Link from "next/link";
import { slideUp, staggerContainer, viewport } from "@/client/lib/animations";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Dashboard", href: "/demo" },
      { label: "QR Generator", href: "/demo" },
      { label: "Templates", href: "/templates" },
      { label: "Analytics", href: "/demo" },
    ],
  },
  {
    title: "Features",
    links: [
      { label: "Real-Time Updates", href: "/#features" },
      { label: "Mobile Menu", href: "/demo" },
      { label: "Multi Branch", href: "/pricing" },
      { label: "RTL Support", href: "/#faq" },
    ],
  },
  {
    title: "Pricing",
    links: [
      { label: "Starter", href: "/pricing" },
      { label: "Professional", href: "/pricing" },
      { label: "Enterprise", href: "/pricing" },
      { label: "Compare Plans", href: "/pricing" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "hello@menuflow.app", href: "mailto:hello@menuflow.app" },
      { label: "+964 770 000 0000", href: "tel:+9647700000000" },
      { label: "Baghdad, Iraq", href: "/demo" },
      { label: "Support", href: "/auth/login" },
    ],
  },
];

const socials = [
  { label: "X", icon: Send },
  { label: "Instagram", icon: Globe2 },
  { label: "LinkedIn", icon: Mail },
  { label: "Support", icon: MessageCircle },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-950/5 bg-slate-50 py-14">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="section-shell"
      >
        <motion.div variants={slideUp} className="grid gap-10 lg:grid-cols-[1.1fr_1.9fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-ink text-white shadow-premium">
                <Sparkles size={21} className="text-brand-amber" />
              </span>
              <span className="text-xl font-black text-brand-ink">MenuFlow</span>
            </Link>
            <p className="mt-5 max-w-sm leading-8 text-slate-600">
              منصة منيو QR حديثة للمطاعم التي تريد مظهراً أفضل، تحديثات أسرع، وتجربة ضيوف أرقى.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href="https://menuflow.app"
                    aria-label={social.label}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full bg-white text-slate-600 shadow-sm transition hover:bg-brand-orange hover:text-white"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="font-black text-brand-ink">{column.title}</h3>
                <div className="mt-4 grid gap-3">
                  {column.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-sm font-bold text-slate-500 transition hover:text-brand-orange"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={slideUp}
          className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-950/5 pt-6 text-sm font-bold text-slate-500 sm:flex-row"
        >
          <span>© 2026 MenuFlow. All rights reserved.</span>
          <span>Built for modern restaurants and QR-first dining.</span>
        </motion.div>
      </motion.div>
    </footer>
  );
}
