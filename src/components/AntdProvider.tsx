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
          colorPrimary: "#B04A00",
          colorInfo: "#F47521",
          colorText: "#1A1C1E",
          colorTextSecondary: "#6B7280",
          colorBorder: "#EFD7CA",
          colorBgLayout: "#F9FAFB",
          colorBgContainer: "#FFFFFF",
          borderRadius: 10,
          fontFamily: "Work Sans, Manrope, Inter, Arial, sans-serif",
        },
        components: {
          Button: {
            borderRadius: 8,
            controlHeight: 44,
            paddingInline: 22,
            primaryShadow: "0 8px 18px rgba(176, 74, 0, 0.18)",
          },
          Card: {
            borderRadiusLG: 12,
            paddingLG: 24,
          },
          Menu: {
            itemSelectedBg: "#FFF8F3",
            itemSelectedColor: "#B04A00",
            itemHoverBg: "#FFF8F3",
            itemHoverColor: "#B04A00",
            itemBorderRadius: 8,
            itemMarginBlock: 5,
            itemHeight: 44,
            iconSize: 18,
          },
          Input: {
            borderRadius: 10,
            controlHeightLG: 48,
          },
          Select: {
            borderRadius: 10,
            controlHeightLG: 44,
          },
          Table: {
            borderColor: "#F1DED3",
            headerBg: "#FAFAFA",
            headerColor: "#6B7280",
            rowHoverBg: "#FFF8F3",
          },
          Tag: {
            borderRadiusSM: 999,
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}
