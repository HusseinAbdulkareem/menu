import { useEffect, useState } from "react";
import {
  Button,
  Collapse,
  Drawer,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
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
import type {
  OptionGroupData,
  OptionValueData,
  SelectionType,
} from "@/services/productOptions.service";

interface GroupFormValues {
  nameAr: string;
  nameEn: string;
  selectionType: SelectionType;
  isRequired: boolean;
  minSelections: number;
  maxSelections: number;
  sortOrder: number;
}

interface ValueFormValues {
  nameAr: string;
  nameEn: string;
  priceAdjustment: number;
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

export function ProductOptionsDrawer({ open, product, onClose }: ProductOptionsDrawerProps) {
  const { t } = useTranslation();
  const po = t.productOptions;

  const groups = useProductOptionsStore((s) => s.groups);
  const isLoading = useProductOptionsStore((s) => s.isLoading);
  const isSavingGroup = useProductOptionsStore((s) => s.isSavingGroup);
  const isSavingValue = useProductOptionsStore((s) => s.isSavingValue);
  const fetchGroups = useProductOptionsStore((s) => s.fetchGroups);
  const createGroup = useProductOptionsStore((s) => s.createGroup);
  const updateGroup = useProductOptionsStore((s) => s.updateGroup);
  const deleteGroup = useProductOptionsStore((s) => s.deleteGroup);
  const createValue = useProductOptionsStore((s) => s.createValue);
  const updateValue = useProductOptionsStore((s) => s.updateValue);
  const deleteValue = useProductOptionsStore((s) => s.deleteValue);
  const reset = useProductOptionsStore((s) => s.reset);

  const [activeKeys, setActiveKeys] = useState<string[]>([]);

  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<OptionGroupData | null>(null);
  const [groupForm] = Form.useForm<GroupFormValues>();

  const [valueModalOpen, setValueModalOpen] = useState(false);
  const [editingValue, setEditingValue] = useState<OptionValueData | null>(null);
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [valueForm] = Form.useForm<ValueFormValues>();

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
      selectionType: "single",
      isRequired: false,
      minSelections: 0,
      maxSelections: 1,
      sortOrder: groups.length,
    });
    setGroupModalOpen(true);
  };

  const openEditGroup = (group: OptionGroupData) => {
    setEditingGroup(group);
    groupForm.setFieldsValue({
      nameAr: group.nameAr,
      nameEn: group.nameEn,
      selectionType: group.selectionType,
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
        { name: "minSelections", errors: [po.groups.validation.minMaxInvalid] },
      ]);
      return;
    }
    try {
      if (editingGroup) {
        await updateGroup(editingGroup.id, values);
        void message.success(po.groups.toast.updated);
      } else {
        await createGroup(values);
        void message.success(po.groups.toast.created);
      }
      setGroupModalOpen(false);
    } catch (err) {
      handleApiError(err, groupForm);
    }
  };

  const confirmDeleteGroup = (group: OptionGroupData) => {
    Modal.confirm({
      title: po.groups.delete.title,
      content: po.groups.delete.content(`${group.nameAr} / ${group.nameEn}`),
      okText: po.groups.delete.ok,
      cancelText: po.groups.delete.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteGroup(group.id);
          void message.success(po.groups.toast.deleted);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const openAddValue = (groupId: string) => {
    const group = groups.find((g) => g.id === groupId);
    setActiveGroupId(groupId);
    setEditingValue(null);
    valueForm.resetFields();
    valueForm.setFieldsValue({
      priceAdjustment: 0,
      sortOrder: group?.values.length ?? 0,
      isAvailable: true,
    });
    setValueModalOpen(true);
  };

  const openEditValue = (groupId: string, value: OptionValueData) => {
    setActiveGroupId(groupId);
    setEditingValue(value);
    valueForm.setFieldsValue({
      nameAr: value.nameAr,
      nameEn: value.nameEn,
      priceAdjustment: value.priceAdjustment,
      sortOrder: value.sortOrder,
      isAvailable: value.isAvailable,
    });
    setValueModalOpen(true);
  };

  const handleValueSubmit = async (values: ValueFormValues) => {
    if (!activeGroupId) return;
    try {
      if (editingValue) {
        await updateValue(editingValue.id, activeGroupId, values);
        void message.success(po.values.toast.updated);
      } else {
        await createValue(activeGroupId, values);
        void message.success(po.values.toast.created);
      }
      setValueModalOpen(false);
    } catch (err) {
      handleApiError(err, valueForm);
    }
  };

  const confirmDeleteValue = (groupId: string, value: OptionValueData) => {
    Modal.confirm({
      title: po.values.delete.title,
      content: po.values.delete.content(`${value.nameAr} / ${value.nameEn}`),
      okText: po.values.delete.ok,
      cancelText: po.values.delete.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteValue(value.id, groupId);
          void message.success(po.values.toast.deleted);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const valueColumns = (groupId: string): TableColumnsType<OptionValueData> => [
    {
      title: po.values.columns.nameAr,
      dataIndex: "nameAr",
      key: "nameAr",
      render: (value: string) => <span className="font-black text-brand-ink">{value}</span>,
    },
    {
      title: po.values.columns.nameEn,
      dataIndex: "nameEn",
      key: "nameEn",
      render: (value: string) => (
        <span className="font-bold text-slate-600" dir="ltr">
          {value}
        </span>
      ),
    },
    {
      title: po.values.columns.priceAdjustment,
      dataIndex: "priceAdjustment",
      key: "priceAdjustment",
      render: (value: number) => (
        <span className="font-mono text-sm font-bold text-brand-ink" dir="ltr">
          {value > 0 ? "+" : ""}
          {value.toFixed(2)}
        </span>
      ),
    },
    {
      title: po.values.columns.sortOrder,
      dataIndex: "sortOrder",
      key: "sortOrder",
      width: 70,
      render: (value: number) => <span className="text-sm text-slate-500">{value}</span>,
    },
    {
      title: po.values.columns.isAvailable,
      dataIndex: "isAvailable",
      key: "isAvailable",
      render: (value: boolean) => (
        <Tag color={value ? "success" : "warning"}>
          {value ? po.values.available : po.values.unavailable}
        </Tag>
      ),
    },
    {
      title: po.values.columns.actions,
      key: "actions",
      width: 100,
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<Edit3 size={14} />}
            onClick={() => openEditValue(groupId, record)}
            disabled={isSavingValue}
          />
          <Button
            size="small"
            danger
            icon={<Trash2 size={14} />}
            onClick={() => confirmDeleteValue(groupId, record)}
            disabled={isSavingValue}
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
          {group.isRequired ? po.groups.required : po.groups.optional}
        </Tag>
        <Tag color="blue">
          {group.selectionType === "single"
            ? po.groups.selectionSingle
            : po.groups.selectionMultiple}
        </Tag>
        <span className="text-xs text-slate-400">
          {po.groups.minMax(group.minSelections, group.maxSelections)}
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
          {po.actions.edit}
        </Button>
        <Button
          size="small"
          danger
          icon={<Trash2 size={14} />}
          onClick={() => confirmDeleteGroup(group)}
          disabled={isSavingGroup}
        >
          {po.actions.delete}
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
            onClick={() => openAddValue(group.id)}
          >
            {po.values.addButton}
          </Button>
        </div>
        {group.values.length === 0 ? (
          <EmptyState title={po.values.empty.title} description={po.values.empty.description} />
        ) : (
          <Table
            rowKey="id"
            size="small"
            pagination={false}
            dataSource={group.values}
            columns={valueColumns(group.id)}
          />
        )}
      </div>
    ),
  }));

  const isBusy = isSavingGroup || isSavingValue;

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
          setActiveKeys([]);
          setGroupModalOpen(false);
          setValueModalOpen(false);
        }
      }}
    >
      {product && (
        <p className="mb-4 text-sm leading-6 text-slate-500">
          {po.drawerSubtitle(`${product.nameAr} / ${product.nameEn}`)}
        </p>
      )}

      <div className="mb-4 flex items-center justify-between gap-3">
        <h4 className="text-base font-black text-brand-ink">{po.groups.title}</h4>
        <Button
          type="primary"
          icon={<Plus size={16} />}
          onClick={openAddGroup}
          disabled={isLoading}
        >
          {po.groups.addButton}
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
          title={po.groups.empty.title}
          description={po.groups.empty.description}
          action={{ label: po.groups.addButton, onClick: openAddGroup, icon: <Plus size={16} /> }}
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
        title={editingGroup ? po.groups.modal.editTitle : po.groups.modal.addTitle}
        open={groupModalOpen}
        onCancel={() => {
          if (!isSavingGroup) setGroupModalOpen(false);
        }}
        onOk={() => groupForm.submit()}
        okText={editingGroup ? po.groups.modal.okEdit : po.groups.modal.ok}
        cancelText={po.groups.modal.cancel}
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
              label={po.groups.modal.nameAr}
              name="nameAr"
              rules={[{ required: true, message: po.groups.validation.nameArRequired }]}
            >
              <Input size="large" placeholder={po.groups.modal.nameArPlaceholder} />
            </Form.Item>
            <Form.Item
              label={po.groups.modal.nameEn}
              name="nameEn"
              rules={[{ required: true, message: po.groups.validation.nameEnRequired }]}
            >
              <Input size="large" placeholder={po.groups.modal.nameEnPlaceholder} dir="ltr" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item label={po.groups.modal.selectionType} name="selectionType">
              <Select
                size="large"
                options={[
                  { label: po.groups.selectionSingle, value: "single" },
                  { label: po.groups.selectionMultiple, value: "multiple" },
                ]}
              />
            </Form.Item>
            <Form.Item
              label={po.groups.modal.isRequired}
              name="isRequired"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item label={po.groups.modal.minSelections} name="minSelections">
              <InputNumber size="large" min={0} className="w-full" />
            </Form.Item>
            <Form.Item label={po.groups.modal.maxSelections} name="maxSelections">
              <InputNumber size="large" min={1} className="w-full" />
            </Form.Item>
          </div>

          <Form.Item label={po.groups.modal.sortOrder} name="sortOrder">
            <InputNumber size="large" min={0} className="w-full" />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={editingValue ? po.values.modal.editTitle : po.values.modal.addTitle}
        open={valueModalOpen}
        onCancel={() => {
          if (!isSavingValue) setValueModalOpen(false);
        }}
        onOk={() => valueForm.submit()}
        okText={editingValue ? po.values.modal.okEdit : po.values.modal.ok}
        cancelText={po.values.modal.cancel}
        okButtonProps={{ loading: isSavingValue }}
        cancelButtonProps={{ disabled: isSavingValue }}
        centered
        destroyOnHidden
      >
        <Form
          form={valueForm}
          layout="vertical"
          requiredMark={false}
          onFinish={handleValueSubmit}
        >
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label={po.values.modal.nameAr}
              name="nameAr"
              rules={[{ required: true, message: po.values.validation.nameArRequired }]}
            >
              <Input size="large" placeholder={po.values.modal.nameArPlaceholder} />
            </Form.Item>
            <Form.Item
              label={po.values.modal.nameEn}
              name="nameEn"
              rules={[{ required: true, message: po.values.validation.nameEnRequired }]}
            >
              <Input size="large" placeholder={po.values.modal.nameEnPlaceholder} dir="ltr" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item label={po.values.modal.priceAdjustment} name="priceAdjustment">
              <InputNumber
                size="large"
                className="w-full"
                step={0.01}
                precision={2}
                placeholder={po.values.modal.priceAdjustmentPlaceholder}
              />
            </Form.Item>
            <Form.Item label={po.values.modal.sortOrder} name="sortOrder">
              <InputNumber size="large" min={0} className="w-full" />
            </Form.Item>
          </div>

          <Form.Item
            label={po.values.modal.isAvailable}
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
