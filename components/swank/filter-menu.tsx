"use client"

import * as React from "react"
import { ChevronRight, ListFilter, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { aim, floating } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type FilterGroup = { name: string; options: string[] }
export type Filters = Record<string, string[]>

export type FilterMenuProps = { groups: FilterGroup[]; value: Filters; onValueChange: (value: Filters) => void; className?: string }

export function FilterMenu({ groups, value, onValueChange, className }: FilterMenuProps) {
  const id = React.useId()
  const active = groups.flatMap((group) => (value[group.name] ?? []).map((option) => ({ group: group.name, option })))
  const toggle = (group: string, option: string) => {
    const current = value[group] ?? []
    onValueChange({ ...value, [group]: current.includes(option) ? current.filter((item) => item !== option) : [...current, option] })
  }
  return (
    <div className={cn("flex flex-wrap items-center gap-1.5 text-[13px]", className)}>
      <SwankButton popoverTarget={id} aria-haspopup="dialog">
        <ListFilter />
        Filter{active.length > 0 && <span className="-mr-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-[min(5px,var(--radius,5px))] bg-primary px-1 text-[11px] text-primary-foreground tabular-nums">{active.length}</span>}
      </SwankButton>
      <div
        id={id}
        popover="auto"
        role="dialog"
        aria-label="Filters"
        onToggle={(event) => event.newState === "open" && event.target === event.currentTarget && aim(event.currentTarget)}
        className={cn(floating(), "max-h-96 w-60 overflow-y-auto overscroll-contain p-1")}>
        {groups.map((group, i) => (
          <details key={group.name} open={i < 2} className="group/f not-first:mt-1 not-first:border-t not-first:border-foreground/8 not-first:pt-1">
            <summary className="flex h-8 cursor-pointer list-none items-center gap-2 rounded-lg px-2 text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              {group.name}
              {(value[group.name]?.length ?? 0) > 0 && <span className="text-xs text-muted-foreground tabular-nums">{value[group.name].length}</span>}
              <ChevronRight aria-hidden className="ml-auto size-3.5 text-muted-foreground transition-[rotate] group-open/f:rotate-90" />
            </summary>
            <div className="pb-1">
              {group.options.map((option) => (
                <Checkbox
                  key={option}
                  label={<span className="font-normal">{option}</span>}
                  className="rounded-lg px-2 py-1.5 hover:bg-foreground/5"
                  checked={value[group.name]?.includes(option) ?? false}
                  onCheckedChange={() => toggle(group.name, option)}
                />
              ))}
            </div>
          </details>
        ))}
      </div>
      {active.map(({ group, option }) => (
        <span key={group + option} className="inline-flex h-8 items-center gap-1 rounded-lg bg-foreground/[0.055] pr-1 pl-2.5 transition-[scale,opacity] duration-200 starting:scale-95 starting:opacity-0 motion-reduce:transition-none dark:bg-white/10">
          <span className="text-muted-foreground">{group}</span>
          <span className="font-medium">{option}</span>
          <button
            type="button"
            aria-label={`Remove ${group} ${option}`}
            onClick={() => toggle(group, option)}
            className="relative rounded-md p-1.5 text-muted-foreground outline-none after:absolute after:-inset-1 pointer-coarse:after:-inset-2 hover:bg-foreground/8 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden className="size-3" />
          </button>
        </span>
      ))}
      {active.length > 1 && (
        <SwankButton variant="ghost" onClick={() => onValueChange({})}>
          Clear all
        </SwankButton>
      )}
    </div>
  )
}
