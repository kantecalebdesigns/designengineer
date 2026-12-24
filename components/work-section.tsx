import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import type { categories } from "@/data/projects";

/** Projects shown with a picture. The rest are listed as rows underneath. */
const PREVIEW = 2;

interface WorkSectionProps {
  category: (typeof categories)[number];
  /** The first section is on screen at load, so its pictures don't fade in */
  first?: boolean;
}

export function WorkSection({ category, first }: WorkSectionProps) {
  const { slug, title, projects } = category;
  const shown = projects.slice(0, PREVIEW);
  const rest = projects.slice(PREVIEW);

  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-title`}
      className="scroll-mt-20 px-6 pb-24 md:px-12 md:pb-32"
    >
      <div className="mx-auto w-full max-w-5xl">
        <h2
          id={`${slug}-title`}
          className="mb-6 text-xl font-semibold tracking-tight text-[#f5f5f5]"
        >
          <Link href={`/work/${slug}`} className="transition-colors hover:text-[#6aafff]">
            {title}
          </Link>
        </h2>
        <div
          className={`grid gap-x-6 gap-y-14 ${shown.length > 1 ? "md:grid-cols-2" : ""}`}
        >
          {shown.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} instant={first} />
          ))}
        </div>
        {rest.length > 0 && (
          <ul className="mt-14 border-t border-[#1a1a1a]">
            {rest.map((project) => (
              <li key={project.slug} className="border-b border-[#1a1a1a]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group grid gap-x-6 gap-y-1 py-5 md:grid-cols-[180px_1fr_auto] md:items-baseline"
                >
                  <span className="font-semibold tracking-tight text-[#f5f5f5] transition-colors group-hover:text-[#6aafff]">
                    {project.title}
                  </span>
                  <span className="text-pretty text-[#a3a3a3]">{project.summary}</span>
                  <span className="text-sm text-[#8a8a8a]">{project.year}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
