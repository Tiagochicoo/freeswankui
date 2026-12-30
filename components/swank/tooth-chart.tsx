"use client"

import * as React from "react"
import { X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type ToothSurface = "biting" | "cheek" | "tongue" | "front" | "back"
export type ToothFinding = "decay" | "filling" | "crown" | "root canal" | "implant" | "missing"
export type ToothMark = {
  finding: ToothFinding
  /** Work that still has to happen is drawn with stripes. */
  planned?: boolean
  /** The parts it covers. Leave out for the whole tooth. */
  surfaces?: ToothSurface[]
}
/** Marks by tooth number, in the FDI notation: 11 to 18, 21 to 28, 31 to 38 and 41 to 48. */
export type ToothRecord = Record<string, ToothMark[]>

export type ToothChartProps = {
  /** Marks by FDI tooth number, such as { "16": [{ finding: "decay", surfaces: ["biting"] }] }. */
  value: ToothRecord
  onValueChange: (value: ToothRecord) => void
  /** How teeth are numbered on screen. The value always uses FDI numbers. */
  numbering?: "fdi" | "universal"
  /** Hides the tools and only shows the chart. */
  readOnly?: boolean
  className?: string
}

const findings: { id: ToothFinding; label: string; whole?: boolean; color: string; dot: string }[] = [
  { id: "decay", label: "Decay", color: "text-red-500", dot: "bg-red-500" },
  { id: "filling", label: "Filling", color: "text-brand-500", dot: "bg-brand-500" },
  { id: "crown", label: "Crown", whole: true, color: "text-amber-500", dot: "bg-amber-500" },
  { id: "root canal", label: "Root canal", whole: true, color: "text-violet-500", dot: "bg-violet-500" },
  { id: "implant", label: "Implant", whole: true, color: "text-teal-500", dot: "bg-teal-500" },
  { id: "missing", label: "Missing", whole: true, color: "text-foreground/60", dot: "bg-foreground/50" },
]
const findingOf = (id: ToothFinding) => findings.find((one) => one.id === id)!

const names = ["central incisor", "lateral incisor", "canine", "first premolar", "second premolar", "first molar", "second molar", "third molar"]
const corners = ["", "Upper right", "Upper left", "Lower left", "Lower right"]
const surfaceNames: Record<ToothSurface, string> = {
  biting: "Biting",
  cheek: "Cheek side",
  tongue: "Tongue side",
  front: "Facing front",
  back: "Facing back",
}
const quadrants = [
  { id: 1, teeth: [8, 7, 6, 5, 4, 3, 2, 1] },
  { id: 2, teeth: [1, 2, 3, 4, 5, 6, 7, 8] },
  { id: 4, teeth: [8, 7, 6, 5, 4, 3, 2, 1] },
  { id: 3, teeth: [1, 2, 3, 4, 5, 6, 7, 8] },
]
const order = quadrants.flatMap(({ id, teeth }) => teeth.map((tooth) => `${id}${tooth}`))

const universal = (tooth: string) => {
  const [corner, at] = [Number(tooth[0]), Number(tooth[1])]
  return String([0, 9 - at, 8 + at, 25 - at, 24 + at][corner])
}

/** Side view with the roots up, 40 wide and 58 tall. */
const shapes = {
  incisor: {
    root: "M13 33 C12 20 15 6 20 3 C25 6 28 20 27 33 Z",
    crown: "M12.5 32 C10 40 8.5 49 9 55 C15 57.5 25 57.5 31 55 C31.5 49 30 40 27.5 32 C23 29.5 17 29.5 12.5 32 Z",
    canal: "M20 9 L20 42",
  },
  canine: {
    root: "M12 33 C11 17 15 2 20 0 C25 2 29 17 28 33 Z",
    crown: "M11.5 32 C8.5 40 8 47 10 51 C14 54 17 58 20 58 C23 58 26 54 30 51 C32 47 31.5 40 28.5 32 C23 29 17 29 11.5 32 Z",
    canal: "M20 6 L20 43",
  },
  premolar: {
    root: "M10 33 C9 19 13 7 17 5 C19 8 19 14 20 20 C21 14 21 8 23 5 C27 7 31 19 30 33 Z",
    crown: "M9 32 C6 40 6 48 8 53 C12 57 16 55 20 53 C24 55 28 57 32 53 C34 48 34 40 31 32 C24 29 16 29 9 32 Z",
    canal: "M16 11 L17 30 L20 42 L23 30 L24 11",
  },
  molar: {
    root: "M6 33 C4 20 6 7 10 4 C14 7 14 17 16 25 C17 16 18 7 20 5 C22 7 23 16 24 25 C26 17 26 7 30 4 C34 7 36 20 34 33 Z",
    crown: "M5 32 C2 40 2 48 5 53 C9 57 13 53 17 55 C19 56 21 56 23 55 C27 53 31 57 35 53 C38 48 38 40 35 32 C26 29 14 29 5 32 Z",
    canal: "M10 10 L13 30 L20 42 L27 30 L30 10 M20 11 L20 42",
  },
}
const shapeOf = (at: number) => shapes[at <= 2 ? "incisor" : at === 3 ? "canine" : at <= 5 ? "premolar" : "molar"]

/** The five parts seen from above, in a 36 by 36 box. */
const parts = {
  top: "M3 7 Q3 3 7 3 H29 Q33 3 33 7 L25 12 H11 Z",
  bottom: "M3 29 Q3 33 7 33 H29 Q33 33 33 29 L25 24 H11 Z",
  left: "M2.6 8 L10 13 V23 L2.6 28 Z",
  right: "M33.4 8 L26 13 V23 L33.4 28 Z",
  middle: "M12.5 13.5 H23.5 V22.5 H12.5 Z",
}
function sidesOf(tooth: string): Record<keyof typeof parts, ToothSurface> {
  const corner = Number(tooth[0])
  const upper = corner < 3
  const facesRight = corner === 1 || corner === 4
  return {
    top: upper ? "cheek" : "tongue",
    bottom: upper ? "tongue" : "cheek",
    left: facesRight ? "back" : "front",
    right: facesRight ? "front" : "back",
    middle: "biting",
  }
}

const describe = (marks: ToothMark[] = []) =>
  marks
    .map(
      (mark) =>
        `${mark.planned ? "planned " : ""}${mark.finding}${mark.surfaces ? ` on ${mark.surfaces.map((one) => surfaceNames[one].toLowerCase()).join(", ")}` : ""}`
    )
    .join("; ") || "no findings"

function Tooth({ tooth, marks = [], stripes }: { tooth: string; marks?: ToothMark[]; stripes: string }) {
  const at = Number(tooth[1])
  const upper = Number(tooth[0]) < 3
  const shape = shapeOf(at)
  const sides = sidesOf(tooth)
  const find = (finding: ToothFinding) => marks.find((mark) => mark.finding === finding)
  const missing = find("missing")
  const crown = find("crown")
  const implant = find("implant")
  const canal = find("root canal")
  const paint = (mark?: ToothMark) => (mark ? (mark.planned ? `url(#${stripes}-${mark.finding.replace(" ", "")})` : "currentColor") : undefined)
  const side = (
    <svg viewBox="0 0 40 60" aria-hidden className={cn("w-full overflow-visible", !upper && "-scale-y-100")}>
      {implant ? (
        <g
          className="text-teal-500"
          fill={implant.planned ? "none" : "currentColor"}
          stroke="currentColor"
          strokeWidth={1.4}
          strokeDasharray={implant.planned ? "2 2" : undefined}
        >
          <path d="M16 31 L17.5 4 H22.5 L24 31 Z" />
          <path d="M14 8 H26 M13.5 13.5 H26.5 M13 19 H27 M12.5 24.5 H27.5" strokeLinecap="round" />
        </g>
      ) : (
        <path d={shape.root} className="fill-foreground/6 stroke-foreground/25" strokeWidth={1} />
      )}
      {canal && (
        <path
          d={shape.canal}
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={canal.planned ? "3 3.5" : undefined}
          className="text-violet-500"
        />
      )}
      <path d={shape.crown} className="fill-background stroke-foreground/30 dark:fill-foreground/14" strokeWidth={1} />
      {crown && (
        <path
          d={shape.crown}
          fill={paint(crown)}
          stroke="currentColor"
          strokeWidth={1.4}
          fillOpacity={crown.planned ? 1 : 0.45}
          className="text-amber-500"
        />
      )}
      {!crown && (
        <path
          d={at > 3 ? "M10 37 C9 41 9 44 10 47" : "M14 37 C13 41 12.5 44 12.5 48"}
          fill="none"
          strokeWidth={1.6}
          strokeLinecap="round"
          className="stroke-white dark:stroke-white/35"
        />
      )}
    </svg>
  )
  const top = (
    <svg viewBox="0 0 36 36" aria-hidden className="w-full">
      {(Object.keys(parts) as (keyof typeof parts)[]).map((part) => {
        const mark = marks.findLast((one) => one.surfaces?.includes(sides[part])) ?? crown
        return (
          <g key={part} data-surface={sides[part]} className={mark ? findingOf(mark.finding).color : undefined}>
            <path
              d={parts[part]}
              strokeWidth={1}
              strokeLinejoin="round"
              className="fill-background stroke-foreground/25 transition-colors group-hover:hover:fill-foreground/10 dark:fill-foreground/8"
            />
            {mark && (
              <path
                d={parts[part]}
                fill={paint(mark)}
                fillOpacity={mark === crown ? 0.5 : 1}
                stroke="currentColor"
                strokeWidth={1}
                strokeLinejoin="round"
                className="pointer-events-none"
              />
            )}
          </g>
        )
      })}
    </svg>
  )
  return (
    <span className={cn("relative flex flex-col items-center gap-1", upper ? "" : "flex-col-reverse", missing && "*:opacity-20")}>
      {side}
      <span className="w-[82%]">{top}</span>
      {missing && (
        <svg viewBox="0 0 40 90" aria-hidden preserveAspectRatio="none" className="absolute inset-0 size-full opacity-100!">
          <path
            d="M6 10 L34 80 M34 10 L6 80"
            strokeWidth={2}
            strokeLinecap="round"
            strokeDasharray={missing.planned ? "4 5" : undefined}
            vectorEffect="non-scaling-stroke"
            className="stroke-foreground/60"
          />
        </svg>
      )}
    </span>
  )
}

export function ToothChart({ value, onValueChange, numbering = "fdi", readOnly, className }: ToothChartProps) {
  const stripes = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const [picked, setPicked] = React.useState<string>("16")
  const [tool, setTool] = React.useState<ToothFinding>("decay")
  const [planned, setPlanned] = React.useState(false)
  const number = (tooth: string) => (numbering === "fdi" ? tooth : universal(tooth))
  const marks = value[picked] ?? []
  const chosen = findingOf(tool)

  const save = (tooth: string, next: ToothMark[]) => {
    const { [tooth]: _, ...rest } = value
    onValueChange(next.length ? { ...rest, [tooth]: next } : rest)
  }
  const apply = (tooth: string, surface: ToothSurface) => {
    const old = value[tooth] ?? []
    const same = old.find((mark) => mark.finding === tool && Boolean(mark.planned) === planned)
    if (chosen.whole)
      return save(tooth, same ? old.filter((mark) => mark !== same) : [...old.filter((mark) => mark.finding !== tool), { finding: tool, planned }])
    const on = same?.surfaces?.includes(surface)
    // One part of a tooth holds one finding, so a new one takes the place of the old one.
    const cleared = old
      .map((mark) => (mark.surfaces ? { ...mark, surfaces: mark.surfaces.filter((one) => one !== surface) } : mark))
      .filter((mark) => !mark.surfaces || mark.surfaces.length > 0)
    if (on) return save(tooth, cleared)
    const kept = cleared.find((mark) => mark.finding === tool && Boolean(mark.planned) === planned)
    save(
      tooth,
      kept
        ? cleared.map((mark) => (mark === kept ? { ...mark, surfaces: [...mark.surfaces!, surface] } : mark))
        : [...cleared, { finding: tool, planned, surfaces: [surface] }]
    )
  }
  const move = (event: React.KeyboardEvent, tooth: string) => {
    const at = order.indexOf(tooth)
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, ArrowDown: at + 16, ArrowUp: at - 16, Home: at - (at % 16), End: at - (at % 16) + 15 }[
      event.key
    ]
    if (to === undefined || !order[to]) return
    event.preventDefault()
    setPicked(order[to])
    root.current?.querySelector<HTMLElement>(`[data-tooth="${order[to]}"]`)?.focus()
  }

  return (
    <div ref={root} className={cn("@container w-full text-[13px]", className)}>
      <svg aria-hidden className="absolute size-0">
        <defs>
          {findings.map((one) => (
            <pattern
              key={one.id}
              id={`${stripes}-${one.id.replace(" ", "")}`}
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="1.8" height="4" className={one.dot.replace("bg-", "fill-")} />
            </pattern>
          ))}
        </defs>
      </svg>
      {!readOnly && (
        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          <div role="group" aria-label="Finding to mark" className="flex flex-wrap gap-1.5">
            {findings.map((one) => (
              <button
                key={one.id}
                type="button"
                aria-pressed={tool === one.id}
                onClick={() => setTool(one.id)}
                className={cn(
                  "flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium ring-1 ring-border/70 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring",
                  tool === one.id ? "bg-foreground/8 text-foreground ring-foreground/25" : "text-muted-foreground"
                )}
              >
                <span aria-hidden className={cn("size-2 rounded-full", one.dot)} />
                {one.label}
              </button>
            ))}
          </div>
          <SegmentedControl
            label="Is this work done?"
            options={["Done", "Planned"]}
            value={planned ? "Planned" : "Done"}
            onValueChange={(next) => setPlanned(next === "Planned")}
          />
        </div>
      )}
      <div role="group" aria-label="Teeth, seen from the front" className="grid gap-x-3 gap-y-5 @2xl:grid-cols-2 @2xl:gap-x-0 @2xl:gap-y-2">
        {quadrants.map(({ id, teeth }) => {
          const upper = id < 3
          return (
            <div key={id} className={cn("@2xl:px-2", id === 1 || id === 4 ? "@2xl:border-r @2xl:border-dashed @2xl:border-border" : "")}>
              <p className="mb-1.5 text-xs text-muted-foreground @2xl:sr-only">{corners[id]}</p>
              <div className="grid grid-cols-8 gap-0.5">
                {teeth.map((at) => {
                  const tooth = `${id}${at}`
                  return (
                    <button
                      key={tooth}
                      type="button"
                      data-tooth={tooth}
                      tabIndex={tooth === picked ? 0 : -1}
                      aria-pressed={tooth === picked}
                      aria-label={`Tooth ${number(tooth)}, ${corners[id].toLowerCase()} ${names[at - 1]}, ${describe(value[tooth])}`}
                      onKeyDown={(event) => move(event, tooth)}
                      onClick={(event) => {
                        setPicked(tooth)
                        const surface = (event.target as Element).closest<SVGElement>("[data-surface]")?.dataset.surface
                        if (surface && !readOnly) apply(tooth, surface as ToothSurface)
                      }}
                      className={cn(
                        "group flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-lg px-0.5 py-1.5 outline-none transition-colors hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring",
                        !upper && "flex-col-reverse",
                        tooth === picked && "bg-brand-500/10 hover:bg-brand-500/10"
                      )}
                    >
                      <Tooth tooth={tooth} marks={value[tooth]} stripes={stripes} />
                      <span
                        className={cn(
                          "text-[11px] font-medium tabular-nums",
                          tooth === picked ? "text-brand-700 dark:text-brand-300" : "text-muted-foreground"
                        )}
                      >
                        {number(tooth)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-4 rounded-xl bg-muted/50 p-3 ring-1 ring-border/50">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p>
            <span className="font-semibold">Tooth {number(picked)}</span>
            <span className="text-muted-foreground">
              {" "}
              {corners[Number(picked[0])]} {names[Number(picked[1]) - 1]}
            </span>
          </p>
          {!readOnly && (
            <div role="group" aria-label={`Mark ${chosen.label.toLowerCase()} on tooth ${number(picked)}`} className="flex flex-wrap gap-1.5">
              {(chosen.whole ? (["biting"] as ToothSurface[]) : (Object.keys(surfaceNames) as ToothSurface[])).map((surface) => (
                <SwankButton
                  key={surface}
                  size="sm"
                  aria-pressed={marks.some(
                    (mark) => mark.finding === tool && Boolean(mark.planned) === planned && (chosen.whole || mark.surfaces?.includes(surface))
                  )}
                  onClick={() => apply(picked, surface)}
                  className="aria-pressed:bg-foreground/10 aria-pressed:ring-foreground/25"
                >
                  {chosen.whole ? `${chosen.label}, whole tooth` : surfaceNames[surface]}
                </SwankButton>
              ))}
            </div>
          )}
        </div>
        <ul aria-live="polite" className="mt-2 flex min-h-6 flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
          {marks.length === 0 && <li className="text-muted-foreground">Nothing recorded on this tooth.</li>}
          {marks.map((mark, i) => (
            <li key={i} className="flex items-center gap-1.5">
              <span
                aria-hidden
                className={cn(
                  "size-2 rounded-full",
                  findingOf(mark.finding).dot,
                  mark.planned && "bg-transparent ring-[1.5px] ring-current",
                  mark.planned && findingOf(mark.finding).color
                )}
              />
              <span className="font-medium">{findingOf(mark.finding).label}</span>
              <span className="text-muted-foreground">
                {mark.planned ? "planned" : "done"}
                {mark.surfaces && `, ${mark.surfaces.map((one) => surfaceNames[one].toLowerCase()).join(", ")}`}
              </span>
              {!readOnly && (
                <button
                  type="button"
                  aria-label={`Remove ${mark.finding}`}
                  onClick={() =>
                    save(
                      picked,
                      marks.filter((one) => one !== mark)
                    )
                  }
                  className="relative -my-1 rounded-md p-1 text-muted-foreground outline-none after:absolute after:-inset-1.5 hover:bg-foreground/8 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X aria-hidden className="size-3" />
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
