"use client";

import { Card } from "antd";
import { motion } from "framer-motion";
import {
  Gauge,
  LayoutDashboard,
  Palette,
  QrCode,
  RefreshCw,
  Smartphone,
} from "lucide-react";
import { cardHover, slideUp, staggerContainer, viewport } from "@/client/lib/animations";

const features = [
  {
    title: "QR Menu",
    description: "رموز QR أنيقة وجاهزة للطباعة للطاولات، الفروع، والحملات الموسمية.",
    icon: QrCode,
  },
  {
    title: "Real-Time Updates",
    description: "عدّل الأسعار والصور والتوفر لتظهر مباشرة أمام الزبون بدون إعادة طباعة.",
    icon: RefreshCw,
  },
  {
    title: "Restaurant Dashboard",
    description: "لوحة تشغيل ذكية تعرض المنتجات، القوائم، الأداء، وأهم المؤشرات.",
    icon: LayoutDashboard,
  },
  {
    title: "Mobile Friendly",
    description: "تجربة قراءة وطلب مصممة للجوال أولاً مع تحميل سريع وتنقل واضح.",
    icon: Smartphone,
  },
  {
    title: "Multiple Templates",
    description: "قوالب مميزة تناسب المقاهي، المطاعم الفاخرة، البرجر، والحلويات.",
    icon: Palette,
  },
  {
    title: "Fast Performance",
    description: "واجهة خفيفة وسريعة تعطي الضيف تجربة سلسة حتى على الشبكات الضعيفة.",
    icon: Gauge,
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="section-shell">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-black uppercase text-brand-orange">Features</p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-brand-ink sm:text-5xl">
            كل ما يحتاجه المطعم لإطلاق منيو رقمي احترافي.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            بنية SaaS واضحة، مظهر فاخر، وتجربة إدارة تجعل التحديثات اليومية خفيفة وسريعة.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.title} variants={slideUp} whileHover={cardHover}>
                <Card className="h-full border-slate-950/5 shadow-sm transition hover:shadow-premium">
                  <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-brand-orange">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-xl font-black text-brand-ink">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
