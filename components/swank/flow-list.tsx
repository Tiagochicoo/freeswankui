"use client"

import * as React from "react"
import { CornerDownRight, Plus, Repeat } from "lucide-react"

import { cn } from "@/lib/utils"

export type FlowListLink = {
  from: string
  to: string
  /** Names the way out of a split, such as "Yes". */ label?: React.ReactNode
  /** Draws the line in blue, for the part a run has been through. */ done?: boolean
  /** Dashes the line, for a way that is not used. */ dashed?: boolean
}
export type FlowListProps<Step extends { id: string }> = {
  label: string
  steps: Step[]
  links: FlowListLink[]
  renderStep: (step: Step) => React.ReactNode
  /** The step's name, for screen readers and for lines that go back up. */
  nameOf: (step: Step) => string
  /** Puts a plus on every line. `to` is the step that comes next, and is empty where a way ends. */
  onAdd?: (from: string, to?: string) => void
  className?: string
}

type Item<Step> = { step: Step; next?: FlowListLink; back: Step[]; ways?: { link: FlowListLink; items: Item<Step>[] }[] }

/** Turns steps and links into one column, with a branch for each way out of a split. Ways that meet again go on in the main column. */
function arrange<Step extends { id: string }>(steps: Step[], links: FlowListLink[]) {
  const find = new Map(steps.map((step) => [step.id, step]))
  const real = links.filter((link) => find.has(link.from) && find.has(link.to))
  // Links that go back up would make it endless, so they are taken out first.
  const loops = new Set<FlowListLink>()
  const visited = new Map<string, "open" | "closed">()
  const visit = (id: string) => {
    visited.set(id, "open")
    for (const link of real)
      if (link.from === id) {
        if (visited.get(link.to) === "open") loops.add(link)
        else if (!visited.has(link.to)) visit(link.to)
      }
    visited.set(id, "closed")
  }
  const starts = steps.filter((step) => !real.some((link) => link.to === step.id))
  for (const step of [...starts, ...steps]) if (!visited.has(step.id)) visit(step.id)

  const ahead = real.filter((link) => !loops.has(link))
  const into = (id: string) => ahead.filter((link) => link.to === id)
  const seen = new Set<string>()
  const ready = (id: string) => !seen.has(id) && into(id).every((link) => seen.has(link.from))
  const chain = (first: string) => {
    const items: Item<Step>[] = []
    // Steps this chain leads to that other ways lead to as well.
    const meets = new Set<string>()
    let id: string | undefined = first
    while (id) {
      const here: string = id
      seen.add(here)
      const out = ahead.filter((link) => link.from === here)
      const item: Item<Step> = {
        step: find.get(here)!,
        back: [...loops].filter((link) => link.from === here).map((link) => find.get(link.to)!),
      }
      items.push(item)
      id = undefined
      if (out.length === 1) {
        item.next = out[0]
        if (into(out[0].to).length === 1) id = out[0].to
        else meets.add(out[0].to)
      } else if (out.length > 1) {
        item.ways = out.map((link) => {
          if (into(link.to).length > 1) {
            meets.add(link.to)
            return { link, items: [] }
          }
          const way = chain(link.to)
          way.meets.forEach((entry) => meets.add(entry))
          return { link, items: way.items }
        })
        id = [...meets].find(ready)
        if (id) meets.delete(id)
      }
    }
    return { items, meets }
  }
  const groups: Item<Step>[][] = []
  while (seen.size < steps.length) groups.push(chain((steps.find((step) => ready(step.id)) ?? steps.find((step) => !seen.has(step.id))!).id).items)
  return groups
}

// The middle of a 32px icon with 12px of padding, so lines meet the cards there.
const rail = "absolute left-7 w-0 -translate-x-1/2 border-l-[1.5px]"
const line = (link?: FlowListLink) =>
  cn(
    "transition-[border-color] duration-300 motion-reduce:transition-none",
    link?.done ? "border-blue-500" : "border-foreground/20",
    link?.dashed && "border-dashed"
  )

