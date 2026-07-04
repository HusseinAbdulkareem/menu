import { useEffect, useState } from "react";
import {
  Button,
  Form,
  Input,
  Modal,
  Select,
  Skeleton,
  Space,
  Table,
  Tag,
  Tooltip,
  message,
} from "antd";
import type { TableColumnsType } from "antd";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Ban,
  CheckCircle2,
  Copy,
  Edit3,
  Eye,
  LogIn,
  PlusCircle,
  Search,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { EmptyState } from "@/components/EmptyState";
import { RestaurantEditModal } from "@/components/admin/RestaurantEditModal";
import { useRestaurantAdminActions } from "@/hooks/useRestaurantAdminActions";
import { slideUp } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useAdminStore } from "@/store/useAdminStore";
import type { AdminRestaurant, RestaurantAccountStatus } from "@/services/admin.service";

interface CreateFormValues {
  nameAr: string;
  nameEn: string;
  ownerFullName: string;
  ownerEmail: string;
}

export function AdminRestaurantsPage() {
  const { t, lang } = useTranslation();
  const a = t.admin;

  const navigate = useNavigate();
  const { confirmSuspend, confirmReactivate, confirmLoginAs } = useRestaurantAdminActions();

  const restaurants = useAdminStore((s) => s.restaurants);
  const pagination = useAdminStore((s) => s.restaurantsPagination);
  const filters = useAdminStore((s) => s.restaurantsFilters);
  const isLoading = useAdminStore((s) => s.isLoadingRestaurants);
  const isSaving = useAdminStore((s) => s.isSavingRestaurant);
  const fetchRestaurants = useAdminStore((s) => s.fetchRestaurants);
  const setRestaurantsFilters = useAdminStore((s) => s.setRestaurantsFilters);
  const setRestaurantsPage = useAdminStore((s) => s.setRestaurantsPage);
  const createRestaurant = useAdminStore((s) => s.createRestaurant);

  const [searchValue, setSearchValue] = useState("");
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingRestaurant, setEditingRestaurant] = useState<AdminRestaurant | null>(null);
  const [credentials, setCredentials] = useState<{ email: string; password: string } | null>(null);
  const [copying, setCopying] = useState(false);

  const [createForm] = Form.useForm<CreateFormValues>();

  useEffect(() => {
    void fetchRestaurants();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRestaurantsFilters({ search: searchValue || undefined });
    }, 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue]);

  const openEditModal = (restaurant: AdminRestaurant) => {
    setEditingRestaurant(restaurant);
    setEditModalOpen(true);
  };

  const handleCreateSubmit = async (values: CreateFormValues) => {
    try {
      const result = await createRestaurant(values);
      setCreateModalOpen(false);
      createForm.resetFields();
      setCredentials({
        email: result.credentials.email,
        password: result.credentials.temporaryPassword,
      });
      void message.success(a.restaurants.toast.created);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        void message.error(err.response?.data?.message ?? t.errors.generic);
      } else {
        void message.error(t.errors.generic);
      }
    }
  };

  const copyCredentials = async () => {
    if (!credentials) return;
    setCopying(true);
    try {
      await navigator.clipboard.writeText(
        `${credentials.email} / ${credentials.password}`,
      );
      void message.success(a.restaurants.createSuccess.copied);
    } finally {
      setCopying(false);
    }
  };

  const columns: TableColumnsType<AdminRestaurant> = [
    {
      title: a.restaurants.columns.name,
      key: "name",
      render: (_, record) => (
        <div>
          <p className="font-black text-brand-ink">
            {record.nameAr} / {record.nameEn}
          </p>
          <p className="text-xs font-semibold text-slate-400" dir="ltr">
            {record.slug}
          </p>
        </div>
      ),
    },
    {
      title: a.restaurants.columns.owner,
      key: "owner",
      render: (_, record) => (
        <span className="font-bold text-slate-600">{record.owner.fullName}</span>
      ),
    },
    {
      title: a.restaurants.columns.email,
      key: "email",
      render: (_, record) => (
        <span className="text-sm text-slate-500" dir="ltr">
          {record.owner.email}
        </span>
      ),
    },
    {
      title: a.restaurants.columns.status,
      key: "status",
      render: (_, record) => (
        <Tag color={record.status === "active" ? "success" : "error"}>
          {record.status === "active"
            ? a.restaurants.status.active
            : a.restaurants.status.suspended}
        </Tag>
      ),
    },
    {
      title: a.restaurants.columns.createdAt,
      key: "createdAt",
      render: (_, record) => (
        <span className="text-sm text-slate-500" dir="ltr">
          {new Date(record.createdAt).toLocaleDateString(
            lang === "ar" ? "ar" : "en",
            { year: "numeric", month: "short", day: "numeric" },
          )}
        </span>
      ),
    },
    {
      title: a.restaurants.columns.actions,
      key: "actions",
      width: 200,
      render: (_, record) => (
        <Space>
          <Tooltip title={a.restaurants.actions.view}>
            <Button
              aria-label={a.restaurants.actions.view}
              icon={<Eye size={16} />}
              onClick={() => navigate(`/admin/restaurants/${record.id}`)}
            />
          </Tooltip>
          <Tooltip title={a.restaurants.actions.edit}>
            <Button
              aria-label={a.restaurants.actions.edit}
              icon={<Edit3 size={16} />}
              onClick={() => openEditModal(record)}
            />
          </Tooltip>
          {record.status === "active" ? (
            <Tooltip title={a.restaurants.actions.suspend}>
              <Button
                aria-label={a.restaurants.actions.suspend}
                danger
                icon={<Ban size={16} />}
                onClick={() => confirmSuspend(record)}
              />
            </Tooltip>
          ) : (
            <Tooltip title={a.restaurants.actions.reactivate}>
              <Button
                aria-label={a.restaurants.actions.reactivate}
                icon={<CheckCircle2 size={16} />}
                onClick={() => confirmReactivate(record)}
              />
            </Tooltip>
          )}
          <Tooltip title={a.restaurants.actions.loginAs}>
            <Button
              aria-label={a.restaurants.actions.loginAs}
              icon={<LogIn size={16} />}
              onClick={() => confirmLoginAs(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const sortedRestaurants = [...restaurants].sort(
    (x, y) => new Date(y.createdAt).getTime() - new Date(x.createdAt).getTime(),
  );
  const hasActiveFilters = !!filters.search || !!filters.status;

  return (
    <>
      <DashboardPageHeader
        title={a.restaurants.pageTitle}
        description={a.restaurants.pageDescription}
        action={
          <Button
            type="primary"
            icon={<PlusCircle size={16} />}
            onClick={() => setCreateModalOpen(true)}
          >
            {a.restaurants.addButton}
          </Button>
        }
      />

      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="rounded-xl border border-brand-line bg-white p-5 shadow-sm"
      >
        <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_220px]">
          <Input
            size="large"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            prefix={<Search size={18} />}
            placeholder={a.restaurants.searchPlaceholder}
            allowClear
          />
          <Select
            size="large"
            value={filters.status ?? "all"}
            onChange={(v) =>
              setRestaurantsFilters({
                status: v === "all" ? undefined : (v as RestaurantAccountStatus),
              })
            }
            options={[
              { label: a.restaurants.filters.allStatus, value: "all" },
              { label: a.restaurants.filters.active, value: "active" },
              { label: a.restaurants.filters.suspended, value: "suspended" },
            ]}
          />
        </div>

        {isLoading ? (
          <div className="space-y-3 p-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} active paragraph={{ rows: 1 }} />
            ))}
          </div>
        ) : restaurants.length === 0 && !hasActiveFilters ? (
          <EmptyState
            title={a.restaurants.empty.title}
            description={a.restaurants.empty.description}
          />
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={sortedRestaurants}
            scroll={{ x: 900 }}
            pagination={{
              current: pagination.page,
              pageSize: pagination.limit,
              total: pagination.total,
              showSizeChanger: false,
            }}
            onChange={(paginationConfig) => {
              if (paginationConfig.current) setRestaurantsPage(paginationConfig.current);
            }}
          />
        )}
      </motion.div>

      {/* Create restaurant */}
      <Modal
        title={a.restaurants.create.title}
        open={createModalOpen}
        onCancel={() => {
          if (!isSaving) setCreateModalOpen(false);
        }}
        onOk={() => createForm.submit()}
        okText={a.restaurants.create.submit}
        cancelText={a.restaurants.create.cancel}
        okButtonProps={{ loading: isSaving }}
        cancelButtonProps={{ disabled: isSaving }}
        centered
        destroyOnHidden
      >
        <Form
          form={createForm}
          layout="vertical"
          requiredMark={false}
          onFinish={handleCreateSubmit}
          className="mt-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label={a.restaurants.create.nameAr}
              name="nameAr"
              rules={[{ required: true, message: a.restaurants.validation.nameArRequired }]}
            >
              <Input placeholder={a.restaurants.create.nameArPlaceholder} />
            </Form.Item>
            <Form.Item
              label={a.restaurants.create.nameEn}
              name="nameEn"
              rules={[{ required: true, message: a.restaurants.validation.nameEnRequired }]}
            >
              <Input placeholder={a.restaurants.create.nameEnPlaceholder} dir="ltr" />
            </Form.Item>
          </div>
          <Form.Item
            label={a.restaurants.create.ownerFullName}
            name="ownerFullName"
            rules={[{ required: true, message: a.restaurants.validation.ownerFullNameRequired }]}
          >
            <Input placeholder={a.restaurants.create.ownerFullNamePlaceholder} />
          </Form.Item>
          <Form.Item
            label={a.restaurants.create.ownerEmail}
            name="ownerEmail"
            rules={[
              { required: true, message: a.restaurants.validation.ownerEmailRequired },
              { type: "email", message: a.restaurants.validation.emailInvalid },
            ]}
          >
            <Input placeholder={a.restaurants.create.ownerEmailPlaceholder} dir="ltr" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Credentials success */}
      <Modal
        title={a.restaurants.createSuccess.title}
        open={!!credentials}
        onCancel={() => setCredentials(null)}
        footer={
          <Button type="primary" onClick={() => setCredentials(null)}>
            {a.restaurants.createSuccess.done}
          </Button>
        }
        centered
      >
        <p className="mb-4 text-sm font-semibold leading-6 text-brand-tertiary">
          {a.restaurants.createSuccess.description}
        </p>
        <div className="space-y-3 rounded-xl border border-brand-line bg-brand-surface p-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-brand-tertiary">
              {a.restaurants.createSuccess.emailLabel}
            </p>
            <p className="font-bold text-brand-ink" dir="ltr">
              {credentials?.email}
            </p>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-brand-tertiary">
              {a.restaurants.createSuccess.passwordLabel}
            </p>
            <p className="font-bold text-brand-ink" dir="ltr">
              {credentials?.password}
            </p>
          </div>
        </div>
        <Button
          className="mt-4"
          block
          icon={<Copy size={16} />}
          loading={copying}
          onClick={() => void copyCredentials()}
        >
          {a.restaurants.createSuccess.copyButton}
        </Button>
      </Modal>

      <RestaurantEditModal
        open={editModalOpen}
        restaurant={editingRestaurant}
        onClose={() => setEditModalOpen(false)}
      />
    </>
  );
}
