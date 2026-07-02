import { ChefHat } from "lucide-react";
import { EmptyState } from "@/client/components/menu/EmptyState";

export default function RestaurantNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F9FC] px-4 py-16">
      <div className="w-full max-w-lg">
        <EmptyState
          icon={ChefHat}
          title={
            <>
              المطعم غير موجود
              <span className="mt-1 block text-base font-bold text-slate-400">
                Restaurant Not Found
              </span>
            </>
          }
          description={
            <>
              لم نعثر على هذا المطعم. ربما تغيّر الرابط أو انتهت صلاحية هذه
              القائمة.
              <span className="mt-2 block text-slate-400">
                This restaurant could not be found — the link may have
                changed or the menu is no longer available.
              </span>
            </>
          }
          action={{ label: "العودة للرئيسية · Go Home", href: "/" }}
          className="sm:p-12"
        />
      </div>
    </div>
  );
}
