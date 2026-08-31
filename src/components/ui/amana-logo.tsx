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
  const isDarkBg = variant === "light";

  return (
    <div className={cn("flex items-center gap-3 select-none font-sans", className)}>
      {/* Shield Icon SVG */}
      <div className="relative shrink-0 w-12 h-14 flex items-center justify-center">
        <svg
          viewBox="0 0 100 120"
          className="w-full h-full drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Shield Outer Contour */}
          <path
            d="M50 4L92 20V56C92 88 50 116 50 116C50 116 8 88 8 56V20L50 4Z"
            fill="#050E26"
            stroke="#1E293B"
            strokeWidth="3"
          />
          {/* Gold Inner Dashed Border */}
          <path
            d="M50 11L85 24V54C85 81 50 106 50 106C50 106 15 81 15 54V24L50 11Z"
            stroke="#E6A100"
            strokeWidth="3.5"
          />
          {/* Open Book Pages (Gold) */}
          <path
            d="M30 46C37 42 45 42 50 45C55 42 63 42 70 46V70C63 66 55 66 50 69C45 66 37 66 30 70V46Z"
            fill="#F5A623"
          />
          {/* Book Spine Center Line */}
          <path
            d="M50 45V69"
            stroke="#050E26"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        {/* Small House Overlay Badge on Bottom Right */}
        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-md bg-[#050E26] border-2 border-[#E6A100] flex items-center justify-center shadow-md">
          <svg className="w-3 h-3 text-[#F5A623]" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l1.293 1.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
        </div>
      </div>

      {/* Typography */}
      <div className="flex flex-col justify-center">
        <h1
          className={cn(
            "text-2xl sm:text-3xl font-extrabold tracking-tight leading-none font-sans",
            isDarkBg ? "text-white" : "text-[#050E26] dark:text-white"
          )}
        >
          Amana
        </h1>
        <span
          className={cn(
            "text-[11px] font-semibold tracking-tight mt-0.5 font-sans",
            isDarkBg ? "text-slate-200" : "text-slate-700 dark:text-slate-300"
          )}
        >
          Book Management System
        </span>
        {showTagline && (
          <div className="text-[10px] font-medium tracking-normal mt-0.5 flex items-center gap-1">
            <span className={isDarkBg ? "text-slate-300" : "text-slate-500"}>
              Secure. Transparent.
            </span>
            <span className="font-extrabold text-[#E6A100] dark:text-amber-400">
              Accountable.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
