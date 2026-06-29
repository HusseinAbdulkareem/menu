import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/client/components/Footer";
import { Navbar } from "@/client/components/Navbar";
import { TemplateDetail } from "@/client/components/TemplateDetail";
import { getTemplateBySlug, templates } from "@/client/data/templates";

interface TemplatePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return templates.map((template) => ({ slug: template.slug }));
}

export async function generateMetadata({ params }: TemplatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);

  if (!template) {
    return {
      title: "Template Not Found",
    };
  }

  return {
    title: `${template.name} Template`,
    description: template.description,
  };
}

export default async function TemplatePage({ params }: TemplatePageProps) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);

  if (!template) {
    notFound();
  }

  return (
    <main className="overflow-hidden bg-white text-brand-ink">
      <Navbar />
      <TemplateDetail template={template} />
      <Footer />
    </main>
  );
}
