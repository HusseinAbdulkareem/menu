import { Modal, message } from "antd";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "@/lib/i18n";
import { useAdminStore } from "@/store/useAdminStore";
import { useAuthStore } from "@/store/useAuthStore";
import { TOKEN_KEY } from "@/services/api";
import { adminService, type AdminRestaurant } from "@/services/admin.service";

export function useRestaurantAdminActions() {
  const { t } = useTranslation();
  const a = t.admin;
  const navigate = useNavigate();
  const suspendRestaurant = useAdminStore((s) => s.suspendRestaurant);
  const reactivateRestaurant = useAdminStore((s) => s.reactivateRestaurant);

  const confirmSuspend = (restaurant: AdminRestaurant) => {
    Modal.confirm({
      title: a.restaurants.suspendConfirm.title,
      content: a.restaurants.suspendConfirm.content(
        `${restaurant.nameAr} / ${restaurant.nameEn}`,
      ),
      okText: a.restaurants.suspendConfirm.ok,
      cancelText: a.restaurants.suspendConfirm.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await suspendRestaurant(restaurant.id);
          void message.success(a.restaurants.toast.suspended);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const confirmReactivate = (restaurant: AdminRestaurant) => {
    Modal.confirm({
      title: a.restaurants.reactivateConfirm.title,
      content: a.restaurants.reactivateConfirm.content(
        `${restaurant.nameAr} / ${restaurant.nameEn}`,
      ),
      okText: a.restaurants.reactivateConfirm.ok,
      cancelText: a.restaurants.reactivateConfirm.cancel,
      onOk: async () => {
        try {
          await reactivateRestaurant(restaurant.id);
          void message.success(a.restaurants.toast.reactivated);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const confirmLoginAs = (restaurant: AdminRestaurant) => {
    Modal.confirm({
      title: a.restaurants.loginAsConfirm.title,
      content: a.restaurants.loginAsConfirm.content(
        `${restaurant.nameAr} / ${restaurant.nameEn}`,
      ),
      okText: a.restaurants.loginAsConfirm.ok,
      cancelText: a.restaurants.loginAsConfirm.cancel,
      onOk: async () => {
        try {
          const result = await adminService.loginAs(restaurant.id);
          localStorage.setItem(TOKEN_KEY, result.token);
          await useAuthStore.getState().restoreSession();
          navigate("/");
        } catch {
          void message.error(a.restaurants.toast.loginAsError);
        }
      },
    });
  };

  return { confirmSuspend, confirmReactivate, confirmLoginAs };
}
