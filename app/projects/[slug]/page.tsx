import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Figure } from "@/components/case-study/figure";
import { categories, projects } from "@/data/projects";
import { site } from "@/data/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title}: ${project.headline} | ${site.name}`,
    description: project.intro,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const category = categories.find((c) => c.slug === project.category);
  const next = projects[(index + 1) % projects.length];

  const nextImage =
    next.cardImage ?? (next.hero.type === "video" ? next.hero.poster : undefined);

  const liveLink = project.liveUrl && (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block py-3 text-[15px] font-medium text-[#6aafff] transition-colors hover:text-[#f5f5f5]"
    >
      {project.liveLabel ?? "Visit the live site"}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );

  const facts = [
    ...(project.role ? [{ label: "Role", value: project.role }] : []),
    { label: "Year", value: project.year },
    { label: "Made with", value: project.tools.join(", ") },
    ...(project.status ? [{ label: "Status", value: project.status }] : []),
  ];

  return (
    <>
      <nav className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-6 md:px-12">
        <div className="absolute inset-0 border-b border-[#1a1a1a] bg-[#0a0a0a]/80 backdrop-blur-md" />
        <Link
          href="/"
          className="relative py-5 text-sm font-medium tracking-tight text-[#f5f5f5]"
        >
          {site.domain}
        </Link>
        <Link
          href={`/work/${project.category}`}
          className="relative py-5 text-sm text-[#a3a3a3] transition-colors hover:text-[#6aafff]"
        >
          All {category?.title.toLowerCase()}
        </Link>
      </nav>

      <main className="px-6 pt-28 md:px-12 md:pt-36">
        <article className="mx-auto max-w-5xl">
          <header>
            <p className="text-base font-medium text-[#8a8a8a]">{project.title}</p>
            <h1 className="mt-3 max-w-4xl text-balance font-[family-name:var(--font-serif)] text-[2.5rem] leading-[1.08] font-bold tracking-tight text-[#f5f5f5] md:text-6xl">
              {project.headline}
              <span className="text-[#6aafff]">.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-[#a3a3a3] md:text-xl">
              {project.intro}
            </p>
            {project.hero.type !== "switch" && liveLink}
          </header>

          <div className={project.hero.type === "switch" ? "mt-8" : "mt-10 md:mt-14"}>
            <Figure media={project.hero} caption={project.heroCaption} action={liveLink} priority />
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#1a1a1a] pt-6 md:flex md:gap-16">
            {facts.map(({ label, value }) => (
              <div key={label} className="md:max-w-[260px]">
                <dt className="text-sm text-[#8a8a8a]">{label}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-[#f5f5f5]">{value}</dd>
              </div>
            ))}
          </dl>

          {project.sections.map((section) => (
            <section key={section.heading} className="mt-24 md:mt-36">
              <div className="grid gap-5 md:grid-cols-[5fr_7fr] md:gap-16">
                <h2 className="text-balance text-2xl leading-tight font-semibold tracking-tight text-[#f5f5f5] md:text-[1.75rem]">
                  {section.heading}
                </h2>
                <div className="space-y-5 text-pretty text-[17px] leading-relaxed text-[#c4c4c4] md:text-lg">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
              {section.media && (
                <div className="mt-10 md:mt-14">
                  <Figure media={section.media} caption={section.caption} />
                </div>
              )}
            </section>
          ))}
        </article>
      </main>

      <footer className="mt-28 border-t border-[#1a1a1a] px-6 md:mt-40 md:px-12">
        <Link
          href={`/projects/${next.slug}`}
          className="group mx-auto flex max-w-5xl flex-col gap-6 py-14 md:flex-row md:items-center md:gap-12 md:py-20"
        >
          {nextImage && (
            <span className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-[#161616] md:w-80">
              <Image
                src={nextImage}
                alt=""
                fill
                sizes="(min-width: 768px) 320px, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </span>
          )}
          <span className="block">
            <span className="text-base text-[#8a8a8a]">Next: {next.title}</span>
            <span className="mt-2 block text-balance font-[family-name:var(--font-serif)] text-3xl leading-tight font-bold tracking-tight text-[#f5f5f5] transition-colors group-hover:text-[#6aafff] md:text-4xl">
              {next.headline}
            </span>
          </span>
        </Link>
      </footer>
    </>
  );
}
