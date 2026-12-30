"use client"

import * as React from "react"
import { ArrowUpDown, Brackets, Plus, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { cn } from "@/lib/utils"

export type ConditionField = {
  id: string
  label: string
  type: "text" | "number" | "date" | "choice" | "yesno"
  /** The answers of a "choice" field. */
  options?: string[]
  /** Shown after a number, such as "km". */
  unit?: string
}
export type Condition = { id: string; field: string; test: string; value: string }
export type ConditionGroup = { id: string; join: "all" | "any"; rules: (Condition | ConditionGroup)[] }

const tests: Record<ConditionField["type"], [value: string, label: string][]> = {
  text: [
    ["has", "contains"],
    ["lacks", "does not contain"],
    ["is", "is"],
    ["starts", "starts with"],
    ["empty", "is empty"],
  ],
  number: [
    ["is", "is"],
    ["above", "is more than"],
    ["below", "is less than"],
    ["empty", "is empty"],
  ],
  date: [
    ["before", "is before"],
    ["after", "is after"],
    ["is", "is on"],
    ["empty", "is empty"],
  ],
  choice: [
    ["is", "is"],
    ["not", "is not"],
    ["empty", "is empty"],
  ],
  yesno: [
    ["yes", "is yes"],
    ["no", "is no"],
  ],
}
const bare = (test: string) => ["empty", "yes", "no"].includes(test)
const isGroup = (rule: Condition | ConditionGroup): rule is ConditionGroup => "rules" in rule
const newId = () => Math.random().toString(36).slice(2, 9)
const isReady = (rule: Condition) => bare(rule.test) || rule.value.trim() !== ""

/** True when a row fits. Conditions that are not filled in yet are skipped. Dates compare as "2026-05-31". */
export function matchesConditions(group: ConditionGroup, row: Record<string, unknown>): boolean {
  const results = group.rules
    .filter((rule) => (isGroup(rule) ? countConditions(rule) > 0 : isReady(rule)))
    .map((rule) => {
      if (isGroup(rule)) return matchesConditions(rule, row)
      const cell = row[rule.field]
      const blank = cell === undefined || cell === null || cell === ""
      if (rule.test === "empty") return blank
      if (rule.test === "yes") return cell === true
      if (rule.test === "no") return cell !== true
      if (blank) return rule.test === "lacks" || rule.test === "not"
      const [have, want] = [String(cell).toLowerCase(), rule.value.trim().toLowerCase()]
      if (rule.test === "is") return typeof cell === "number" ? cell === Number(want) : have === want
      if (rule.test === "not") return have !== want
      if (rule.test === "has") return have.includes(want)
      if (rule.test === "lacks") return !have.includes(want)
      if (rule.test === "starts") return have.startsWith(want)
      if (rule.test === "above") return Number(cell) > Number(want)
      if (rule.test === "below") return Number(cell) < Number(want)
      return rule.test === "before" ? have < want : have > want
    })
  return !results.length || (group.join === "all" ? results.every(Boolean) : results.some(Boolean))
}

/** How many conditions are filled in, with those in groups. */
export const countConditions = (group: ConditionGroup): number =>
  group.rules.reduce((sum, rule) => sum + (isGroup(rule) ? countConditions(rule) : Number(isReady(rule))), 0)

export type ConditionBuilderProps = {
  label: string
  fields: ConditionField[]
  value: ConditionGroup
  onValueChange: (value: ConditionGroup) => void
  /** How many levels of groups to allow. */
  depth?: number
  className?: string
}

const valueClass =
  "h-8 min-w-0 rounded-lg bg-background px-2.5 text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.05)] ring-1 ring-border outline-3 outline-transparent transition-[box-shadow,outline-color] placeholder:text-muted-foreground hover:ring-foreground/20 focus:ring-foreground/45 focus:outline-ring/30 pointer-coarse:h-10 pointer-coarse:text-base dark:bg-input/30"

export function ConditionBuilder({ label, fields, value, onValueChange, depth = 3, className }: ConditionBuilderProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const fresh = (field = fields[0]): Condition => ({
    id: newId(),
    field: field.id,
    test: tests[field.type][0][0],
    value: field.type === "choice" ? (field.options?.[0] ?? "") : "",
  })
  const swap = (
    group: ConditionGroup,
    id: string,
    next: ((rule: Condition | ConditionGroup) => Condition | ConditionGroup) | null
  ): ConditionGroup => ({
    ...group,
    // A group that lost its last condition goes away with it.
    rules: group.rules.flatMap((rule) => {
      if (rule.id === id) return next ? [next(rule)] : []
      if (!isGroup(rule)) return [rule]
      const inner = swap(rule, id, next)
      return inner.rules.length ? [inner] : []
    }),
  })
  const change = (id: string, next: ((rule: Condition | ConditionGroup) => Condition | ConditionGroup) | null) =>
    onValueChange(id === value.id ? ((next?.(value) as ConditionGroup) ?? value) : swap(value, id, next))
  const remove = (id: string) => {
    change(id, null)
    root.current?.focus()
  }

  const line = (rule: Condition) => {
    const field = fields.find((one) => one.id === rule.field) ?? fields[0]
    const edit = (part: Partial<Condition>) => change(rule.id, (old) => ({ ...(old as Condition), ...part }))
    return (
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
        <MenuSelect
          label="Field"
          options={fields.map((one) => ({ value: one.id, label: one.label }))}
          value={field.id}
          onValueChange={(id) => change(rule.id, () => ({ ...fresh(fields.find((one) => one.id === id)), id: rule.id }))}
        />
        <MenuSelect
          label="Test"
          variant="ghost"
          options={tests[field.type].map(([test, text]) => ({ value: test, label: text }))}
          value={rule.test}
          onValueChange={(test) => edit({ test })}
        />
        {bare(rule.test) ? null : field.type === "choice" ? (
          <MenuSelect label="Value" options={field.options ?? []} value={rule.value} onValueChange={(next) => edit({ value: next })} />
        ) : (
          <span className="relative min-w-28 flex-1">
            <input
              aria-label={`Value for ${field.label}`}
              type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
              value={rule.value}
              placeholder="Value"
              onChange={(event) => edit({ value: event.target.value })}
              className={cn(valueClass, "w-full", field.unit && "pr-10")}
            />
            {field.unit && (
              <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-xs text-muted-foreground">{field.unit}</span>
            )}
          </span>
        )}
      </div>
    )
  }
  const draw = (group: ConditionGroup, level: number): React.ReactNode => (
    <div
      role="group"
      aria-label={level ? "Group of conditions" : label}
      className={cn(level > 0 && "min-w-0 flex-1 rounded-xl bg-foreground/[0.025] p-2.5 ring-1 ring-border/70 dark:bg-white/4")}
    >
      <ul className="space-y-2">
        {group.rules.map((rule, i) => (
          <li
            key={rule.id}
            className="flex items-start gap-2 transition-[opacity,translate] duration-250 starting:-translate-y-1 starting:opacity-0 motion-reduce:transition-none max-sm:flex-wrap"
          >
            <span className="flex h-8 w-13 shrink-0 items-center justify-end text-xs text-muted-foreground pointer-coarse:h-10 max-sm:w-auto">
              {i === 0 ? (
                "Where"
              ) : i === 1 ? (
                <button
                  type="button"
                  aria-label={group.join === "all" ? "Every condition must fit. Press for any." : "Any condition may fit. Press for every one."}
                  onClick={() => change(group.id, (old) => ({ ...(old as ConditionGroup), join: group.join === "all" ? "any" : "all" }))}
                  className="flex h-6.5 cursor-pointer items-center gap-1 rounded-md bg-background px-1.5 font-medium text-foreground shadow-xs ring-1 ring-border outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring dark:bg-input/40"
                >
                  {group.join === "all" ? "and" : "or"}
                  <ArrowUpDown aria-hidden className="size-2.5 text-muted-foreground" />
                </button>
              ) : group.join === "all" ? (
                "and"
              ) : (
                "or"
              )}
            </span>
            {isGroup(rule) ? draw(rule, level + 1) : line(rule)}
            <SwankButton
              variant="ghost"
              size="icon"
              aria-label={isGroup(rule) ? "Remove this group" : "Remove this condition"}
              onClick={() => remove(rule.id)}
            >
              <X />
            </SwankButton>
          </li>
        ))}
      </ul>
      <div className={cn("flex flex-wrap gap-1", group.rules.length > 0 && "mt-2 sm:pl-13")}>
        <SwankButton
          variant="ghost"
          size="sm"
          onClick={() => change(group.id, (old) => ({ ...(old as ConditionGroup), rules: [...group.rules, fresh()] }))}
        >
          <Plus /> Condition
        </SwankButton>
        {level < depth - 1 && (
          <SwankButton
            variant="ghost"
            size="sm"
            onClick={() =>
              change(group.id, (old) => ({
                ...(old as ConditionGroup),
                rules: [...group.rules, { id: newId(), join: group.join === "all" ? "any" : "all", rules: [fresh()] }],
              }))
            }
          >
            <Brackets /> Group
          </SwankButton>
        )}
      </div>
    </div>
  )
  return (
    <div ref={root} tabIndex={-1} className={cn("w-full text-[13px] outline-none", className)}>
      {draw(value, 0)}
    </div>
  )
}
