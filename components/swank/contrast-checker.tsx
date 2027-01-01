"use client"

import * as React from "react"
import { ArrowLeftRight, Check, X } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { fieldClass, FormField } from "@/components/swank/form-field"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type ContrastCheckerProps = {
  /** The text color, such as "#1d4ed8". */
  text: string
  /** The color behind it. */
  background: string
  /** Called with both colors when one changes. */
  onColorsChange: (colors: { text: string; background: string }) => void
  /** The words in the preview. */
  sample?: string
  className?: string
}

type Rgb = [number, number, number]

function read(hex: string): Rgb | undefined {
  const short = hex.trim().replace(/^#/, "")
  const full = short.length === 3 ? short.replace(/./g, "$&$&") : short
  if (!/^[\da-f]{6}$/i.test(full)) return
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as Rgb
}
const write = (rgb: Rgb) => `#${rgb.map((part) => Math.round(part).toString(16).padStart(2, "0")).join("")}`
const light = (rgb: Rgb) => {
  const [r, g, b] = rgb.map((part) => (part / 255 <= 0.04045 ? part / 255 / 12.92 : ((part / 255 + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
/** From 1, the same, to 21, black on white. The formula comes from the WCAG guidelines. */
function contrast(a: Rgb, b: Rgb) {
  const [low, high] = [light(a), light(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}

/** Mixes the color with black or white, as little as possible, until it can be read. */
function nearest(from: Rgb, against: Rgb, goal: number) {
  let best: { color: Rgb; amount: number } | undefined
  for (const end of [0, 255])
    for (let amount = 0.01; amount <= 1.001; amount += 0.01) {
      const color = from.map((part) => Math.round(part + (end - part) * Math.min(1, amount))) as Rgb
      if (contrast(color, against) < goal) continue
      if (!best || amount < best.amount) best = { color, amount }
      break
    }
  return best && write(best.color)
}

function ColorField({ label, value, onValueChange }: { label: string; value: string; onValueChange: (value: string) => void }) {
  const [draft, setDraft] = React.useState<string>()
  const wrong = draft !== undefined && !read(draft)
  return (
    <FormField label={label}>
      {(control) => (
        <div className={cn(fieldClass, "pl-1.5")}>
          <label
            className="relative size-6.5 shrink-0 cursor-pointer rounded-md inset-ring inset-ring-foreground/15 has-focus-visible:outline-2 has-focus-visible:outline-ring"
            style={{ background: value }}
          >
            <input
              type="color"
              aria-label={`Pick the ${label.toLowerCase()} color`}
              value={value}
              onChange={(event) => onValueChange(event.target.value)}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </label>
          <input
            {...control}
            aria-invalid={wrong || undefined}
            spellCheck={false}
            autoComplete="off"
            value={draft ?? value}
            onChange={(event) => {
              setDraft(event.target.value)
              const rgb = read(event.target.value)
              if (rgb) onValueChange(write(rgb))
            }}
            onBlur={() => setDraft(undefined)}
            className="h-9 w-full min-w-0 flex-1 bg-transparent font-mono uppercase outline-none"
          />
        </div>
      )}
    </FormField>
  )
}

export function ContrastChecker({ text, background, onColorsChange, sample = "Can you read this?", className }: ContrastCheckerProps) {
  const front = read(text) ?? [0, 0, 0]
  const back = read(background) ?? [255, 255, 255]
  const ratio = contrast(front, back)
  // Cut, not rounded: 4.499 must not show as a pass.
  const shown = (Math.floor(ratio * 100) / 100).toFixed(2)
  const checks = [
    { name: "Normal text", goal: 4.5 },
    { name: "Large text and icons", goal: 3 },
    { name: "Strict rules", goal: 7 },
  ]
  const fix = ratio < 4.5 ? nearest(front, back, 4.5) : undefined
  return (
    <section
      aria-label="Contrast checker"
      className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div className="border-b border-border/70 px-5 py-7 transition-colors duration-200" style={{ background: write(back), color: write(front) }}>
        <p className="text-2xl leading-7.5 font-semibold tracking-[-0.03em] text-balance">{sample}</p>
        <p className="mt-1.5 text-sm leading-5.5 text-pretty">Small text needs more contrast than a headline, above all on a phone in the sun.</p>
      </div>
      <div className="space-y-4 p-4">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-1.5">
          <ColorField label="Text" value={write(front)} onValueChange={(next) => onColorsChange({ text: next, background: write(back) })} />
          <IconButton label="Swap the colors" className="mb-0.5" onClick={() => onColorsChange({ text: write(back), background: write(front) })}>
            <ArrowLeftRight />
          </IconButton>
          <ColorField label="Background" value={write(back)} onValueChange={(next) => onColorsChange({ text: write(front), background: next })} />
        </div>
        <div className="flex items-center gap-5">
          <p role="status" className="shrink-0">
            <span className="block text-4xl leading-10 font-semibold tracking-[-0.045em] tabular-nums">{shown}</span>
            <span className="text-muted-foreground">to 1</span>
          </p>
          <ul className="min-w-0 flex-1 space-y-1.5">
            {checks.map((check) => {
              const pass = ratio >= check.goal
              return (
                <li key={check.name} className="flex items-center gap-2">
                  <span className={cn("flex size-4.5 shrink-0 items-center justify-center rounded-full", tones[pass ? "green" : "red"].soft)}>
                    {pass ? (
                      <Check aria-label="Passes" strokeWidth={3} className="size-3" />
                    ) : (
                      <X aria-label="Fails" strokeWidth={3} className="size-3" />
                    )}
                  </span>
                  <span className={cn("min-w-0 flex-1 truncate", !pass && "text-muted-foreground")}>{check.name}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{check.goal}</span>
                </li>
              )
            })}
          </ul>
        </div>
        {fix && (
          <div className="flex items-center gap-3 rounded-xl bg-muted/60 p-2.5 transition-[opacity,translate] duration-300 starting:translate-y-1 starting:opacity-0 motion-reduce:transition-none">
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold inset-ring inset-ring-foreground/10"
              style={{ background: write(back), color: fix }}
            >
              Aa
            </span>
            <p className="min-w-0 flex-1">
              <span className="block font-medium">Nearest that passes</span>
              <span className="font-mono text-xs text-muted-foreground uppercase">{fix}</span>
            </p>
            <SwankButton size="sm" onClick={() => onColorsChange({ text: fix, background: write(back) })}>
              Use it
            </SwankButton>
          </div>
        )}
      </div>
    </section>
  )
}
