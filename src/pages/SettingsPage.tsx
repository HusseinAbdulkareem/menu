import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Form,
  Input,
  Select,
  Skeleton,
  Tag,
  TimePicker,
  Upload,
  message,
} from "antd";
import axios from "axios";
import dayjs, { type Dayjs } from "dayjs";
import { motion } from "framer-motion";
import {
  AtSign,
  Briefcase,
  Clock,
  Globe2,
  ImagePlus,
  Languages,
  Mail,
  MapPin,
  Music2,
  Phone,
  Save,
  Share2,
  Store,
} from "lucide-react";
import { DashboardPageHeader } from "@/components/DashboardPageHeader";
import { useTranslation } from "@/lib/i18n";
import { slideUp, staggerContainer } from "@/lib/animations";
import { useRestaurantSettingsStore } from "@/store/useRestaurantSettingsStore";
import type { RestaurantData, Weekday } from "@/services/restaurantSettings.service";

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
  const p = s.production;

  const restaurant = useRestaurantSettingsStore((st) => st.restaurant);
  const status = useRestaurantSettingsStore((st) => st.status);
  const isLoading = useRestaurantSettingsStore((st) => st.isLoading);
  const isSaving = useRestaurantSettingsStore((st) => st.isSaving);
  const isLoadingStatus = useRestaurantSettingsStore((st) => st.isLoadingStatus);
  const fetchRestaurant = useRestaurantSettingsStore((st) => st.fetchRestaurant);
  const updateRestaurant = useRestaurantSettingsStore((st) => st.updateRestaurant);
  const fetchStatus = useRestaurantSettingsStore((st) => st.fetchStatus);
  const uploadLogo = useRestaurantSettingsStore((st) => st.uploadLogo);
  const uploadCover = useRestaurantSettingsStore((st) => st.uploadCover);

  const [form] = Form.useForm<SettingsFormValues>();
  const [primaryColor, setPrimaryColor] = useState("#F47521");
  const [secondaryColor, setSecondaryColor] = useState("#1A1C1E");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [logoUploading, setLogoUploading] = useState(false);
  const [coverUploading, setCoverUploading] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const hydrateForm = useCallback((data: RestaurantData) => {
    form.setFieldsValue({
      nameAr: data.nameAr,
      nameEn: data.nameEn,
      descriptionAr: data.descriptionAr ?? "",
      descriptionEn: data.descriptionEn ?? "",
      phone: data.phone ?? "",
      email: data.email ?? "",
      address: data.address ?? "",
      workingHours: data.workingHours ?? "",
      currency: data.currency,
      language: data.language,
      instagram: data.instagram ?? "",
      facebook: data.facebook ?? "",
      tiktok: data.tiktok ?? "",
      website: data.website ?? "",
      openingTime: data.openingTime ? dayjs(data.openingTime, TIME_FORMAT) : null,
      closingTime: data.closingTime ? dayjs(data.closingTime, TIME_FORMAT) : null,
      closedDays: data.closedDays ?? [],
      timezone: data.timezone ?? "Asia/Baghdad",
    });
    setPrimaryColor(data.primaryColor ?? "#F47521");
    setSecondaryColor(data.secondaryColor ?? "#1A1C1E");
    setLogoUrl(data.logo);
    setCoverUrl(data.coverImage);
  }, [form]);

  useEffect(() => {
    void fetchRestaurant();
  }, [fetchRestaurant]);

  useEffect(() => {
    if (restaurant) hydrateForm(restaurant);
  }, [hydrateForm, restaurant]);

  useEffect(() => {
    if (restaurant?.slug) void fetchStatus();
  }, [restaurant?.slug, fetchStatus]);

  const handleLogoUpload = async (file: File) => {
    setLogoUploading(true);
    try {
      setLogoUrl(await uploadLogo(file));
    } catch {
      void message.error(s.upload.uploadError);
    } finally {
      setLogoUploading(false);
    }
    return false;
  };

  const handleCoverUpload = async (file: File) => {
    setCoverUploading(true);
    try {
      setCoverUrl(await uploadCover(file));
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
            openingTime: values.openingTime ? values.openingTime.format(TIME_FORMAT) : null,
            closingTime: values.closingTime ? values.closingTime.format(TIME_FORMAT) : null,
            closedDays: values.closedDays ?? [],
            timezone: values.timezone || null,
          });
          void message.success(s.saveSuccess);
          void fetchStatus();
        } catch (err: unknown) {
          let msg = s.saveError;
          if (axios.isAxiosError(err)) {
            const apiErrors = err.response?.data?.errors as Array<{ message: string; path?: string[] }> | undefined;
            if (apiErrors?.length) {
              const fieldErrors = apiErrors
                .filter((e) => Array.isArray(e.path))
                .map((e) => ({ name: e.path![1], errors: [e.message] }));
              if (fieldErrors.length) {
                form.setFields(fieldErrors as Array<{ name: keyof SettingsFormValues; errors: string[] }>);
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
        // antd validation failed; inline errors are enough.
      });
  };

  if (isLoading && !restaurant) {
    return (
      <div className="grid gap-6 xl:grid-cols-[1fr_310px]">
        {[0, 1, 2].map((i) => (
          <Card key={i} className="border-brand-line shadow-sm">
            <Skeleton active paragraph={{ rows: 5 }} />
          </Card>
        ))}
      </div>
    );
  }

  const restaurantName = restaurant?.nameEn || restaurant?.nameAr || "MenuFlow";
  return (
    <>
      <DashboardPageHeader
        title={p.pageTitle}
        description={p.pageDescription}
        action={
          <div className="flex flex-wrap gap-3">
            <Button
              size="large"
              onClick={() => restaurant && hydrateForm(restaurant)}
              disabled={isSaving}
            >
              {p.discard}
            </Button>
            <Button
              type="primary"
              size="large"
              icon={<Save size={18} />}
              onClick={handleSave}
              loading={isSaving}
              disabled={isSaving}
            >
              {p.saveAll}
            </Button>
          </div>
        }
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
          className="grid items-start gap-6 xl:grid-cols-[1fr_310px]"
        >
          <div className="space-y-6">
            <motion.div variants={slideUp}>
              <Card
                title={
                  <span className="flex items-center gap-2 font-black">
                    <Store size={18} className="text-brand-rust" />
                    {s.sections.info}
                  </span>
                }
                className="border-brand-line shadow-sm"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <Form.Item label={p.nameEn} name="nameEn" rules={[{ required: true, message: s.validation.nameRequired }]}>
                    <Input size="large" placeholder={s.fields.nameEnPlaceholder} dir="ltr" />
                  </Form.Item>
                  <Form.Item label={s.fields.nameAr} name="nameAr" rules={[{ required: true, message: s.validation.nameRequired }]}>
                    <Input size="large" placeholder={s.fields.nameArPlaceholder} />
                  </Form.Item>
                </div>

                <Form.Item label={s.fields.descriptionAr} name="descriptionAr">
                  <Input.TextArea rows={3} placeholder={s.fields.descriptionArPlaceholder} />
                </Form.Item>
                <Form.Item label={s.fields.descriptionEn} name="descriptionEn">
                  <Input.TextArea rows={3} placeholder={s.fields.descriptionEnPlaceholder} dir="ltr" />
                </Form.Item>

                <div className="grid gap-4 md:grid-cols-2">
                  <Form.Item label={p.contactPhone} name="phone">
                    <Input size="large" prefix={<Phone size={16} />} placeholder={s.fields.phonePlaceholder} dir="ltr" />
                  </Form.Item>
                  <Form.Item label={p.contactEmail} name="email" rules={[{ type: "email", message: s.validation.emailInvalid }]}>
                    <Input size="large" prefix={<Mail size={16} />} placeholder={s.fields.emailPlaceholder} dir="ltr" />
                  </Form.Item>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={slideUp}>
              <Card
                title={
                  <span className="flex items-center gap-2 font-black">
                    <Clock size={18} className="text-brand-rust" />
                    {s.sections.openingHours}
                  </span>
                }
                extra={status ? <Tag color={status.isOpen ? "success" : "default"} className="m-0 font-black">{status.isOpen ? s.status.openNow : s.status.closed}</Tag> : null}
                className="border-brand-line shadow-sm"
              >
                <div className="grid gap-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Form.Item label={s.fields.openingTime} name="openingTime">
                      <TimePicker size="large" className="w-full" format={TIME_FORMAT} minuteStep={5} />
                    </Form.Item>
                    <Form.Item label={s.fields.closingTime} name="closingTime">
                      <TimePicker size="large" className="w-full" format={TIME_FORMAT} minuteStep={5} />
                    </Form.Item>
                  </div>
                  <Form.Item label={s.fields.workingHours} name="workingHours">
                    <Input size="large" prefix={<Briefcase size={16} />} placeholder={s.fields.workingHoursPlaceholder} dir="ltr" />
                  </Form.Item>
                  <div className="grid gap-4 md:grid-cols-2">
                    <Form.Item label={s.fields.closedDays} name="closedDays">
                      <Checkbox.Group className="grid grid-cols-2 gap-2">
                        {DAY_ORDER.map((day) => (
                          <Checkbox key={day} value={day}>{s.days[day]}</Checkbox>
                        ))}
                      </Checkbox.Group>
                    </Form.Item>
                    <div className="grid gap-4">
                      <Form.Item label={s.fields.currency} name="currency">
                        <Select size="large" options={[
                          { label: s.currency.USD, value: "USD" },
                          { label: s.currency.IQD, value: "IQD" },
                          { label: s.currency.AED, value: "AED" },
                          { label: s.currency.SAR, value: "SAR" },
                          { label: s.currency.EUR, value: "EUR" },
                        ]} />
                      </Form.Item>
                      <Form.Item label={s.fields.language} name="language">
                        <Select size="large" suffixIcon={<Languages size={16} />} options={[
                          { label: s.language.ar, value: "ar" },
                          { label: s.language.en, value: "en" },
                          { label: s.language["ar-en"], value: "ar-en" },
                        ]} />
                      </Form.Item>
                      <Form.Item label={s.fields.timezone} name="timezone">
                        <Select size="large" suffixIcon={<Globe2 size={16} />} options={TIMEZONE_OPTIONS} />
                      </Form.Item>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div variants={slideUp}>
              <Card className="border-brand-line shadow-sm">
                <div
                  className="mb-4 h-32 overflow-hidden rounded-lg border border-brand-line bg-brand-surface bg-cover bg-center"
                  style={coverUrl ? { backgroundImage: `url(${coverUrl})` } : undefined}
                >
                  {!coverUrl && <div className="grid h-full place-items-center text-brand-tertiary"><ImagePlus size={26} /></div>}
                </div>
                <div className="flex items-center gap-3">
                  <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-orange-50 text-brand-rust">
                    {logoUrl ? <img src={logoUrl} alt="Logo" className="h-full w-full object-cover" /> : <Store size={22} />}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-black text-brand-ink">{restaurantName}</h3>
                    <p className="text-xs font-bold text-brand-tertiary">{restaurant?.slug}</p>
                  </div>
                </div>
                <Upload maxCount={1} showUploadList={false} beforeUpload={handleCoverUpload} accept="image/jpeg,image/png,image/webp">
                  <Button block className="mt-4" loading={coverUploading}>{p.replaceCover}</Button>
                </Upload>
                <Upload maxCount={1} showUploadList={false} beforeUpload={handleLogoUpload} accept="image/jpeg,image/png,image/webp">
                  <Button block className="mt-2" loading={logoUploading}>{p.replaceLogo}</Button>
                </Upload>
              </Card>
            </motion.div>

            <motion.div variants={slideUp}>
              <Card
                title={<span className="flex items-center gap-2 font-black"><Share2 size={18} className="text-brand-rust" /> {s.sections.social}</span>}
                className="border-brand-line shadow-sm"
              >
                <Form.Item label={s.fields.website} name="website">
                  <Input prefix={<Globe2 size={15} />} placeholder={s.fields.websitePlaceholder} dir="ltr" />
                </Form.Item>
                <Form.Item label={s.fields.instagram} name="instagram">
                  <Input prefix={<AtSign size={15} />} placeholder={s.fields.instagramPlaceholder} dir="ltr" />
                </Form.Item>
                <Form.Item label={s.fields.facebook} name="facebook">
                  <Input prefix={<Globe2 size={15} />} placeholder={s.fields.facebookPlaceholder} dir="ltr" />
                </Form.Item>
                <Form.Item label={s.fields.tiktok} name="tiktok" className="mb-0">
                  <Input prefix={<Music2 size={15} />} placeholder={s.fields.tiktokPlaceholder} dir="ltr" />
                </Form.Item>
              </Card>
            </motion.div>
          </div>
        </motion.div>

        <motion.div variants={slideUp} initial="hidden" animate="visible" className="mt-6">
          <Card
            title={<span className="flex items-center gap-2 font-black"><MapPin size={18} className="text-brand-rust" /> {s.fields.address}</span>}
            className="border-brand-line shadow-sm"
          >
            <div className="grid gap-4">
              <div>
                <Form.Item label={s.fields.address} name="address">
                  <Input size="large" placeholder={s.fields.addressPlaceholder} />
                </Form.Item>
                <div className="rounded-lg bg-slate-100 p-4 text-sm font-bold text-brand-tertiary">
                  {p.locationHint}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </Form>

      <motion.div variants={slideUp} initial="hidden" animate="visible" className="mt-6">
        <Card
          title={<span className="flex items-center gap-2 font-black"><Clock size={18} className="text-brand-orange" /> {s.status.title}</span>}
          className="border-brand-line shadow-sm"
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
                <p className="ms-5 text-sm font-bold text-slate-500" dir="ltr">{s.status.closesAt(status.nextClose)}</p>
              )}
              {status.status === "CLOSED" && status.nextOpen && (
                <p className="ms-5 text-sm font-bold text-slate-500" dir="ltr">{s.status.opensAt(status.nextOpen)}</p>
              )}
            </div>
          )}
        </Card>
      </motion.div>
    </>
  );
}
