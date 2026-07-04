import { useEffect, useMemo, useState } from "react";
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
import { Ban, CheckCircle2, Copy, Edit3, KeyRound, PlusCircle, Search } from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { EmptyState } from "@/components/EmptyState";
import { slideUp } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useAdminStore } from "@/store/useAdminStore";
import { useAuthStore } from "@/store/useAuthStore";
import type { AdminUser, AdminUserStatus } from "@/services/admin.service";
import type { UserRole } from "@/services/auth.service";

interface UserFormValues {
  fullName: string;
  email: string;
  role: UserRole;
  restaurantId?: string;
}

type RoleFilterValue = "all" | UserRole;
type StatusFilterValue = "all" | AdminUserStatus;

export function AdminUsersPage() {
  const { t, lang } = useTranslation();
  const a = t.admin;

  const users = useAdminStore((s) => s.users);
  const restaurants = useAdminStore((s) => s.restaurants);
  const isLoading = useAdminStore((s) => s.isLoadingUsers);
  const isSaving = useAdminStore((s) => s.isSavingUser);
  const fetchUsers = useAdminStore((s) => s.fetchUsers);
  const fetchRestaurants = useAdminStore((s) => s.fetchRestaurants);
  const createUser = useAdminStore((s) => s.createUser);
  const updateUser = useAdminStore((s) => s.updateUser);
  const updateUserStatus = useAdminStore((s) => s.updateUserStatus);
  const resetUserPassword = useAdminStore((s) => s.resetUserPassword);
  const currentUser = useAuthStore((s) => s.user);

  const [modal, contextHolder] = Modal.useModal();
  const [searchValue, setSearchValue] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilterValue>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilterValue>("all");
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [temporaryPassword, setTemporaryPassword] = useState<string | null>(null);
  const [passwordModalMode, setPasswordModalMode] = useState<"create" | "reset">(
    "create",
  );
  const [copying, setCopying] = useState(false);
  const [statusLoadingId, setStatusLoadingId] = useState<string | null>(null);
  const [resetLoadingId, setResetLoadingId] = useState<string | null>(null);

  const [createForm] = Form.useForm<UserFormValues>();
  const [editForm] = Form.useForm<UserFormValues>();
  const createRole = Form.useWatch("role", createForm);
  const editRole = Form.useWatch("role", editForm);
  const isEditingSelf = !!editingUser && editingUser.id === currentUser?.id;
  const usersList = useMemo(() => (Array.isArray(users) ? users : []), [users]);

  useEffect(() => {
    void fetchUsers();
    void fetchRestaurants({ limit: 100 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (editModalOpen && editingUser) {
      editForm.setFieldsValue({
        fullName: editingUser.fullName,
        email: editingUser.email,
        role: editingUser.role,
        restaurantId: editingUser.restaurant?.id,
      });
    }
  }, [editForm, editModalOpen, editingUser]);

  const restaurantOptions = useMemo(
    () =>
      restaurants
        .filter((restaurant) => restaurant.status === "active")
        .map((restaurant) => ({
          label:
            lang === "ar"
              ? `${restaurant.nameAr} / ${restaurant.nameEn}`
              : `${restaurant.nameEn} / ${restaurant.nameAr}`,
          value: restaurant.id,
        })),
    [lang, restaurants],
  );

  const filteredUsers = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    return [...usersList]
      .sort(
        (x, y) =>
          new Date(y.createdAt).getTime() - new Date(x.createdAt).getTime(),
      )
      .filter((user) => {
        const matchesSearch =
          !query ||
          user.fullName.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query);
        const matchesRole = roleFilter === "all" || user.role === roleFilter;
        const matchesStatus =
          statusFilter === "all" || user.status === statusFilter;
        return matchesSearch && matchesRole && matchesStatus;
      });
  }, [roleFilter, searchValue, statusFilter, usersList]);

  const showError = (err: unknown) => {
    if (axios.isAxiosError(err)) {
      void message.error(err.response?.data?.message ?? t.errors.generic);
    } else {
      void message.error(t.errors.generic);
    }
  };

  const openCreateModal = () => {
    createForm.setFieldsValue({ role: "admin" });
    setCreateModalOpen(true);
  };

  const openEditModal = (user: AdminUser) => {
    setEditingUser(user);
    setEditModalOpen(true);
  };

  const handleCreateSubmit = async (values: UserFormValues) => {
    try {
      const result = await createUser({
        fullName: values.fullName,
        email: values.email,
        role: values.role,
        restaurantId: values.role === "admin" ? values.restaurantId : null,
      });
      setCreateModalOpen(false);
      createForm.resetFields();
      setPasswordModalMode("create");
      setTemporaryPassword(result.temporaryPassword);
      void message.success(a.users.toast.created);
    } catch (err: unknown) {
      showError(err);
    }
  };

  const handleEditSubmit = async (values: UserFormValues) => {
    if (!editingUser) return;
    try {
      await updateUser(editingUser.id, {
        fullName: values.fullName,
        email: values.email,
        ...(isEditingSelf
          ? {}
          : {
              role: values.role,
              restaurantId: values.role === "admin" ? values.restaurantId : null,
            }),
      });
      setEditModalOpen(false);
      setEditingUser(null);
      void message.success(a.users.toast.updated);
    } catch (err: unknown) {
      showError(err);
    }
  };

  const confirmStatusChange = (user: AdminUser) => {
    const nextStatus: AdminUserStatus =
      user.status === "active" ? "suspended" : "active";
    modal.confirm({
      title:
        nextStatus === "suspended"
          ? a.users.suspendConfirm.title
          : a.users.activateConfirm.title,
      content:
        nextStatus === "suspended"
          ? a.users.suspendConfirm.content(user.fullName)
          : a.users.activateConfirm.content(user.fullName),
      okText:
        nextStatus === "suspended"
          ? a.users.suspendConfirm.ok
          : a.users.activateConfirm.ok,
      cancelText: a.users.suspendConfirm.cancel,
      okButtonProps: { danger: nextStatus === "suspended" },
      centered: true,
      onOk: async () => {
        setStatusLoadingId(user.id);
        try {
          await updateUserStatus(user.id, nextStatus);
          void message.success(
            nextStatus === "suspended"
              ? a.users.toast.suspended
              : a.users.toast.activated,
          );
        } catch (err: unknown) {
          showError(err);
        } finally {
          setStatusLoadingId(null);
        }
      },
    });
  };

  const confirmResetPassword = (user: AdminUser) => {
    modal.confirm({
      title: a.users.resetConfirm.title,
      content: a.users.resetConfirm.content(user.fullName),
      okText: a.users.resetConfirm.ok,
      cancelText: a.users.resetConfirm.cancel,
      centered: true,
      onOk: async () => {
        setResetLoadingId(user.id);
        try {
          const result = await resetUserPassword(user.id);
          setPasswordModalMode("reset");
          setTemporaryPassword(result.temporaryPassword);
          void message.success(a.users.toast.passwordReset);
        } catch (err: unknown) {
          showError(err);
        } finally {
          setResetLoadingId(null);
        }
      },
    });
  };

  const copyTemporaryPassword = async () => {
    if (!temporaryPassword) return;
    setCopying(true);
    try {
      await navigator.clipboard.writeText(temporaryPassword);
      void message.success(a.users.passwordModal.copied);
    } finally {
      setCopying(false);
    }
  };

  const columns: TableColumnsType<AdminUser> = [
    {
      title: a.users.columns.name,
      dataIndex: "fullName",
      key: "fullName",
      render: (value: string) => <span className="font-black text-brand-ink">{value}</span>,
    },
    {
      title: a.users.columns.email,
      dataIndex: "email",
      key: "email",
      render: (value: string) => (
        <span className="text-sm text-slate-500" dir="ltr">
          {value}
        </span>
      ),
    },
    {
      title: a.users.columns.role,
      dataIndex: "role",
      key: "role",
      render: (value: AdminUser["role"]) => (
        <Tag color={value === "super_admin" ? "red" : "blue"}>
          {a.users.role[value]}
        </Tag>
      ),
    },
    {
      title: a.users.columns.restaurant,
      key: "restaurant",
      render: (_, record) => (
        <span className="text-sm text-slate-500">
          {record.restaurant
            ? lang === "ar"
              ? `${record.restaurant.nameAr} / ${record.restaurant.nameEn}`
              : `${record.restaurant.nameEn} / ${record.restaurant.nameAr}`
            : a.users.noRestaurant}
        </span>
      ),
    },
    {
      title: a.users.columns.status,
      dataIndex: "status",
      key: "status",
      render: (value: AdminUser["status"]) => (
        <Tag color={value === "active" ? "success" : "error"}>
          {value === "active" ? a.users.status.active : a.users.status.suspended}
        </Tag>
      ),
    },
    {
      title: a.users.columns.createdAt,
      dataIndex: "createdAt",
      key: "createdAt",
      render: (value: string) => (
        <span className="text-sm text-slate-500" dir="ltr">
          {new Date(value).toLocaleDateString(lang === "ar" ? "ar" : "en", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </span>
      ),
    },
    {
      title: a.users.columns.actions,
      key: "actions",
      width: 190,
      render: (_, record) => {
        const isSelf = record.id === currentUser?.id;
        const selfTooltip = isSelf ? a.users.actions.selfTooltip : undefined;
        return (
          <Space>
            <Tooltip title={a.users.actions.edit}>
              <Button
                aria-label={a.users.actions.edit}
                icon={<Edit3 size={16} />}
                onClick={() => openEditModal(record)}
              />
            </Tooltip>
            <Tooltip
              title={
                selfTooltip ??
                (record.status === "active"
                  ? a.users.actions.suspend
                  : a.users.actions.activate)
              }
            >
              <Button
                aria-label={
                  record.status === "active"
                    ? a.users.actions.suspend
                    : a.users.actions.activate
                }
                danger={record.status === "active"}
                disabled={isSelf}
                loading={statusLoadingId === record.id}
                icon={
                  record.status === "active" ? (
                    <Ban size={16} />
                  ) : (
                    <CheckCircle2 size={16} />
                  )
                }
                onClick={() => confirmStatusChange(record)}
              />
            </Tooltip>
            <Tooltip title={isSelf ? selfTooltip : a.users.actions.resetPassword}>
              <Button
                aria-label={a.users.actions.resetPassword}
                disabled={isSelf}
                loading={resetLoadingId === record.id}
                icon={<KeyRound size={16} />}
                onClick={() => confirmResetPassword(record)}
              />
            </Tooltip>
          </Space>
        );
      },
    },
  ];

  const hasActiveFilters =
    !!searchValue || roleFilter !== "all" || statusFilter !== "all";

  return (
    <>
      {contextHolder}
      <DashboardPageHeader
        title={a.users.pageTitle}
        description={a.users.pageDescription}
        action={
          <Button type="primary" icon={<PlusCircle size={16} />} onClick={openCreateModal}>
            {a.users.addButton}
          </Button>
        }
      />

      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="rounded-xl border border-brand-line bg-white p-5 shadow-sm"
      >
        <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_220px_220px]">
          <Input
            size="large"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            prefix={<Search size={18} />}
            placeholder={a.users.searchPlaceholder}
            allowClear
          />
          <Select
            size="large"
            value={roleFilter}
            onChange={(value) => setRoleFilter(value)}
            options={[
              { label: a.users.filters.allRoles, value: "all" },
              { label: a.users.role.super_admin, value: "super_admin" },
              { label: a.users.role.admin, value: "admin" },
            ]}
          />
          <Select
            size="large"
            value={statusFilter}
            onChange={(value) => setStatusFilter(value)}
            options={[
              { label: a.users.filters.allStatus, value: "all" },
              { label: a.users.status.active, value: "active" },
              { label: a.users.status.suspended, value: "suspended" },
            ]}
          />
        </div>

        {isLoading ? (
          <div className="space-y-3 p-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} active paragraph={{ rows: 1 }} />
            ))}
          </div>
        ) : usersList.length === 0 && !hasActiveFilters ? (
          <EmptyState title={a.users.empty.title} description={a.users.empty.description} />
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={filteredUsers}
            scroll={{ x: 1000 }}
            pagination={{ pageSize: 10, showSizeChanger: false }}
          />
        )}
      </motion.div>

      <Modal
        title={a.users.create.title}
        open={createModalOpen}
        onCancel={() => {
          if (!isSaving) setCreateModalOpen(false);
        }}
        onOk={() => createForm.submit()}
        okText={a.users.create.submit}
        cancelText={a.users.create.cancel}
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
          initialValues={{ role: "admin" }}
        >
          <Form.Item
            label={a.users.form.fullName}
            name="fullName"
            rules={[{ required: true, message: a.users.validation.fullNameRequired }]}
          >
            <Input placeholder={a.users.form.fullNamePlaceholder} />
          </Form.Item>
          <Form.Item
            label={a.users.form.email}
            name="email"
            rules={[
              { required: true, message: a.users.validation.emailRequired },
              { type: "email", message: a.users.validation.emailInvalid },
            ]}
          >
            <Input placeholder={a.users.form.emailPlaceholder} dir="ltr" />
          </Form.Item>
          <Form.Item label={a.users.form.role} name="role" rules={[{ required: true }]}>
            <Select
              options={[
                { label: a.users.role.super_admin, value: "super_admin" },
                { label: a.users.role.admin, value: "admin" },
              ]}
            />
          </Form.Item>
          {createRole === "admin" ? (
            <Form.Item
              label={a.users.form.restaurant}
              name="restaurantId"
              rules={[{ required: true, message: a.users.validation.restaurantRequired }]}
            >
              <Select
                showSearch
                placeholder={a.users.form.restaurantPlaceholder}
                optionFilterProp="label"
                options={restaurantOptions}
              />
            </Form.Item>
          ) : null}
        </Form>
      </Modal>

      <Modal
        title={a.users.edit.title}
        open={editModalOpen}
        onCancel={() => {
          if (!isSaving) {
            setEditModalOpen(false);
            setEditingUser(null);
          }
        }}
        onOk={() => editForm.submit()}
        okText={a.users.edit.save}
        cancelText={a.users.edit.cancel}
        okButtonProps={{ loading: isSaving }}
        cancelButtonProps={{ disabled: isSaving }}
        centered
        destroyOnHidden
      >
        <Form
          form={editForm}
          layout="vertical"
          requiredMark={false}
          onFinish={handleEditSubmit}
          className="mt-4"
        >
          <Form.Item
            label={a.users.form.fullName}
            name="fullName"
            rules={[{ required: true, message: a.users.validation.fullNameRequired }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={a.users.form.email}
            name="email"
            rules={[
              { required: true, message: a.users.validation.emailRequired },
              { type: "email", message: a.users.validation.emailInvalid },
            ]}
          >
            <Input dir="ltr" />
          </Form.Item>
          <Tooltip title={isEditingSelf ? a.users.actions.selfTooltip : undefined}>
            <Form.Item label={a.users.form.role} name="role" rules={[{ required: true }]}>
              <Select
                disabled={isEditingSelf}
                options={[
                  { label: a.users.role.super_admin, value: "super_admin" },
                  { label: a.users.role.admin, value: "admin" },
                ]}
              />
            </Form.Item>
          </Tooltip>
          {editRole === "admin" ? (
            <Form.Item
              label={a.users.form.restaurant}
              name="restaurantId"
              rules={
                isEditingSelf
                  ? []
                  : [{ required: true, message: a.users.validation.restaurantRequired }]
              }
            >
              <Select
                disabled={isEditingSelf}
                showSearch
                placeholder={a.users.form.restaurantPlaceholder}
                optionFilterProp="label"
                options={restaurantOptions}
              />
            </Form.Item>
          ) : null}
        </Form>
      </Modal>

      <Modal
        title={
          passwordModalMode === "create"
            ? a.users.passwordModal.title
            : a.users.passwordModal.resetTitle
        }
        open={!!temporaryPassword}
        onCancel={() => setTemporaryPassword(null)}
        footer={
          <Button type="primary" onClick={() => setTemporaryPassword(null)}>
            {a.users.passwordModal.done}
          </Button>
        }
        centered
      >
        <p className="mb-4 text-sm font-semibold leading-6 text-brand-tertiary">
          {a.users.passwordModal.description}
        </p>
        <div className="rounded-xl border border-brand-line bg-brand-surface p-4">
          <p className="text-xs font-black uppercase tracking-wide text-brand-tertiary">
            {a.users.passwordModal.passwordLabel}
          </p>
          <p className="font-bold text-brand-ink" dir="ltr">
            {temporaryPassword}
          </p>
        </div>
        <Button
          className="mt-4"
          block
          icon={<Copy size={16} />}
          loading={copying}
          onClick={() => void copyTemporaryPassword()}
        >
          {a.users.passwordModal.copyButton}
        </Button>
      </Modal>
    </>
  );
}
