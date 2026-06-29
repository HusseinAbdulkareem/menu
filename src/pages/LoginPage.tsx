import { useState } from "react";
import { Alert, Button, Divider, Form, Input } from "antd";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { useTranslation } from "@/lib/i18n";
import { useAuthStore } from "@/store/useAuthStore";

interface LoginForm {
  email: string;
  password: string;
}

export function LoginPage() {
  const { t, dir, lang, setLang, isRTL } = useTranslation();
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);
  const login = useAuthStore((s) => s.login);

  const [form] = Form.useForm<LoginForm>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isLoading && isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = async (values: LoginForm) => {
    setError(null);
    setIsSubmitting(true);
    try {
      await login(values.email, values.password);
      navigate("/", { replace: true });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message ?? t.errors.generic);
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
        <div className={`mb-8 flex flex-col items-center gap-3`}>
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-ink text-brand-amber shadow-premium">
            <Sparkles size={26} />
          </span>
          <h1 className="text-2xl font-black text-brand-ink">MenuFlow</h1>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-slate-950/5 bg-white p-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-black text-brand-ink">{t.login.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{t.login.subtitle}</p>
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
              name="email"
              label={t.login.email}
              rules={[
                { required: true, message: t.validation.required },
                { type: "email", message: t.validation.emailInvalid },
              ]}
            >
              <Input
                type="email"
                placeholder={t.login.emailPlaceholder}
                autoComplete="email"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label={t.login.password}
              rules={[{ required: true, message: t.validation.required }]}
            >
              <Input.Password
                placeholder={t.login.passwordPlaceholder}
                autoComplete="current-password"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              block
              loading={isSubmitting}
              className="mt-2 h-12 text-base font-bold"
            >
              {isSubmitting ? t.login.submitting : t.login.submit}
            </Button>
          </Form>

          <Divider className="my-5" />

          <p className="text-center text-sm text-slate-500">
            {t.login.noAccount}{" "}
            <Link to="/register" className="font-bold text-brand-orange hover:underline">
              {t.login.registerLink}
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
