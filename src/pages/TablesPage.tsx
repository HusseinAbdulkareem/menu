import { useEffect, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Modal,
  Skeleton,
  Space,
  Switch,
  Table,
  Tag,
  Tooltip,
  message,
} from "antd";
import type { TableColumnsType } from "antd";
import axios from "axios";
import { motion } from "framer-motion";
import { CheckCircle2, Copy, Edit3, Plus, QrCode, Table2, Trash2, UsersRound } from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { EmptyState } from "@/components/EmptyState";
import { QRCodeCard } from "@/components/QRCodeCard";
import { useTranslation } from "@/lib/i18n";
import { slideUp } from "@/lib/animations";
import { useTablesStore } from "@/store/useTablesStore";
import type { TableData } from "@/services/tables.service";

interface TableFormValues {
  name: string;
  capacity?: number;
  isActive?: boolean;
}

function mapBackendErrors(
  errors: Array<{ path?: string[]; message: string }>,
): Array<{ name: string; errors: string[] }> {
  return errors
    .filter((e) => Array.isArray(e.path) && e.path.length >= 2)
    .map((e) => ({ name: e.path![1], errors: [e.message] }));
}

export function TablesPage() {
  const { t, lang } = useTranslation();
  const tb = t.tables;

  const tables = useTablesStore((s) => s.tables);
  const isLoading = useTablesStore((s) => s.isLoading);
  const isSaving = useTablesStore((s) => s.isSaving);
  const fetchTables = useTablesStore((s) => s.fetchTables);
  const createTable = useTablesStore((s) => s.createTable);
  const updateTable = useTablesStore((s) => s.updateTable);
  const deleteTable = useTablesStore((s) => s.deleteTable);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<TableData | null>(null);
  const [qrTable, setQrTable] = useState<TableData | null>(null);
  const [form] = Form.useForm<TableFormValues>();

  useEffect(() => {
    void fetchTables();
  }, [fetchTables]);

  const openAddModal = () => {
    setEditingTable(null);
    form.resetFields();
    form.setFieldsValue({ capacity: 4 });
    setModalOpen(true);
  };

  const openEditModal = (table: TableData) => {
    setEditingTable(table);
    form.setFieldsValue({
      name: table.name,
      capacity: table.capacity ?? undefined,
      isActive: table.isActive,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (values: TableFormValues) => {
    try {
      if (editingTable) {
        await updateTable(editingTable.id, {
          name: values.name,
          capacity: values.capacity,
          isActive: values.isActive ?? editingTable.isActive,
        });
        void message.success(tb.toast.updated);
      } else {
        await createTable({
          name: values.name,
          capacity: values.capacity,
        });
        void message.success(tb.toast.created);
      }
      setModalOpen(false);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const apiErrors = err.response?.data?.errors as
          | Array<{ path?: string[]; message: string }>
          | undefined;
        if (apiErrors?.length) {
          const fieldErrors = mapBackendErrors(apiErrors);
          if (fieldErrors.length) {
            form.setFields(
              fieldErrors as Array<{ name: keyof TableFormValues; errors: string[] }>,
            );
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
  };

  const confirmDelete = (table: TableData) => {
    Modal.confirm({
      title: tb.delete.title,
      content: tb.delete.content(table.name),
      okText: tb.delete.ok,
      cancelText: tb.delete.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteTable(table.id);
          void message.success(tb.toast.deleted);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const copyMenuUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      void message.success(tb.toast.copied);
    } catch {
      void message.error(t.errors.generic);
    }
  };

  const activeCount = tables.filter((table) => table.isActive).length;
  const totalScans = tables.reduce((sum, table) => sum + table.scanCount, 0);
  const capacityTotal = tables.reduce((sum, table) => sum + (table.capacity ?? 0), 0);
  const stats = [
    { key: "total", title: lang === "ar" ? "إجمالي الطاولات" : "Total Tables", value: tables.length.toLocaleString(), icon: Table2, tone: "bg-orange-50 text-brand-rust" },
    { key: "active", title: lang === "ar" ? "نشط الآن" : "Active Now", value: activeCount.toLocaleString(), icon: CheckCircle2, tone: "bg-green-50 text-green-600" },
    { key: "occupancy", title: lang === "ar" ? "نسبة الإشغال" : "Occupancy Rate", value: tables.length ? `${Math.round((activeCount / tables.length) * 100)}%` : "0%", icon: UsersRound, tone: "bg-blue-50 text-blue-600" },
    { key: "scans", title: lang === "ar" ? "رموز QR ممسوحة" : "QR Scans", value: totalScans.toLocaleString(), icon: QrCode, tone: "bg-orange-50 text-brand-orange" },
  ];

  const columns: TableColumnsType<TableData> = [
    {
      title: tb.columns.name,
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name, "ar"),
      render: (value: string) => (
        <span className="font-black text-brand-ink">{value}</span>
      ),
    },
    {
      title: tb.columns.capacity,
      dataIndex: "capacity",
      key: "capacity",
      width: 130,
      sorter: (a, b) => (a.capacity ?? 0) - (b.capacity ?? 0),
      render: (value: number | null) => (
        <span className="font-bold text-slate-600">
          {value ?? "—"} {value ? tb.persons : ""}
        </span>
      ),
    },
    {
      title: tb.columns.menuUrl,
      key: "menuUrl",
      render: (_, record) => (
        <div className="flex max-w-56 items-center gap-2">
          <span className="truncate text-xs text-slate-500" dir="ltr">
            {record.menuUrl}
          </span>
          <Tooltip title={tb.actions.copyLink}>
            <Button
              size="small"
              icon={<Copy size={14} />}
              onClick={() => void copyMenuUrl(record.menuUrl)}
            />
          </Tooltip>
        </div>
      ),
    },
    {
      title: tb.columns.scanCount,
      dataIndex: "scanCount",
      key: "scanCount",
      width: 130,
      sorter: (a, b) => a.scanCount - b.scanCount,
      render: (value: number) => (
        <span className="font-black text-brand-ink">{value.toLocaleString()}</span>
      ),
    },
    {
      title: tb.columns.status,
      dataIndex: "isActive",
      key: "isActive",
      width: 110,
      render: (value: boolean) => (
        <Tag color={value ? "success" : "default"}>
          {value ? tb.status.active : tb.status.inactive}
        </Tag>
      ),
    },
    {
      title: tb.columns.actions,
      key: "actions",
      fixed: "left",
      width: 200,
      render: (_, record) => (
        <Space>
          <Button
            icon={<QrCode size={16} />}
            onClick={() => setQrTable(record)}
            disabled={isSaving}
          >
            {tb.actions.viewQr}
          </Button>
          <Button
            icon={<Edit3 size={16} />}
            onClick={() => openEditModal(record)}
            disabled={isSaving}
          >
            {tb.actions.edit}
          </Button>
          <Button
            danger
            icon={<Trash2 size={16} />}
            onClick={() => confirmDelete(record)}
            disabled={isSaving}
          >
            {tb.actions.delete}
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <DashboardPageHeader
        title={tb.pageTitle}
        description={tb.pageDescription}
        action={
          <Button
            type="primary"
            icon={<Plus size={18} />}
            onClick={openAddModal}
            disabled={isLoading}
          >
            {tb.addButton}
          </Button>
        }
      />

      <div className="mb-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-brand-line shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs font-black text-brand-tertiary">
                  {stat.key === "total" ? `${capacityTotal} ${lang === "ar" ? "مقعد" : "seats"}` : ""}
                </span>
                <span className={`grid h-12 w-12 place-items-center rounded-xl ${stat.tone}`}>
                  <Icon size={21} />
                </span>
              </div>
              <p className="mt-5 text-sm font-bold text-brand-tertiary">{stat.title}</p>
              <p className="mt-1 text-2xl font-black tabular-nums text-brand-ink">{stat.value}</p>
            </Card>
          );
        })}
      </div>

      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="rounded-xl border border-brand-line bg-white p-5 shadow-sm"
      >
        {isLoading ? (
          <div className="space-y-3 p-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} active paragraph={{ rows: 1 }} />
            ))}
          </div>
        ) : tables.length === 0 ? (
          <EmptyState
            title={tb.empty.title}
            description={tb.empty.description}
            action={{
              label: tb.addButton,
              onClick: openAddModal,
              icon: <Plus size={16} />,
            }}
          />
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={tables}
            scroll={{ x: 1100 }}
            pagination={{ pageSize: 8, showSizeChanger: false }}
          />
        )}
      </motion.div>

      {/* Create / Edit modal */}
      <Modal
        title={editingTable ? tb.modal.editTitle : tb.modal.addTitle}
        open={modalOpen}
        onCancel={() => {
          if (!isSaving) setModalOpen(false);
        }}
        onOk={() => form.submit()}
        okText={editingTable ? tb.modal.okEdit : tb.modal.ok}
        cancelText={tb.modal.cancel}
        okButtonProps={{ loading: isSaving }}
        cancelButtonProps={{ disabled: isSaving }}
        centered
        destroyOnHidden
      >
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Form
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={handleSubmit}
          >
            <Form.Item
              label={tb.modal.name}
              name="name"
              rules={[{ required: true, message: tb.validation.nameRequired }]}
            >
              <Input size="large" placeholder={tb.modal.namePlaceholder} />
            </Form.Item>

            <Form.Item label={tb.modal.capacity} name="capacity">
              <InputNumber
                size="large"
                className="w-full"
                min={1}
                max={100}
                placeholder={tb.modal.capacityPlaceholder}
              />
            </Form.Item>

            {editingTable && (
              <Form.Item
                label={tb.modal.isActive}
                name="isActive"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            )}
          </Form>
        </motion.div>
      </Modal>

      {/* QR code modal */}
      <Modal
        title={`${tb.qr.modalTitle} — ${qrTable?.name ?? ""}`}
        open={!!qrTable}
        onCancel={() => setQrTable(null)}
        footer={null}
        centered
        width={420}
        destroyOnHidden
      >
        {qrTable && (
          <div className="pt-2">
            <QRCodeCard title={qrTable.name} url={qrTable.menuUrl} />
          </div>
        )}
      </Modal>
    </>
  );
}
