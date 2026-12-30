"use client"

import * as React from "react"
import { Trash2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Slider } from "@/components/swank/slider"
import { cn } from "@/lib/utils"

export type PainKind = "Aching" | "Sharp" | "Burning" | "Numb"
export type PainMark = {
  /** The part of the body, such as "front-left-knee". */
  part: string
  /** 1 to 10. */
  level: number
  kind: PainKind
}

export type BodyMapProps = {
  /** One mark for each part that hurts. */
  value: PainMark[]
  onValueChange: (value: PainMark[]) => void
  /** Shows the marks without letting anyone change them. */
  readOnly?: boolean
  className?: string
}

type Shape = { id: string; front: string; back: string; path: string; middle?: boolean }
/** One half of the body, with the middle at 0. The other half is its mirror image. */
const shapes: Shape[] = [
  {
    id: "head",
    front: "face",
    back: "back of the head",
    middle: true,
    path: "M0 6 C15 6 22 18 21 35 C20 51 11 64 0 64 C-11 64 -20 51 -21 35 C-22 18 -15 6 0 6 Z",
  },
  {
    id: "neck",
    front: "throat",
    back: "neck",
    middle: true,
    path: "M-10 64 C-9.500 72 -11 77 -15 81 H15 C11 77 9.500 72 10 64 C4 68.500 -4 68.500 -10 64 Z",
  },
  {
    id: "shoulder",
    front: "shoulder",
    back: "shoulder",
    path: "M18 83 C31 86 45 88 51 99 C54 105 55 112 55 119 C50 122 45 121 40 117 C38 104 30 93 18 83 Z",
  },
  {
    id: "chest",
    front: "chest",
    back: "upper back",
    path: "M1.200 84 H15 C28 93 36 104 37 119 C37.500 129 36 137 34 143 C23 147 11 147 1.200 143 Z",
  },
  {
    id: "belly",
    front: "belly",
    back: "lower back",
    path: "M1.200 146 C12 150 23 150 33.500 146 C31 158 31 168 33.500 181 C23 188 11 190 1.200 190 Z",
  },
  { id: "hip", front: "hip", back: "buttock", path: "M1.200 193 C12 193 24 191 34 184 C38.500 194 41 204 41 215 C28 212 13 215 1.200 224 Z" },
  {
    id: "arm",
    front: "upper arm",
    back: "upper arm",
    path: "M40 121 C45 125 50 125 55.500 122 C58 138 60 150 61 163 C56 167 50 167 46 164 C42 149 39.500 135 40 121 Z",
  },
  {
    id: "forearm",
    front: "forearm",
    back: "forearm",
    path: "M46.500 167 C51 170 56 170 61.500 166 C66 181 69 197 70 213 C67 215 63 215 60 214 C54 199 49 183 46.500 167 Z",
  },
  {
    id: "hand",
    front: "hand",
    back: "hand",
    path: "M60 217 C64 218 67 218 70.500 216 C76 223 79.500 233 78 243 C76.500 251.500 69 252 66 244 C62 236 59 227 60 217 Z",
  },
  {
    id: "thigh",
    front: "thigh",
    back: "back of the thigh",
    path: "M2 228 C14 218 28 215 41 218 C43 241 40 269 35 293 C28 297 19 297 13 294 C8 271 3 252 2 228 Z",
  },
  {
    id: "knee",
    front: "knee",
    back: "back of the knee",
    path: "M13 297 C19 300 28 300 34.800 296 C35.500 304 35 311 34 318 C28 321 20 321 14 319 C12.500 311 12.500 304 13 297 Z",
  },
  {
    id: "shin",
    front: "shin",
    back: "calf",
    path: "M14 322 C20 324 28 324 34 321 C39 339 34 367 29 389 C25 391 20 391 17 389 C13 367 10 345 14 322 Z",
  },
  {
    id: "foot",
    front: "foot",
    back: "heel",
    path: "M17 392 C21 394 25 394 29 392 C31 401 38 409 37.500 415 C35 420.500 21 420.500 16 416 C14 408 16 400 17 392 Z",
  },
]
const views = ["front", "back"] as const
/** From the front, the left side of the body is on the right of the picture. */
const sidesOf = (view: (typeof views)[number]) => (view === "front" ? { left: 1, right: -1 } : { left: -1, right: 1 })

/** The name of a part, such as "Left knee". */
export function partName(part: string) {
  const [view, side, id] = part.split("-")
  const shape = shapes.find((one) => one.id === (id ?? side))
  if (!shape) return part
  const name = shape[view as "front" | "back"]
  const full = shape.middle ? name : `${side} ${name}`
  return full[0].toUpperCase() + full.slice(1)
}
const kinds: PainKind[] = ["Aching", "Sharp", "Burning", "Numb"]
const heat = (level: number) => `color-mix(in oklab, var(--color-red-600) ${Math.round(((level - 1) / 9) * 100)}%, var(--color-amber-300))`
const word = (level: number) => (level <= 3 ? "mild" : level <= 6 ? "moderate" : level <= 8 ? "strong" : "very strong")

