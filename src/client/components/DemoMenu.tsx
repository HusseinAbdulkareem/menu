"use client";

import { useEffect, useMemo, useState } from "react";
import { Button, Input, Segmented, Tag } from "antd";
import { motion } from "framer-motion";
import {
  Clock3,
  Flame,
  MapPin,
  Plus,
  QrCode,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/client/components/Navbar";
import { getTemplateOrDefault } from "@/client/data/templates";
import { cardHover, scaleIn, slideUp, staggerContainer, viewport } from "@/client/lib/animations";

export function DemoMenu() {
  const searchParams = useSearchParams();
  const templateSlug = searchParams.get("template");
  const template = getTemplateOrDefault(templateSlug);
  const categories = useMemo(() => ["الكل", ...template.demoCategories], [template.demoCategories]);
  const [category, setCategory] = useState("الكل");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setCategory("الكل");
    setQuery("");
  }, [template.slug]);

  const filteredItems = useMemo(() => {
    return template.demoMenuItems.filter((item) => {
      const matchesCategory = category === "الكل" || item.category === category;
      const matchesQuery = item.name.includes(query) || item.description.includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [category, query, template.demoMenuItems]);

  return (
    <main className="min-h-screen bg-slate-50 text-brand-ink">
      <Navbar />
      <section className={`relative overflow-hidden bg-gradient-to-br ${template.colors.heroGradient} pt-28 text-white`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_28%),radial-gradient(circle_at_72%_70%,rgba(17,24,39,0.22),transparent_32%)]" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="section-shell relative grid gap-10 pb-14 pt-10 lg:grid-cols-[1fr_360px] lg:items-end"
        >
          <motion.div variants={slideUp}>
            <Tag className="mb-5 rounded-full border-white/20 bg-white/10 px-4 py-2 font-black text-brand-amber">
              Live Demo Menu · {template.category}
            </Tag>
            <h1 className="max-w-3xl text-5xl font-black leading-tight sm:text-7xl">{template.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">{template.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-bold">
                <MapPin size={17} />
                Demo Restaurant
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-bold">
                <Star size={17} fill="currentColor" className="text-brand-amber" />
                4.9
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-bold">
                <Clock3 size={17} />
                18-25 دقيقة
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {template.demoCategories.map((item) => (
                <span key={item} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-black">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm font-black text-white/70">Template colors</span>
              <span className={`h-8 w-8 rounded-full bg-gradient-to-br ${template.colors.cardGradient} ring-2 ring-white/30`} />
              <span className={`h-8 w-8 rounded-full bg-gradient-to-br ${template.colors.accentBg} ring-2 ring-white/30`} />
              <span className="h-8 w-8 rounded-full bg-white/20 ring-2 ring-white/30" />
            </div>
          </motion.div>

          <motion.div variants={scaleIn} className="rounded-[30px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-black">QR Table 12</p>
                <p className="mt-1 text-sm font-bold text-slate-300">{template.name} theme</p>
              </div>
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-brand-ink">
                <QrCode size={34} />
              </div>
            </div>
            <Link href={`/auth/register?template=${template.slug}`} className="mt-5 block">
              <Button block type="primary" icon={<Sparkles size={17} />}>
                اصنع منيو مشابه
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <section className="section-shell py-10">
        <div className="sticky top-20 z-30 -mx-4 border-b border-slate-950/5 bg-slate-50/92 px-4 py-4 backdrop-blur-xl">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <Input
              size="large"
              allowClear
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              prefix={<Search size={18} />}
              placeholder="ابحث عن طبق أو وصف"
              className="max-w-xl"
            />
            <Segmented
              value={category}
              onChange={(value) => setCategory(String(value))}
              options={categories}
              className="overflow-x-auto"
            />
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredItems.map((item) => (
            <motion.article
              key={item.name}
              variants={slideUp}
              whileHover={cardHover}
              className="rounded-[28px] border border-slate-950/5 bg-white p-5 shadow-sm"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className={`grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br ${template.colors.accentBg} text-brand-orange`}>
                  <ShoppingBag size={26} />
                </div>
                {item.popular ? (
                  <Tag className="m-0 rounded-full border-orange-100 bg-orange-50 font-black text-brand-orange">
                    <Flame size={14} className="ml-1 inline" />
                    الأكثر طلباً
                  </Tag>
                ) : null}
              </div>
              <p className="text-sm font-black text-brand-orange">{item.category}</p>
              <h2 className="mt-2 text-2xl font-black text-brand-ink">{item.name}</h2>
              <p className="mt-3 min-h-14 leading-7 text-slate-600">{item.description}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-2xl font-black text-brand-ink">${item.price}</span>
                <Button type="primary" shape="circle" icon={<Plus size={18} />} aria-label={`إضافة ${item.name}`} />
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-12 rounded-[30px] bg-white p-5 shadow-premium">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-black text-brand-ink">{template.name} Demo</h2>
              <p className="mt-2 leading-7 text-slate-600">
                هذه صفحة منيو ديناميكية تعرض ألوان القالب، تصنيفاته، وأطباقه من مصدر البيانات المركزي.
              </p>
            </div>
            <Link href="/templates">
              <Button size="large">استعرض القوالب</Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
