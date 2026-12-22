"use client";

import { type ReactNode, useState } from "react";
import type { Media } from "@/data/projects";

type SwitchMedia = Extract<Media, { type: "switch" }>;

/** Fades between two aligned shots of one screen. The whole picture is the switch. */
export function LightSwitch({
  media,
  children,
}: {
  media: SwitchMedia;
  /** Sits beside the button, e.g. a link to the live site */
  children?: ReactNode;
}) {
  const [dark, setDark] = useState(false);

  const shot = (state: "on" | "off") => {
    const large = media[state];
    const small = state === "on" ? media.onSmall : media.offSmall;
    const visible = (state === "off") === dark;
    return (
      <picture>
        <source media="(max-width: 767px)" srcSet={small.src} />
        <img
          src={large.src}
          alt={visible ? large.alt : ""}
          fetchPriority={state === "on" ? "high" : "auto"}
          className={`absolute inset-0 h-full w-full object-cover object-top ${
            state === "off"
              ? `transition-opacity ease-out motion-reduce:transition-none ${
                  dark ? "opacity-100 duration-[620ms]" : "opacity-0 duration-[260ms]"
                }`
              : ""
          }`}
        />
      </picture>
    );
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <button
          type="button"
          onClick={() => setDark(!dark)}
          className={`min-h-12 rounded-full px-6 text-[15px] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6aafff] ${
            dark ? "bg-[#ffd68a] text-[#2b070b]" : "bg-[#f5f5f5] text-[#0a0a0a]"
          }`}
        >
          {dark ? media.turnOn : media.turnOff}
        </button>
        {children}
      </div>
      <div
        onClick={() => setDark(!dark)}
        className="relative aspect-[390/700] cursor-pointer overflow-hidden rounded-xl bg-[#111] md:aspect-[16/10]"
      >
        {shot("on")}
        {shot("off")}
      </div>
    </div>
  );
}
