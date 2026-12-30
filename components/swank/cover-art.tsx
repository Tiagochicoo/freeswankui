"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type CoverScene = "hills" | "sea" | "arches" | "orbits" | "tiles" | "dunes"
export const coverPalettes = {
  dawn: ["#ffe1c4", "#ff9f7a", "#e0567a", "#6b3a7d", "#2a2154"],
  moss: ["#eef4d8", "#b9d08b", "#5f9a6b", "#2c6152", "#123238"],
  tide: ["#dff3f5", "#8fd0dc", "#3d93bd", "#28548f", "#152750"],
  clay: ["#fbeadb", "#eab98f", "#c9754e", "#87402f", "#3a1d1c"],
  night: ["#c9c6f5", "#7f7ae0", "#4a3fb3", "#28206f", "#0f0c33"],
  slate: ["#eef0f3", "#c3cad4", "#8590a2", "#4a5568", "#1c2330"],
} as const

export function CoverArt({
  scene = "hills",
  palette = "dawn",
  label,
  className,
}: {
  scene?: CoverScene
  palette?: keyof typeof coverPalettes
  /** Read aloud. Leave out for decoration. */ label?: string
  className?: string
}) {
  const id = React.useId()
  const [a, b, c, d, e] = coverPalettes[palette]
  const fill = (name: string) => `url(#${id}${name})`
  const fade = (name: string, from: string, to: string, turn = 90) => (
    <linearGradient id={`${id}${name}`} gradientTransform={`rotate(${turn} .5 .5)`}>
      <stop stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  )
  const scenes: Record<CoverScene, React.ReactNode> = {
    hills: (
      <>
        <rect width="400" height="300" fill={fill("sky")} />
        <circle cx="285" cy="112" r="92" fill={a} opacity=".28" />
        <circle cx="285" cy="112" r="46" fill={a} />
        <path d="M0 178C50 140 92 150 140 172S240 210 292 170 372 142 400 156V300H0Z" fill={fill("far")} opacity=".85" />
        <path d="M0 222C60 186 118 200 172 220S292 246 400 196V300H0Z" fill={fill("mid")} />
        <path d="M0 262C84 226 150 250 214 262S338 268 400 244V300H0Z" fill={fill("near")} />
      </>
    ),
    sea: (
      <>
        <rect width="400" height="300" fill={fill("sky")} />
        <circle cx="200" cy="160" r="62" fill={a} />
        <rect y="160" width="400" height="140" fill={fill("mid")} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M${200 - 58 + i * 9 - (i % 2) * 16} ${174 + i * 17}h${104 - i * 13}`}
            stroke={a}
            strokeWidth={7 - i * 0.7}
            strokeLinecap="round"
            opacity={0.85 - i * 0.12}
          />
        ))}
        <g transform="translate(62 14)">
          <path d="M66 160l26-54 4 54Z" fill={e} opacity=".85" />
          <path d="M100 160v-40l20 40Z" fill={d} opacity=".8" />
          <path d="M58 164h70l-10 12H68Z" fill={e} />
        </g>
      </>
    ),
    arches: (
      <>
        <rect width="400" height="300" fill={fill("wall")} />
        <path d="M0 252h400v48H0Z" fill={c} opacity=".55" />
        {[
          [150, 0],
          [122, 1],
          [94, 2],
          [66, 3],
        ].map(([r, i]) => (
          <path key={i} d={`M${200 - r} 252V${150}a${r} ${r} 0 0 1 ${r * 2} 0V252Z`} fill={[b, c, d, e][i]} />
        ))}
        <circle cx="200" cy="196" r="22" fill={a} />
        <path d="M134 252h132l50 48H84Z" fill={e} opacity=".18" />
      </>
    ),
    orbits: (
      <>
        <rect width="400" height="300" fill={fill("deep")} />
        {[
          [60, 38, 40],
          [110, 125, 60],
          [165, 210, 30],
          [225, 330, 50],
        ].map(([r, turn, dash], i) => (
          <g key={i} transform={`rotate(${turn} 200 150)`}>
            <circle cx="200" cy="150" r={r} fill="none" stroke={b} strokeWidth="1.2" strokeDasharray={`${dash} 6`} opacity={0.55 - i * 0.08} />
            <circle cx={200 + r} cy="150" r={13 - i * 2} fill={[a, c, b, a][i]} />
          </g>
        ))}
        <circle cx="200" cy="150" r="32" fill={fill("sun")} />
      </>
    ),
    tiles: (
      <>
        <rect width="400" height="300" fill={a} />
        {Array.from({ length: 12 }, (_, i) => {
          const [x, y] = [(i % 4) * 100, Math.floor(i / 4) * 100]
          const colors = [b, c, d, e]
          const color = colors[(i * 7 + Math.floor(i / 4)) % 4]
          const other = colors[(i * 5 + 1) % 4]
          const kind = (i * 3 + Math.floor(i / 4)) % 5
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect width="100" height="100" fill={other} opacity=".28" />
              {kind === 0 ? (
                <path d="M0 0a100 100 0 0 1 100 100H0Z" fill={color} />
              ) : kind === 1 ? (
                <circle cx="50" cy="50" r="36" fill={color} />
              ) : kind === 2 ? (
                <path d="M0 0h100L0 100Z" fill={color} />
              ) : kind === 3 ? (
                <path d="M0 50a50 50 0 0 1 100 0ZM0 100a50 50 0 0 1 100 0Z" fill={color} />
              ) : (
                <path d="M100 100A100 100 0 0 1 0 0h50a50 50 0 0 0 50 50Z" fill={color} />
              )}
            </g>
          )
        })}
      </>
    ),
    dunes: (
      <>
        <rect width="400" height="300" fill={fill("sky")} />
        <circle cx="110" cy="84" r="30" fill={a} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={
              i % 2
                ? `M0 ${158 + i * 30}C110 ${176 + i * 30} 190 ${104 + i * 32} 270 ${128 + i * 32}S370 ${168 + i * 30} 400 ${160 + i * 30}V300H0Z`
                : `M0 ${140 + i * 32}C90 ${104 + i * 33} 170 ${168 + i * 30} 250 ${160 + i * 30}S360 ${112 + i * 34} 400 ${120 + i * 34}V300H0Z`
            }
            fill={[b, c, c, d, e][i]}
            opacity={[0.6, 0.6, 1, 1, 1][i]}
          />
        ))}
      </>
    ),
  }
  return (
    <svg
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={cn("block size-full", className)}
    >
      <defs>
        {fade("sky", scene === "sea" ? c : d, b)}
        {fade("far", c, d)}
        {fade("mid", d, e)}
        {fade("near", e, "#0b0a1a")}
        {fade("wall", a, b)}
        {fade("deep", d, e, 60)}
        {fade("sun", a, c, 50)}
      </defs>
      {scenes[scene]}
    </svg>
  )
}
