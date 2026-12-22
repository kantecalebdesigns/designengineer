"use client";

import { motion, MotionConfig } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/project-card";
import { SectionWrapper } from "@/components/section-wrapper";
import { Footer } from "@/components/footer";
import { Marquee } from "@/components/marquee";
import { NowPlaying } from "@/components/now-playing";
import { categories } from "@/data/projects";
import { site } from "@/data/site";

/** Projects shown per category on the homepage. The rest are on its own page. */
const PREVIEW = 2;

const skills = [
  {
    label: "Design",
    items: "Interface and interaction design, design systems, prototyping, Figma",
  },
  {
    label: "Code",
    items: "React, Next.js, TypeScript, Tailwind CSS, Framer Motion",
  },
];

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />

      <main id="top">
        {/* Hero */}
        <section className="px-6 pt-32 pb-16 md:px-12 md:pt-40">
          <div className="mx-auto w-full max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-[family-name:var(--font-serif)] text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] md:text-4xl lg:text-5xl"
            >
              I&apos;m {site.name}, a design engineer
              <span className="text-[#6aafff]">.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-[#a3a3a3] md:text-lg"
            >
              I design products and online stores, and bring them to life in
              code. Recent work includes a lamp shop with one light switch and a
              coding app for kids aged 3 to 6.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-8 flex items-center gap-3"
            >
              <a
                href="#projects"
                className="rounded-lg bg-[#6aafff] px-6 py-3 text-sm font-medium text-[#0a0a0a] transition-opacity duration-200 hover:opacity-85"
              >
                See my work
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-[#2a2a2a] px-6 py-3 text-sm font-medium text-[#ccc] transition-colors duration-200 hover:border-[#6aafff40] hover:text-[#6aafff]"
              >
                Get in touch
              </a>
            </motion.div>
          </div>
        </section>

        {/* Projects */}
        <SectionWrapper id="projects" className="scroll-mt-20 pb-16">
          <div className="mx-auto w-full max-w-3xl">
            <nav aria-label="Work by category">
              <ul className="border-t border-[#1a1a1a]">
                {categories.map((category) => (
                  <li key={category.slug} className="border-b border-[#1a1a1a]">
                    <Link
                      href={`/work/${category.slug}`}
                      className="group flex items-baseline justify-between py-5"
                    >
                      <span className="text-xl font-semibold tracking-tight text-[#f5f5f5] transition-colors group-hover:text-[#6aafff]">
                        {category.title}
                      </span>
                      <span className="text-sm text-[#8a8a8a]">
                        {category.projects.length}{" "}
                        {category.projects.length === 1 ? "project" : "projects"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </SectionWrapper>

        {categories.map((category) => (
          <section
            key={category.slug}
            id={category.slug}
            aria-labelledby={`${category.slug}-title`}
            className="px-6 pb-24 md:px-12"
          >
            <div className="mx-auto w-full max-w-3xl">
              <h2
                id={`${category.slug}-title`}
                className="mb-8 text-xl font-semibold tracking-tight text-[#f5f5f5]"
              >
                {category.title}
              </h2>
              <div className="flex flex-col gap-20">
                {category.projects.slice(0, PREVIEW).map((project, i) => (
                  <ProjectCard key={project.slug} project={project} index={i} />
                ))}
              </div>
              {category.projects.length > PREVIEW && (
                <Link
                  href={`/work/${category.slug}`}
                  className="mt-12 inline-block rounded-lg border border-[#2a2a2a] px-6 py-3 text-sm font-medium text-[#ccc] transition-colors duration-200 hover:border-[#6aafff40] hover:text-[#6aafff]"
                >
                  See all {category.projects.length} {category.title.toLowerCase()}
                </Link>
              )}
            </div>
          </section>
        ))}

        {/* More interface work */}
        <Marquee />

        {/* About */}
        <SectionWrapper id="about" className="scroll-mt-8 pt-16 pb-28">
          <div className="mx-auto w-full max-w-3xl">
            <h2 className="mb-8 text-xl font-semibold tracking-tight text-[#f5f5f5]">
              About
            </h2>
            <div className="flex flex-col gap-10 md:flex-row md:gap-12">
              <div className="flex-1">
                <p className="max-w-xl text-balance font-[family-name:var(--font-serif)] text-2xl font-bold leading-snug tracking-tight text-[#f5f5f5] md:text-3xl">
                  Designing it is half the fun. Bringing it to{" "}
                  <span className="italic text-[#6aafff]">life</span> is the
                  other half.
                </p>
                <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-[#a3a3a3]">
                  I start with how people already get something done, then cut
                  the steps until it feels obvious. I also designed and built
                  this site, using Next.js, TypeScript and Framer Motion.
                </p>
                <div className="mt-6">
                  <NowPlaying />
                </div>
              </div>
              {site.portrait && (
                <div className="w-full overflow-hidden rounded-2xl bg-[#111] md:w-2/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={site.portrait}
                    alt={`Portrait of ${site.name}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
            <dl className="mt-12 grid gap-8 border-t border-[#1a1a1a] pt-8 md:grid-cols-2 md:gap-12">
              {skills.map((group) => (
                <div key={group.label}>
                  <dt className="text-sm font-semibold text-[#f5f5f5]">
                    {group.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-[#a3a3a3]">
                    {group.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </SectionWrapper>
      </main>

      <Footer />
    </MotionConfig>
  );
}
