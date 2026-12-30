import * as React from "react"

import { TiltCard } from "@/components/swank/tilt-card"

/** Fine wavy lines, like the security print on banknotes. */
const waves = Array.from({ length: 26 }, (_, row) => {
  const points = Array.from({ length: 49 }, (_, i) => `${i * 7.5},${(row * 11 - 20 + Math.sin(i * 0.21 + row * 0.16) * 17 + Math.sin(i * 0.09 - row * 0.3) * 14).toFixed(1)}`)
  return `M${points.join("L")}`
}).join("")
const digits = ["5210", "0048", "7716", "0392"]
const raised: React.CSSProperties = {
  color: "#e9e3d6",
  textShadow: "0 -0.6px 0 rgb(255 255 255 / 0.75), 0 1px 0 rgb(0 0 0 / 0.85), 0 2px 2px rgb(0 0 0 / 0.5)",
}

export default function Demo() {
  return (
    <div className="w-full max-w-92"><TiltCard
      tilt={14}
      className="aspect-[1.586] w-full rounded-[18px] text-[#e9e3d6] shadow-[inset_0_1px_0_rgb(255_255_255/0.32),inset_0_-1px_0_rgb(0_0_0/0.6),0_1px_1px_rgb(0_0_0/0.4),0_28px_44px_-18px_rgb(0_0_0/0.6)]"
      style={{
        // Brushed dark metal: grain, a moving band of light, then the base color.
        background: "repeating-linear-gradient(90deg, rgb(255 255 255 / 0.028) 0 1px, transparent 1px 3px), linear-gradient(calc(100deg + var(--swank-x) * 40deg), transparent calc(var(--swank-x) * 90% - 25%), rgb(255 244 226 / 0.26) calc(var(--swank-x) * 90% + 5%), transparent calc(var(--swank-x) * 90% + 34%)), linear-gradient(150deg, #3d3f45, #1d1e22 48%, #2a2b30)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
        <svg aria-hidden viewBox="0 0 360 227" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
          <path d={waves} stroke="black" strokeOpacity=".45" strokeWidth=".7" transform="translate(0 .8)" />
          <path d={waves} stroke="white" strokeOpacity=".13" strokeWidth=".7" />
        </svg>
      </div>
      <div className="relative flex h-full flex-col p-4.5 sm:p-5.5 [transform-style:preserve-3d]">
        <div className="flex translate-z-6 items-start justify-between">
          <p className="text-[17px] leading-none font-semibold tracking-tight" style={raised}>Tin Can Savings</p>
          <svg aria-hidden viewBox="0 0 24 24" className="size-6 text-[#e9e3d6]/90" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 9.5a6 6 0 0 1 0 5M10 7.2a10.5 10.5 0 0 1 0 9.6M14 5a15 15 0 0 1 0 14M18 3a20 20 0 0 1 0 18" />
          </svg>
        </div>
        <Chip />
        <p className="mt-auto flex translate-z-8 justify-between pr-1 font-mono text-lg sm:text-[21px] leading-none font-medium" aria-label="Card number ending in 0392">
          {digits.map((group) => <span key={group} aria-hidden style={raised}>{group}</span>)}
        </p>
        <div className="mt-4 flex translate-z-6 items-end justify-between text-sm font-medium">
          <p style={raised}>Julia Stone</p>
          <p className="ml-auto pr-5 font-mono tabular-nums" style={raised}>09/31</p>
          <Seal />
        </div>
      </div>
    </TiltCard></div>
  )
}

function Chip() {
  return (
    <svg aria-hidden viewBox="0 0 46 36" className="mt-3 w-12 sm:mt-5 translate-z-6 drop-shadow-[0_1px_1px_rgb(0_0_0/0.6)]">
      <defs>
        <linearGradient id="chip-gold" x2="1" y2="1"><stop stopColor="#fbeab8" /><stop offset=".45" stopColor="#c99f4a" /><stop offset=".62" stopColor="#f3d78e" /><stop offset="1" stopColor="#a67c30" /></linearGradient>
      </defs>
      <rect width="46" height="36" rx="7" fill="url(#chip-gold)" />
      <path d="M0 12h14M0 24h14M46 12H32M46 24H32M14 0v7a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V0M14 36v-7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7M14 7v22M32 7v22M23 11v14" fill="none" stroke="#6d4c17" strokeWidth="1" opacity=".75" />
      <rect x=".5" y=".5" width="45" height="35" rx="6.5" fill="none" stroke="#fff6d8" opacity=".6" />
    </svg>
  )
}

/** A foil sticker whose colors turn with the light. */
function Seal() {
  const turn = "calc(var(--swank-x) * 260deg + var(--swank-y) * 160deg)"
  return (
    <span
      aria-hidden
      className="relative size-12 rounded-full shadow-[0_1px_2px_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(255_255_255/0.5)]"
      style={{ background: `repeating-conic-gradient(from calc(var(--swank-x) * 90deg), rgb(255 255 255 / 0.4) 0 4deg, transparent 4deg 11deg), conic-gradient(from ${turn}, #a8e6ff, #c9b6ff, #ffc2dd, #ffe9ad, #b5f5cf, #a8e6ff)` }}
    >
      <span className="absolute inset-[5px] rounded-full mix-blend-multiply shadow-[inset_0_0_0_1px_rgb(0_0_0/0.25)]" style={{ background: `conic-gradient(from calc(${turn} * -1), #dff6ff, #e9defc, #ffe3ef, #fff5d6, #dff6ff)` }} />
      <svg viewBox="0 0 48 48" className="absolute inset-0 text-black/60" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M16 17c0-2 3.6-3.5 8-3.5s8 1.5 8 3.5v14c0 2-3.6 3.5-8 3.5S16 33 16 31V17Zm0 0c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5M16 24c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5" /></svg>
    </span>
  )
}
