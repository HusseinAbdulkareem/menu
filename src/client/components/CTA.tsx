"use client";

import { Button } from "antd";
import { motion } from "framer-motion";
import { ArrowLeft, QrCode } from "lucide-react";
import Link from "next/link";
import { fadeIn, scaleIn, slideUp, staggerContainer, viewport } from "@/client/lib/animations";

export function CTA() {
  return (
    <section className="px-4 pb-24">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="section-shell relative overflow-hidden rounded-[38px] bg-brand-ink px-6 py-16 text-center text-white shadow-premium sm:px-12 sm:py-24"
      >
        <motion.div
          variants={fadeIn}
          className="absolute inset-0 bg-[radial-gradient(circle_at_28%_20%,rgba(249,115,22,0.45),transparent_28%),radial-gradient(circle_at_78%_70%,rgba(251,191,36,0.35),transparent_30%)]"
        />
        <motion.div
          animate={{ rotate: [0, 8, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-8 top-8 hidden h-24 w-24 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur md:grid"
        >
          <QrCode className="h-full w-full text-brand-amber" />
        </motion.div>
        <motion.div variants={scaleIn} className="relative mx-auto max-w-3xl">
          <p className="text-sm font-black uppercase text-brand-amber">Launch faster</p>
          <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
            اجعل أول مسح QR بداية تجربة لا تُنسى.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-200">
            أطلق صفحة SaaS جاهزة للعرض، مصممة لتقنع أصحاب المطاعم أن منيوهم القادم يجب أن يكون رقمياً.
          </p>
          <motion.div variants={slideUp} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/auth/register">
              <Button type="primary" size="large">
                ابدأ الآن
              </Button>
            </Link>
            <Link href="/#features">
              <Button size="large" icon={<ArrowLeft size={18} />}>
                استكشف المزايا
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
