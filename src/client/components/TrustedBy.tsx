"use client";

import { motion } from "framer-motion";
import { ChefHat } from "lucide-react";
import { slideUp, viewport } from "@/client/lib/animations";

const restaurants = [
  "Bistro 19",
  "Saffron",
  "Urban Grill",
  "Casa Verde",
  "Noor Cafe",
  "Ember",
  "Palm Kitchen",
  "Misk",
];

export function TrustedBy() {
  const row = [...restaurants, ...restaurants];

  return (
    <section className="border-y border-slate-950/5 bg-slate-50/70 py-10">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="section-shell"
      >
        <p className="mb-7 text-center text-sm font-black text-slate-500">
          مطاعم عصرية تختار MenuFlow لتجربة منيو أسرع وأجمل
        </p>
        <div className="overflow-hidden">
          <div className="trusted-track flex w-max gap-4">
            {row.map((name, index) => (
              <div
                key={`${name}-${index}`}
                className="flex min-w-44 items-center justify-center gap-3 rounded-2xl border border-slate-950/5 bg-white px-6 py-4 text-sm font-black text-slate-600 shadow-sm"
              >
                <ChefHat size={18} className="text-brand-orange" />
                {name}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
