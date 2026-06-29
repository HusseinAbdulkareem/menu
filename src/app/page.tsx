import { CTA } from "@/client/components/CTA";
import { FAQ } from "@/client/components/FAQ";
import { Features } from "@/client/components/Features";
import { Footer } from "@/client/components/Footer";
import { Hero } from "@/client/components/Hero";
import { HowItWorks } from "@/client/components/HowItWorks";
import { Navbar } from "@/client/components/Navbar";
import { Pricing } from "@/client/components/Pricing";
import { Testimonials } from "@/client/components/Testimonials";
import { Templates } from "@/client/components/Templates";
import { TrustedBy } from "@/client/components/TrustedBy";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-brand-ink">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Features />
      <Templates />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
