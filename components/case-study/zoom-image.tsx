"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ImageMedia } from "@/data/projects";

interface ZoomImageProps {
  image: ImageMedia;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** An image that opens full screen. The native dialog handles focus and Escape. */
export function ZoomImage({ image, sizes, className = "", priority }: ZoomImageProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`View full screen: ${image.alt}`}
        className={`block w-full cursor-zoom-in overflow-hidden bg-[#111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6aafff] ${className}`}
      >
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full"
        />
      </button>
      <dialog
        ref={dialog}
        aria-label={image.alt}
        onClick={() => dialog.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none cursor-zoom-out bg-[#0a0a0a] px-4 pt-16 pb-4 backdrop:bg-[#0a0a0a] md:px-10 md:pb-10"
      >
        <button
          type="button"
          className="absolute top-2 right-0 px-4 py-3 text-sm text-[#f5f5f5] hover:text-[#6aafff] md:right-6"
        >
          Close
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </dialog>
    </>
  );
}
