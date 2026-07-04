import { useEffect, useMemo, useState } from "react";
import { Input, Skeleton, Table, Tag } from "antd";
import type { TableColumnsType } from "antd";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { EmptyState } from "@/components/EmptyState";
import { slideUp } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { useAdminStore } from "@/store/useAdminStore";
import type { AdminUser } from "@/services/admin.service";

export function AdminUsersPage() {
  const { t, lang } = useTranslation();
  const a = t.admin;

  const users = useAdminStore((s) => s.users);
  const isLoading = useAdminStore((s) => s.isLoadingUsers);
  const fetchUsers = useAdminStore((s) => s.fetchUsers);

  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    void fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    const sorted = [...users].sort(
      (x, y) => new Date(y.createdAt).getTime() - new Date(x.createdAt).getTime(),
    );
    if (!query) return sorted;
    return sorted.filter(
      (user) =>
        user.fullName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query),
    );
  }, [users, searchValue]);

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
        <Tag color={value === "super_admin" ? "processing" : "default"}>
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
            ? `${record.restaurant.nameAr} / ${record.restaurant.nameEn}`
            : a.users.noRestaurant}
        </span>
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
  ];

  return (
    <>
      <DashboardPageHeader
        title={a.users.pageTitle}
        description={a.users.pageDescription}
      />

      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="rounded-xl border border-brand-line bg-white p-5 shadow-sm"
      >
        <div className="mb-5">
          <Input
            size="large"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            prefix={<Search size={18} />}
            placeholder={a.users.searchPlaceholder}
            allowClear
            className="max-w-md"
          />
        </div>

        {isLoading ? (
          <div className="space-y-3 p-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} active paragraph={{ rows: 1 }} />
            ))}
          </div>
        ) : filteredUsers.length === 0 ? (
          <EmptyState title={a.users.empty.title} description={a.users.empty.description} />
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={filteredUsers}
            scroll={{ x: 800 }}
            pagination={{ pageSize: 10, showSizeChanger: false }}
          />
        )}
      </motion.div>
    </>
  );
}
