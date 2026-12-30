"use client"

import * as React from "react"
import { Trash2 } from "lucide-react"

import { IconButton } from "@/components/swank/icon-button"
import { TextField } from "@/components/swank/text-field"
import { cn } from "@/lib/utils"

export type DamageKind = "Scratch" | "Dent" | "Crack" | "Missing"
export type DamageMark = {
  id: string
  /** Place on the drawing, in percent. */
  x: number
  y: number
  /** The part of the car, such as "Left front door". */
  part: string
  kind: DamageKind
  note?: string
  /** It was there at an earlier check. */
  before?: boolean
}

export type DamageCheckProps = {
  value: DamageMark[]
  onValueChange: (value: DamageMark[]) => void
  /** Shows the marks without letting anyone change them. */
  readOnly?: boolean
  className?: string
}

const body = "fill-background dark:fill-foreground/12"
const glass = "fill-foreground/15 dark:fill-foreground/28"
/** The car from above, with the front on top and the middle at 0. Side parts are mirrored. */
const parts: { name: string; path: string; pair?: boolean; look: string }[] = [
  { name: "wheel arch", pair: true, look: body, path: "M-60 41 L-64 126 L-84 132 L-83 84 C-82 66 -80 52 -76 43 C-71 41.500 -66 41 -60 41 Z" },
  { name: "front door", pair: true, look: body, path: "M-84 136 L-64 130 L-54 170 V226 H-85 Z" },
  { name: "back door", pair: true, look: body, path: "M-85 230 H-54 V290 L-62 318 L-84 316 Z" },
  { name: "back panel", pair: true, look: body, path: "M-83.500 320 L-62 322 L-60 373 C-67 371 -72 369 -76 366 C-81 354 -83 340 -83.500 320 Z" },
  { name: "mirror", pair: true, look: body, path: "M-85.500 140 L-98 136 C-102 137 -102 148 -97 150 L-85.500 152 Z" },
  { name: "Front bumper", look: body, path: "M-60 14 C-40 2 40 2 60 14 C68 19 73 28 76 39 C50 28 -50 28 -76 39 C-73 28 -68 19 -60 14 Z" },
  { name: "Hood", look: body, path: "M-56 40 C-30 33 30 33 56 40 L60 124 C35 110 -35 110 -60 124 Z" },
  { name: "Windshield", look: glass, path: "M-60 130 C-35 115 35 115 60 130 L50 166 C30 158 -30 158 -50 166 Z" },
  { name: "Roof", look: body, path: "M-50 172 C-30 164 30 164 50 172 V286 C30 292 -30 292 -50 286 Z" },
  { name: "Back window", look: glass, path: "M-50 292 C-30 298 30 298 50 292 L58 326 C34 336 -34 336 -58 326 Z" },
  { name: "Trunk", look: body, path: "M-60 332 C-34 342 34 342 60 332 L56 372 C30 380 -30 380 -56 372 Z" },
  {
    name: "Back bumper",
    look: body,
    path: "M-75 370 C-66 374 -60 376 -56 377 C-30 385 30 385 56 377 C60 376 66 374 75 370 C71 381 66 388 58 391 C40 398 -40 398 -58 391 C-66 388 -71 381 -75 370 Z",
  },
]
const kinds: { kind: DamageKind; dot: string }[] = [
  { kind: "Scratch", dot: "bg-amber-500 text-amber-950" },
  { kind: "Dent", dot: "bg-red-600 text-white" },
  { kind: "Crack", dot: "bg-violet-600 text-white" },
  { kind: "Missing", dot: "bg-foreground text-background" },
]
const [wide, tall] = [224, 408]

