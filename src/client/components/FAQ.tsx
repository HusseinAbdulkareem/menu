"use client";

import { Collapse } from "antd";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import { slideUp, viewport } from "@/client/lib/animations";

const faqs = [
  {
    key: "1",
    label: "هل أحتاج إلى Backend لتشغيل الصفحة؟",
    children:
      "لا. هذا التنفيذ واجهة أمامية فقط للصفحة التسويقية. يمكن ربط منصة MenuFlow لاحقاً بأي Backend أو API حسب المنتج الحقيقي.",
  },
  {
    key: "2",
    label: "هل يدعم التصميم اللغة العربية واتجاه RTL؟",
    children:
      "نعم. التخطيط بالكامل يعمل باتجاه RTL، وتم ضبط Ant Design ووسوم الصفحة للغة العربية.",
  },
  {
    key: "3",
    label: "هل يمكن تغيير القوالب والألوان؟",
    children:
      "نعم. القوالب مبنية كبيانات داخل المكون، ويمكن لاحقاً ربطها بمصدر بيانات أو نظام إدارة محتوى.",
  },
  {
    key: "4",
    label: "ما الذي يحصل بعد إنشاء QR؟",
    children:
      "في المنتج الحقيقي، يمكن للعميل مسح الرمز وفتح المنيو المنشور. هذه الصفحة تعرض تجربة SaaS التسويقية بدون منطق Backend.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-brand-orange">
            <HelpCircle size={26} />
          </div>
          <p className="text-sm font-black uppercase text-brand-orange">FAQ</p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-brand-ink sm:text-5xl">
            أسئلة سريعة قبل الإطلاق.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            إجابات مختصرة توضح نطاق الصفحة وكيف يمكن تطوير المنصة لاحقاً.
          </p>
        </motion.div>

        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <Collapse
            accordion
            size="large"
            className="border-slate-950/5 bg-white shadow-sm"
            items={faqs.map((item) => ({
              ...item,
              label: <span className="text-base font-black text-brand-ink">{item.label}</span>,
              children: <p className="m-0 leading-8 text-slate-600">{item.children}</p>,
            }))}
          />
        </motion.div>
      </div>
    </section>
  );
}
