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
  Spin,
  Switch,
  Tag,
  Upload,
  message,
} from "antd";
import axios from "axios";
import { motion } from "framer-motion";
import { Edit3, ImagePlus, Plus, Search, Star, Trash2, X } from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { EmptyState } from "@/components/EmptyState";
import { cardHover, slideUp, staggerContainer } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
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

export function MenuBuilderPage() {
  const { t } = useTranslation();
  const mb = t.menuBuilder;

  const products = useProductsStore((s) => s.products);
  const isLoading = useProductsStore((s) => s.isLoading);
  const isSaving = useProductsStore((s) => s.isSaving);
  const fetchProducts = useProductsStore((s) => s.fetchProducts);
  const createProduct = useProductsStore((s) => s.createProduct);
  const updateProduct = useProductsStore((s) => s.updateProduct);
  const deleteProduct = useProductsStore((s) => s.deleteProduct);

  const categories = useCategoriesStore((s) => s.categories);
  const fetchCategories = useCategoriesStore((s) => s.fetchCategories);

  const [search, setSearch] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductData | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [form] = Form.useForm<ProductFormValues>();

  useEffect(() => {
    // Clear any filters set by ProductsPage and fetch all products
    useProductsStore.setState({ filters: {} });
    void fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    if (categories.length === 0) void fetchCategories();
  }, [categories.length, fetchCategories]);

  const categoryById = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories],
  );

  // Client-side filtering (instant, no debounce needed)
  const filteredProducts = useMemo(() => {
    const q = search.toLowerCase();
    return products.filter((p) => {
      const matchSearch =
        !q || p.nameAr.includes(q) || p.nameEn.toLowerCase().includes(q);
      const matchCat =
        selectedCategoryFilter === "all" || p.categoryId === selectedCategoryFilter;
      return matchSearch && matchCat;
    });
  }, [products, search, selectedCategoryFilter]);

  // Group by category, sorted by sortOrder
  const grouped = useMemo(() => {
    const map = new Map<string | null, ProductData[]>();
    for (const p of filteredProducts) {
      const key = p.categoryId ?? null;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(p);
    }
    return map;
  }, [filteredProducts]);

  const sortedCategoryKeys = useMemo(() => {
    return [...grouped.keys()].sort((a, b) => {
      if (a === null) return 1;
      if (b === null) return -1;
      const sortA = categoryById.get(a)?.sortOrder ?? 0;
      const sortB = categoryById.get(b)?.sortOrder ?? 0;
      return sortA - sortB;
    });
  }, [grouped, categoryById]);

  const openAddModal = () => {
    setEditingProduct(null);
    setImageUrl(null);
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
        void message.success(mb.toast.updated);
      } else {
        await createProduct(payload);
        void message.success(mb.toast.created);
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
              fieldErrors as Array<{ name: keyof ProductFormValues; errors: string[] }>,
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

  const confirmDelete = (product: ProductData) => {
    Modal.confirm({
      title: mb.delete.title,
      content: mb.delete.content(`${product.nameAr} / ${product.nameEn}`),
      okText: mb.delete.ok,
      cancelText: mb.delete.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteProduct(product.id);
          void message.success(mb.toast.deleted);
        } catch {
          void message.error(t.errors.generic);
        }
      },
    });
  };

  const customRequest = async ({
    file,
    onSuccess,
    onError,
  }: {
    file: unknown;
    onSuccess?: (url: string) => void;
    onError?: (err: Error) => void;
  }) => {
    setIsUploading(true);
    try {
      const url = await productsService.uploadImage(file as File);
      setImageUrl(url);
      onSuccess?.(url);
    } catch {
      onError?.(new Error("Upload failed"));
      void message.error(t.errors.generic);
    } finally {
      setIsUploading(false);
    }
  };

  const categoryOptions = [
    { label: mb.allCategories, value: "all" },
    ...categories.map((c) => ({ label: `${c.nameAr} / ${c.nameEn}`, value: c.id })),
  ];

  if (isLoading && products.length === 0) {
    return (
      <>
        <DashboardPageHeader
          title={mb.pageTitle}
          description={mb.pageDesc}
          action={
            <Button type="primary" icon={<Plus size={18} />} onClick={openAddModal}>
              {mb.addButton}
            </Button>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} active className="rounded-3xl" />
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <DashboardPageHeader
        title={mb.pageTitle}
        description={mb.pageDesc}
        action={
          <Button type="primary" icon={<Plus size={18} />} onClick={openAddModal}>
            {mb.addButton}
          </Button>
        }
      />

      {/* Filters */}
      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="mb-6 grid gap-3 sm:grid-cols-[1fr_260px]"
      >
        <Input
          size="large"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          prefix={<Search size={18} />}
          placeholder={mb.searchPlaceholder}
          allowClear
        />
        <Select
          size="large"
          value={selectedCategoryFilter}
          onChange={setSelectedCategoryFilter}
          options={categoryOptions}
        />
      </motion.div>

      {filteredProducts.length === 0 && !isLoading ? (
        <EmptyState
          title={mb.empty.title}
          description={mb.empty.description}
          action={{ label: mb.addButton, onClick: openAddModal, icon: <Plus size={16} /> }}
        />
      ) : (
        <div className="space-y-10">
          {sortedCategoryKeys.map((catId) => {
            const cat = catId ? categoryById.get(catId) : null;
            const items = grouped.get(catId) ?? [];
            return (
              <section key={catId ?? "uncategorized"}>
                {/* Category header */}
                <div className="mb-4 flex items-center gap-3 border-b border-slate-950/5 pb-3">
                  <h2 className="text-xl font-black text-brand-ink">
                    {cat ? cat.nameAr : mb.uncategorized}
                  </h2>
                  {cat && (
                    <span className="text-sm font-bold text-slate-500" dir="ltr">
                      / {cat.nameEn}
                    </span>
                  )}
                  <Tag className="rounded-full">{items.length}</Tag>
                </div>

                {/* Product cards */}
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                >
                  {items.map((product) => (
                    <motion.div key={product.id} variants={slideUp} whileHover={cardHover}>
                      <div className="flex h-full flex-col rounded-3xl border border-slate-950/5 bg-white shadow-sm">
                        {/* Image */}
                        <div className="relative aspect-video w-full overflow-hidden rounded-t-3xl">
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.nameAr}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-orange to-brand-amber text-white">
                              <ImagePlus size={32} />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex flex-1 flex-col p-4">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1">
                                <h3 className="truncate font-black text-brand-ink">
                                  {product.nameAr}
                                </h3>
                                {product.isFeatured && (
                                  <Star
                                    size={14}
                                    className="shrink-0 fill-brand-amber text-brand-amber"
                                  />
                                )}
                              </div>
                              <p
                                className="truncate text-sm text-slate-500"
                                dir="ltr"
                              >
                                {product.nameEn}
                              </p>
                            </div>
                            <span className="shrink-0 font-black tabular-nums text-brand-ink">
                              {product.price.toFixed(2)}
                            </span>
                          </div>

                          <div className="mt-2 flex flex-wrap gap-1">
                            <Tag color={product.isAvailable ? "success" : "warning"} className="m-0">
                              {product.isAvailable ? mb.available : mb.hidden}
                            </Tag>
                            {product.isFeatured && (
                              <Tag color="gold" className="m-0">
                                {mb.featured}
                              </Tag>
                            )}
                          </div>

                          <div className="mt-auto flex gap-2 pt-4">
                            <Button
                              size="small"
                              icon={<Edit3 size={14} />}
                              onClick={() => openEditModal(product)}
                              disabled={isSaving}
                              block
                            >
                              {mb.actions.edit}
                            </Button>
                            <Button
                              size="small"
                              danger
                              icon={<Trash2 size={14} />}
                              onClick={() => confirmDelete(product)}
                              disabled={isSaving}
                              block
                            >
                              {mb.actions.delete}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </section>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        title={editingProduct ? mb.form.editTitle : mb.form.addTitle}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => form.submit()}
        okText={editingProduct ? mb.form.okEdit : mb.form.ok}
        cancelText={mb.form.cancel}
        confirmLoading={isSaving}
        centered
        width={640}
        destroyOnHidden
      >
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Form form={form} layout="vertical" requiredMark={false} onFinish={handleSubmit}>
            {/* Image upload */}
            <Form.Item label={mb.form.image}>
              <Spin spinning={isUploading}>
                {imageUrl ? (
                  <div className="relative inline-block">
                    <img
                      src={imageUrl}
                      alt="preview"
                      className="h-32 w-32 rounded-2xl object-cover"
                    />
                    <Button
                      size="small"
                      danger
                      shape="circle"
                      icon={<X size={12} />}
                      className="absolute -right-2 -top-2"
                      onClick={() => setImageUrl(null)}
                    />
                  </div>
                ) : (
                  <Upload
                    listType="picture-card"
                    maxCount={1}
                    showUploadList={false}
                    customRequest={customRequest}
                    accept="image/*"
                  >
                    <div className="grid place-items-center gap-2">
                      <ImagePlus size={22} />
                      <span>{mb.form.uploadImage}</span>
                    </div>
                  </Upload>
                )}
              </Spin>
            </Form.Item>

            {/* Bilingual names */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Form.Item
                label={mb.form.nameAr}
                name="nameAr"
                rules={[{ required: true, message: t.categories.validation.nameArRequired }]}
              >
                <Input placeholder={mb.form.nameArPlaceholder} />
              </Form.Item>
              <Form.Item
                label={mb.form.nameEn}
                name="nameEn"
                rules={[{ required: true, message: t.categories.validation.nameEnRequired }]}
              >
                <Input placeholder={mb.form.nameEnPlaceholder} dir="ltr" />
              </Form.Item>
            </div>

            {/* Bilingual descriptions */}
            <Form.Item label={mb.form.descriptionAr} name="descriptionAr">
              <Input.TextArea rows={2} placeholder={mb.form.descriptionArPlaceholder} />
            </Form.Item>
            <Form.Item label={mb.form.descriptionEn} name="descriptionEn">
              <Input.TextArea
                rows={2}
                placeholder={mb.form.descriptionEnPlaceholder}
                dir="ltr"
              />
            </Form.Item>

            {/* Category + Price */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Form.Item label={mb.form.category} name="categoryId">
                <Select
                  allowClear
                  placeholder={mb.allCategories}
                  options={categories.map((c) => ({
                    label: `${c.nameAr} / ${c.nameEn}`,
                    value: c.id,
                  }))}
                />
              </Form.Item>
              <Form.Item
                label={mb.form.price}
                name="price"
                rules={[{ required: true, type: "number", min: 0 }]}
              >
                <InputNumber className="w-full" min={0} precision={2} />
              </Form.Item>
            </div>

            {/* Toggles */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Form.Item label={mb.form.isAvailable} name="isAvailable" valuePropName="checked">
                <Switch />
              </Form.Item>
              <Form.Item label={mb.form.isFeatured} name="isFeatured" valuePropName="checked">
                <Switch />
              </Form.Item>
            </div>

            {/* Featured type */}
            <div className="mt-2 border-t border-slate-950/5 pt-4">
              <p className="mb-3 text-sm font-black text-brand-ink">
                {mb.form.featuredSectionTitle}
              </p>
              <Form.Item name="featuredType" initialValue="none">
                <Radio.Group optionType="button" buttonStyle="solid" className="flex">
                  <Radio.Button value="none" className="flex-1 text-center">
                    {mb.form.featuredNone}
                  </Radio.Button>
                  <Radio.Button value="chef_choice" className="flex-1 text-center">
                    {mb.form.featuredChefChoice}
                  </Radio.Button>
                  <Radio.Button value="most_ordered" className="flex-1 text-center">
                    {mb.form.featuredMostOrdered}
                  </Radio.Button>
                </Radio.Group>
              </Form.Item>
            </div>
          </Form>
        </motion.div>
      </Modal>
    </>
  );
}
