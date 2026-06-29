"use client";

import { useState } from "react";
import { Button, Card, Checkbox, Form, Input, message } from "antd";
import { motion } from "framer-motion";
import { LockKeyhole, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/client/components/Navbar";
import { scaleIn, slideUp, staggerContainer } from "@/client/lib/animations";
import { login } from "@/client/services/auth.service";

interface LoginValues {
  email: string;
  password: string;
}

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleLogin = async (values: LoginValues) => {
    setLoading(true);
    try {
      await login(values.email, values.password);
      message.success("تم تسجيل الدخول");
      window.location.assign(process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "http://localhost:5173");
    } catch (error) {
      message.error(error instanceof Error ? error.message : "تعذر تسجيل الدخول");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-mesh-light text-brand-ink">
      <Navbar />
      <section className="section-shell grid min-h-screen items-center pt-28">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="mx-auto w-full max-w-md">
          <motion.div variants={slideUp} className="mb-8 text-center">
            <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-brand-ink text-brand-amber shadow-premium">
              <Sparkles size={24} />
            </div>
            <h1 className="text-4xl font-black">تسجيل الدخول</h1>
            <p className="mt-3 leading-7 text-slate-600">ادخل إلى لوحة MenuFlow لإدارة القوائم والقوالب.</p>
          </motion.div>
          <motion.div variants={scaleIn}>
            <Card className="border-slate-950/5 shadow-premium">
              <Form layout="vertical" requiredMark={false} onFinish={handleLogin}>
                <Form.Item label="البريد الإلكتروني" name="email" rules={[{ required: true, type: "email" }]}>
                  <Input size="large" prefix={<Mail size={18} />} placeholder="owner@restaurant.com" />
                </Form.Item>
                <Form.Item label="كلمة المرور" name="password" rules={[{ required: true }]}>
                  <Input.Password size="large" prefix={<LockKeyhole size={18} />} placeholder="••••••••" />
                </Form.Item>
                <div className="mb-6 flex items-center justify-between gap-4">
                  <Checkbox>تذكرني</Checkbox>
                  <Link href="/auth/register" className="font-bold text-brand-orange">
                    إنشاء حساب
                  </Link>
                </div>
                <Button block type="primary" size="large" htmlType="submit" loading={loading}>
                  دخول
                </Button>
              </Form>
            </Card>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
