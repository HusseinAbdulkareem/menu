"use client";

import { useState } from "react";
import { Button, Card, Form, Input, Select, message } from "antd";
import { motion } from "framer-motion";
import { Building2, LockKeyhole, Mail, Sparkles, UserRound } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/client/components/Navbar";
import { scaleIn, slideUp, staggerContainer } from "@/client/lib/animations";
import { registerWithRestaurant } from "@/client/services/auth.service";

interface RegisterValues {
  owner: string;
  restaurant: string;
  email: string;
  password: string;
  type: string;
}

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);

  const handleRegister = async (values: RegisterValues) => {
    setLoading(true);
    try {
      await registerWithRestaurant(values);
      message.success("تم إنشاء الحساب");
      window.location.assign(process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "http://localhost:5173");
    } catch (error) {
      message.error(error instanceof Error ? error.message : "تعذر إنشاء الحساب");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-mesh-light text-brand-ink">
      <Navbar />
      <section className="section-shell grid min-h-screen items-center pt-28">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="mx-auto w-full max-w-xl">
          <motion.div variants={slideUp} className="mb-8 text-center">
            <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-brand-ink text-brand-amber shadow-premium">
              <Sparkles size={24} />
            </div>
            <h1 className="text-4xl font-black">ابدأ مع MenuFlow</h1>
            <p className="mt-3 leading-7 text-slate-600">جهّز حساب المطعم واختر قالبك الأول خلال دقائق.</p>
          </motion.div>
          <motion.div variants={scaleIn}>
            <Card className="border-slate-950/5 shadow-premium">
              <Form layout="vertical" requiredMark={false} onFinish={handleRegister}>
                <div className="grid gap-0 sm:grid-cols-2 sm:gap-4">
                  <Form.Item label="اسم المسؤول" name="owner" rules={[{ required: true }]}>
                    <Input size="large" prefix={<UserRound size={18} />} placeholder="حسين" />
                  </Form.Item>
                  <Form.Item label="اسم المطعم" name="restaurant" rules={[{ required: true }]}>
                    <Input size="large" prefix={<Building2 size={18} />} placeholder="Saffron Table" />
                  </Form.Item>
                </div>
                <Form.Item label="البريد الإلكتروني" name="email" rules={[{ required: true, type: "email" }]}>
                  <Input size="large" prefix={<Mail size={18} />} placeholder="owner@restaurant.com" />
                </Form.Item>
                <Form.Item label="كلمة المرور" name="password" rules={[{ required: true, min: 6 }]}>
                  <Input.Password size="large" prefix={<LockKeyhole size={18} />} placeholder="••••••••" />
                </Form.Item>
                <Form.Item label="نوع المطعم" name="type" rules={[{ required: true }]}>
                  <Select
                    size="large"
                    placeholder="اختر النوع"
                    options={[
                      { label: "مطعم فاخر", value: "fine-dining" },
                      { label: "مقهى", value: "cafe" },
                      { label: "وجبات سريعة", value: "fast-casual" },
                      { label: "حلويات", value: "desserts" },
                    ]}
                  />
                </Form.Item>
                <Button block type="primary" size="large" htmlType="submit" loading={loading}>
                  إنشاء الحساب
                </Button>
                <p className="mt-5 text-center font-bold text-slate-500">
                  لديك حساب؟{" "}
                  <Link href="/auth/login" className="text-brand-orange">
                    تسجيل الدخول
                  </Link>
                </p>
              </Form>
            </Card>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
