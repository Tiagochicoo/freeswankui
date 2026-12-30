"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type ProductKind = "mug" | "lamp" | "vase" | "chair" | "tote" | "headphones" | "clock" | "bottle"

export function ProductArt({ kind, color = "#c96f4a", label, className }: { kind: ProductKind; color?: string; label?: string; className?: string }) {
  const id = React.useId()
  const body = `url(#${id}b)`
  const shade = `url(#${id}s)`
  const dark = `color-mix(in oklab, ${color}, black 32%)`
  const light = `color-mix(in oklab, ${color}, white 45%)`
  const wood = "#b98a5e"
  const drawings: Record<ProductKind, React.ReactNode> = {
    mug: (
      <>
        <path d="M136 84h14c16 0 25 10 25 25s-10 27-28 27h-13" fill="none" stroke={dark} strokeWidth="11" strokeLinecap="round" />
        <path d="M46 66h94v66c0 18-12 30-30 30H76c-18 0-30-12-30-30Z" fill={body} />
        <path d="M46 66h94v66c0 18-12 30-30 30H76c-18 0-30-12-30-30Z" fill={shade} />
        <ellipse cx="93" cy="66" rx="47" ry="11" fill={light} />
        <ellipse cx="93" cy="67.500" rx="40" ry="8" fill="#3b241b" />
      </>
    ),
    lamp: (
      <>
        <path d="M100 96v66" stroke={wood} strokeWidth="6" />
        <ellipse cx="100" cy="165" rx="32" ry="8" fill={dark} />
        <ellipse cx="100" cy="162" rx="32" ry="8" fill={color} />
        <path d="M74 36h52l24 62c-16 8-84 8-100 0Z" fill={body} />
        <path d="M74 36h52l24 62c-16 8-84 8-100 0Z" fill={shade} />
        <ellipse cx="100" cy="36" rx="26" ry="5" fill={light} />
        <path d="M52 99c18 7 78 7 96 0l10 34H42Z" fill="#ffd98a" opacity=".22" />
      </>
    ),
    vase: (
      <>
        <path
          d="M96 66C92 44 80 32 66 28M102 66c0-24 6-38 14-48M106 66c6-18 18-28 32-30"
          fill="none"
          stroke="#5c7f5a"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {[
          [64, 27],
          [117, 17],
          [140, 35],
        ].map(([x, y]) => (
          <g key={x} fill={light}>
            <circle cx={x} cy={y - 7} r="6.500" />
            <circle cx={x - 7} cy={y + 2} r="6.500" />
            <circle cx={x + 7} cy={y + 2} r="6.500" />
            <circle cx={x} cy={y} r="4" fill="#f3b63f" />
          </g>
        ))}
        <path d="M84 66h36c-2 18 22 30 22 58 0 24-18 40-40 40s-40-16-40-40c0-28 24-40 22-58Z" fill={body} />
        <path d="M84 66h36c-2 18 22 30 22 58 0 24-18 40-40 40s-40-16-40-40c0-28 24-40 22-58Z" fill={shade} />
        <ellipse cx="102" cy="66" rx="18" ry="4" fill={dark} />
      </>
    ),
    chair: (
      <>
        <path d="M62 118l-12 46M138 118l12 46M76 122l-4 40M124 122l4 40" stroke={wood} strokeWidth="6" strokeLinecap="round" />
        <path d="M58 40c0-10 8-16 18-16h48c10 0 18 6 18 16l4 54H54Z" fill={body} />
        <path d="M58 40c0-10 8-16 18-16h48c10 0 18 6 18 16l4 54H54Z" fill={shade} />
        <rect x="44" y="92" width="112" height="30" rx="14" fill={color} />
        <rect x="44" y="92" width="112" height="13" rx="6.500" fill={light} opacity=".55" />
      </>
    ),
    tote: (
      <>
        <path d="M72 74V56c0-17 12-28 28-28s28 11 28 28v18" fill="none" stroke={dark} strokeWidth="7" strokeLinecap="round" />
        <path d="M48 72h104l10 82c1 6-3 10-9 10H47c-6 0-10-4-9-10Z" fill={body} />
        <path d="M48 72h104l10 82c1 6-3 10-9 10H47c-6 0-10-4-9-10Z" fill={shade} />
        <path d="M72 74v14M128 74v14" stroke={dark} strokeWidth="7" strokeLinecap="round" />
        <rect x="84" y="108" width="32" height="22" rx="4" fill={light} opacity=".8" />
      </>
    ),
    headphones: (
      <>
        <path d="M44 112V96c0-34 24-60 56-60s56 26 56 60v16" fill="none" stroke={dark} strokeWidth="10" strokeLinecap="round" />
        <path d="M58 60c10-14 24-22 42-22s32 8 42 22" fill="none" stroke={light} strokeWidth="5" strokeLinecap="round" />
        <rect x="30" y="98" width="34" height="58" rx="16" fill={body} />
        <rect x="136" y="98" width="34" height="58" rx="16" fill={body} />
        <rect x="56" y="102" width="16" height="50" rx="8" fill="#26262b" />
        <rect x="128" y="102" width="16" height="50" rx="8" fill="#26262b" />
      </>
    ),
    clock: (
      <>
        <path d="M66 146l-12 18M134 146l12 18" stroke={dark} strokeWidth="9" strokeLinecap="round" />
        <circle cx="100" cy="98" r="62" fill={body} />
        <circle cx="100" cy="98" r="62" fill={shade} />
        <circle cx="100" cy="98" r="50" fill="#fbf8f3" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M100 54v6" stroke="#8b8580" strokeWidth={i % 3 ? 1.5 : 3} strokeLinecap="round" transform={`rotate(${i * 30} 100 98)`} />
        ))}
        <path d="M100 98V68M100 98l20 12" stroke="#26262b" strokeWidth="4.500" strokeLinecap="round" />
        <circle cx="100" cy="98" r="4" fill={color} />
      </>
    ),
    bottle: (
      <>
        <rect x="84" y="22" width="32" height="24" rx="6" fill={dark} />
        <path d="M86 46h28v10c0 8 16 12 16 28v66c0 8-6 14-14 14H84c-8 0-14-6-14-14V84c0-16 16-20 16-28Z" fill={body} />
        <path d="M86 46h28v10c0 8 16 12 16 28v66c0 8-6 14-14 14H84c-8 0-14-6-14-14V84c0-16 16-20 16-28Z" fill={shade} />
        <rect x="70" y="100" width="60" height="36" fill="#fbf8f3" opacity=".92" />
        <path d="M82 112h28M82 121h18" stroke={dark} strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  }
  return (
    <svg
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      viewBox="0 0 200 200"
      className={cn("block size-full", className)}
    >
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={light} />
          <stop offset=".45" stopColor={color} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`${id}s`}>
          <stop stopColor="#000" stopOpacity=".16" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".26" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".2" />
        </linearGradient>
        <radialGradient id={`${id}g`}>
          <stop stopColor="#000" stopOpacity=".34" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="167" rx="74" ry="11" fill={`url(#${id}g)`} />
      {drawings[kind]}
    </svg>
  )
}