export function BodyMap({ value, onValueChange, readOnly, className }: BodyMapProps) {
  const [picked, setPicked] = React.useState<string | undefined>(value[0]?.part)
  const mark = value.find((one) => one.part === picked)
  const press = (part: string) => {
    setPicked(part)
    if (!readOnly && !value.some((one) => one.part === part)) onValueChange([...value, { part, level: 4, kind: "Aching" }])
  }
  const edit = (change: Partial<PainMark>) => onValueChange(value.map((one) => (one.part === picked ? { ...one, ...change } : one)))
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <div className="grid gap-4 @lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted/50 p-3">
          {views.map((view) => (
            <figure key={view} className="min-w-0">
              <svg viewBox="-84 0 168 426" className="mx-auto block max-h-88 w-full" role="group" aria-label={`Body from the ${view}`}>
                {shapes.flatMap((shape) =>
                  (shape.middle ? [["", 1] as const] : (Object.entries(sidesOf(view)) as [string, number][])).map(([side, flip]) => {
                    const part = [view, side, shape.id].filter(Boolean).join("-")
                    const found = value.find((one) => one.part === part)
                    return (
                      <path
                        key={part}
                        d={shape.path}
                        transform={flip < 0 ? "scale(-1 1)" : undefined}
                        role="button"
                        tabIndex={0}
                        aria-pressed={Boolean(found)}
                        aria-label={`${partName(part)}${found ? `, ${found.kind.toLowerCase()}, ${found.level} of 10` : ""}`}
                        onClick={() => press(part)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault()
                            press(part)
                          } else if (event.key === "Delete" && found && !readOnly) onValueChange(value.filter((one) => one !== found))
                        }}
                        style={found && { fill: heat(found.level) }}
                        strokeWidth={picked === part ? 2.5 : 1}
                        className={cn(
                          "cursor-pointer outline-none transition-[fill,stroke] duration-200 focus-visible:stroke-ring focus-visible:stroke-3",
                          found ? "" : "fill-background hover:fill-foreground/12 dark:fill-foreground/14 dark:hover:fill-foreground/28",
                          picked === part ? "stroke-foreground" : "stroke-foreground/20"
                        )}
                      />
                    )
                  })
                )}
              </svg>
              <figcaption className="mt-1 text-center text-xs text-muted-foreground capitalize">{view}</figcaption>
            </figure>
          ))}
        </div>
        <div className="flex min-w-0 flex-col">
          {mark ? (
            <div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold">{partName(mark.part)}</h4>
                {!readOnly && (
                  <SwankButton size="sm" variant="ghost" onClick={() => onValueChange(value.filter((one) => one !== mark))}>
                    <Trash2 /> Remove
                  </SwankButton>
                )}
              </div>
              <Slider
                label="Strength"
                className="mt-2"
                min={1}
                max={10}
                value={mark.level}
                disabled={readOnly}
                format={(level) => `${level}/10`}
                onValueChange={(level) => edit({ level })}
              />
              <p className="text-xs text-muted-foreground">This is {word(mark.level)} pain.</p>
              <div role="radiogroup" aria-label="What it feels like" className="mt-3 grid grid-cols-2 gap-1.5">
                {kinds.map((kind) => (
                  <label
                    key={kind}
                    className="flex h-9 cursor-pointer items-center justify-center rounded-lg text-xs font-medium text-muted-foreground ring-1 ring-border/70 transition-colors hover:bg-muted/60 has-checked:bg-foreground/8 has-checked:text-foreground has-checked:ring-foreground/25 has-focus-visible:ring-2 has-focus-visible:ring-ring"
                  >
                    <input type="radio" className="sr-only" checked={mark.kind === kind} disabled={readOnly} onChange={() => edit({ kind })} />
                    {kind}
                  </label>
                ))}
              </div>
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-border p-4 text-center text-pretty text-muted-foreground">
              Press the part of the body that hurts.
            </p>
          )}
          {value.length > 0 && (
            <ul aria-label="All marks" className="mt-4 space-y-0.5 border-t border-border/70 pt-3">
              {value
                .toSorted((a, b) => b.level - a.level)
                .map((one) => (
                  <li key={one.part}>
                    <button
                      type="button"
                      onClick={() => setPicked(one.part)}
                      className={cn(
                        "flex h-9 w-full items-center gap-2 rounded-lg px-2 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring",
                        one.part === picked && "bg-muted/70"
                      )}
                    >
                      <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: heat(one.level) }} />
                      <span className="truncate font-medium">{partName(one.part)}</span>
                      <span className="ml-auto shrink-0 text-xs text-muted-foreground tabular-nums">
                        {one.kind}, {one.level}
                      </span>
                    </button>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
