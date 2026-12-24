"use client";

import { motion } from "framer-motion";
import { CopyButton } from "@/components/copy-button";
import { site } from "@/data/site";

const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      `Hi ${site.name}, I saw your portfolio and`
    )}%20`
  : "";

const links = [
  { label: "LinkedIn", href: site.linkedin },
  { label: "WhatsApp", href: whatsappHref },
  { label: "GitHub", href: site.github },
  { label: "X", href: site.x },
  { label: "Resume", href: site.resume },
].filter((l) => l.href);

export function Footer() {
  return (
    <footer id="contact" className="border-t border-[#1a1a1a] px-6 md:px-12">
      <div className="mx-auto max-w-5xl py-24 md:py-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-[family-name:var(--font-serif)] text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] md:text-5xl lg:text-6xl"
        >
          Let&apos;s work
          <br />
          together<span className="text-[#6aafff]">.</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {site.availability && (
            <p className="mt-6 text-base leading-relaxed text-[#a3a3a3] md:text-lg">
              {site.availability}
            </p>
          )}
          {site.email && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="rounded-lg bg-[#6aafff] px-6 py-3 text-sm font-medium text-[#0a0a0a] transition-opacity duration-200 hover:opacity-85"
              >
                {site.email}
              </a>
              <CopyButton text={site.email} />
            </div>
          )}
        </motion.div>

        {links.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-x-6 border-t border-[#1a1a1a] pt-6">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-sm text-[#a3a3a3] transition-colors duration-200 hover:text-[#6aafff]"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-[#8a8a8a] md:flex-row md:items-center">
          <p>
            &copy; {new Date().getFullYear()} {site.domain}
          </p>
          <p>Designed and built by {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
