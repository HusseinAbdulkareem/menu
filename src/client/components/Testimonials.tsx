"use client";

import { Carousel, Rate } from "antd";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { slideUp, viewport } from "@/client/lib/animations";

const testimonials = [
  {
    quote:
      "MenuFlow غيّر شكل المنيو بالكامل. التحديثات صارت فورية والضيوف يفتحون القائمة بدون أي شرح.",
    name: "علي الحسيني",
    role: "مالك مطعم Saffron Table",
  },
  {
    quote:
      "أجمل شيء أن القوالب تبدو جاهزة كأنها مصممة خصيصاً لنا. الفريق قلل الطباعة والتعديلات اليدوية.",
    name: "مريم القيسي",
    role: "مديرة تشغيل Noor Cafe",
  },
  {
    quote:
      "لوحة الإدارة واضحة جداً. أضفنا فرعين جديدين وطلعنا QR لكل طاولة بنفس اليوم.",
    name: "كرار جاسم",
    role: "مؤسس Urban Grill",
  },
];

export function Testimonials() {
  return (
    <section className="bg-slate-50 py-24 sm:py-32">
      <div className="section-shell">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-black uppercase text-brand-orange">Testimonials</p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-brand-ink sm:text-5xl">
            أصحاب المطاعم يريدون سرعة، مظهر، وراحة تشغيل.
          </h2>
        </motion.div>

        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mx-auto mt-14 max-w-4xl"
        >
          <Carousel autoplay dots>
            {testimonials.map((item) => (
              <div key={item.name}>
                <div className="mx-2 rounded-[32px] border border-slate-950/5 bg-white p-8 text-center shadow-premium sm:p-12">
                  <Quote className="mx-auto mb-6 text-brand-orange" size={34} />
                  <Rate disabled defaultValue={5} className="mb-6 text-brand-amber" />
                  <p className="mx-auto max-w-2xl text-xl font-bold leading-10 text-brand-ink">
                    “{item.quote}”
                  </p>
                  <div className="mt-8">
                    <p className="text-lg font-black text-brand-ink">{item.name}</p>
                    <p className="mt-1 font-bold text-slate-500">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
