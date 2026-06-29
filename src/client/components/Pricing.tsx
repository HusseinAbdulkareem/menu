"use client";

import { Button, Card, Tag } from "antd";
import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";
import Link from "next/link";
import { cardHover, slideUp, staggerContainer, viewport } from "@/client/lib/animations";

interface Plan {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
}

const plans: Plan[] = [
  {
    name: "Starter",
    price: "$19",
    description: "للمقاهي والمطاعم الصغيرة التي تريد منيو QR جميل.",
    features: ["مطعم واحد", "3 قوالب", "100 منتج", "QR أساسي", "دعم عبر البريد"],
  },
  {
    name: "Professional",
    price: "$49",
    description: "للعمليات النشطة التي تحتاج إدارة أسرع وتحليلات أوضح.",
    features: ["3 فروع", "كل القوالب", "منتجات غير محدودة", "تحليلات المسح", "دعم أولوية"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "للسلاسل والفرق التي تحتاج تحكم وهوية متقدمة.",
    features: ["فروع غير محدودة", "قوالب مخصصة", "مدير حساب", "صلاحيات فريق", "SLA مخصص"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-brand-ink py-24 text-white sm:py-32">
      <div className="section-shell">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-black uppercase text-brand-amber">Pricing</p>
          <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
            خطط واضحة تنمو مع مطعمك.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            ابدأ بخطة بسيطة، ثم وسّع القوالب والفروع والتحليلات عندما تكبر التجربة.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {plans.map((plan) => (
            <motion.div key={plan.name} variants={slideUp} whileHover={cardHover}>
              <Card
                className={`relative h-full overflow-hidden border-white/10 shadow-sm ${
                  plan.featured ? "bg-white text-brand-ink shadow-glow" : "bg-white/[0.08] text-white"
                }`}
              >
                {plan.featured ? (
                  <Tag className="mb-5 rounded-full border-orange-100 bg-orange-50 px-3 py-1 font-black text-brand-orange">
                    <Crown size={14} className="ml-1 inline" />
                    الأكثر اختياراً
                  </Tag>
                ) : null}
                <h3 className="text-2xl font-black">{plan.name}</h3>
                <p className={`mt-3 leading-7 ${plan.featured ? "text-slate-600" : "text-slate-300"}`}>
                  {plan.description}
                </p>
                <div className="mt-7 flex items-end gap-2">
                  <span className="text-5xl font-black">{plan.price}</span>
                  {plan.price !== "Custom" ? (
                    <span className={`pb-2 font-bold ${plan.featured ? "text-slate-500" : "text-slate-400"}`}>
                      / شهرياً
                    </span>
                  ) : null}
                </div>
                <Link href={plan.name === "Enterprise" ? "/demo" : "/auth/register"}>
                  <Button className="mt-8" block type={plan.featured ? "primary" : "default"}>
                    {plan.featured ? "ابدأ بالخطة الاحترافية" : "اختيار الخطة"}
                  </Button>
                </Link>
                <div className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-orange-100 text-brand-orange">
                        <Check size={15} />
                      </span>
                      <span className="font-bold">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
