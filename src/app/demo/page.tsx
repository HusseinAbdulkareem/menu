import type { Metadata } from "next";
import { Suspense } from "react";
import { DemoMenu } from "@/client/components/DemoMenu";

export const metadata: Metadata = {
  title: "Live Demo Menu",
  description: "Preview a MenuFlow restaurant menu using dynamic template data.",
};

export default function DemoPage() {
  return (
    <Suspense>
      <DemoMenu />
    </Suspense>
  );
}