export function FlowList<Step extends { id: string }>({ label, steps, links, renderStep, nameOf, onAdd, className }: FlowListProps<Step>) {
  const plus = (from: Step, to?: string, tight?: boolean) => {
    const next = to && steps.find((step) => step.id === to)
    return (
      <button
        type="button"
        aria-label={next ? `Add a step between ${nameOf(from)} and ${nameOf(next)}` : `Add a step after ${nameOf(from)}`}
        onClick={() => onAdd?.(from.id, to)}
        className={cn(
          "group flex size-10 shrink-0 items-center justify-center rounded-full outline-none",
          tight ? "-mr-2" : "relative ml-2"
        )}
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-background text-muted-foreground shadow-[0_1px_2px_rgb(0_0_0/0.08)] ring-1 ring-border transition-[color,scale] group-hover:text-foreground group-focus-visible:ring-2 group-focus-visible:ring-ring group-active:scale-90 motion-reduce:transition-none">
          <Plus aria-hidden className="size-3.5" />
        </span>
      </button>
    )
  }

  const column = (items: Item<Step>[], inside: boolean): React.ReactNode => (
    <ol className="min-w-0">
      {items.map((item, i) => {
        const following = items[i + 1]
        return (
          <li key={item.step.id}>
            <div className="relative">{renderStep(item.step)}</div>
            {item.back.map((step) => (
              <p key={step.id} className="flex h-8 items-center gap-1.5 pl-3 text-xs text-muted-foreground">
                <Repeat aria-hidden className="size-3.5" />
                Then back to {nameOf(step)}
              </p>
            ))}
            {item.ways ? (
              <>
                <ul>
                  {item.ways.map((way, j) => {
                    const last = j === item.ways!.length - 1
                    return (
                      <li key={way.link.to} className={cn("relative pl-13", (!last || following) && "pb-3")}>
                        {(!last || following) && <span aria-hidden className={cn(rail, "inset-y-0", line())} />}
                        <span
                          aria-hidden
                          className={cn("absolute top-0 left-7 h-[23px] w-5 -translate-x-[0.75px] rounded-bl-[10px] border-b-[1.5px] border-l-[1.5px]", line(way.link))}
                        />
                        <div className="flex h-11 items-center justify-between">
                          <span className="rounded-md bg-background px-2 py-0.5 text-xs font-medium shadow-[0_1px_2px_rgb(0_0_0/0.05)] ring-1 ring-border">
                            {way.link.label ?? `Way ${j + 1}`}
                          </span>
                          {onAdd && plus(item.step, way.link.to, true)}
                        </div>
                        {way.items.length > 0 ? column(way.items, true) : <p className="pb-1 text-xs text-muted-foreground">Goes on below</p>}
                      </li>
                    )
                  })}
                </ul>
                {following && (
                  <div aria-hidden className="relative h-3">
                    <span className={cn(rail, "inset-y-0", line())} />
                  </div>
                )}
              </>
            ) : following ? (
              <div className={cn("relative", onAdd ? "h-10" : "h-5")}>
                <span aria-hidden className={cn(rail, "inset-y-0", line(item.next))} />
                {onAdd && plus(item.step, following.step.id)}
              </div>
            ) : (
              (onAdd || inside) && (
                <div className={cn("relative flex items-center text-xs text-muted-foreground", onAdd ? "h-10" : "h-7 pl-3")}>
                  {onAdd && (
                    <>
                      <span aria-hidden className={cn(rail, "top-0 h-2", line(item.next))} />
                      {plus(item.step, item.next?.to)}
                    </>
                  )}
                  {item.next ? (
                    <span className="flex items-center gap-1.5">
                      {!onAdd && <CornerDownRight aria-hidden className="size-3.5" />}
                      Goes on below
                    </span>
                  ) : (
                    inside && !item.back.length && "Ends here"
                  )}
                </div>
              )
            )}
          </li>
        )
      })}
    </ol>
  )

  return (
    <div role="group" aria-label={label} className={cn("w-full space-y-6 text-[13px]", className)}>
      {arrange(steps, links).map((items) => (
        <React.Fragment key={items[0].step.id}>{column(items, false)}</React.Fragment>
      ))}
    </div>
  )
}
