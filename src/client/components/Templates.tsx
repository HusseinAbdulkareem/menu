"use client";

import { Button, Card, Tag } from "antd";
import { motion } from "framer-motion";
import { Eye, Star } from "lucide-react";
import Link from "next/link";
import { templates, type MenuTemplate } from "@/client/data/templates";
import { cardHover, slideUp, staggerContainer, viewport } from "@/client/lib/animations";

export function TemplatePreview({ template }: { template: MenuTemplate }) {
  return (
    <div className={`relative h-64 overflow-hidden rounded-[22px] bg-gradient-to-br ${template.palette} p-4 text-white`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.28),transparent_30%)]" />
      <div className="relative flex h-full flex-col justify-between rounded-[18px] border border-white/20 bg-white/12 p-4 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-white/70">Digital Menu</p>
            <h3 className="mt-1 text-2xl font-black">{template.title}</h3>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20">
            <Star size={18} fill="currentColor" />
          </span>
        </div>
        <div className="space-y-2">
          {template.dishes.map((dish, index) => (
            <div key={dish} className="flex items-center justify-between rounded-2xl bg-white/18 px-3 py-2">
              <span className="text-sm font-bold">{dish}</span>
              <span className="text-xs font-black">${14 + index * 5}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Templates() {
  return (
    <section id="templates" className="bg-slate-50 py-24 sm:py-32">
      <div className="section-shell">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase text-brand-orange">Templates</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-brand-ink sm:text-5xl">
              قوالب جاهزة تجعل المنيو يبدو كعلامة مطعم ناضجة.
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-slate-600">
            اختر النمط، غيّر الألوان والصور، وانشر قائمة متناسقة بصرياً خلال دقائق.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {templates.map((template) => (
            <motion.div key={template.title} variants={slideUp} whileHover={cardHover}>
              <Card
                className="h-full border-slate-950/5 shadow-sm transition hover:shadow-premium"
                cover={<TemplatePreview template={template} />}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black text-brand-ink">{template.title}</h3>
                    <Tag className="mt-3 rounded-full border-orange-100 bg-orange-50 font-bold text-brand-orange">
                      {template.category}
                    </Tag>
                  </div>
                  <Link href={`/template/${template.slug}`}>
                    <Button type="primary" icon={<Eye size={17} />}>
                      معاينة
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
