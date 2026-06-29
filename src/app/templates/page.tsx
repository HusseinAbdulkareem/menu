import type { Metadata } from "next";
import { Footer } from "@/client/components/Footer";
import { Navbar } from "@/client/components/Navbar";
import { Templates } from "@/client/components/Templates";

export const metadata: Metadata = {
  title: "Templates",
  description: "Explore premium restaurant digital menu templates for MenuFlow.",
};

export default function TemplatesPage() {
  return (
    <main className="overflow-hidden bg-white text-brand-ink">
      <Navbar />
      <div className="pt-10">
        <Templates />
      </div>
      <Footer />
    </main>
  );
}
