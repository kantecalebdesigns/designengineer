"use client";

import { useEffect, useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const id = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(id);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="min-w-[116px] rounded-lg border border-[#2a2a2a] px-6 py-3 text-sm font-medium text-[#ccc] transition-colors duration-200 hover:border-[#6aafff40] hover:text-[#6aafff]"
    >
      <span aria-live="polite">
        {status === "copied"
          ? "Copied"
          : status === "failed"
            ? "Couldn't copy"
            : "Copy email"}
      </span>
    </button>
  );
}
