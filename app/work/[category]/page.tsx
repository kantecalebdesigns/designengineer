import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/project-card";
import { categories } from "@/data/projects";
import { site } from "@/data/site";

interface PageProps {
  params: Promise<{ category: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: `${category.title} | ${site.name}`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <>
      <Navbar />
      <main className="px-6 pt-32 pb-28 md:px-12 md:pt-40">
        <div className="mx-auto w-full max-w-5xl">
          <h1 className="font-[family-name:var(--font-serif)] text-3xl leading-tight font-bold tracking-tight text-[#f5f5f5] md:text-5xl">
            {category.title}
            <span className="text-[#6aafff]">.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#a3a3a3] md:text-lg">
            {category.description}
          </p>
          {categories.length > 1 && (
            <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-x-6">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/work/${c.slug}`}
                  aria-current={c.slug === slug ? "page" : undefined}
                  className={`py-3 text-sm font-medium transition-colors hover:text-[#6aafff] ${
                    c.slug === slug ? "text-[#f5f5f5]" : "text-[#8a8a8a]"
                  }`}
                >
                  {c.title}
                </Link>
              ))}
            </nav>
          )}
          <div className={`mt-8 grid gap-x-6 gap-y-16 ${category.projects.length > 1 ? "md:grid-cols-2" : ""}`}>
            {category.projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} heading="h2" />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
