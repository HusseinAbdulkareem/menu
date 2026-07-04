import { useEffect } from "react";
import { Form, Input, Modal, Radio, message } from "antd";
import axios from "axios";
import { useTranslation } from "@/lib/i18n";
import { useAdminStore } from "@/store/useAdminStore";
import type {
  AdminRestaurant,
  RestaurantAccountStatus,
} from "@/services/admin.service";

interface EditFormValues {
  nameAr: string;
  nameEn: string;
  phone?: string;
  email?: string;
  address?: string;
  ownerFullName: string;
  ownerEmail: string;
  status: RestaurantAccountStatus;
}

interface RestaurantEditModalProps {
  open: boolean;
  restaurant: AdminRestaurant | null;
  onClose: () => void;
}

export function RestaurantEditModal({
  open,
  restaurant,
  onClose,
}: RestaurantEditModalProps) {
  const { t } = useTranslation();
  const a = t.admin;
  const isSaving = useAdminStore((s) => s.isSavingRestaurant);
  const updateRestaurant = useAdminStore((s) => s.updateRestaurant);
  const [form] = Form.useForm<EditFormValues>();

  useEffect(() => {
    if (open && restaurant) {
      form.setFieldsValue({
        nameAr: restaurant.nameAr,
        nameEn: restaurant.nameEn,
        phone: restaurant.phone ?? undefined,
        email: restaurant.email ?? undefined,
        address: restaurant.address ?? undefined,
        ownerFullName: restaurant.owner.fullName,
        ownerEmail: restaurant.owner.email,
        status: restaurant.status,
      });
    }
  }, [open, restaurant, form]);

  const handleSubmit = async (values: EditFormValues) => {
    if (!restaurant) return;
    try {
      await updateRestaurant(restaurant.id, {
        restaurant: {
          nameAr: values.nameAr,
          nameEn: values.nameEn,
          phone: values.phone || null,
          email: values.email || null,
          address: values.address || null,
        },
        owner: { fullName: values.ownerFullName, email: values.ownerEmail },
        status: values.status,
      });
      void message.success(a.restaurants.toast.updated);
      onClose();
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        void message.error(err.response?.data?.message ?? t.errors.generic);
      } else {
        void message.error(t.errors.generic);
      }
    }
  };

  return (
    <Modal
      title={a.restaurants.edit.title}
      open={open}
      onCancel={() => {
        if (!isSaving) onClose();
      }}
      onOk={() => form.submit()}
      okText={a.restaurants.edit.save}
      cancelText={a.restaurants.edit.cancel}
      okButtonProps={{ loading: isSaving }}
      cancelButtonProps={{ disabled: isSaving }}
      centered
      destroyOnHidden
      width={640}
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleSubmit}
        className="mt-4"
      >
        <p className="mb-3 text-sm font-black text-brand-ink">
          {a.restaurants.edit.restaurantSection}
        </p>
        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            label={a.restaurants.edit.nameAr}
            name="nameAr"
            rules={[{ required: true, message: a.restaurants.validation.nameArRequired }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={a.restaurants.edit.nameEn}
            name="nameEn"
            rules={[{ required: true, message: a.restaurants.validation.nameEnRequired }]}
          >
            <Input dir="ltr" />
          </Form.Item>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Form.Item label={a.restaurants.edit.phone} name="phone">
            <Input placeholder={a.restaurants.edit.phonePlaceholder} dir="ltr" />
          </Form.Item>
          <Form.Item label={a.restaurants.edit.email} name="email">
            <Input placeholder={a.restaurants.edit.emailPlaceholder} dir="ltr" />
          </Form.Item>
        </div>
        <Form.Item label={a.restaurants.edit.address} name="address">
          <Input placeholder={a.restaurants.edit.addressPlaceholder} />
        </Form.Item>

        <p className="mb-3 mt-2 border-t border-slate-950/5 pt-4 text-sm font-black text-brand-ink">
          {a.restaurants.edit.ownerSection}
        </p>
        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            label={a.restaurants.edit.ownerFullName}
            name="ownerFullName"
            rules={[
              { required: true, message: a.restaurants.validation.ownerFullNameRequired },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={a.restaurants.edit.ownerEmail}
            name="ownerEmail"
            rules={[
              { required: true, message: a.restaurants.validation.ownerEmailRequired },
              { type: "email", message: a.restaurants.validation.emailInvalid },
            ]}
          >
            <Input dir="ltr" />
          </Form.Item>
        </div>

        <p className="mb-3 mt-2 border-t border-slate-950/5 pt-4 text-sm font-black text-brand-ink">
          {a.restaurants.edit.statusSection}
        </p>
        <Form.Item name="status" rules={[{ required: true }]}>
          <Radio.Group optionType="button" buttonStyle="solid" className="flex">
            <Radio.Button value="active" className="flex-1 text-center">
              {a.restaurants.status.active}
            </Radio.Button>
            <Radio.Button value="suspended" className="flex-1 text-center">
              {a.restaurants.status.suspended}
            </Radio.Button>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  );
}
