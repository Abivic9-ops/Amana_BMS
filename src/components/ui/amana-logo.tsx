import React from "react";
import { cn } from "@/lib/utils";

interface AmanaLogoProps {
  className?: string;
  variant?: "light" | "dark";
  showTagline?: boolean;
}

export function AmanaLogo({
  className,
  variant = "dark",
  showTagline = true,
}: AmanaLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={cn("flex items-center gap-3 select-none font-sans", className)}>
      {/* Shield Icon - Slightly enlarged to w-13 h-15 */}
      <div className="relative shrink-0 w-13 h-15 flex items-center justify-center">
        <svg viewBox="0 0 100 120" className="w-[52px] h-[62px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Shield body — vibrant blue (#1D4ED8) */}
          <path d="M50 4L92 20V56C92 88 50 116 50 116C50 116 8 88 8 56V20L50 4Z" fill="#1D4ED8" stroke="#2563EB" strokeWidth="2.5" />
          {/* Gold inner border (#F59E0B) */}
          <path d="M50 12L84 24V54C84 80 50 106 50 106C50 106 16 80 16 54V24L50 12Z" stroke="#F59E0B" strokeWidth="3" fill="none" />
          {/* Open book pages — gold */}
          <path d="M30 47C37 43 45 43 50 46C55 43 63 43 70 47V70C63 66 55 66 50 69C45 66 37 66 30 70V47Z" fill="#F59E0B" />
          {/* Book spine */}
          <path d="M50 46V69" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        {/* Small home badge bottom-right */}
        <div className="absolute -bottom-1 -right-1 w-5.5 h-5.5 rounded-md bg-[#1D4ED8] border-2 border-[#F59E0B] flex items-center justify-center shadow-md">
          <svg className="w-3.5 h-3.5 text-[#F59E0B]" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l1.293 1.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
        </div>
      </div>

      {/* Text - Enlarged text slightly */}
      <div className="flex flex-col justify-center">
        <h1 className={cn("text-[26px] font-bold tracking-tight leading-none font-sans", isLight ? "text-white" : "text-[#1D4ED8]")}>
          Amana
        </h1>
        {showTagline && (
          <span className={cn("text-[11px] font-semibold mt-0.5 leading-tight font-sans", isLight ? "text-blue-100" : "text-slate-500")}>
            Every book. Every fine. Fully transparent.
          </span>
        )}
      </div>
    </div>
  );
}
