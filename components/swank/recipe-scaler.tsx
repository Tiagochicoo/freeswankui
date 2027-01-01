"use client"

import * as React from "react"
import { Check, Minus, Plus } from "lucide-react"

import { IconButton } from "@/components/swank/icon-button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type RecipeUnit = "g" | "ml" | "tsp" | "tbsp" | "piece"
export type RecipeIngredient = {
  id: string
  name: string
  /** For the number of people in `serves`. Leave it out for "to taste". */
  amount?: number
  unit?: RecipeUnit
  /** Such as "chopped". */
  note?: string
}

export type RecipeScalerProps = {
  title: string
  /** How many people the written amounts are for. */
  serves: number
  ingredients: RecipeIngredient[]
  /** What to do, in order. Write an ingredient's id in braces, such as "Melt {butter}", to show its amount. */
  steps?: string[]
  /** The most people it can be made for. */
  max?: number
  className?: string
}

const fractions: [number, string][] = [
  [0, ""],
  [1 / 4, "¼"],
  [1 / 3, "⅓"],
  [1 / 2, "½"],
  [2 / 3, "⅔"],
  [3 / 4, "¾"],
  [1, ""],
]

/** Turns 1.52 into 1½, because nobody measures 1.52 spoons. */
function spoken(value: number) {
  const whole = Math.floor(value)
  const near = fractions.reduce((best, one) => (Math.abs(one[0] - (value - whole)) < Math.abs(best[0] - (value - whole)) ? one : best))
  const full = whole + (near[0] === 1 ? 1 : 0)
  if (!full && !near[1]) return "¼"
  return `${full || ""}${near[1]}`
}
const round = (value: number) =>
  value >= 200 ? Math.round(value / 10) * 10 : value >= 50 ? Math.round(value / 5) * 5 : Math.max(1, Math.round(value))

function spoons(tsp: number) {
  return tsp >= 3 ? `${spoken(tsp / 3)} tbsp` : `${spoken(tsp)} tsp`
}

function amountText({ amount, unit = "piece" }: RecipeIngredient, scale: number, cups: boolean) {
  if (amount === undefined) return ""
  const value = amount * scale
  if (unit === "piece") return spoken(value)
  if (unit === "tsp") return spoons(value)
  if (unit === "tbsp") return spoons(value * 3)
  if (!cups) return value >= 1000 ? `${Number((value / 1000).toFixed(2))} ${unit === "g" ? "kg" : "l"}` : `${round(value)} ${unit}`
  if (unit === "g") {
    const ounces = value / 28.35
    return ounces >= 16 ? `${spoken(ounces / 16)} lb` : `${spoken(ounces)} oz`
  }
  if (value < 59) return spoons(value / 4.93)
  const cup = spoken(value / 236.6)
  return `${cup} ${/^(1|[¼⅓½⅔¾])$/.test(cup) ? "cup" : "cups"}`
}

export function RecipeScaler({ title, serves, ingredients, steps = [], max = 24, className }: RecipeScalerProps) {
  const [people, setPeople] = React.useState(serves)
  const [system, setSystem] = React.useState<"metric" | "cups">("metric")
  const [ready, setReady] = React.useState<string[]>([])
  const text = (one: RecipeIngredient) => amountText(one, people / serves, system === "cups")
  const step = (line: string) =>
    line.split(/\{(\w[\w-]*)\}/).map((part, i) => {
      const one = i % 2 ? ingredients.find((ingredient) => ingredient.id === part) : undefined
      if (!one) return part
      return (
        <span key={i} className="font-medium text-foreground">
          {text(one)} {one.name.toLowerCase()}
        </span>
      )
    })
  return (
    <section aria-label={title} className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 p-4">
        <h3 className="text-base font-semibold tracking-[-0.015em]">{title}</h3>
        <SegmentedControl
          label="Units"
          value={system}
          onValueChange={setSystem}
          options={[
            { value: "metric", label: "Grams" },
            { value: "cups", label: "Cups" },
          ]}
        />
      </div>
      <div className="flex items-center justify-between gap-3 border-y border-border/70 bg-muted/40 px-4 py-3">
        <div>
          <p aria-live="polite" className="font-medium">
            For <span className="tabular-nums">{people}</span> {people === 1 ? "person" : "people"}
          </p>
          {people === serves ? (
            <p className="text-xs leading-7 text-muted-foreground">As written</p>
          ) : (
            <button
              type="button"
              onClick={() => setPeople(serves)}
              className="relative cursor-pointer rounded-sm text-xs leading-7 text-muted-foreground underline decoration-foreground/25 underline-offset-3 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              Back to {serves}
            </button>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <IconButton label="One person less" variant="outline" disabled={people <= 1} onClick={() => setPeople(people - 1)}>
            <Minus />
          </IconButton>
          <span aria-hidden className="w-9 text-center text-2xl font-semibold tracking-[-0.03em] tabular-nums">
            {people}
          </span>
          <IconButton label="One person more" variant="outline" disabled={people >= max} onClick={() => setPeople(people + 1)}>
            <Plus />
          </IconButton>
        </div>
      </div>
      <ul className="px-2 py-2">
        {ingredients.map((one) => {
          const done = ready.includes(one.id)
          return (
            <li key={one.id}>
              <label className="flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted/60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={done}
                  onChange={() => setReady(done ? ready.filter((id) => id !== one.id) : [...ready, one.id])}
                />
                <span
                  aria-hidden
                  className={cn(
                    "flex size-4.5 shrink-0 items-center justify-center rounded-full transition-colors",
                    done ? "bg-emerald-600 text-white" : "ring-1 ring-foreground/25 ring-inset"
                  )}
                >
                  {done && <Check strokeWidth={3} className="size-3" />}
                </span>
                <span className={cn("min-w-0 flex-1 text-sm transition-opacity", done && "line-through opacity-50")}>
                  {one.name}
                  {one.note && <span className="text-muted-foreground">, {one.note}</span>}
                </span>
                <span className={cn("shrink-0 text-sm font-semibold tabular-nums transition-opacity", done && "opacity-50")}>
                  {text(one) || <span className="font-normal text-muted-foreground">to taste</span>}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
      {steps.length > 0 && (
        <ol className="space-y-2.5 border-t border-border/70 p-4">
          {steps.map((line, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground/7 text-[11px] font-semibold tabular-nums">
                {i + 1}
              </span>
              <p className="text-pretty text-muted-foreground">{step(line)}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
