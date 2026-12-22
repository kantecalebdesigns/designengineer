import Link from "next/link";
import { site } from "@/data/site";

const navItems = [
  { label: "Work", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12">
      <div className="absolute inset-0 border-b border-[#1a1a1a] bg-[#0a0a0a]/80 backdrop-blur-md" />
      <Link
        href="/#top"
        className="relative py-5 text-sm font-medium tracking-tight text-[#f5f5f5]"
      >
        {site.domain}
      </Link>
      <div className="relative flex gap-6 md:gap-8">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="py-5 text-sm text-[#a3a3a3] transition-colors duration-200 hover:text-[#6aafff]"
          >
            {item.label}
          </Link>
        ))}
        {site.resume && (
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="py-5 text-sm text-[#a3a3a3] transition-colors duration-200 hover:text-[#6aafff]"
          >
            Resume
          </a>
        )}
      </div>
    </nav>
  );
}
