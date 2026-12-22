"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

function MarqueeImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);

  // Callback ref catches images that finished loading before React attached onLoad
  // (common with cached images / soft navigations).
  const imgRefCallback = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#161616] to-[#0d0d0d]" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRefCallback}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        draggable={false}
      />
    </>
  );
}

const screens = [
  // scroll-4.jpg is left out until the "vison" typo in the artwork is fixed.
  { label: "Property services page for film makers", image: "/screens/mockup-wrap.jpg" },
  { label: "Lightbox sign-in screen", image: "/screens/lightbox-scroll.jpg" },
  { label: "Sportswear shopping app", image: "/screens/mobile-scroll.jpg" },
  { label: "Job search app welcome screen", image: "/screens/mobile-scroll2.jpg" },
  { label: "Property website features page", image: "/screens/scroll-5.jpg" },
  { label: "Property booking dashboard", image: "/screens/scroll-6.jpg" },
  { label: "Tennis court booking app onboarding", image: "/screens/tennis-screens.png" },
];

export function Marquee() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [selected, setSelected] = useState<(typeof screens)[number] | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animationId: number;
    const speed = 1;

    const scroll = () => {
      if (!pausedRef.current) el.scrollLeft += speed;

      // When we've scrolled past the first set, jump back seamlessly
      const halfWidth = el.scrollWidth / 3;
      if (el.scrollLeft >= halfWidth) {
        el.scrollLeft -= halfWidth;
      }

      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationId);
  }, []);

  const closePreview = useCallback(() => {
    setSelected(null);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePreview();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected, closePreview]);

  // Triple the items for seamless looping
  const items = [...screens, ...screens, ...screens];

  return (
    <>
      <section aria-labelledby="more-work" className="overflow-hidden py-16">
        <div className="px-6 md:px-12">
          <h2
            id="more-work"
            className="mx-auto mb-10 w-full max-w-3xl text-xl font-semibold tracking-tight text-[#f5f5f5]"
          >
            More interface work
          </h2>
        </div>
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto"
          onMouseEnter={() => (pausedRef.current = true)}
          onMouseLeave={() => (pausedRef.current = false)}
          onFocus={() => (pausedRef.current = true)}
          onBlur={() => (pausedRef.current = false)}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.map((screen, i) => (
            <motion.button
              key={i}
              type="button"
              aria-label={`View larger: ${screen.label}`}
              // The repeated sets only exist for the loop
              aria-hidden={i >= screens.length}
              tabIndex={i >= screens.length ? -1 : 0}
              className="relative h-48 w-80 flex-shrink-0 overflow-hidden rounded-lg bg-[#111] md:h-64 md:w-[420px]"
              whileHover={{ scale: 1.08, zIndex: 10, marginInline: "16px" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => setSelected(screen)}
            >
              <MarqueeImage src={screen.image} alt="" />
            </motion.button>
          ))}
        </div>
      </section>

      {/* Lightbox overlay */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.label}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/90 backdrop-blur-md"
            onClick={closePreview}
          >
            <motion.img
              src={selected.image}
              alt={selected.label}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              autoFocus
              onClick={closePreview}
              className="absolute right-6 top-6 text-sm text-[#888] transition-colors hover:text-[#f5f5f5]"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
