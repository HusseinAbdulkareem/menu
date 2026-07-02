import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Drawer,
  Form,
  Input,
  InputNumber,
  Modal,
  Skeleton,
  Space,
  Switch,
  Table,
  Tag,
  message,
} from "antd";
import type { FormInstance, TableColumnsType } from "antd";
import axios from "axios";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { useTranslation } from "@/lib/i18n";
import { useProductOptionsStore } from "@/store/useProductOptionsStore";
import type { ProductData } from "@/services/products.service";
import type { OptionValueData } from "@/services/productOptions.service";

interface SizeFormValues {
  nameAr: string;
  nameEn: string;
  price: number;
  sortOrder: number;
  isAvailable: boolean;
}

function mapBackendErrors(
  errors: Array<{ path?: string[]; message: string }>,
): Array<{ name: string; errors: string[] }> {
  return errors
    .filter((e) => Array.isArray(e.path) && e.path.length >= 2)
    .map((e) => ({ name: e.path![1], errors: [e.message] }));
}

interface ProductOptionsDrawerProps {
  open: boolean;
  product: ProductData | null;
  onClose: () => void;
}

// The backend still models sizes as option values inside an option group.
// The dashboard hides that grouping entirely and presents a single flat
// list of sizes per product, auto-creating one hidden group behind the scenes.
export function ProductOptionsDrawer({ open, product, onClose }: ProductOptionsDrawerProps) {
  const { t } = useTranslation();
  const po = t.productOptions;

  const groups = useProductOptionsStore((s) => s.groups);
  const isLoading = useProductOptionsStore((s) => s.isLoading);
  const isSavingGroup = useProductOptionsStore((s) => s.isSavingGroup);
  const isSavingValue = useProductOptionsStore((s) => s.isSavingValue);
  const fetchGroups = useProductOptionsStore((s) => s.fetchGroups);
  const createGroup = useProductOptionsStore((s) => s.createGroup);
  const createValue = useProductOptionsStore((s) => s.createValue);
  const updateValue = useProductOptionsStore((s) => s.updateValue);
  const deleteValue = useProductOptionsStore((s) => s.deleteValue);
  const reset = useProductOptionsStore((s) => s.reset);

  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [editingSize, setEditingSize] = useState<OptionValueData | null>(null);
  const [sizeForm] = Form.useForm<SizeFormValues>();

  useEffect(() => {
    if (open && product) {
      void fetchGroups(product.id);
    }
  }, [open, product, fetchGroups]);

  const sizes = useMemo(
    () =>
      groups
        .flatMap((g) => g.values)
        .slice()
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [groups],
  );

  const isBusy = isSavingGroup || isSavingValue;

  function handleApiError(err: unknown, form: FormInstance) {
    if (axios.isAxiosError(err)) {
      const apiErrors = err.response?.data?.errors as
        | Array<{ path?: string[]; message: string }>
        | undefined;
      if (apiErrors?.length) {
        const fieldErrors = mapBackendErrors(apiErrors);
        if (fieldErrors.length) {
          form.setFields(fieldErrors);
        } else {
          void message.error(apiErrors.map((e) => e.message).join(" | "));
        }
      } else {
        void message.error(err.response?.data?.message ?? t.errors.generic);
      }
    } else {
      void message.error(t.errors.generic);
    }
  }

  const openAddSize = () => {
    setEditingSize(null);
    sizeForm.resetFields();
    sizeForm.setFieldsValue({
      price: 0,
      sortOrder: sizes.length,
      isAvailable: true,
    });
    setSizeModalOpen(true);
  };

  const openEditSize = (size: OptionValueData) => {
    setEditingSize(size);
    sizeForm.setFieldsValue({
      nameAr: size.nameAr,
      nameEn: size.nameEn,
      price: size.priceAdjustment,
      sortOrder: size.sortOrder,
      isAvailable: size.isAvailable,
    });
    setSizeModalOpen(true);
  };

  const handleSizeSubmit = async (values: SizeFormValues) => {
    const payload = {
      nameAr: values.nameAr,
      nameEn: values.nameEn,
      priceAdjustment: values.price,
      sortOrder: values.sortOrder,
      isAvailable: values.isAvailable,
    };

    try {
      if (editingSize) {
        await updateValue(editingSize.id, editingSize.groupId, payload);
        void message.success(po.toast.updated);
      } else {
        let groupId = groups[0]?.id;
        if (!groupId) {
          await createGroup({
            nameAr: "الأحجام",
            nameEn: "Sizes",
            selectionType: "single",
            isRequired: false,
            minSelections: 0,
            maxSelections: 1,
            sortOrder: 0,
          });
          groupId = useProductOptionsStore.getState().groups[0]?.id;
        }
        if (!groupId) return;
        await createValue(groupId, payload);
        void message.success(po.toast.created);
      }
      setSizeModalOpen(false);
    } catch (err) {
      handleApiError(err, sizeForm);
    }
  };

  const confirmDeleteSize = (size: OptionValueData) => {
    Modal.confirm({
      title: po.delete.title,
      content: po.delete.content(`${size.nameAr} / ${size.nameEn}`),
      okText: po.delete.ok,
      cancelText: po.delete.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteValue(size.id, size.groupId);
          void message.success(po.toast.deleted);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const columns: TableColumnsType<OptionValueData> = [
    {
      title: po.columns.sortOrder,
      dataIndex: "sortOrder",
      key: "sortOrder",
      width: 70,
      render: (value: number) => <span className="text-sm text-slate-500">{value}</span>,
    },
    {
      title: po.columns.name,
      key: "name",
      render: (_, record) => (
        <div className="flex flex-col">
          <span className="font-black text-brand-ink">{record.nameAr}</span>
          <span className="text-sm font-bold text-slate-500" dir="ltr">
            {record.nameEn}
          </span>
        </div>
      ),
    },
    {
      title: po.columns.price,
      dataIndex: "priceAdjustment",
      key: "price",
      render: (value: number) => (
        <span className="font-mono text-sm font-bold text-brand-ink" dir="ltr">
          {value.toLocaleString()} {po.currencySuffix}
        </span>
      ),
    },
    {
      title: po.columns.status,
      dataIndex: "isAvailable",
      key: "status",
      render: (value: boolean) => (
        <Tag color={value ? "success" : "default"}>
          {value ? po.available : po.unavailable}
        </Tag>
      ),
    },
    {
      title: po.columns.actions,
      key: "actions",
      width: 100,
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<Edit3 size={14} />}
            onClick={() => openEditSize(record)}
            disabled={isBusy}
          />
          <Button
            size="small"
            danger
            icon={<Trash2 size={14} />}
            onClick={() => confirmDeleteSize(record)}
            disabled={isBusy}
          />
        </Space>
      ),
    },
  ];

  return (
    <Drawer
      title={po.drawerTitle}
      open={open}
      onClose={onClose}
      width={640}
      destroyOnHidden
      maskClosable={!isBusy}
      closable={!isBusy}
      afterOpenChange={(isOpen) => {
        if (!isOpen) {
          reset();
          setSizeModalOpen(false);
        }
      }}
    >
      {product && (
        <p className="mb-4 text-sm leading-6 text-slate-500">
          {po.drawerSubtitle(`${product.nameAr} / ${product.nameEn}`)}
        </p>
      )}

      <div className="mb-4 flex items-center justify-end">
        <Button
          type="primary"
          icon={<Plus size={16} />}
          onClick={openAddSize}
          disabled={isLoading}
        >
          {po.addButton}
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} active paragraph={{ rows: 2 }} />
          ))}
        </div>
      ) : sizes.length === 0 ? (
        <EmptyState
          title={po.empty.title}
          description={po.empty.description}
          action={{ label: po.empty.action, onClick: openAddSize, icon: <Plus size={16} /> }}
        />
      ) : (
        <Table rowKey="id" pagination={false} dataSource={sizes} columns={columns} />
      )}

      <Modal
        title={editingSize ? po.modal.editTitle : po.modal.addTitle}
        open={sizeModalOpen}
        onCancel={() => {
          if (!isBusy) setSizeModalOpen(false);
        }}
        onOk={() => sizeForm.submit()}
        okText={editingSize ? po.modal.okEdit : po.modal.ok}
        cancelText={po.modal.cancel}
        okButtonProps={{ loading: isBusy }}
        cancelButtonProps={{ disabled: isBusy }}
        centered
        destroyOnHidden
      >
        <Form
          form={sizeForm}
          layout="vertical"
          requiredMark={false}
          onFinish={handleSizeSubmit}
        >
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label={po.modal.nameAr}
              name="nameAr"
              rules={[{ required: true, message: po.validation.nameArRequired }]}
            >
              <Input size="large" placeholder={po.modal.nameArPlaceholder} />
            </Form.Item>
            <Form.Item
              label={po.modal.nameEn}
              name="nameEn"
              rules={[{ required: true, message: po.validation.nameEnRequired }]}
            >
              <Input size="large" placeholder={po.modal.nameEnPlaceholder} dir="ltr" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label={po.modal.price}
              name="price"
              rules={[
                { required: true, message: po.validation.priceRequired },
                {
                  validator: (_, value) =>
                    value != null && value > 0
                      ? Promise.resolve()
                      : Promise.reject(new Error(po.validation.pricePositive)),
                },
              ]}
            >
              <InputNumber
                size="large"
                className="w-full"
                min={0}
                step={0.01}
                precision={2}
                placeholder={po.modal.pricePlaceholder}
              />
            </Form.Item>
            <Form.Item label={po.modal.sortOrder} name="sortOrder">
              <InputNumber size="large" min={0} className="w-full" />
            </Form.Item>
          </div>

          <Form.Item
            label={po.modal.isAvailable}
            name="isAvailable"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </Drawer>
  );
}
