import Link from "next/link";
import { Button } from "antd";
import { ChefHat, Home } from "lucide-react";

export default function RestaurantNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <div className="mb-8 grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-brand-orange to-brand-amber text-white shadow-glow">
        <ChefHat size={42} />
      </div>

      <h1 className="text-4xl font-black text-brand-ink">المطعم غير موجود</h1>
      <p className="mt-1 text-xl font-bold text-slate-400">Restaurant Not Found</p>
      <p className="mt-4 max-w-sm leading-7 text-slate-500">
        لم نعثر على هذا المطعم. ربما تغيّر الرابط أو انتهت صلاحية هذه القائمة.
      </p>
      <p className="mt-1 max-w-sm text-sm text-slate-400">
        This restaurant could not be found. The link may have changed or expired.
      </p>

      <div className="mt-8">
        <Link href="/">
          <Button type="primary" icon={<Home size={18} />} size="large">
            العودة للرئيسية · Go Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
