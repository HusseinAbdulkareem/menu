import type { Metadata } from "next";
import { CTA } from "@/client/components/CTA";
import { Footer } from "@/client/components/Footer";
import { Navbar } from "@/client/components/Navbar";
import { Pricing } from "@/client/components/Pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Choose a MenuFlow plan for your digital restaurant menu platform.",
};

export default function PricingPage() {
  return (
    <main className="overflow-hidden bg-white text-brand-ink">
      <Navbar />
      <div className="pt-10">
        <Pricing />
      </div>
      <CTA />
      <Footer />
    </main>
  );
}
