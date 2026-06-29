"use client";

import { Button, Tag } from "antd";
import { motion } from "framer-motion";
import { ArrowLeft, BarChart3, CheckCircle2, QrCode, ScanLine, Smartphone } from "lucide-react";
import Link from "next/link";
import { fadeIn, scaleIn, slideLeft, slideRight, staggerContainer, viewport } from "@/client/lib/animations";

const stats = [
  { label: "قوائم منشورة", value: "12.8K" },
  { label: "مسح QR شهري", value: "4.2M" },
  { label: "زمن تحديث", value: "فوري" },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-mesh-light pt-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-[620px] bg-[linear-gradient(135deg,rgba(249,115,22,0.12),rgba(251,191,36,0.12),rgba(255,255,255,0))]" />
      <div className="section-shell grid items-center gap-14 pb-20 lg:grid-cols-[1.02fr_0.98fr] lg:pb-28">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={fadeIn}>
            <Tag className="mb-6 rounded-full border-orange-200 bg-white/80 px-4 py-2 text-sm font-bold text-brand-orange shadow-sm">
              منصة QR Menu عربية بتجربة SaaS فاخرة
            </Tag>
          </motion.div>
          <motion.h1
            variants={slideRight}
            className="max-w-4xl text-5xl font-black leading-[1.08] text-brand-ink sm:text-6xl lg:text-7xl"
          >
            حوّل منيو مطعمك إلى تجربة رقمية تباع قبل أول لقمة.
          </motion.h1>
          <motion.p
            variants={slideRight}
            className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl"
          >
            MenuFlow يمنح أصحاب المطاعم لوحة إدارة أنيقة، قوالب جاهزة، تحديثات فورية، ورموز QR
            قابلة للطباعة لكل طاولة وفرع.
          </motion.p>
          <motion.div variants={slideRight} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/auth/register">
              <Button type="primary" size="large">
                ابدأ تجربة MenuFlow
              </Button>
            </Link>
            <Link href="/templates">
              <Button size="large" icon={<ArrowLeft size={18} />}>
                شاهد القوالب
              </Button>
            </Link>
          </motion.div>
          <motion.div variants={staggerContainer} className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {stats.map((stat) => (
              <motion.div
                variants={scaleIn}
                key={stat.label}
                className="rounded-3xl border border-white/70 bg-white/68 p-4 shadow-sm backdrop-blur-xl"
              >
                <div className="text-xl font-black text-brand-ink sm:text-2xl">{stat.value}</div>
                <div className="mt-1 text-xs font-bold text-slate-500 sm:text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          variants={slideLeft}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass-panel relative overflow-hidden rounded-[36px] p-4 sm:p-6"
          >
            <div className="rounded-[30px] bg-brand-ink p-4 text-white shadow-premium sm:p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-orange-200">لوحة المطعم</p>
                  <h2 className="mt-1 text-xl font-black">Saffron Table</h2>
                </div>
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand-ink">
                  <QrCode size={29} />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-[1fr_0.78fr]">
                <div className="rounded-3xl bg-white p-4 text-brand-ink">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-black">القائمة النشطة</span>
                    <Tag color="success" className="m-0 rounded-full font-bold">
                      مباشر
                    </Tag>
                  </div>
                  {["مشاوي شرقية", "باستا الترافل", "سلطة الرمان"].map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.45 + index * 0.15 }}
                      className="mb-3 flex items-center justify-between rounded-2xl bg-slate-50 p-3 last:mb-0"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-100 text-brand-orange">
                          <CheckCircle2 size={18} />
                        </span>
                        <span className="text-sm font-black">{item}</span>
                      </div>
                      <span className="text-sm font-black text-slate-500">${18 + index * 4}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="rounded-3xl bg-gradient-to-br from-brand-orange to-brand-amber p-4 text-white">
                    <ScanLine className="mb-5" size={24} />
                    <p className="text-sm font-bold text-white/80">مسحات اليوم</p>
                    <p className="mt-1 text-4xl font-black">1,482</p>
                  </div>
                  <div className="rounded-3xl bg-white/10 p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-orange-100">
                      <BarChart3 size={18} />
                      نمو الطلبات
                    </div>
                    <div className="flex h-20 items-end gap-2">
                      {[42, 62, 50, 76, 68, 90, 82].map((height, index) => (
                        <motion.span
                          key={height + index}
                          initial={{ height: 12 }}
                          animate={{ height }}
                          transition={{ delay: 0.7 + index * 0.08, duration: 0.6 }}
                          className="flex-1 rounded-t-xl bg-white/80"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="absolute -bottom-7 right-4 hidden rounded-3xl bg-white p-4 shadow-premium sm:block"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Smartphone size={22} />
              </span>
              <div>
                <p className="text-sm font-black">جاهز للجوال</p>
                <p className="text-xs font-bold text-slate-500">تجربة مثالية للضيوف</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
