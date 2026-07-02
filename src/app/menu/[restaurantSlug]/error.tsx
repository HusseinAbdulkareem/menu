"use client";

import { useEffect } from "react";
import { WifiOff } from "lucide-react";
import { EmptyState } from "@/client/components/menu/EmptyState";

export default function RestaurantMenuError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F9FC] px-4 py-16">
      <div className="w-full max-w-lg">
        <EmptyState
          icon={WifiOff}
          title={
            <>
              تعذّر تحميل القائمة
              <span className="mt-1 block text-base font-bold text-slate-400">
                Couldn&apos;t load the menu
              </span>
            </>
          }
          description={
            <>
              حدث خطأ في الاتصال بالشبكة. تحقق من اتصالك بالإنترنت وحاول مرة
              أخرى.
              <span className="mt-2 block text-slate-400">
                A network error occurred. Please check your connection and
                try again.
              </span>
            </>
          }
          action={{ label: "إعادة المحاولة · Retry", onClick: reset }}
          className="sm:p-12"
        />
      </div>
    </div>
  );
}
