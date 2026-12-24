"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Topic } from "@/data/site";

const HOVER_DELAY = 120;

/** Short rows about life outside work. Rows with a clip show it in one shared frame. */
export function AboutClips({ topics, children }: { topics: Topic[]; children: ReactNode }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(() => topics.findIndex((t) => t.clip));
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  // Null until the visitor uses the button, so reduced motion decides the start
  const [pausedByHand, setPausedByHand] = useState<boolean | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const hover = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Waits for "seen" so the first render matches the server
  const paused = pausedByHand ?? Boolean(seen && reduced);
  const clip = topics[active]?.clip;

  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.4 }
    );
    observer.observe(frame.current);
    return () => {
      observer.disconnect();
      clearTimeout(hover.current);
    };
  }, []);

  useEffect(() => {
    if (inView && !paused) video.current?.play().catch(() => {});
    else video.current?.pause();
  }, [active, inView, seen, paused]);

  // On phones the frame sits above the rows, so it may have scrolled away
  const choose = (i: number) => {
    setActive(i);
    frame.current?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[1fr_400px] lg:grid-rows-[auto_1fr]">
      <div>{children}</div>

      {clip && (
        <figure id="about-clip" className="w-full max-w-md lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div ref={frame} className="relative aspect-[4/5] scroll-mt-20 lg:aspect-auto lg:h-full overflow-hidden rounded-xl bg-[#111]">
            {topics.map((topic, i) =>
              topic.clip ? (
                <div
                  key={topic.title}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={topic.clip.poster}
                    alt={topic.clip.alt}
                    fill
                    sizes="(min-width: 1024px) 520px, (min-width: 500px) 448px, 100vw"
                    className="object-cover"
                  />
                  {/* Loaded only once the frame is on screen and this row is chosen */}
                  {i === active && seen && (!paused || pausedByHand !== null) && (
                    <video
                      ref={video}
                      src={topic.clip.src}
                      poster={topic.clip.poster}
                      aria-hidden
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                </div>
              ) : null
            )}
            <button
              type="button"
              onClick={() => setPausedByHand(!paused)}
              aria-label={paused ? "Play clip" : "Pause clip"}
              className="absolute right-3 bottom-3 min-h-11 rounded-full bg-[#0a0a0a] px-5 text-sm text-[#f5f5f5] transition-colors hover:text-[#6aafff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6aafff]"
            >
              {paused ? "Play" : "Pause"}
            </button>
          </div>
        </figure>
      )}

      <ul className="self-end border-t border-[#1a1a1a]">
        {topics.map((topic, i) => {
          const selected = i === active;
          const text = (
            <>
              <span className="flex items-baseline justify-between gap-6">
                <span
                  className={`text-base font-semibold text-[#f5f5f5] transition-colors ${
                    topic.clip ? "group-hover:text-[#6aafff]" : ""
                  }`}
                >
                  {topic.title}
                </span>
                {topic.clip && (
                  <span aria-hidden className="text-sm text-[#8a8a8a]">
                    {selected ? "Showing" : "Watch"}
                  </span>
                )}
              </span>
              <span className="mt-1.5 block max-w-md text-pretty text-base leading-relaxed text-[#a3a3a3]">
                {topic.text}
              </span>
            </>
          );
          return (
            <li key={topic.title} className="relative border-b border-[#1a1a1a]">
              {topic.clip ? (
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-controls="about-clip"
                  onClick={() => choose(i)}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    hover.current = setTimeout(() => setActive(i), HOVER_DELAY);
                  }}
                  onPointerLeave={() => clearTimeout(hover.current)}
                  className="group block w-full cursor-pointer py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6aafff]"
                >
                  {text}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 -bottom-px h-px origin-left bg-[#6aafff] transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      selected ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              ) : (
                <div className="py-5">{text}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
