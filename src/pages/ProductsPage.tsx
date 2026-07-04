import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  Radio,
  Select,
  Skeleton,
  Space,
  Spin,
  Switch,
  Table,
  Tabs,
  Tag,
  Upload,
  message,
} from "antd";
import type { FormInstance, TableColumnsType } from "antd";
import axios from "axios";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Edit3,
  ImagePlus,
  Package,
  Plus,
  PlusCircle,
  Search,
  Star,
  Trash2,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { StatCard } from "@/components/DashboardCards";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { EmptyState } from "@/components/EmptyState";
import { useTranslation } from "@/lib/i18n";
import { slideUp } from "@/lib/animations";
import { useCategoriesStore } from "@/store/useCategoriesStore";
import { useProductsStore } from "@/store/useProductsStore";
import { productOptionsService } from "@/services/productOptions.service";
import { productsService } from "@/services/products.service";
import type { OptionValueData } from "@/services/productOptions.service";
import type { FeaturedType, ProductData } from "@/services/products.service";

interface ProductFormValues {
  nameAr: string;
  nameEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  price: number;
  categoryId?: string;
  isAvailable: boolean;
  isFeatured: boolean;
  featuredType: FeaturedType;
}

interface ProductSizeValues {
  nameAr: string;
  nameEn: string;
  price: number;
  sortOrder: number;
  isAvailable: boolean;
}

interface ProductSizeRow extends ProductSizeValues {
  clientId: string;
  id?: string;
  groupId?: string;
  deleted?: boolean;
}

function mapBackendErrors(
  errors: Array<{ path?: string[]; message: string }>,
): Array<{ name: string; errors: string[] }> {
  return errors
    .filter((e) => Array.isArray(e.path) && e.path.length >= 2)
    .map((e) => ({ name: e.path![1], errors: [e.message] }));
}