export function DamageCheck({ value, onValueChange, readOnly, className }: DamageCheckProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const [picked, setPicked] = React.useState<string>()
  const mark = value.find((one) => one.id === picked)
  const fresh = value.filter((one) => !one.before)
  const number = (one: DamageMark) => fresh.indexOf(one) + 1
  const add = (part: string, x: number, y: number) => {
    if (readOnly) return
    const id = Math.random().toString(36).slice(2, 9)
    onValueChange([...value, { id, part, x, y, kind: mark?.kind ?? "Scratch" }])
    setPicked(id)
  }
  const edit = (change: Partial<DamageMark>) => onValueChange(value.map((one) => (one.id === picked ? { ...one, ...change } : one)))
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <div className="grid gap-5 @md:grid-cols-[minmax(0,12.5rem)_minmax(0,1fr)]">
        <div ref={box} className="relative mx-auto w-full max-w-50 self-start">
          <svg viewBox={`${-wide / 2} -2 ${wide} ${tall}`} role="group" aria-label="Car seen from above" className="block w-full overflow-visible">
            {[56, 298].map((y) =>
              [-90, 82].map((x) => <rect key={`${x}${y}`} x={x} y={y} width={8} height={46} rx={3} className="fill-foreground/70" />)
            )}
            <path
              d="M-60 14 C-40 2 40 2 60 14 C76 24 82 50 83 84 L85 200 L83 320 C82 360 74 384 58 391 C40 398 -40 398 -58 391 C-74 384 -82 360 -83 320 L-85 200 L-83 84 C-82 50 -76 24 -60 14 Z"
              className="fill-foreground/18 drop-shadow-[0_6px_10px_rgb(0_0_0/0.14)]"
            />
            {parts.flatMap((part) =>
              (part.pair ? [-1, 1] : [1]).map((side) => {
                const name = part.pair ? `${side < 0 ? "Left" : "Right"} ${part.name}` : part.name
                return (
                  <path
                    key={name}
                    d={part.path}
                    transform={part.pair && side > 0 ? "scale(-1 1)" : undefined}
                    role="button"
                    tabIndex={readOnly ? -1 : 0}
                    aria-label={`Mark ${name.toLowerCase()}`}
                    strokeWidth={1}
                    onClick={(event) => {
                      const area = box.current!.getBoundingClientRect()
                      add(name, ((event.clientX - area.left) / area.width) * 100, ((event.clientY - area.top) / area.height) * 100)
                    }}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" && event.key !== " ") return
                      event.preventDefault()
                      const [area, shape] = [box.current!.getBoundingClientRect(), event.currentTarget.getBoundingClientRect()]
                      add(
                        name,
                        ((shape.left + shape.width / 2 - area.left) / area.width) * 100,
                        ((shape.top + shape.height / 2 - area.top) / area.height) * 100
                      )
                    }}
                    className={cn(
                      "stroke-foreground/30 outline-none transition-[fill] focus-visible:stroke-ring focus-visible:stroke-3",
                      part.look,
                      !readOnly && "cursor-crosshair hover:fill-brand-500/20"
                    )}
                  />
                )
              })
            )}
            <g className="pointer-events-none">
              {[1, -1].map((side) => (
                <g key={side} transform={`scale(${side} 1)`}>
                  <path
                    d="M-66 24 C-58 18 -48 15 -40 14 C-44 21 -56 27 -70 31 Z"
                    className="fill-amber-200 stroke-foreground/30 dark:fill-amber-100/70"
                  />
                  <path d="M-71 377 C-64 380 -56 382 -44 384 C-46 389 -56 389 -62 387 C-66 385 -69 382 -71 377 Z" className="fill-red-500/70" />
                  <path
                    d="M-62.500 142 L-57 170 V222 H-66 L-69 144 Z M-57 234 V288 L-63 308 L-66 234 Z"
                    className="fill-foreground/14 dark:fill-foreground/25"
                  />
                  <path d="M-34 50 C-30 72 -32 96 -38 110" fill="none" strokeWidth={1.2} className="stroke-foreground/15" />
                </g>
              ))}
            </g>
          </svg>
          {value.map((one) => (
            <button
              key={one.id}
              type="button"
              aria-pressed={picked === one.id}
              aria-label={`${one.kind}, ${one.part.toLowerCase()}${one.before ? ", from before" : ""}`}
              onClick={() => setPicked(one.id)}
              style={{ left: `${one.x}%`, top: `${one.y}%` }}
              className={cn(
                "absolute flex -translate-1/2 items-center justify-center rounded-full font-semibold tabular-nums shadow-md ring-2 ring-background outline-none transition-[scale] duration-200 after:absolute after:-inset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring starting:scale-0",
                one.before
                  ? "size-3.5 bg-neutral-400 dark:bg-neutral-500"
                  : cn("size-5.5 text-[11px]", kinds.find(({ kind }) => kind === one.kind)!.dot),
                picked === one.id && "scale-120"
              )}
            >
              {!one.before && number(one)}
            </button>
          ))}
        </div>
        <div className="min-w-0">
          <p role="status" className="font-semibold">
            {fresh.length ? `${fresh.length} new ${fresh.length === 1 ? "mark" : "marks"}` : "No new damage"}
          </p>
          <p className="text-xs text-muted-foreground">{readOnly ? "Press a mark to read about it." : "Press the car where you see something."}</p>
          {mark && !mark.before && !readOnly && (
            <div className="mt-3 rounded-xl bg-muted/60 p-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="truncate font-medium">{mark.part}</h4>
                <IconButton small label="Remove this mark" onClick={() => onValueChange(value.filter((one) => one !== mark))}>
                  <Trash2 />
                </IconButton>
              </div>
              <div role="group" aria-label="Kind of damage" className="mt-1.5 grid grid-cols-2 gap-1.5">
                {kinds.map(({ kind, dot }) => (
                  <button
                    key={kind}
                    type="button"
                    aria-pressed={mark.kind === kind}
                    onClick={() => edit({ kind })}
                    className="flex h-9 items-center gap-2 rounded-lg bg-background px-2.5 text-xs font-medium ring-1 ring-border outline-none hover:ring-foreground/25 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground/60 dark:bg-foreground/6"
                  >
                    <span aria-hidden className={cn("size-2 rounded-full", dot)} /> {kind}
                  </button>
                ))}
              </div>
              <TextField
                label="Note"
                optional
                className="mt-2.5"
                value={mark.note ?? ""}
                onValueChange={(note) => edit({ note })}
                placeholder="About 5 cm long"
              />
            </div>
          )}
          <ul className="mt-3 space-y-0.5">
            {[...fresh, ...value.filter((one) => one.before)].map((one) => (
              <li key={one.id}>
                <button
                  type="button"
                  onClick={() => setPicked(one.id)}
                  className={cn(
                    "flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring",
                    one.id === picked && "bg-muted/60"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold",
                      one.before ? "bg-neutral-400 dark:bg-neutral-500" : kinds.find(({ kind }) => kind === one.kind)!.dot
                    )}
                  >
                    {!one.before && number(one)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{one.part}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {one.kind}
                      {one.note && `, ${one.note.toLowerCase()}`}
                    </span>
                  </span>
                  {one.before && <span className="shrink-0 text-xs text-muted-foreground">Before</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
