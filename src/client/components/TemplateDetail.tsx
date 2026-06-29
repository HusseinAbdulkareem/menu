"use client";

import { Button, Card, Tag } from "antd";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, QrCode, Star } from "lucide-react";
import Link from "next/link";
import { TemplatePreview } from "@/client/components/Templates";
import type { MenuTemplate } from "@/client/data/templates";
import { scaleIn, slideUp, staggerContainer, viewport } from "@/client/lib/animations";

interface TemplateDetailProps {
  template: MenuTemplate;
}

export function TemplateDetail({ template }: TemplateDetailProps) {
  return (
    <section className="bg-slate-50 pt-32">
      <div className="section-shell pb-24">
        <Link href="/templates" className="inline-flex items-center gap-2 text-sm font-black text-slate-500 transition hover:text-brand-orange">
          <ArrowRight size={18} />
          رجوع إلى القوالب
        </Link>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
        >
          <motion.div variants={scaleIn} className="lg:sticky lg:top-28">
            <Card className="border-slate-950/5 shadow-premium">
              <TemplatePreview template={template} />
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href={`/demo?template=${template.slug}`} className="flex-1">
                  <Button block type="primary" icon={<ExternalLink size={17} />}>
                    فتح ديمو المنيو
                  </Button>
                </Link>
                <Link href="/auth/register" className="flex-1">
                  <Button block>استخدم هذا القالب</Button>
                </Link>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={slideUp}>
            <Tag className="rounded-full border-orange-100 bg-orange-50 px-4 py-2 font-black text-brand-orange">
              {template.category}
            </Tag>
            <h1 className="mt-5 text-5xl font-black leading-tight text-brand-ink sm:text-6xl">
              {template.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{template.description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {template.dishes.map((dish) => (
                <div key={dish} className="rounded-3xl bg-white p-4 shadow-sm">
                  <Star className="mb-4 text-brand-amber" size={20} fill="currentColor" />
                  <p className="font-black text-brand-ink">{dish}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 space-y-5">
              {template.sections.map((section) => (
                <motion.div
                  key={section.name}
                  variants={slideUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewport}
                  className="rounded-[28px] border border-slate-950/5 bg-white p-5 shadow-sm"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-2xl font-black text-brand-ink">{section.name}</h2>
                    <QrCode className="text-brand-orange" size={22} />
                  </div>
                  <div className="grid gap-3">
                    {section.items.map((item) => (
                      <div key={item.name} className="rounded-2xl bg-slate-50 p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-black text-brand-ink">{item.name}</h3>
                              {item.badge ? (
                                <Tag className="m-0 rounded-full border-orange-100 bg-orange-50 font-bold text-brand-orange">
                                  {item.badge}
                                </Tag>
                              ) : null}
                            </div>
                            <p className="mt-2 leading-7 text-slate-600">{item.description}</p>
                          </div>
                          <span className="text-lg font-black text-brand-orange">${item.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
