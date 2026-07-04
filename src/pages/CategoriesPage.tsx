import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Form,
  InputNumber,
  Modal,
  Radio,
  Skeleton,
  Space,
  Table,
  Tag,
  TimePicker,
  Input,
  message,
} from "antd";
import type { TableColumnsType } from "antd";
import axios from "axios";
import dayjs, { type Dayjs } from "dayjs";
import { motion } from "framer-motion";
import { Edit3, Plus, Search, Trash2 } from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { EmptyState } from "@/components/EmptyState";
import { useTranslation } from "@/lib/i18n";
import { slideUp } from "@/lib/animations";
import { useCategoriesStore } from "@/store/useCategoriesStore";
import type {
  AvailabilityMode,
  CategoryData,
} from "@/services/categories.service";

const TIME_FORMAT = "HH:mm";

interface CategoryFormValues {
  nameAr: string;
  nameEn: string;
  sortOrder?: number;
  availabilityMode: AvailabilityMode;
  availableFrom?: Dayjs | null;
  availableTo?: Dayjs | null;
}

function mapBackendErrors(
  errors: Array<{ path?: string[]; message: string }>,
): Array<{ name: string; errors: string[] }> {
  return errors
    .filter((e) => Array.isArray(e.path) && e.path.length >= 2)
    .map((e) => ({ name: e.path![1], errors: [e.message] }));
}

