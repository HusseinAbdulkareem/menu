import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { AntdProvider } from "@/client/components/AntdProvider";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://menuflow.app"),
  title: {
    default: "MenuFlow | Digital QR Menu Platform for Restaurants",
    template: "%s | MenuFlow",
  },
  description:
    "MenuFlow helps restaurants create beautiful QR menus, manage products, switch templates, and generate scannable menus without a backend team.",
  keywords: [
    "QR menu",
    "digital restaurant menu",
    "restaurant dashboard",
    "Arabic menu",
    "SaaS menu platform",
    "MenuFlow",
  ],
  authors: [{ name: "MenuFlow" }],
  creator: "MenuFlow",
  openGraph: {
    title: "MenuFlow | Digital QR Menu Platform",
    description:
      "Create premium digital menus, manage products in real time, and generate QR codes for every table.",
    url: "https://menuflow.app",
    siteName: "MenuFlow",
    locale: "ar_IQ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MenuFlow | Digital QR Menu Platform",
    description:
      "A modern QR menu platform for restaurants that want elegant menus and faster operations.",
  },
  alternates: {
    canonical: "https://menuflow.app",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F97316",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} font-sans antialiased`}>
        <AntdRegistry>
          <AntdProvider>{children}</AntdProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
