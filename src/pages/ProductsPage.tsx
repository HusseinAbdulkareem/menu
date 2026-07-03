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
  Tag,
  Upload,
  message,
} from "antd";
import type { TableColumnsType } from "antd";
import axios from "axios";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Edit3,
  ImagePlus,
  ListTree,
  Package,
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
import { ProductOptionsDrawer } from "@/components/ProductOptionsDrawer";
import { ProductExtrasDrawer } from "@/components/ProductExtrasDrawer";
import { useTranslation } from "@/lib/i18n";
import { slideUp } from "@/lib/animations";
import { useCategoriesStore } from "@/store/useCategoriesStore";
import { useProductsStore } from "@/store/useProductsStore";
import { productsService } from "@/services/products.service";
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

  const [optionsDrawerOpen, setOptionsDrawerOpen] = useState(false);
  const [optionsProduct, setOptionsProduct] = useState<ProductData | null>(
    null,
  );

  const [extrasDrawerOpen, setExtrasDrawerOpen] = useState(false);
  const [extrasProduct, setExtrasProduct] = useState<ProductData | null>(null);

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
        await updateProduct(editingProduct.id, payload);
        void message.success(p.toast.updated);
      } else {
        await createProduct(payload);
        void message.success(p.toast.created);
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
                name: keyof ProductFormValues;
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

  const openOptionsDrawer = (product: ProductData) => {
    setOptionsProduct(product);
    setOptionsDrawerOpen(true);
  };

  const openExtrasDrawer = (product: ProductData) => {
    setExtrasProduct(product);
    setExtrasDrawerOpen(true);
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
      width: 340,
      render: (_, record) => (
        <Space>
          <Button
            icon={<ListTree size={16} />}
            onClick={() => openOptionsDrawer(record)}
            disabled={isSaving}
          >
            {p.optionsButton}
          </Button>
          <Button
            icon={<PlusCircle size={16} />}
            onClick={() => openExtrasDrawer(record)}
            disabled={isSaving}
          >
            {p.extrasButton}
          </Button>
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
      <DashboardPageHeader title={p.pageTitle} description={p.pageDescription} />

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
          <EmptyState title={p.empty.title} description={p.empty.description} />
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={products}
            scroll={{ x: 1080 }}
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
        width={640}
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
            {/* Image upload */}
            <Form.Item label={p.modal.image}>
              <div className="flex items-start gap-4">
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
                <div className="flex flex-col gap-2">
                  <p className="text-xs leading-5 text-slate-400">
                    {p.modal.imageHint}
                  </p>
                  {imageUrl && (
                    <Button
                      size="small"
                      danger
                      onClick={() => setImageUrl(null)}
                      disabled={isUploading || isSaving}
                    >
                      {p.modal.imageRemove}
                    </Button>
                  )}
                </div>
              </div>
            </Form.Item>

            {/* Names */}
            <div className="grid grid-cols-2 gap-4">
              <Form.Item
                label={p.modal.nameAr}
                name="nameAr"
                rules={[
                  { required: true, message: p.validation.nameArRequired },
                ]}
              >
                <Input size="large" placeholder={p.modal.nameArPlaceholder} />
              </Form.Item>
              <Form.Item
                label={p.modal.nameEn}
                name="nameEn"
                rules={[
                  { required: true, message: p.validation.nameEnRequired },
                ]}
              >
                <Input
                  size="large"
                  placeholder={p.modal.nameEnPlaceholder}
                  dir="ltr"
                />
              </Form.Item>
            </div>

            {/* Descriptions */}
            <div className="grid grid-cols-2 gap-4">
              <Form.Item label={p.modal.descriptionAr} name="descriptionAr">
                <Input.TextArea
                  rows={3}
                  placeholder={p.modal.descriptionArPlaceholder}
                />
              </Form.Item>
              <Form.Item label={p.modal.descriptionEn} name="descriptionEn">
                <Input.TextArea
                  rows={3}
                  placeholder={p.modal.descriptionEnPlaceholder}
                  dir="ltr"
                />
              </Form.Item>
            </div>

            {/* Category + Price */}
            <div className="grid grid-cols-2 gap-4">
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
                  { required: true, message: p.validation.priceRequired },
                  {
                    validator: (_, value) =>
                      value != null && value > 0
                        ? Promise.resolve()
                        : Promise.reject(new Error(p.validation.pricePositive)),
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

            {/* Toggles */}
            <div className="grid grid-cols-2 gap-4">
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

            {/* Featured type */}
            <div className="mt-2 border-t border-slate-950/5 pt-4">
              <p className="mb-3 text-sm font-black text-brand-ink">
                {p.modal.featuredSectionTitle}
              </p>
              <Form.Item name="featuredType" initialValue="none">
                <Radio.Group
                  optionType="button"
                  buttonStyle="solid"
                  className="flex"
                >
                  <Radio.Button value="none" className="flex-1 text-center">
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
          </Form>
        </motion.div>
      </Modal>

      <ProductOptionsDrawer
        open={optionsDrawerOpen}
        product={optionsProduct}
        onClose={() => setOptionsDrawerOpen(false)}
      />

      <ProductExtrasDrawer
        open={extrasDrawerOpen}
        product={extrasProduct}
        onClose={() => setExtrasDrawerOpen(false)}
      />
    </>
  );
}
