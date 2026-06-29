"use client";

import type { ReactNode } from "react";
import { ConfigProvider } from "antd";
import arEG from "antd/locale/ar_EG";

interface AntdProviderProps {
  children: ReactNode;
}

export function AntdProvider({ children }: AntdProviderProps) {
  return (
    <ConfigProvider
      direction="rtl"
      locale={arEG}
      theme={{
        token: {
          colorPrimary: "#F97316",
          colorInfo: "#F97316",
          colorText: "#111827",
          colorBorder: "rgba(17, 24, 39, 0.1)",
          borderRadius: 16,
          fontFamily: "var(--font-geist-sans), Arial, sans-serif",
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
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}
