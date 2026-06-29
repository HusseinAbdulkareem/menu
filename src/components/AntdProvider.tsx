import type { ReactNode } from "react";
import { ConfigProvider } from "antd";
import arEG from "antd/locale/ar_EG";
import enUS from "antd/locale/en_US";
import { useLangStore } from "@/store/useLangStore";

interface AntdProviderProps {
  children: ReactNode;
}

export function AntdProvider({ children }: AntdProviderProps) {
  const lang = useLangStore((s) => s.lang);
  const direction = lang === "ar" ? "rtl" : "ltr";
  const locale = lang === "ar" ? arEG : enUS;

  return (
    <ConfigProvider
      direction={direction}
      locale={locale}
      theme={{
        token: {
          colorPrimary: "#F97316",
          colorInfo: "#F97316",
          colorText: "#111827",
          colorBorder: "rgba(17, 24, 39, 0.1)",
          borderRadius: 16,
          fontFamily: "Inter, Arial, sans-serif",
        },
        components: {
          Button: {
            borderRadius: 999,
            controlHeight: 44,
            paddingInline: 22,
          },
          Card: {
            borderRadiusLG: 24,
            paddingLG: 24,
          },
          Menu: {
            itemSelectedBg: "#fff7ed",
            itemSelectedColor: "#c2410c",
            itemHoverBg: "#fafafa",
            itemHoverColor: "#ea580c",
            itemBorderRadius: 12,
            itemMarginBlock: 2,
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}
