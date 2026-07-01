import { useEffect, useState } from "react";
import {
  Button,
  Collapse,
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
import { useProductExtrasStore } from "@/store/useProductExtrasStore";
import type { ProductData } from "@/services/products.service";
import type { ExtraGroupData, ExtraData } from "@/services/productExtras.service";

interface GroupFormValues {
  nameAr: string;
  nameEn: string;
  isRequired: boolean;
  minSelections: number;
  maxSelections: number;
  sortOrder: number;
}

interface ExtraFormValues {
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

interface ProductExtrasDrawerProps {
  open: boolean;
  product: ProductData | null;
  onClose: () => void;
}

export function ProductExtrasDrawer({ open, product, onClose }: ProductExtrasDrawerProps) {
  const { t } = useTranslation();
  const pe = t.productExtras;

  const groups = useProductExtrasStore((s) => s.groups);
  const isLoading = useProductExtrasStore((s) => s.isLoading);
  const isSavingGroup = useProductExtrasStore((s) => s.isSavingGroup);
  const isSavingExtra = useProductExtrasStore((s) => s.isSavingExtra);
  const fetchGroups = useProductExtrasStore((s) => s.fetchGroups);
  const createGroup = useProductExtrasStore((s) => s.createGroup);
  const updateGroup = useProductExtrasStore((s) => s.updateGroup);
  const deleteGroup = useProductExtrasStore((s) => s.deleteGroup);
  const createExtra = useProductExtrasStore((s) => s.createExtra);
  const updateExtra = useProductExtrasStore((s) => s.updateExtra);
  const deleteExtra = useProductExtrasStore((s) => s.deleteExtra);
  const reset = useProductExtrasStore((s) => s.reset);

  const [activeKeys, setActiveKeys] = useState<string[]>([]);

  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<ExtraGroupData | null>(null);
  const [groupForm] = Form.useForm<GroupFormValues>();

  const [extraModalOpen, setExtraModalOpen] = useState(false);
  const [editingExtra, setEditingExtra] = useState<ExtraData | null>(null);
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [extraForm] = Form.useForm<ExtraFormValues>();

  useEffect(() => {
    if (open && product) {
      void fetchGroups(product.id);
    }
  }, [open, product, fetchGroups]);

  useEffect(() => {
    setActiveKeys((prev) => {
      const groupIds = groups.map((g) => g.id);
      const groupIdSet = new Set(groupIds);
      const kept = prev.filter((k) => groupIdSet.has(k));
      const newIds = groupIds.filter((id) => !prev.includes(id));
      return [...kept, ...newIds];
    });
  }, [groups]);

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

  const openAddGroup = () => {
    setEditingGroup(null);
    groupForm.resetFields();
    groupForm.setFieldsValue({
      isRequired: false,
      minSelections: 0,
      maxSelections: 1,
      sortOrder: groups.length,
    });
    setGroupModalOpen(true);
  };

  const openEditGroup = (group: ExtraGroupData) => {
    setEditingGroup(group);
    groupForm.setFieldsValue({
      nameAr: group.nameAr,
      nameEn: group.nameEn,
      isRequired: group.isRequired,
      minSelections: group.minSelections,
      maxSelections: group.maxSelections,
      sortOrder: group.sortOrder,
    });
    setGroupModalOpen(true);
  };

  const handleGroupSubmit = async (values: GroupFormValues) => {
    if (values.minSelections > values.maxSelections) {
      groupForm.setFields([
        { name: "minSelections", errors: [pe.groups.validation.minMaxInvalid] },
      ]);
      return;
    }
    try {
      if (editingGroup) {
        await updateGroup(editingGroup.id, values);
        void message.success(pe.groups.toast.updated);
      } else {
        await createGroup(values);
        void message.success(pe.groups.toast.created);
      }
      setGroupModalOpen(false);
    } catch (err) {
      handleApiError(err, groupForm);
    }
  };

  const confirmDeleteGroup = (group: ExtraGroupData) => {
    Modal.confirm({
      title: pe.groups.delete.title,
      content: pe.groups.delete.content(`${group.nameAr} / ${group.nameEn}`),
      okText: pe.groups.delete.ok,
      cancelText: pe.groups.delete.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteGroup(group.id);
          void message.success(pe.groups.toast.deleted);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const openAddExtra = (groupId: string) => {
    const group = groups.find((g) => g.id === groupId);
    setActiveGroupId(groupId);
    setEditingExtra(null);
    extraForm.resetFields();
    extraForm.setFieldsValue({
      price: 0,
      sortOrder: group?.extras.length ?? 0,
      isAvailable: true,
    });
    setExtraModalOpen(true);
  };

  const openEditExtra = (groupId: string, extra: ExtraData) => {
    setActiveGroupId(groupId);
    setEditingExtra(extra);
    extraForm.setFieldsValue({
      nameAr: extra.nameAr,
      nameEn: extra.nameEn,
      price: extra.price,
      sortOrder: extra.sortOrder,
      isAvailable: extra.isAvailable,
    });
    setExtraModalOpen(true);
  };

  const handleExtraSubmit = async (values: ExtraFormValues) => {
    if (!activeGroupId) return;
    try {
      if (editingExtra) {
        await updateExtra(editingExtra.id, activeGroupId, values);
        void message.success(pe.extras.toast.updated);
      } else {
        await createExtra(activeGroupId, values);
        void message.success(pe.extras.toast.created);
      }
      setExtraModalOpen(false);
    } catch (err) {
      handleApiError(err, extraForm);
    }
  };

  const confirmDeleteExtra = (groupId: string, extra: ExtraData) => {
    Modal.confirm({
      title: pe.extras.delete.title,
      content: pe.extras.delete.content(`${extra.nameAr} / ${extra.nameEn}`),
      okText: pe.extras.delete.ok,
      cancelText: pe.extras.delete.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteExtra(extra.id, groupId);
          void message.success(pe.extras.toast.deleted);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const extraColumns = (groupId: string): TableColumnsType<ExtraData> => [
    {
      title: pe.extras.columns.nameAr,
      dataIndex: "nameAr",
      key: "nameAr",
      render: (value: string) => <span className="font-black text-brand-ink">{value}</span>,
    },
    {
      title: pe.extras.columns.nameEn,
      dataIndex: "nameEn",
      key: "nameEn",
      render: (value: string) => (
        <span className="font-bold text-slate-600" dir="ltr">
          {value}
        </span>
      ),
    },
    {
      title: pe.extras.columns.price,
      dataIndex: "price",
      key: "price",
      render: (value: number) => (
        <span className="font-mono text-sm font-bold text-brand-ink" dir="ltr">
          {value > 0 ? "+" : ""}
          {value.toFixed(2)}
        </span>
      ),
    },
    {
      title: pe.extras.columns.sortOrder,
      dataIndex: "sortOrder",
      key: "sortOrder",
      width: 70,
      render: (value: number) => <span className="text-sm text-slate-500">{value}</span>,
    },
    {
      title: pe.extras.columns.isAvailable,
      dataIndex: "isAvailable",
      key: "isAvailable",
      render: (value: boolean) => (
        <Tag color={value ? "success" : "warning"}>
          {value ? pe.extras.available : pe.extras.unavailable}
        </Tag>
      ),
    },
    {
      title: pe.extras.columns.actions,
      key: "actions",
      width: 100,
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<Edit3 size={14} />}
            onClick={() => openEditExtra(groupId, record)}
            disabled={isSavingExtra}
          />
          <Button
            size="small"
            danger
            icon={<Trash2 size={14} />}
            onClick={() => confirmDeleteExtra(groupId, record)}
            disabled={isSavingExtra}
          />
        </Space>
      ),
    },
  ];

  const collapseItems = groups.map((group) => ({
    key: group.id,
    label: (
      <div className="flex flex-wrap items-center gap-2 py-1">
        <span className="font-black text-brand-ink">{group.nameAr}</span>
        <span className="text-sm font-bold text-slate-500" dir="ltr">
          / {group.nameEn}
        </span>
        <Tag color={group.isRequired ? "orange" : "default"}>
          {group.isRequired ? pe.groups.required : pe.groups.optional}
        </Tag>
        <span className="text-xs text-slate-400">
          {pe.groups.minMax(group.minSelections, group.maxSelections)}
        </span>
      </div>
    ),
    extra: (
      <Space onClick={(e) => e.stopPropagation()}>
        <Button
          size="small"
          icon={<Edit3 size={14} />}
          onClick={() => openEditGroup(group)}
          disabled={isSavingGroup}
        >
          {pe.actions.edit}
        </Button>
        <Button
          size="small"
          danger
          icon={<Trash2 size={14} />}
          onClick={() => confirmDeleteGroup(group)}
          disabled={isSavingGroup}
        >
          {pe.actions.delete}
        </Button>
      </Space>
    ),
    children: (
      <div className="space-y-3">
        <div className="flex justify-end">
          <Button
            size="small"
            type="dashed"
            icon={<Plus size={14} />}
            onClick={() => openAddExtra(group.id)}
          >
            {pe.extras.addButton}
          </Button>
        </div>
        {group.extras.length === 0 ? (
          <EmptyState
            title={pe.extras.empty.title}
            description={pe.extras.empty.description}
          />
        ) : (
          <Table
            rowKey="id"
            size="small"
            pagination={false}
            dataSource={group.extras}
            columns={extraColumns(group.id)}
          />
        )}
      </div>
    ),
  }));

  const isBusy = isSavingGroup || isSavingExtra;

  return (
    <Drawer
      title={pe.drawerTitle}
      open={open}
      onClose={onClose}
      width={640}
      destroyOnHidden
      maskClosable={!isBusy}
      closable={!isBusy}
      afterOpenChange={(isOpen) => {
        if (!isOpen) {
          reset();
          setActiveKeys([]);
          setGroupModalOpen(false);
          setExtraModalOpen(false);
        }
      }}
    >
      {product && (
        <p className="mb-4 text-sm leading-6 text-slate-500">
          {pe.drawerSubtitle(`${product.nameAr} / ${product.nameEn}`)}
        </p>
      )}

      <div className="mb-4 flex items-center justify-between gap-3">
        <h4 className="text-base font-black text-brand-ink">{pe.groups.title}</h4>
        <Button
          type="primary"
          icon={<Plus size={16} />}
          onClick={openAddGroup}
          disabled={isLoading}
        >
          {pe.groups.addButton}
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} active paragraph={{ rows: 2 }} />
          ))}
        </div>
      ) : groups.length === 0 ? (
        <EmptyState
          title={pe.groups.empty.title}
          description={pe.groups.empty.description}
          action={{ label: pe.groups.addButton, onClick: openAddGroup, icon: <Plus size={16} /> }}
        />
      ) : (
        <div className="rounded-2xl border border-slate-950/5 bg-white p-2 shadow-sm">
          <Collapse
            activeKey={activeKeys}
            onChange={(keys) => setActiveKeys(Array.isArray(keys) ? keys : [keys])}
            items={collapseItems}
          />
        </div>
      )}

      <Modal
        title={editingGroup ? pe.groups.modal.editTitle : pe.groups.modal.addTitle}
        open={groupModalOpen}
        onCancel={() => {
          if (!isSavingGroup) setGroupModalOpen(false);
        }}
        onOk={() => groupForm.submit()}
        okText={editingGroup ? pe.groups.modal.okEdit : pe.groups.modal.ok}
        cancelText={pe.groups.modal.cancel}
        okButtonProps={{ loading: isSavingGroup }}
        cancelButtonProps={{ disabled: isSavingGroup }}
        centered
        destroyOnHidden
      >
        <Form
          form={groupForm}
          layout="vertical"
          requiredMark={false}
          onFinish={handleGroupSubmit}
        >
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label={pe.groups.modal.nameAr}
              name="nameAr"
              rules={[{ required: true, message: pe.groups.validation.nameArRequired }]}
            >
              <Input size="large" placeholder={pe.groups.modal.nameArPlaceholder} />
            </Form.Item>
            <Form.Item
              label={pe.groups.modal.nameEn}
              name="nameEn"
              rules={[{ required: true, message: pe.groups.validation.nameEnRequired }]}
            >
              <Input size="large" placeholder={pe.groups.modal.nameEnPlaceholder} dir="ltr" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item label={pe.groups.modal.minSelections} name="minSelections">
              <InputNumber size="large" min={0} className="w-full" />
            </Form.Item>
            <Form.Item label={pe.groups.modal.maxSelections} name="maxSelections">
              <InputNumber size="large" min={1} className="w-full" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label={pe.groups.modal.isRequired}
              name="isRequired"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
            <Form.Item label={pe.groups.modal.sortOrder} name="sortOrder">
              <InputNumber size="large" min={0} className="w-full" />
            </Form.Item>
          </div>
        </Form>
      </Modal>

      <Modal
        title={editingExtra ? pe.extras.modal.editTitle : pe.extras.modal.addTitle}
        open={extraModalOpen}
        onCancel={() => {
          if (!isSavingExtra) setExtraModalOpen(false);
        }}
        onOk={() => extraForm.submit()}
        okText={editingExtra ? pe.extras.modal.okEdit : pe.extras.modal.ok}
        cancelText={pe.extras.modal.cancel}
        okButtonProps={{ loading: isSavingExtra }}
        cancelButtonProps={{ disabled: isSavingExtra }}
        centered
        destroyOnHidden
      >
        <Form
          form={extraForm}
          layout="vertical"
          requiredMark={false}
          onFinish={handleExtraSubmit}
        >
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label={pe.extras.modal.nameAr}
              name="nameAr"
              rules={[{ required: true, message: pe.extras.validation.nameArRequired }]}
            >
              <Input size="large" placeholder={pe.extras.modal.nameArPlaceholder} />
            </Form.Item>
            <Form.Item
              label={pe.extras.modal.nameEn}
              name="nameEn"
              rules={[{ required: true, message: pe.extras.validation.nameEnRequired }]}
            >
              <Input size="large" placeholder={pe.extras.modal.nameEnPlaceholder} dir="ltr" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label={pe.extras.modal.price}
              name="price"
              rules={[
                {
                  validator: (_, value) =>
                    value == null || value >= 0
                      ? Promise.resolve()
                      : Promise.reject(new Error(pe.extras.validation.priceNegative)),
                },
              ]}
            >
              <InputNumber
                size="large"
                className="w-full"
                min={0}
                step={0.01}
                precision={2}
                placeholder={pe.extras.modal.pricePlaceholder}
              />
            </Form.Item>
            <Form.Item label={pe.extras.modal.sortOrder} name="sortOrder">
              <InputNumber size="large" min={0} className="w-full" />
            </Form.Item>
          </div>

          <Form.Item
            label={pe.extras.modal.isAvailable}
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
