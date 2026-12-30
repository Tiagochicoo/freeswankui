"use client"

import * as React from "react"
import { Check, Copy, Pipette } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { fieldClass } from "@/components/swank/form-field"
import { aim, floating } from "@/components/swank/popover"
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

const never = () => () => {}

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
  const [copied, setCopied] = React.useState(false)
  const [sent, setSent] = React.useState(value)
  // Follow a color set from outside. Our own changes keep the hue, which gray and black would lose.
  if (value.toLowerCase() !== sent.toLowerCase()) {
    setSent(value)
    const given = fromText(value)
    if (given) setHsv(given)
  }
  const dropper = React.useSyncExternalStore(never, () => "EyeDropper" in window, () => false)
  const set = (next: Hsv) => {
    setHsv(next)
    setSent(toHex(next))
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
        className="group relative h-36 w-full cursor-crosshair touch-none rounded-md inset-ring inset-ring-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:inset-ring-white/12"
        style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsv.h} 100% 50%))` }}
      >
        <span
          className="absolute size-4.5 -translate-1/2 rounded-full border-[2.5px] border-white shadow-[0_0_0_0.5px_rgb(0_0_0/0.35),0_2px_5px_rgb(0_0_0/0.35)] transition-[scale] duration-150 group-active:scale-125 motion-reduce:transition-none"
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
        className="block h-3.5 w-full cursor-pointer appearance-none rounded-full bg-[linear-gradient(to_right,red,yellow,lime,aqua,blue,magenta,red)] inset-ring inset-ring-black/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-4.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[2.5px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-(--hue) [&::-webkit-slider-thumb]:shadow-[0_0_0_0.5px_rgb(0_0_0/0.35),0_2px_5px_rgb(0_0_0/0.35)]"
        style={{ "--hue": `hsl(${hsv.h} 100% 50%)` } as React.CSSProperties}
      />
      <div className={cn(fieldClass, "gap-1 pr-1 pl-2.5")}>
        <span aria-hidden className="size-4 shrink-0 rounded-[min(5px,var(--radius,5px))] inset-ring inset-ring-black/12 dark:inset-ring-white/20" style={{ background: toHex(hsv) }} />
        <input
        aria-label={`${label}, hex value`}
        spellCheck={false}
        value={draft ?? toHex(hsv)}
        onChange={(event) => {
          setDraft(event.target.value)
          const parsed = fromText(event.target.value.trim())
          if (parsed) set(parsed)
        }}
        onBlur={() => setDraft(undefined)}
        className="h-9 w-full min-w-0 flex-1 bg-transparent px-1.5 font-mono text-xs uppercase outline-none"
        />
        {dropper && (
          <SwankButton
            variant="ghost"
            size="icon-sm"
            aria-label="Pick a color from the screen"
            onClick={async () => {
              const Dropper = (window as unknown as { EyeDropper: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper
              // Escape rejects, and then nothing changes.
              const found = await new Dropper().open().catch(() => undefined)
              const parsed = found && fromText(found.sRGBHex)
              if (parsed) set(parsed)
            }}
          >
            <Pipette />
          </SwankButton>
        )}
        <SwankButton
          variant="ghost"
          size="icon-sm"
          aria-label={copied ? "Copied" : "Copy the hex value"}
          onClick={async () => {
            await navigator.clipboard.writeText(toHex(hsv).toUpperCase())
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          }}
        >
          {copied ? <Check /> : <Copy />}
        </SwankButton>
      </div>
      {presets.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {presets.map((preset) => (
            <button
              key={preset.value}
              type="button"
              aria-label={preset.name}
              title={preset.name}
              aria-pressed={toHex(hsv) === preset.value.toLowerCase()}
              onClick={() => set(fromText(preset.value)!)}
              className="relative flex size-7 after:absolute after:-inset-0.5 pointer-coarse:after:-inset-1.5 cursor-pointer items-center justify-center rounded-lg text-white inset-ring inset-ring-black/12 inset-shadow-[0_1px_0_rgb(255_255_255/0.25)] transition-[scale] duration-200 hover:scale-108 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95 motion-reduce:transition-none"
              style={{ background: preset.value }}
            >
              {toHex(hsv) === preset.value.toLowerCase() && <Check aria-hidden strokeWidth={3} className="size-3.5 drop-shadow-[0_1px_1px_rgb(0_0_0/0.4)]" />}
            </button>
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
        <span aria-hidden className="-ml-1 size-4 rounded-[min(4px,var(--radius,4px))] ring-1 ring-black/10 ring-inset dark:ring-white/20" style={{ background: props.value }} />
        <span className="font-mono text-xs uppercase">{props.value}</span>
      </SwankButton>
      <div id={id} popover="auto" role="dialog" aria-label={props.label} onToggle={(event) => event.newState === "open" && aim(event.currentTarget)} className={floating()}>
        <ColorPanel {...props} className={undefined} />
      </div>
    </>
  )
}
