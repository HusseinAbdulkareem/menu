import { useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  ColorPicker,
  Form,
  Input,
  Select,
  Skeleton,
  TimePicker,
  Upload,
  message,
} from "antd";
import type { Color } from "antd/es/color-picker";
import axios from "axios";
import dayjs, { type Dayjs } from "dayjs";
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
  Timer,
} from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { useTranslation } from "@/lib/i18n";
import { slideUp, staggerContainer } from "@/lib/animations";
import { useRestaurantSettingsStore } from "@/store/useRestaurantSettingsStore";
import type { Weekday } from "@/services/restaurantSettings.service";

const TIME_FORMAT = "HH:mm";

const DAY_ORDER: Weekday[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const TIMEZONE_OPTIONS = [
  "Asia/Baghdad",
  "Asia/Riyadh",
  "Asia/Dubai",
  "Asia/Kuwait",
  "Asia/Amman",
  "Asia/Beirut",
  "Africa/Cairo",
  "Europe/Istanbul",
  "UTC",
].map((tz) => ({ label: tz, value: tz }));

interface SettingsFormValues {
  nameAr: string;
  nameEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  phone?: string;
  email?: string;
  address?: string;
  workingHours?: string;
  currency: string;
  language: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  website?: string;
  openingTime?: Dayjs | null;
  closingTime?: Dayjs | null;
  closedDays?: Weekday[];
  timezone?: string;
}

export function SettingsPage() {
  const { t } = useTranslation();
  const s = t.settings;

  const restaurant = useRestaurantSettingsStore((st) => st.restaurant);
  const status = useRestaurantSettingsStore((st) => st.status);
  const isLoading = useRestaurantSettingsStore((st) => st.isLoading);
  const isSaving = useRestaurantSettingsStore((st) => st.isSaving);
  const isLoadingStatus = useRestaurantSettingsStore(
    (st) => st.isLoadingStatus,
  );
  const fetchRestaurant = useRestaurantSettingsStore(
    (st) => st.fetchRestaurant,
  );
  const updateRestaurant = useRestaurantSettingsStore(
    (st) => st.updateRestaurant,
  );
  const fetchStatus = useRestaurantSettingsStore((st) => st.fetchStatus);
  const uploadLogo = useRestaurantSettingsStore((st) => st.uploadLogo);
  const uploadCover = useRestaurantSettingsStore((st) => st.uploadCover);

  const [form] = Form.useForm<SettingsFormValues>();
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
      openingTime: restaurant.openingTime
        ? dayjs(restaurant.openingTime, TIME_FORMAT)
        : null,
      closingTime: restaurant.closingTime
        ? dayjs(restaurant.closingTime, TIME_FORMAT)
        : null,
      closedDays: restaurant.closedDays ?? [],
      timezone: restaurant.timezone ?? "Asia/Baghdad",
    });
    setPrimaryColor(restaurant.primaryColor ?? "#F97316");
    setSecondaryColor(restaurant.secondaryColor ?? "#FBBF24");
    setLogoUrl(restaurant.logo);
    setCoverUrl(restaurant.coverImage);
  }, [restaurant, form]);

  // The live open/closed preview comes from the public menu endpoint (see
  // restaurantSettings.service.getStatus) — fetch it once the restaurant's
  // slug is known, and again after saving since hours may have changed.
  useEffect(() => {
    if (restaurant?.slug) void fetchStatus();
  }, [restaurant?.slug, fetchStatus]);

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
      .then(async (values: SettingsFormValues) => {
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
            openingTime: values.openingTime
              ? values.openingTime.format(TIME_FORMAT)
              : null,
            closingTime: values.closingTime
              ? values.closingTime.format(TIME_FORMAT)
              : null,
            closedDays: values.closedDays ?? [],
            timezone: values.timezone || null,
          });
          void message.success(s.saveSuccess);
          void fetchStatus();
        } catch (err: unknown) {
          let msg = s.saveError;
          if (axios.isAxiosError(err)) {
            const apiErrors = err.response?.data?.errors as
              | Array<{ message: string }>
              | undefined;
            if (apiErrors?.length) {
              // Map backend validation errors onto form fields
              const fieldErrors = apiErrors
                .filter(
                  (e): e is { path: string[]; message: string } => "path" in e,
                )
                .map((e) => ({ name: e.path[1], errors: [e.message] }));
              if (fieldErrors.length) {
                form.setFields(
                  fieldErrors as Array<{
                    name: keyof SettingsFormValues;
                    errors: string[];
                  }>,
                );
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
                <Input
                  size="large"
                  prefix={<Building2 size={16} />}
                  placeholder={s.fields.nameArPlaceholder}
                />
              </Form.Item>
              <Form.Item
                label={s.fields.nameEn}
                name="nameEn"
                rules={[{ required: true, message: s.validation.nameRequired }]}
              >
                <Input
                  size="large"
                  prefix={<Building2 size={16} />}
                  placeholder={s.fields.nameEnPlaceholder}
                  dir="ltr"
                />
              </Form.Item>
              <Form.Item label={s.fields.descriptionAr} name="descriptionAr">
                <Input.TextArea
                  rows={3}
                  placeholder={s.fields.descriptionArPlaceholder}
                />
              </Form.Item>
              <Form.Item label={s.fields.descriptionEn} name="descriptionEn">
                <Input.TextArea
                  rows={3}
                  placeholder={s.fields.descriptionEnPlaceholder}
                  dir="ltr"
                />
              </Form.Item>
              <Form.Item label={s.fields.phone} name="phone">
                <Input
                  size="large"
                  prefix={<Phone size={16} />}
                  placeholder={s.fields.phonePlaceholder}
                  dir="ltr"
                />
              </Form.Item>
              <Form.Item
                label={s.fields.email}
                name="email"
                rules={[{ type: "email", message: s.validation.emailInvalid }]}
              >
                <Input
                  size="large"
                  prefix={<Mail size={16} />}
                  placeholder={s.fields.emailPlaceholder}
                  dir="ltr"
                />
              </Form.Item>
              <Form.Item label={s.fields.address} name="address">
                <Input
                  size="large"
                  prefix={<MapPin size={16} />}
                  placeholder={s.fields.addressPlaceholder}
                />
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
                <p className="mb-2 text-sm font-bold text-slate-700">
                  {s.upload.logo}
                </p>
                <div className="flex items-center gap-4">
                  <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50">
                    {logoUrl ? (
                      <img
                        src={logoUrl}
                        alt="Logo"
                        className="h-full w-full object-cover"
                      />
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
                    <Button
                      icon={<ImagePlus size={16} />}
                      loading={logoUploading}
                    >
                      {logoUploading ? s.upload.uploading : s.upload.uploadLogo}
                    </Button>
                  </Upload>
                  {logoUrl && (
                    <Button
                      danger
                      size="small"
                      onClick={() => setLogoUrl(null)}
                    >
                      {s.upload.remove}
                    </Button>
                  )}
                </div>
              </div>

              {/* Cover */}
              <div>
                <p className="mb-2 text-sm font-bold text-slate-700">
                  {s.upload.cover}
                </p>
                <div
                  className="mb-3 h-28 w-full overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50"
                  style={
                    coverUrl
                      ? {
                          backgroundImage: `url(${coverUrl})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }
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
                  <Button
                    block
                    icon={<ImagePlus size={16} />}
                    loading={coverUploading}
                  >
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
                <Input
                  size="large"
                  prefix={<Clock size={16} />}
                  placeholder={s.fields.workingHoursPlaceholder}
                  dir="ltr"
                />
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

          {/* Restaurant Opening Hours */}
          <motion.div variants={slideUp}>
            <Card
              title={
                <span className="flex items-center gap-2 font-black">
                  <Timer size={18} className="text-brand-orange" />
                  {s.sections.openingHours}
                </span>
              }
              className="border-slate-950/5 shadow-sm"
            >
              <div className="grid grid-cols-2 gap-4">
                <Form.Item
                  label={s.fields.openingTime}
                  name="openingTime"
                  dependencies={["closingTime"]}
                  rules={[
                    ({ getFieldValue }) => ({
                      validator(_, value: Dayjs | null | undefined) {
                        const closing = getFieldValue("closingTime") as
                          | Dayjs
                          | null
                          | undefined;
                        if (!value && !closing) return Promise.resolve();
                        if (!value) {
                          return Promise.reject(
                            new Error(s.validation.openingTimeRequired),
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
                    placeholder={s.fields.openingTime}
                  />
                </Form.Item>
                <Form.Item
                  label={s.fields.closingTime}
                  name="closingTime"
                  dependencies={["openingTime"]}
                  rules={[
                    ({ getFieldValue }) => ({
                      validator(_, value: Dayjs | null | undefined) {
                        const opening = getFieldValue("openingTime") as
                          | Dayjs
                          | null
                          | undefined;
                        if (!value && !opening) return Promise.resolve();
                        if (!value) {
                          return Promise.reject(
                            new Error(s.validation.closingTimeRequired),
                          );
                        }
                        if (
                          opening &&
                          value.format(TIME_FORMAT) ===
                            opening.format(TIME_FORMAT)
                        ) {
                          return Promise.reject(
                            new Error(s.validation.timesEqual),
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
                    placeholder={s.fields.closingTime}
                  />
                </Form.Item>
              </div>
              <p className="-mt-2 mb-4 text-xs text-slate-400">
                {s.fields.timeFormatHint}
              </p>

              <Form.Item label={s.fields.closedDays} name="closedDays">
                <Checkbox.Group className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {DAY_ORDER.map((day) => (
                    <Checkbox key={day} value={day}>
                      {s.days[day]}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              </Form.Item>

              <Form.Item label={s.fields.timezone} name="timezone">
                <Select
                  size="large"
                  suffixIcon={<Globe2 size={16} />}
                  options={TIMEZONE_OPTIONS}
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
                <Input
                  size="large"
                  prefix={<AtSign size={16} />}
                  placeholder={s.fields.instagramPlaceholder}
                  dir="ltr"
                />
              </Form.Item>
              <Form.Item label={s.fields.facebook} name="facebook">
                <Input
                  size="large"
                  prefix={<Globe2 size={16} />}
                  placeholder={s.fields.facebookPlaceholder}
                  dir="ltr"
                />
              </Form.Item>
              <Form.Item label={s.fields.tiktok} name="tiktok">
                <Input
                  size="large"
                  prefix={<Music2 size={16} />}
                  placeholder={s.fields.tiktokPlaceholder}
                  dir="ltr"
                />
              </Form.Item>
              <Form.Item label={s.fields.website} name="website">
                <Input
                  size="large"
                  prefix={<Globe2 size={16} />}
                  placeholder={s.fields.websitePlaceholder}
                  dir="ltr"
                />
              </Form.Item>
            </Card>
          </motion.div>
        </motion.div>
      </Form>

      {/* Current Status Preview — driven entirely by backend-computed fields */}
      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="mt-6"
      >
        <Card
          title={
            <span className="flex items-center gap-2 font-black">
              <Clock size={18} className="text-brand-orange" />
              {s.status.title}
            </span>
          }
          className="border-slate-950/5 shadow-sm"
        >
          {isLoadingStatus || !status ? (
            <Skeleton active paragraph={{ rows: 1 }} title={{ width: "40%" }} />
          ) : (
            <div className="flex flex-col gap-2">
              <Badge
                status={status.isOpen ? "success" : "error"}
                text={
                  <span className="text-lg font-black text-brand-ink">
                    {status.status === "CLOSED_TODAY"
                      ? s.status.closedToday
                      : status.isOpen
                        ? s.status.openNow
                        : s.status.closed}
                  </span>
                }
              />
              {status.status === "OPEN" && status.nextClose && (
                <p className="ms-5 text-sm font-bold text-slate-500" dir="ltr">
                  {s.status.closesAt(status.nextClose)}
                </p>
              )}
              {status.status === "CLOSED" && status.nextOpen && (
                <p className="ms-5 text-sm font-bold text-slate-500" dir="ltr">
                  {s.status.opensAt(status.nextOpen)}
                </p>
              )}
            </div>
          )}
        </Card>
      </motion.div>
    </>
  );
}
