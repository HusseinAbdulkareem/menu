import { useState } from "react";
import { Alert, Button, Divider, Form, Input } from "antd";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { useTranslation } from "@/lib/i18n";
import { useAuthStore } from "@/store/useAuthStore";

interface RegisterForm {
  fullName: string;
  restaurantName: string;
  email: string;
  password: string;
}

export function RegisterPage() {
  const { t, dir, lang, setLang, isRTL } = useTranslation();
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);
  const register = useAuthStore((s) => s.register);

  const [form] = Form.useForm<RegisterForm>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isLoading && isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = async (values: RegisterForm) => {
    setError(null);
    setIsSubmitting(true);
    try {
      await register(values.fullName, values.email, values.password, values.restaurantName);
      navigate("/", { replace: true });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const apiErrors = err.response?.data?.errors as Array<{ message: string }> | undefined;
        if (apiErrors?.length) {
          setError(apiErrors.map((e) => e.message).join(" | "));
        } else {
          setError(err.response?.data?.message ?? t.errors.generic);
        }
      } else {
        setError(t.errors.generic);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="grid min-h-screen place-items-center bg-slate-50 p-4"
      dir={dir}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        {/* Brand */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-ink text-brand-amber shadow-premium">
            <Sparkles size={26} />
          </span>
          <h1 className="text-2xl font-black text-brand-ink">MenuFlow</h1>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-slate-950/5 bg-white p-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-black text-brand-ink">{t.register.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{t.register.subtitle}</p>
          </div>

          {error && (
            <Alert
              type="error"
              message={error}
              showIcon
              className="mb-5"
              closable
              onClose={() => setError(null)}
            />
          )}

          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            requiredMark={false}
            size="large"
          >
            <Form.Item
              name="fullName"
              label={t.register.fullName}
              rules={[{ required: true, message: t.validation.required }]}
            >
              <Input
                placeholder={t.register.fullNamePlaceholder}
                autoComplete="name"
              />
            </Form.Item>

            <Form.Item
              name="restaurantName"
              label={t.register.restaurantName}
              rules={[{ required: true, message: t.validation.required }]}
            >
              <Input placeholder={t.register.restaurantNamePlaceholder} />
            </Form.Item>

            <Form.Item
              name="email"
              label={t.register.email}
              rules={[
                { required: true, message: t.validation.required },
                { type: "email", message: t.validation.emailInvalid },
              ]}
            >
              <Input
                type="email"
                placeholder={t.register.emailPlaceholder}
                autoComplete="email"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label={t.register.password}
              rules={[
                { required: true, message: t.validation.required },
                { min: 8, message: t.validation.passwordMin },
              ]}
            >
              <Input.Password
                placeholder={t.register.passwordPlaceholder}
                autoComplete="new-password"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              block
              loading={isSubmitting}
              className="mt-2 h-12 text-base font-bold"
            >
              {isSubmitting ? t.register.submitting : t.register.submit}
            </Button>
          </Form>

          <Divider className="my-5" />

          <p className="text-center text-sm text-slate-500">
            {t.register.hasAccount}{" "}
            <Link to="/login" className="font-bold text-brand-orange hover:underline">
              {t.register.loginLink}
            </Link>
          </p>
        </div>

        {/* Language toggle */}
        <div className="mt-4 text-center">
          <button
            onClick={() => setLang(isRTL ? "en" : "ar")}
            className="text-xs font-bold text-slate-400 hover:text-slate-600"
          >
            {lang === "ar" ? "English" : "عربي"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
