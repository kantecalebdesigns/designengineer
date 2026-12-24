import type { ReactNode } from "react";
import type { Media } from "@/data/projects";
import { Clip } from "./clip";
import { LightSwitch } from "./light-switch";
import { ZoomImage } from "./zoom-image";

const FULL = "(min-width: 1120px) 1024px, 100vw";

function Content({
  media,
  priority,
  action,
}: {
  media: Media;
  priority?: boolean;
  action?: ReactNode;
}) {
  switch (media.type) {
    case "image":
      return (
        <ZoomImage image={media} sizes={FULL} priority={priority} className="rounded-xl" />
      );
    case "video":
      return <Clip media={media} />;
    case "switch":
      return <LightSwitch media={media}>{action}</LightSwitch>;
    case "phones": {
      const stills = media.stills ?? [];
      return (
        <div
          style={{ backgroundColor: media.background }}
          className="grid grid-cols-2 items-start justify-center gap-x-4 gap-y-8 rounded-xl px-5 py-10 md:flex md:gap-8 md:px-10 md:py-14"
        >
          <div className="col-span-2 mx-auto w-full max-w-[280px] md:mx-0">
            <Clip media={media.clip} phone />
          </div>
          {stills.map((item) => (
            <div
              key={item.src}
              className={`w-full max-w-[280px] ${stills.length === 1 ? "col-span-2 mx-auto md:mx-0" : ""}`}
            >
              <ZoomImage
                image={item}
                sizes="(min-width: 768px) 280px, 50vw"
                className="rounded-[9%/4.5%]"
              />
            </div>
          ))}
        </div>
      );
    }
    case "row":
      return media.shape === "phone" ? (
        <div
          className={`grid gap-3 md:gap-8 ${
            media.items.length > 1 ? "grid-cols-3" : "max-w-[320px] grid-cols-1"
          }`}
        >
          {media.items.map((item) => (
            <ZoomImage
              key={item.src}
              image={item}
              sizes="(min-width: 768px) 320px, 33vw"
              className="rounded-[9%/4.5%]"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {media.items.map((item) => (
            <ZoomImage
              key={item.src}
              image={item}
              sizes="(min-width: 768px) 512px, 100vw"
              className="rounded-xl"
            />
          ))}
        </div>
      );
  }
}

export function Figure({
  media,
  caption,
  priority,
  action,
}: {
  media: Media;
  caption?: string;
  priority?: boolean;
  /** Shown beside the control of a "switch" */
  action?: ReactNode;
}) {
  return (
    <figure>
      <Content media={media} priority={priority} action={action} />
      {caption && (
        <figcaption className="mt-4 text-sm leading-relaxed text-[#8a8a8a]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
