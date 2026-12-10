import { useId } from "react";
import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  oat: "from-[#efe6d6] to-[#d9cbb6]",
  ivory: "from-[#f4f1ea] to-[#e4ddd0]",
  stone: "from-[#e7e0d4] to-[#c9bfb0]",
  clay: "from-[#e6d5c4] to-[#c9ad93]",
  ink: "from-[#3a342c] to-[#1c1c1c]",
};

export function Textile({
  swatch = "oat",
  label,
  className,
  sheen = false,
}: {
  swatch?: keyof typeof tones;
  label?: string;
  className?: string;
  sheen?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-br", tones[swatch] ?? tones.oat, className)}>
      <svg className="absolute inset-0 h-full w-full opacity-50" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <defs>
          <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 4 H8 M4 0 V8" stroke="#6E5A40" strokeOpacity="0.28" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
      {sheen && (
        <div className="loom-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      )}
      {label && (
        <span className="absolute bottom-4 left-4 text-[11px] tracking-[0.18em] text-ink/70 uppercase">{label}</span>
      )}
    </div>
  );
}
