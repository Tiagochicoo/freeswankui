"use client"

import * as React from "react"


import { SwankButton } from "@/components/swank/button"
import { floating } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

type Hsv = { h: number; s: number; v: number }

function toHex({ h, s, v }: Hsv) {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6
    return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255)
      .toString(16)
      .padStart(2, "0")
  }
  return `#${channel(5)}${channel(3)}${channel(1)}`
}

/** Reads "#2563eb", "26e" and "rgb(37, 99, 235)". */
function fromText(text: string): Hsv | undefined {
  const rgb = text.match(/^rgb\(\s*(\d+)[, ]+(\d+)[, ]+(\d+)\s*\)$/)
  const raw = text.replace("#", "")
  const hex = /^[\da-f]{3}$/i.test(raw) ? [...raw].map((c) => c + c).join("") : raw
  if (!rgb && !/^[\da-f]{6}$/i.test(hex)) return undefined
  const [r, g, b] = (rgb ? rgb.slice(1).map(Number) : [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))).map((n) => Math.min(255, n) / 255)
  const v = Math.max(r, g, b)
  const range = v - Math.min(r, g, b)
  const h = range === 0 ? 0 : v === r ? ((g - b) / range + 6) % 6 : v === g ? (b - r) / range + 2 : (r - g) / range + 4
  return { h: h * 60, s: v ? range / v : 0, v }
}

export type ColorPickerProps = {
  label: string
  /** A hex color. */
  value: string
  onValueChange: (value: string) => void
  presets?: { name: string; value: string }[]
  className?: string
}

/** The color card on its own. ColorPicker puts it behind a swatch button. */
export function ColorPanel({ label, value, onValueChange, presets = [], className }: ColorPickerProps) {
  const [hsv, setHsv] = React.useState<Hsv>(() => fromText(value) ?? { h: 220, s: 0.8, v: 0.9 })
  const [draft, setDraft] = React.useState<string>()
  const set = (next: Hsv) => {
    setHsv(next)
    onValueChange(toHex(next))
  }
  const clamp = (n: number) => Math.min(1, Math.max(0, n))
  const drag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.type === "pointerdown") event.currentTarget.setPointerCapture(event.pointerId)
    else if (!event.buttons) return
    const box = event.currentTarget.getBoundingClientRect()
    set({ ...hsv, s: clamp((event.clientX - box.left) / box.width), v: clamp(1 - (event.clientY - box.top) / box.height) })
  }
  return (
    <div className={cn("w-60 space-y-3 p-3 text-[13px]", className)}>
      <div
        role="slider"
        tabIndex={0}
        aria-label={`${label}, saturation and brightness`}
        aria-valuenow={Math.round(hsv.s * 100)}
        aria-valuetext={`Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`}
        onPointerDown={drag}
        onPointerMove={drag}
        onKeyDown={(event) => {
          const moves: Record<string, Partial<Hsv>> = {
            ArrowLeft: { s: clamp(hsv.s - 0.02) },
            ArrowRight: { s: clamp(hsv.s + 0.02) },
            ArrowUp: { v: clamp(hsv.v + 0.02) },
            ArrowDown: { v: clamp(hsv.v - 0.02) },
          }
          if (!moves[event.key]) return
          event.preventDefault()
          set({ ...hsv, ...moves[event.key] })
        }}
        className="relative h-36 w-full cursor-crosshair touch-none rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsv.h} 100% 50%))` }}
      >
        <span
          className="absolute size-4 -translate-1/2 rounded-full shadow ring-2 ring-white"
          style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: toHex(hsv) }}
        />
      </div>
      <input
        type="range"
        min={0}
        max={359}
        value={Math.round(hsv.h)}
        aria-label={`${label}, hue`}
        onChange={(event) => set({ ...hsv, h: Number(event.target.value) })}
        className="block h-3 w-full cursor-pointer appearance-none rounded-full bg-[linear-gradient(to_right,red,yellow,lime,aqua,blue,magenta,red)] outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow [&::-webkit-slider-thumb]:ring-1 [&::-webkit-slider-thumb]:ring-black/20"
      />
      <input
        aria-label={`${label}, hex value`}
        value={draft ?? toHex(hsv)}
        onChange={(event) => {
          setDraft(event.target.value)
          const parsed = fromText(event.target.value.trim())
          if (parsed) set(parsed)
        }}
        onBlur={() => setDraft(undefined)}
        className="h-8 w-full rounded-lg bg-muted px-2.5 font-mono text-xs uppercase outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      {presets.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {presets.map((preset) => (
            <button
              key={preset.value}
              type="button"
              aria-label={preset.name}
              title={preset.name}
              aria-pressed={toHex(hsv) === preset.value}
              onClick={() => set(fromText(preset.value)!)}
              className="size-6 rounded-md ring-offset-2 ring-offset-popover outline-none hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground/60"
              style={{ background: preset.value }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function ColorPicker(props: ColorPickerProps) {
  const id = React.useId()
  return (
    <>
      <SwankButton popoverTarget={id} aria-haspopup="dialog" aria-label={`${props.label}: ${props.value}`} className={props.className}>
        <span aria-hidden className="-ml-1 size-4 rounded ring-1 ring-black/10 ring-inset dark:ring-white/20" style={{ background: props.value }} />
        <span className="font-mono text-xs uppercase">{props.value}</span>
      </SwankButton>
      <div id={id} popover="auto" role="dialog" aria-label={props.label} className={floating()}>
        <ColorPanel {...props} className={undefined} />
      </div>
    </>
  )
}