export function ProductsPage() {
  const { t } = useTranslation();
  const p = t.products;
  const po = t.productOptions;

  const products = useProductsStore((s) => s.products);
  const isLoading = useProductsStore((s) => s.isLoading);
  const isSaving = useProductsStore((s) => s.isSaving);
  const filters = useProductsStore((s) => s.filters);
  const fetchProducts = useProductsStore((s) => s.fetchProducts);
  const setFilters = useProductsStore((s) => s.setFilters);
  const createProduct = useProductsStore((s) => s.createProduct);
  const updateProduct = useProductsStore((s) => s.updateProduct);
  const deleteProduct = useProductsStore((s) => s.deleteProduct);

  const categories = useCategoriesStore((s) => s.categories);
  const fetchCategories = useCategoriesStore((s) => s.fetchCategories);

  const [searchValue, setSearchValue] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductData | null>(
    null,
  );
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [form] = Form.useForm<ProductFormValues>();

  const [sizes, setSizes] = useState<ProductSizeRow[]>([]);
  const [isLoadingSizes, setIsLoadingSizes] = useState(false);
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [editingSize, setEditingSize] = useState<ProductSizeRow | null>(null);
  const [sizeForm] = Form.useForm<ProductSizeValues>();

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    if (categories.length === 0) void fetchCategories();
  }, [categories.length, fetchCategories]);

  // Debounce search → backend
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters({ search: searchValue || undefined });
    }, 400);
    return () => clearTimeout(timer);
  }, [searchValue, setFilters]);

  const categoryById = useMemo(
    () => new Map(categories.map((c) => [c.id, `${c.nameAr} / ${c.nameEn}`])),
    [categories],
  );

  const visibleSizes = useMemo(
    () =>
      sizes
        .filter((size) => !size.deleted)
        .slice()
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [sizes],
  );

  function handleApiError(err: unknown, targetForm: FormInstance) {
    if (axios.isAxiosError(err)) {
      const apiErrors = err.response?.data?.errors as
        | Array<{ path?: string[]; message: string }>
        | undefined;
      if (apiErrors?.length) {
        const fieldErrors = mapBackendErrors(apiErrors);
        if (fieldErrors.length) {
          targetForm.setFields(
            fieldErrors as Array<{
              name: keyof ProductFormValues | keyof ProductSizeValues;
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

  const mapOptionValueToSize = (value: OptionValueData): ProductSizeRow => ({
    clientId: value.id,
    id: value.id,
    groupId: value.groupId,
    nameAr: value.nameAr,
    nameEn: value.nameEn,
    price: value.priceAdjustment,
    sortOrder: value.sortOrder,
    isAvailable: value.isAvailable,
  });

  const fetchProductSizes = async (productId: string) => {
    setIsLoadingSizes(true);
    try {
      const groups = await productOptionsService.getGroups(productId);
      setSizes(
        groups
          .flatMap((group) => group.values)
          .map(mapOptionValueToSize)
          .sort((a, b) => a.sortOrder - b.sortOrder),
      );
    } catch {
      void message.error(t.errors.generic);
    } finally {
      setIsLoadingSizes(false);
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setImageUrl(null);
    setSizes([]);
    form.resetFields();
    form.setFieldsValue({
      isAvailable: true,
      isFeatured: false,
      featuredType: "none",
    });
    setModalOpen(true);
  };

  const openEditModal = (product: ProductData) => {
    setEditingProduct(product);
    setImageUrl(product.image);
    form.setFieldsValue({
      nameAr: product.nameAr,
      nameEn: product.nameEn,
      descriptionAr: product.descriptionAr ?? undefined,
      descriptionEn: product.descriptionEn ?? undefined,
      price: product.price,
      categoryId: product.categoryId ?? undefined,
      isAvailable: product.isAvailable,
      isFeatured: product.isFeatured,
      featuredType: product.featuredType,
    });
    setModalOpen(true);
    void fetchProductSizes(product.id);
  };

  const openAddSize = () => {
    setEditingSize(null);
    sizeForm.resetFields();
    sizeForm.setFieldsValue({
      price: 0,
      sortOrder: visibleSizes.length,
      isAvailable: true,
    });
    setSizeModalOpen(true);
  };

  const openEditSize = (size: ProductSizeRow) => {
    setEditingSize(size);
    sizeForm.setFieldsValue({
      nameAr: size.nameAr,
      nameEn: size.nameEn,
      price: size.price,
      sortOrder: size.sortOrder,
      isAvailable: size.isAvailable,
    });
    setSizeModalOpen(true);
  };

  const handleSizeSubmit = (values: ProductSizeValues) => {
    if (editingSize) {
      setSizes((current) =>
        current.map((size) =>
          size.clientId === editingSize.clientId ? { ...size, ...values } : size,
        ),
      );
      void message.success(po.toast.updated);
    } else {
      setSizes((current) => [
        ...current,
        {
          ...values,
          clientId: `new-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        },
      ]);
      void message.success(po.toast.created);
    }
    setSizeModalOpen(false);
    setEditingSize(null);
  };

  const confirmDeleteSize = (size: ProductSizeRow) => {
    Modal.confirm({
      title: po.delete.title,
      content: po.delete.content(`${size.nameAr} / ${size.nameEn}`),
      okText: po.delete.ok,
      cancelText: po.delete.cancel,
      okButtonProps: { danger: true },
      onOk: () => {
        setSizes((current) =>
          size.id
            ? current.map((item) =>
                item.clientId === size.clientId ? { ...item, deleted: true } : item,
              )
            : current.filter((item) => item.clientId !== size.clientId),
        );
        void message.success(po.toast.deleted);
      },
    });
  };

  const ensureSizeGroup = async (productId: string, currentSizes: ProductSizeRow[]) => {
    const existingGroupId = currentSizes.find((size) => size.groupId)?.groupId;
    if (existingGroupId) return existingGroupId;

    const groups = await productOptionsService.getGroups(productId);
    const groupId = groups[0]?.id;
    if (groupId) return groupId;

    const group = await productOptionsService.createGroup(productId, {
      nameAr: "الأحجام",
      nameEn: "Sizes",
      selectionType: "single",
      isRequired: false,
      minSelections: 0,
      maxSelections: 1,
      sortOrder: 0,
    });
    return group.id;
  };

  const syncProductSizes = async (productId: string) => {
    if (sizes.length === 0) return;
    const groupId = await ensureSizeGroup(productId, sizes);

    await Promise.all(
      sizes.map((size) => {
        if (size.deleted && size.id) {
          return productOptionsService.deleteValue(size.id);
        }
        if (size.deleted) {
          return Promise.resolve();
        }

        const payload = {
          nameAr: size.nameAr,
          nameEn: size.nameEn,
          priceAdjustment: size.price,
          sortOrder: size.sortOrder,
          isAvailable: size.isAvailable,
        };

        if (size.id) {
          return productOptionsService.updateValue(size.id, payload);
        }
        return productOptionsService.createValue(groupId, payload);
      }),
    );
  };

  const handleSubmit = async (values: ProductFormValues) => {
    const payload = {
      ...values,
      image: imageUrl,
      descriptionAr: values.descriptionAr || null,
      descriptionEn: values.descriptionEn || null,
      categoryId: values.categoryId || null,
    };

    try {
      if (editingProduct) {
        const updated = await updateProduct(editingProduct.id, payload);
        await syncProductSizes(updated.id);
        void message.success(p.toast.updated);
      } else {
        const created = await createProduct(payload);
        await syncProductSizes(created.id);
        void message.success(p.toast.created);
      }
      setModalOpen(false);
    } catch (err: unknown) {
      handleApiError(err, form);
    }
  };

  const confirmDelete = (product: ProductData) => {
    Modal.confirm({
      title: p.delete.title,
      content: p.delete.content(`${product.nameAr} / ${product.nameEn}`),
      okText: p.delete.ok,
      cancelText: p.delete.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteProduct(product.id);
          void message.success(p.toast.deleted);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const columns: TableColumnsType<ProductData> = [
    {
      title: p.columns.image,
      key: "image",
      width: 80,
      render: (_, record) =>
        record.image ? (
          <div
            className="h-14 w-14 rounded-2xl bg-cover bg-center"
            style={{ backgroundImage: `url(${record.image})` }}
          />
        ) : (
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-orange to-brand-amber text-lg font-black text-white">
            {record.nameAr.slice(0, 1)}
          </div>
        ),
    },
    {
      title: p.columns.nameAr,
      dataIndex: "nameAr",
      key: "nameAr",
      sorter: (a, b) => a.nameAr.localeCompare(b.nameAr, "ar"),
      render: (value: string, record) => (
        <div className="flex items-center gap-2">
          <span className="font-black text-brand-ink">{value}</span>
          {record.isFeatured && (
            <Star
              size={14}
              className="shrink-0 fill-brand-amber text-brand-amber"
            />
          )}
        </div>
      ),
    },
    {
      title: p.columns.nameEn,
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
      title: p.columns.category,
      dataIndex: "categoryId",
      key: "categoryId",
      render: (value: string | null) => (
        <span className="text-sm text-slate-500">
          {value
            ? (categoryById.get(value) ?? p.uncategorized)
            : p.uncategorized}
        </span>
      ),
    },
    {
      title: p.columns.price,
      dataIndex: "price",
      key: "price",
      sorter: (a, b) => a.price - b.price,
      render: (value: number) => (
        <span className="font-black text-brand-ink" dir="ltr">
          {value.toFixed(2)}
        </span>
      ),
    },
    {
      title: p.columns.isAvailable,
      dataIndex: "isAvailable",
      key: "isAvailable",
      render: (value: boolean) => (
        <Tag color={value ? "success" : "warning"}>
          {value ? p.filters.availableOnly : p.filters.notAvailable}
        </Tag>
      ),
    },
    {
      title: p.columns.actions,
      key: "actions",
      fixed: "left",
      width: 240,
      render: (_, record) => (
        <Space>
          <Button
            icon={<Edit3 size={16} />}
            onClick={() => openEditModal(record)}
            disabled={isSaving}
          >
            {p.actions.edit}
          </Button>
          <Button
            danger
            icon={<Trash2 size={16} />}
            onClick={() => confirmDelete(record)}
            disabled={isSaving}
          >
            {p.actions.delete}
          </Button>
        </Space>
      ),
    },
  ];

  const sizeColumns: TableColumnsType<ProductSizeRow> = [
    {
      title: po.columns.sortOrder,
      dataIndex: "sortOrder",
      key: "sortOrder",
      width: 80,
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
      dataIndex: "price",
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
      width: 110,
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<Edit3 size={14} />}
            onClick={() => openEditSize(record)}
            disabled={isSaving}
          />
          <Button
            size="small"
            danger
            icon={<Trash2 size={14} />}
            onClick={() => confirmDeleteSize(record)}
            disabled={isSaving}
          />
        </Space>
      ),
    },
  ];

  const hasActiveFilters =
    !!filters.categoryId || !!filters.featured || !!filters.available;
  const availableCount = products.filter(
    (product) => product.isAvailable,
  ).length;
  const unavailableCount = products.length - availableCount;
  const avgPrice =
    products.length > 0
      ? products.reduce((sum, product) => sum + product.price, 0) /
        products.length
      : 0;

  const stats = [
    {
      title: p.stats.total,
      value: products.length.toLocaleString(),
      icon: Package,
      tone: "bg-orange-50 text-brand-rust",
    },
    {
      title: p.stats.available,
      value: availableCount.toLocaleString(),
      icon: CheckCircle2,
      tone: "bg-slate-100 text-brand-tertiary",
    },
    {
      title: p.stats.unavailable,
      value: unavailableCount.toLocaleString(),
      icon: XCircle,
      tone: "bg-red-50 text-red-600",
    },
    {
      title: p.stats.averagePrice,
      value: avgPrice.toFixed(2),
      icon: TrendingUp,
      tone: "bg-slate-100 text-brand-tertiary",
    },
  ];

  return (
    <>
      <DashboardPageHeader
        title={p.pageTitle}
        description={p.pageDescription}
        action={
          <Button type="primary" icon={<PlusCircle size={16} />} onClick={openAddModal}>
            {p.addButton}
          </Button>
        }
      />

      <div className="mb-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          return (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              tone={stat.tone}
            />
          );
        })}
      </div>

      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="rounded-xl border border-brand-line bg-white p-5 shadow-sm"
      >
        {/* Filter bar */}
        <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_220px_180px_180px]">
          <Input
            size="large"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            prefix={<Search size={18} />}
            placeholder={p.searchPlaceholder}
            allowClear
          />
          <Select
            size="large"
            value={filters.categoryId ?? "all"}
            onChange={(v) =>
              setFilters({ categoryId: v === "all" ? undefined : v })
            }
            options={[
              { label: p.filters.allCategories, value: "all" },
              ...categories.map((c) => ({
                label: `${c.nameAr} / ${c.nameEn}`,
                value: c.id,
              })),
            ]}
          />
          <Select
            size="large"
            value={filters.featured ?? "all"}
            onChange={(v) =>
              setFilters({
                featured: v === "all" ? undefined : (v as "true" | "false"),
              })
            }
            options={[
              { label: p.filters.allFeatured, value: "all" },
              { label: p.filters.featuredOnly, value: "true" },
              { label: p.filters.notFeatured, value: "false" },
            ]}
          />
          <Select
            size="large"
            value={filters.available ?? "all"}
            onChange={(v) =>
              setFilters({
                available: v === "all" ? undefined : (v as "true" | "false"),
              })
            }
            options={[
              { label: p.filters.allAvailable, value: "all" },
              { label: p.filters.availableOnly, value: "true" },
              { label: p.filters.notAvailable, value: "false" },
            ]}
          />
        </div>

        {isLoading ? (
          <div className="space-y-3 p-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} active paragraph={{ rows: 1 }} />
            ))}
          </div>
        ) : products.length === 0 && !searchValue && !hasActiveFilters ? (
          <EmptyState
            title={p.empty.title}
            description={p.empty.description}
            action={{
              label: p.addButton,
              onClick: openAddModal,
              icon: <PlusCircle size={16} />,
            }}
          />
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={products}
            pagination={{ pageSize: 10, showSizeChanger: false }}
            locale={{
              emptyText:
                searchValue || hasActiveFilters
                  ? p.stats.noFilterResults
                  : p.empty.title,
            }}
          />
        )}
      </motion.div>

      <Modal
        title={editingProduct ? p.modal.editTitle : p.modal.addTitle}
        open={modalOpen}
        width={860}
        onCancel={() => {
          if (!isSaving && !isUploading) setModalOpen(false);
        }}
        onOk={() => form.submit()}
        okText={editingProduct ? p.modal.okEdit : p.modal.ok}
        cancelText={p.modal.cancel}
        okButtonProps={{ loading: isSaving }}
        cancelButtonProps={{ disabled: isSaving || isUploading }}
        centered
        destroyOnHidden
        styles={{
          body: {
            maxHeight: "calc(100vh - 220px)",
            overflowY: "auto",
            paddingTop: 8,
          },
        }}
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
            <Tabs
              defaultActiveKey="details"
              className="product-form-tabs"
              items={[
                {
                  key: "details",
                  label: p.modal.detailsTab,
                  children: (
                    <div className="grid gap-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <Form.Item
                          label={p.modal.nameAr}
                          name="nameAr"
                          rules={[
                            {
                              required: true,
                              message: p.validation.nameArRequired,
                            },
                          ]}
                        >
                          <Input
                            size="large"
                            placeholder={p.modal.nameArPlaceholder}
                          />
                        </Form.Item>
                        <Form.Item
                          label={p.modal.nameEn}
                          name="nameEn"
                          rules={[
                            {
                              required: true,
                              message: p.validation.nameEnRequired,
                            },
                          ]}
                        >
                          <Input
                            size="large"
                            placeholder={p.modal.nameEnPlaceholder}
                            dir="ltr"
                          />
                        </Form.Item>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <Form.Item
                          label={p.modal.descriptionAr}
                          name="descriptionAr"
                        >
                          <Input.TextArea
                            rows={4}
                            placeholder={p.modal.descriptionArPlaceholder}
                          />
                        </Form.Item>
                        <Form.Item
                          label={p.modal.descriptionEn}
                          name="descriptionEn"
                        >
                          <Input.TextArea
                            rows={4}
                            placeholder={p.modal.descriptionEnPlaceholder}
                            dir="ltr"
                          />
                        </Form.Item>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <Form.Item label={p.modal.category} name="categoryId">
                          <Select
                            size="large"
                            placeholder={p.modal.categoryPlaceholder}
                            allowClear
                            options={categories.map((c) => ({
                              label: `${c.nameAr} / ${c.nameEn}`,
                              value: c.id,
                            }))}
                          />
                        </Form.Item>
                        <Form.Item
                          label={p.modal.price}
                          name="price"
                          rules={[
                            {
                              required: true,
                              message: p.validation.priceRequired,
                            },
                            {
                              validator: (_, value) =>
                                value != null && value > 0
                                  ? Promise.resolve()
                                  : Promise.reject(
                                      new Error(p.validation.pricePositive),
                                    ),
                            },
                          ]}
                        >
                          <InputNumber
                            size="large"
                            className="w-full"
                            min={0.01}
                            step={0.01}
                            precision={2}
                            placeholder={p.modal.pricePlaceholder}
                          />
                        </Form.Item>
                      </div>
                    </div>
                  ),
                },
                {
                  key: "media",
                  label: p.modal.mediaTab,
                  children: (
                    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
                      <Form.Item label={p.modal.image} className="mb-0">
                        <div className="rounded-xl border border-brand-line bg-brand-surface p-4">
                          <Upload
                            name="file"
                            listType="picture-card"
                            maxCount={1}
                            showUploadList={false}
                            accept="image/jpeg,image/png,image/webp"
                            disabled={isUploading || isSaving}
                            customRequest={({ file, onSuccess, onError }) => {
                              void (async () => {
                                setIsUploading(true);
                                try {
                                  const url = await productsService.uploadImage(
                                    file as File,
                                  );
                                  setImageUrl(url);
                                  onSuccess?.("ok");
                                } catch {
                                  onError?.(new Error("upload failed"));
                                  void message.error(p.toast.uploadError);
                                } finally {
                                  setIsUploading(false);
                                }
                              })();
                            }}
                          >
                            {imageUrl ? (
                              <img
                                src={imageUrl}
                                alt="product preview"
                                className="h-full w-full rounded-lg object-cover"
                              />
                            ) : (
                              <div className="flex flex-col items-center gap-1 text-slate-400">
                                {isUploading ? (
                                  <Spin size="small" />
                                ) : (
                                  <ImagePlus size={22} />
                                )}
                                <span className="text-xs">{p.modal.image}</span>
                              </div>
                            )}
                          </Upload>
                          <p className="mt-3 text-xs leading-5 text-slate-400">
                            {p.modal.imageHint}
                          </p>
                          {imageUrl && (
                            <Button
                              size="small"
                              danger
                              className="mt-3"
                              onClick={() => setImageUrl(null)}
                              disabled={isUploading || isSaving}
                            >
                              {p.modal.imageRemove}
                            </Button>
                          )}
                        </div>
                      </Form.Item>

                      <div className="grid content-start gap-5">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Form.Item
                            label={p.modal.isAvailable}
                            name="isAvailable"
                            valuePropName="checked"
                          >
                            <Switch />
                          </Form.Item>
                          <Form.Item
                            label={p.modal.isFeatured}
                            name="isFeatured"
                            valuePropName="checked"
                          >
                            <Switch />
                          </Form.Item>
                        </div>

                        <div className="rounded-xl border border-brand-line p-4">
                          <p className="mb-3 text-sm font-black text-brand-ink">
                            {p.modal.featuredSectionTitle}
                          </p>
                          <Form.Item
                            name="featuredType"
                            initialValue="none"
                            className="mb-0"
                          >
                            <Radio.Group
                              optionType="button"
                              buttonStyle="solid"
                              className="flex w-full"
                            >
                              <Radio.Button
                                value="none"
                                className="flex-1 text-center"
                              >
                                {p.modal.featuredNone}
                              </Radio.Button>
                              <Radio.Button
                                value="chef_choice"
                                className="flex-1 text-center"
                              >
                                {p.modal.featuredChefChoice}
                              </Radio.Button>
                              <Radio.Button
                                value="most_ordered"
                                className="flex-1 text-center"
                              >
                                {p.modal.featuredMostOrdered}
                              </Radio.Button>
                            </Radio.Group>
                          </Form.Item>
                        </div>
                      </div>
                    </div>
                  ),
                },
                {
                  key: "sizes",
                  label: p.modal.sizesTab,
                  children: (
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-black text-brand-ink">
                            {po.drawerTitle}
                          </p>
                          <p className="mt-1 max-w-xl text-xs font-semibold leading-5 text-slate-400">
                            {po.empty.description}
                          </p>
                        </div>
                        <Button
                          type="primary"
                          icon={<Plus size={16} />}
                          onClick={openAddSize}
                          disabled={isSaving || isLoadingSizes}
                        >
                          {po.addButton}
                        </Button>
                      </div>

                      {isLoadingSizes ? (
                        <div className="space-y-3">
                          {[0, 1].map((i) => (
                            <Skeleton key={i} active paragraph={{ rows: 1 }} />
                          ))}
                        </div>
                      ) : visibleSizes.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-brand-line bg-brand-surface p-6 text-center text-sm font-semibold text-slate-500">
                          {po.empty.title}
                        </div>
                      ) : (
                        <Table
                          rowKey="clientId"
                          pagination={false}
                          size="small"
                          dataSource={visibleSizes}
                          columns={sizeColumns}
                          scroll={{ x: 620 }}
                        />
                      )}
                    </div>
                  ),
                },
              ]}
            />
          </Form>
        </motion.div>
      </Modal>

      <Modal
        title={editingSize ? po.modal.editTitle : po.modal.addTitle}
        open={sizeModalOpen}
        onCancel={() => {
          if (!isSaving) {
            setSizeModalOpen(false);
            setEditingSize(null);
          }
        }}
        onOk={() => sizeForm.submit()}
        okText={editingSize ? po.modal.okEdit : po.modal.ok}
        cancelText={po.modal.cancel}
        okButtonProps={{ loading: isSaving }}
        cancelButtonProps={{ disabled: isSaving }}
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
    </>
  );
}
