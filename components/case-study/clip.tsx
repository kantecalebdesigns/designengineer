"use client";

import { useEffect, useRef, useState } from "react";
import type { VideoMedia } from "@/data/projects";

/** A silent looping clip. Plays while on screen, and waits to be asked under reduced motion. */
export function Clip({ media, phone }: { media: VideoMedia; phone?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (!stopped.current) el.play().catch(() => {});
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className={phone ? "" : "relative overflow-hidden rounded-xl bg-[#111]"}>
      <video
        ref={video}
        src={media.src}
        poster={media.poster}
        width={media.width}
        height={media.height}
        aria-label={media.alt}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`block h-auto w-full ${phone ? "rounded-[9%/4.5%]" : ""}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause clip" : "Play clip"}
        className={`${phone ? "mx-auto mt-5 block" : "absolute right-3 bottom-3"} min-h-11 rounded-full bg-[#0a0a0a] px-5 text-sm text-[#f5f5f5] transition-colors hover:text-[#6aafff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6aafff]`}
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