export function CategoriesPage() {
  const { t } = useTranslation();
  const c = t.categories;

  const categories = useCategoriesStore((s) => s.categories);
  const isLoading = useCategoriesStore((s) => s.isLoading);
  const isSaving = useCategoriesStore((s) => s.isSaving);
  const fetchCategories = useCategoriesStore((s) => s.fetchCategories);
  const createCategory = useCategoriesStore((s) => s.createCategory);
  const updateCategory = useCategoriesStore((s) => s.updateCategory);
  const deleteCategory = useCategoriesStore((s) => s.deleteCategory);

  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryData | null>(
    null,
  );
  const [form] = Form.useForm<CategoryFormValues>();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (cat) =>
        cat.nameAr.toLowerCase().includes(q) ||
        cat.nameEn.toLowerCase().includes(q),
    );
  }, [categories, query]);

  const openAddModal = () => {
    setEditingCategory(null);
    form.resetFields();
    form.setFieldsValue({ availabilityMode: "always" });
    setModalOpen(true);
  };

  const openEditModal = (category: CategoryData) => {
    setEditingCategory(category);
    form.setFieldsValue({
      nameAr: category.nameAr,
      nameEn: category.nameEn,
      sortOrder: category.sortOrder,
      availabilityMode: category.availabilityMode,
      availableFrom: category.availableFrom
        ? dayjs(category.availableFrom, TIME_FORMAT)
        : null,
      availableTo: category.availableTo
        ? dayjs(category.availableTo, TIME_FORMAT)
        : null,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (values: CategoryFormValues) => {
    const isScheduled = values.availabilityMode === "scheduled";
    const payload = {
      nameAr: values.nameAr,
      nameEn: values.nameEn,
      sortOrder: values.sortOrder,
      availabilityMode: values.availabilityMode,
      availableFrom:
        isScheduled && values.availableFrom
          ? values.availableFrom.format(TIME_FORMAT)
          : null,
      availableTo:
        isScheduled && values.availableTo
          ? values.availableTo.format(TIME_FORMAT)
          : null,
    };
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, payload);
        void message.success(c.toast.updated);
      } else {
        await createCategory(payload);
        void message.success(c.toast.created);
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
              fieldErrors as Array<{
                name: keyof CategoryFormValues;
                errors: string[];
              }>,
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

  const confirmDelete = (category: CategoryData) => {
    Modal.confirm({
      title: c.delete.title,
      content: c.delete.content(`${category.nameAr} / ${category.nameEn}`),
      okText: c.delete.ok,
      cancelText: c.delete.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteCategory(category.id);
          void message.success(c.toast.deleted);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const columns: TableColumnsType<CategoryData> = [
    {
      title: c.columns.nameAr,
      dataIndex: "nameAr",
      key: "nameAr",
      sorter: (a, b) => a.nameAr.localeCompare(b.nameAr, "ar"),
      render: (value: string) => (
        <span className="font-black text-brand-ink">{value}</span>
      ),
    },
    {
      title: c.columns.nameEn,
      dataIndex: "nameEn",
      key: "nameEn",
      sorter: (a, b) => a.nameEn.localeCompare(b.nameEn),
      render: (value: string) => (
        <span className="font-bold text-slate-600" dir="ltr">
          {value}
        </span>
      ),
    },
    {
      title: c.columns.sortOrder,
      dataIndex: "sortOrder",
      key: "sortOrder",
      width: 110,
      sorter: (a, b) => a.sortOrder - b.sortOrder,
      render: (value: number) => (
        <span className="font-mono text-sm text-slate-500">{value}</span>
      ),
    },
    {
      title: c.columns.availability,
      key: "availability",
      width: 180,
      render: (_, record) =>
        record.availabilityMode === "scheduled" ? (
          <div className="flex flex-col items-start gap-1">
            <Tag color="purple" className="m-0">
              {c.availability.scheduled}
            </Tag>
            {record.availableFrom && record.availableTo && (
              <span
                className="font-mono text-xs font-bold text-slate-500"
                dir="ltr"
              >
                {record.availableFrom} → {record.availableTo}
              </span>
            )}
          </div>
        ) : (
          <Tag color="success" className="m-0">
            {c.availability.always}
          </Tag>
        ),
    },
    {
      title: c.columns.actions,
      key: "actions",
      fixed: "left",
      width: 160,
      render: (_, record) => (
        <Space>
          <Button
            icon={<Edit3 size={16} />}
            onClick={() => openEditModal(record)}
            disabled={isSaving}
          >
            {c.actions.edit}
          </Button>
          <Button
            danger
            icon={<Trash2 size={16} />}
            onClick={() => confirmDelete(record)}
            disabled={isSaving}
          >
            {c.actions.delete}
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <DashboardPageHeader
        title={c.pageTitle}
        description={c.pageDescription}
        action={
          <Button
            type="primary"
            icon={<Plus size={18} />}
            onClick={openAddModal}
            disabled={isLoading}
          >
            {c.addButton}
          </Button>
        }
      />

      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="rounded-xl border border-brand-line bg-white p-5 shadow-sm"
      >
        <div className="mb-4">
          <Input
            size="large"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            prefix={<Search size={18} />}
            placeholder={c.searchPlaceholder}
            allowClear
          />
        </div>

        {isLoading ? (
          <div className="space-y-3 p-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} active paragraph={{ rows: 1 }} />
            ))}
          </div>
        ) : filtered.length === 0 && !query ? (
          <EmptyState
            title={c.empty.title}
            description={c.empty.description}
            action={{
              label: c.addButton,
              onClick: openAddModal,
              icon: <Plus size={16} />,
            }}
          />
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={filtered}
            pagination={{ pageSize: 10, showSizeChanger: false }}
            locale={{
              emptyText: query ? c.empty.noResults(query) : c.empty.title,
            }}
          />
        )}
      </motion.div>

      <Modal
        title={editingCategory ? c.modal.editTitle : c.modal.addTitle}
        open={modalOpen}
        onCancel={() => {
          if (!isSaving) setModalOpen(false);
        }}
        onOk={() => form.submit()}
        okText={editingCategory ? c.modal.okEdit : c.modal.ok}
        cancelText={c.modal.cancel}
        okButtonProps={{ loading: isSaving }}
        cancelButtonProps={{ disabled: isSaving }}
        centered
        destroyOnHidden
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Form
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={handleSubmit}
          >
            <Form.Item
              label={c.modal.nameAr}
              name="nameAr"
              rules={[{ required: true, message: c.validation.nameArRequired }]}
            >
              <Input size="large" placeholder={c.modal.nameArPlaceholder} />
            </Form.Item>

            <Form.Item
              label={c.modal.nameEn}
              name="nameEn"
              rules={[{ required: true, message: c.validation.nameEnRequired }]}
            >
              <Input
                size="large"
                placeholder={c.modal.nameEnPlaceholder}
                dir="ltr"
              />
            </Form.Item>

            <Form.Item label={c.modal.sortOrder} name="sortOrder">
              <InputNumber
                size="large"
                min={0}
                className="w-full"
                placeholder={c.modal.sortOrderPlaceholder}
              />
            </Form.Item>

            <div className="mt-2 border-t border-slate-950/5 pt-4">
              <p className="mb-3 text-sm font-black text-brand-ink">
                {c.availability.sectionTitle}
              </p>

              <Form.Item name="availabilityMode" rules={[{ required: true }]}>
                <Radio.Group
                  optionType="button"
                  buttonStyle="solid"
                  className="flex"
                  onChange={(e) => {
                    if (e.target.value === "always") {
                      form.setFieldsValue({
                        availableFrom: null,
                        availableTo: null,
                      });
                    }
                  }}
                >
                  <Radio.Button value="always" className="flex-1 text-center">
                    {c.availability.always}
                  </Radio.Button>
                  <Radio.Button
                    value="scheduled"
                    className="flex-1 text-center"
                  >
                    {c.availability.scheduled}
                  </Radio.Button>
                </Radio.Group>
              </Form.Item>

              <Form.Item
                noStyle
                shouldUpdate={(prev, cur) =>
                  prev.availabilityMode !== cur.availabilityMode
                }
              >
                {({ getFieldValue }) =>
                  getFieldValue("availabilityMode") === "scheduled" ? (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <Form.Item
                          label={c.availability.availableFrom}
                          name="availableFrom"
                          dependencies={["availabilityMode"]}
                          rules={[
                            ({ getFieldValue: getField }) => ({
                              validator(_, value: Dayjs | null | undefined) {
                                if (
                                  getField("availabilityMode") !==
                                    "scheduled" ||
                                  value
                                ) {
                                  return Promise.resolve();
                                }
                                return Promise.reject(
                                  new Error(c.validation.availableFromRequired),
                                );
                              },
                            }),
                          ]}
                        >
                          <TimePicker
                            size="large"
                            className="w-full"
                            format={TIME_FORMAT}
                            minuteStep={5}
                            placeholder={c.availability.availableFrom}
                          />
                        </Form.Item>
                        <Form.Item
                          label={c.availability.availableTo}
                          name="availableTo"
                          dependencies={["availabilityMode", "availableFrom"]}
                          rules={[
                            ({ getFieldValue: getField }) => ({
                              validator(_, value: Dayjs | null | undefined) {
                                if (
                                  getField("availabilityMode") !== "scheduled"
                                ) {
                                  return Promise.resolve();
                                }
                                if (!value) {
                                  return Promise.reject(
                                    new Error(c.validation.availableToRequired),
                                  );
                                }
                                const from = getField("availableFrom") as
                                  | Dayjs
                                  | null
                                  | undefined;
                                if (
                                  from &&
                                  value.format(TIME_FORMAT) ===
                                    from.format(TIME_FORMAT)
                                ) {
                                  return Promise.reject(
                                    new Error(c.validation.timesEqual),
                                  );
                                }
                                return Promise.resolve();
                              },
                            }),
                          ]}
                        >
                          <TimePicker
                            size="large"
                            className="w-full"
                            format={TIME_FORMAT}
                            minuteStep={5}
                            placeholder={c.availability.availableTo}
                          />
                        </Form.Item>
                      </div>
                      <p className="-mt-2 mb-2 text-xs text-slate-400">
                        {c.availability.timeFormatHint}
                      </p>
                    </>
                  ) : null
                }
              </Form.Item>
            </div>
          </Form>
        </motion.div>
      </Modal>
    </>
  );
}
