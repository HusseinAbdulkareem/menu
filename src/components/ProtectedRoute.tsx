import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

function LoadingScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50" dir="rtl">
      <div className="flex flex-col items-center gap-4">
        <span className="grid h-14 w-14 animate-pulse place-items-center rounded-2xl bg-brand-ink text-brand-amber shadow-premium">
          <Sparkles size={26} />
        </span>
        <p className="text-sm font-bold text-slate-500">MenuFlow</p>
      </div>
    </div>
  );
}

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) return <LoadingScreen />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return <>{children}</>;
}
