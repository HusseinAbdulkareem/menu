import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Card,
  ColorPicker,
  Form,
  Input,
  Select,
  Skeleton,
  Upload,
  message,
} from "antd";
import type { Color } from "antd/es/color-picker";
import axios from "axios";
import { motion } from "framer-motion";
import {
  AtSign,
  Briefcase,
  Building2,
  Clock,
  DollarSign,
  Globe2,
  ImagePlus,
  Languages,
  Mail,
  MapPin,
  Music2,
  Palette,
  Phone,
  Save,
} from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { useTranslation } from "@/lib/i18n";
import { slideUp, staggerContainer } from "@/lib/animations";
import { useRestaurantSettingsStore } from "@/store/useRestaurantSettingsStore";

export function SettingsPage() {
  const { t } = useTranslation();
  const s = t.settings;

  const restaurant = useRestaurantSettingsStore((st) => st.restaurant);
  const isLoading = useRestaurantSettingsStore((st) => st.isLoading);
  const isSaving = useRestaurantSettingsStore((st) => st.isSaving);
  const fetchRestaurant = useRestaurantSettingsStore((st) => st.fetchRestaurant);
  const updateRestaurant = useRestaurantSettingsStore((st) => st.updateRestaurant);
  const uploadLogo = useRestaurantSettingsStore((st) => st.uploadLogo);
  const uploadCover = useRestaurantSettingsStore((st) => st.uploadCover);

  const [form] = Form.useForm();
  const [primaryColor, setPrimaryColor] = useState("#F97316");
  const [secondaryColor, setSecondaryColor] = useState("#FBBF24");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [logoUploading, setLogoUploading] = useState(false);
  const [coverUploading, setCoverUploading] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    fetchRestaurant();
  }, [fetchRestaurant]);

  // Populate form when restaurant data arrives
  useEffect(() => {
    if (!restaurant) return;
    form.setFieldsValue({
      nameAr: restaurant.nameAr,
      nameEn: restaurant.nameEn,
      descriptionAr: restaurant.descriptionAr ?? "",
      descriptionEn: restaurant.descriptionEn ?? "",
      phone: restaurant.phone ?? "",
      email: restaurant.email ?? "",
      address: restaurant.address ?? "",
      workingHours: restaurant.workingHours ?? "",
      currency: restaurant.currency,
      language: restaurant.language,
      instagram: restaurant.instagram ?? "",
      facebook: restaurant.facebook ?? "",
      tiktok: restaurant.tiktok ?? "",
      website: restaurant.website ?? "",
    });
    setPrimaryColor(restaurant.primaryColor ?? "#F97316");
    setSecondaryColor(restaurant.secondaryColor ?? "#FBBF24");
    setLogoUrl(restaurant.logo);
    setCoverUrl(restaurant.coverImage);
  }, [restaurant, form]);

  const handleLogoUpload = async (file: File) => {
    setLogoUploading(true);
    try {
      const url = await uploadLogo(file);
      setLogoUrl(url);
    } catch {
      void message.error(s.upload.uploadError);
    } finally {
      setLogoUploading(false);
    }
    return false; // prevent antd default upload
  };

  const handleCoverUpload = async (file: File) => {
    setCoverUploading(true);
    try {
      const url = await uploadCover(file);
      setCoverUrl(url);
    } catch {
      void message.error(s.upload.uploadError);
    } finally {
      setCoverUploading(false);
    }
    return false;
  };

  const handleSave = () => {
    setSaveError(null);
    form
      .validateFields()
      .then(async (values: Record<string, string>) => {
        try {
          await updateRestaurant({
            nameAr: values.nameAr,
            nameEn: values.nameEn,
            descriptionAr: values.descriptionAr || null,
            descriptionEn: values.descriptionEn || null,
            phone: values.phone || null,
            email: values.email || null,
            address: values.address || null,
            workingHours: values.workingHours || null,
            currency: values.currency,
            language: values.language,
            instagram: values.instagram || null,
            facebook: values.facebook || null,
            tiktok: values.tiktok || null,
            website: values.website || null,
            primaryColor,
            secondaryColor,
            logo: logoUrl,
            coverImage: coverUrl,
          });
          void message.success(s.saveSuccess);
        } catch (err: unknown) {
          let msg = s.saveError;
          if (axios.isAxiosError(err)) {
            const apiErrors = err.response?.data?.errors as Array<{ message: string }> | undefined;
            if (apiErrors?.length) {
              // Map backend validation errors onto form fields
              const fieldErrors = apiErrors
                .filter((e): e is { path: string[]; message: string } => "path" in e)
                .map((e) => ({ name: (e as { path: string[] }).path.slice(1), errors: [e.message] }));
              if (fieldErrors.length) {
                form.setFields(fieldErrors);
              }
              msg = apiErrors.map((e) => e.message).join(" | ");
            } else {
              msg = err.response?.data?.message ?? s.saveError;
            }
          }
          setSaveError(msg);
        }
      })
      .catch(() => {
        // antd validation failed — errors shown inline
      });
  };

  if (isLoading && !restaurant) {
    return (
      <div className="grid gap-6 xl:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <Card key={i} className="border-slate-950/5 shadow-sm">
            <Skeleton active paragraph={{ rows: 5 }} />
          </Card>
        ))}
      </div>
    );
  }

  const SaveButton = (
    <Button
      type="primary"
      size="large"
      icon={<Save size={18} />}
      onClick={handleSave}
      loading={isSaving}
      disabled={isSaving}
    >
      {isSaving ? s.saving : s.save}
    </Button>
  );

  return (
    <>
      <DashboardPageHeader
        title={s.pageTitle}
        description={s.pageDescription}
        action={SaveButton}
      />

      {saveError && (
        <Alert
          type="error"
          message={saveError}
          showIcon
          closable
          onClose={() => setSaveError(null)}
          className="mb-5"
        />
      )}

      <Form form={form} layout="vertical" requiredMark={false}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid items-start gap-6 xl:grid-cols-2"
        >
          {/* Restaurant Information */}
          <motion.div variants={slideUp}>
            <Card
              title={
                <span className="flex items-center gap-2 font-black">
                  <Building2 size={18} className="text-brand-orange" />
                  {s.sections.info}
                </span>
              }
              className="border-slate-950/5 shadow-sm"
            >
              <Form.Item
                label={s.fields.nameAr}
                name="nameAr"
                rules={[{ required: true, message: s.validation.nameRequired }]}
              >
                <Input size="large" prefix={<Building2 size={16} />} placeholder={s.fields.nameArPlaceholder} />
              </Form.Item>
              <Form.Item
                label={s.fields.nameEn}
                name="nameEn"
                rules={[{ required: true, message: s.validation.nameRequired }]}
              >
                <Input size="large" prefix={<Building2 size={16} />} placeholder={s.fields.nameEnPlaceholder} dir="ltr" />
              </Form.Item>
              <Form.Item label={s.fields.descriptionAr} name="descriptionAr">
                <Input.TextArea rows={3} placeholder={s.fields.descriptionArPlaceholder} />
              </Form.Item>
              <Form.Item label={s.fields.descriptionEn} name="descriptionEn">
                <Input.TextArea rows={3} placeholder={s.fields.descriptionEnPlaceholder} dir="ltr" />
              </Form.Item>
              <Form.Item label={s.fields.phone} name="phone">
                <Input size="large" prefix={<Phone size={16} />} placeholder={s.fields.phonePlaceholder} dir="ltr" />
              </Form.Item>
              <Form.Item
                label={s.fields.email}
                name="email"
                rules={[{ type: "email", message: s.validation.emailInvalid }]}
              >
                <Input size="large" prefix={<Mail size={16} />} placeholder={s.fields.emailPlaceholder} dir="ltr" />
              </Form.Item>
              <Form.Item label={s.fields.address} name="address">
                <Input size="large" prefix={<MapPin size={16} />} placeholder={s.fields.addressPlaceholder} />
              </Form.Item>
            </Card>
          </motion.div>

          {/* Branding */}
          <motion.div variants={slideUp}>
            <Card
              title={
                <span className="flex items-center gap-2 font-black">
                  <ImagePlus size={18} className="text-brand-orange" />
                  {s.sections.branding}
                </span>
              }
              className="border-slate-950/5 shadow-sm"
            >
              {/* Logo */}
              <div className="mb-6">
                <p className="mb-2 text-sm font-bold text-slate-700">{s.upload.logo}</p>
                <div className="flex items-center gap-4">
                  <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50">
                    {logoUrl ? (
                      <img src={logoUrl} alt="Logo" className="h-full w-full object-cover" />
                    ) : (
                      <ImagePlus size={28} className="text-slate-300" />
                    )}
                  </div>
                  <Upload
                    maxCount={1}
                    showUploadList={false}
                    beforeUpload={handleLogoUpload}
                    accept="image/jpeg,image/png,image/webp"
                  >
                    <Button icon={<ImagePlus size={16} />} loading={logoUploading}>
                      {logoUploading ? s.upload.uploading : s.upload.uploadLogo}
                    </Button>
                  </Upload>
                  {logoUrl && (
                    <Button danger size="small" onClick={() => setLogoUrl(null)}>
                      {s.upload.remove}
                    </Button>
                  )}
                </div>
              </div>

              {/* Cover */}
              <div>
                <p className="mb-2 text-sm font-bold text-slate-700">{s.upload.cover}</p>
                <div
                  className="mb-3 h-28 w-full overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50"
                  style={
                    coverUrl
                      ? { backgroundImage: `url(${coverUrl})`, backgroundSize: "cover", backgroundPosition: "center" }
                      : {}
                  }
                >
                  {!coverUrl && (
                    <div className="flex h-full items-center justify-center text-slate-300">
                      <ImagePlus size={32} />
                    </div>
                  )}
                </div>
                <Upload
                  maxCount={1}
                  showUploadList={false}
                  beforeUpload={handleCoverUpload}
                  accept="image/jpeg,image/png,image/webp"
                >
                  <Button block icon={<ImagePlus size={16} />} loading={coverUploading}>
                    {coverUploading ? s.upload.uploading : s.upload.uploadCover}
                  </Button>
                </Upload>
                {coverUrl && (
                  <Button
                    danger
                    size="small"
                    className="mt-2 w-full"
                    onClick={() => setCoverUrl(null)}
                  >
                    {s.upload.remove}
                  </Button>
                )}
              </div>
            </Card>
          </motion.div>

          {/* Business Settings */}
          <motion.div variants={slideUp}>
            <Card
              title={
                <span className="flex items-center gap-2 font-black">
                  <Briefcase size={18} className="text-brand-orange" />
                  {s.sections.business}
                </span>
              }
              className="border-slate-950/5 shadow-sm"
            >
              <Form.Item label={s.fields.workingHours} name="workingHours">
                <Input size="large" prefix={<Clock size={16} />} placeholder={s.fields.workingHoursPlaceholder} dir="ltr" />
              </Form.Item>
              <Form.Item label={s.fields.currency} name="currency">
                <Select
                  size="large"
                  suffixIcon={<DollarSign size={16} />}
                  options={[
                    { label: s.currency.USD, value: "USD" },
                    { label: s.currency.IQD, value: "IQD" },
                    { label: s.currency.AED, value: "AED" },
                    { label: s.currency.SAR, value: "SAR" },
                    { label: s.currency.EUR, value: "EUR" },
                  ]}
                />
              </Form.Item>
              <Form.Item label={s.fields.language} name="language">
                <Select
                  size="large"
                  suffixIcon={<Languages size={16} />}
                  options={[
                    { label: s.language.ar, value: "ar" },
                    { label: s.language.en, value: "en" },
                    { label: s.language["ar-en"], value: "ar-en" },
                  ]}
                />
              </Form.Item>
            </Card>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={slideUp}>
            <Card
              title={
                <span className="flex items-center gap-2 font-black">
                  <Globe2 size={18} className="text-brand-orange" />
                  {s.sections.social}
                </span>
              }
              className="border-slate-950/5 shadow-sm"
            >
              <Form.Item label={s.fields.instagram} name="instagram">
                <Input size="large" prefix={<AtSign size={16} />} placeholder={s.fields.instagramPlaceholder} dir="ltr" />
              </Form.Item>
              <Form.Item label={s.fields.facebook} name="facebook">
                <Input size="large" prefix={<Globe2 size={16} />} placeholder={s.fields.facebookPlaceholder} dir="ltr" />
              </Form.Item>
              <Form.Item label={s.fields.tiktok} name="tiktok">
                <Input size="large" prefix={<Music2 size={16} />} placeholder={s.fields.tiktokPlaceholder} dir="ltr" />
              </Form.Item>
              <Form.Item label={s.fields.website} name="website">
                <Input size="large" prefix={<Globe2 size={16} />} placeholder={s.fields.websitePlaceholder} dir="ltr" />
              </Form.Item>
            </Card>
          </motion.div>

          {/* Appearance */}
          <motion.div variants={slideUp} className="xl:col-span-2">
            <Card
              title={
                <span className="flex items-center gap-2 font-black">
                  <Palette size={18} className="text-brand-orange" />
                  {s.sections.appearance}
                </span>
              }
              className="border-slate-950/5 shadow-sm"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="mb-3 text-sm font-bold text-slate-700">{s.fields.primaryColor}</p>
                  <div className="flex items-center gap-4">
                    <ColorPicker
                      value={primaryColor}
                      onChange={(color: Color) => setPrimaryColor(color.toHexString())}
                      showText
                      size="large"
                    />
                    <div className="h-10 w-10 rounded-xl shadow-sm" style={{ backgroundColor: primaryColor }} />
                    <span className="font-mono text-sm text-slate-500">{primaryColor}</span>
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-bold text-slate-700">{s.fields.secondaryColor}</p>
                  <div className="flex items-center gap-4">
                    <ColorPicker
                      value={secondaryColor}
                      onChange={(color: Color) => setSecondaryColor(color.toHexString())}
                      showText
                      size="large"
                    />
                    <div className="h-10 w-10 rounded-xl shadow-sm" style={{ backgroundColor: secondaryColor }} />
                    <span className="font-mono text-sm text-slate-500">{secondaryColor}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  {s.colorPreview.label}
                </p>
                <div className="flex flex-wrap gap-3">
                  <span
                    className="rounded-full px-5 py-2 text-sm font-black text-white shadow-sm"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {s.colorPreview.primary}
                  </span>
                  <span
                    className="rounded-full px-5 py-2 text-sm font-black text-white shadow-sm"
                    style={{ backgroundColor: secondaryColor }}
                  >
                    {s.colorPreview.secondary}
                  </span>
                  <span
                    className="rounded-full border px-5 py-2 text-sm font-black"
                    style={{ borderColor: primaryColor, color: primaryColor }}
                  >
                    {s.colorPreview.outlined}
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </Form>
    </>
  );
}
