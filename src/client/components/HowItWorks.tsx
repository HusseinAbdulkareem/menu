"use client";

import { Steps } from "antd";
import { motion } from "framer-motion";
import { Building2, LayoutTemplate, PackagePlus, QrCode } from "lucide-react";
import { slideUp, staggerContainer, viewport } from "@/client/lib/animations";

const steps = [
  {
    title: "Create Restaurant",
    description: "أضف اسم المطعم، الفروع، الهوية، وساعات العمل.",
    icon: <Building2 size={22} />,
  },
  {
    title: "Choose Template",
    description: "اختر قالباً يناسب أجواء علامتك ونوع مطبخك.",
    icon: <LayoutTemplate size={22} />,
  },
  {
    title: "Add Products",
    description: "نظّم الأقسام، الصور، الأسعار، والإضافات بسرعة.",
    icon: <PackagePlus size={22} />,
  },
  {
    title: "Generate QR Code",
    description: "اطبع رمز QR أو شاركه رقمياً مع الضيوف.",
    icon: <QrCode size={22} />,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32">
      <div className="section-shell">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-black uppercase text-brand-orange">How it works</p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-brand-ink sm:text-5xl">
            من فكرة إلى QR جاهز على الطاولة.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            أربع خطوات واضحة تختصر الإطلاق والتعديل والتوسع.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="glass-panel mt-14 rounded-[32px] p-6 sm:p-9"
        >
          <motion.div variants={slideUp}>
            <Steps
              responsive
              current={3}
              items={steps.map((step) => ({
                title: <span className="font-black">{step.title}</span>,
                content: <span className="leading-7 text-slate-600">{step.description}</span>,
                icon: (
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-orange-50 text-brand-orange">
                    {step.icon}
                  </span>
                ),
              }))}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
