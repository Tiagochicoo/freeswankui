"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { tones } from "@/components/swank/badge"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type BillPerson = { id: string; name: string }
export type BillItem = { id: string; name: string; /** In cents. */ price: number; /** The ids of who had it. */ people: string[] }

export type BillSplitterProps = {
  people: BillPerson[]
  items: BillItem[]
  /** Called when someone is added to an item or taken off it. */
  onItemsChange: (items: BillItem[]) => void
  /** The tips to choose from, in percent. */
  tips?: number[]
  /** The tip chosen at the start, in percent. */
  defaultTip?: number
  /** Turns cents into text. */
  formatPrice?: (cents: number) => string
  className?: string
}

/** Shares an amount by weight. Cents left over go to the largest remainders, so the parts always add up. */
function share(amount: number, weights: number[]) {
  const total = weights.reduce((a, b) => a + b, 0)
  if (!total) return weights.map(() => 0)
  const exact = weights.map((weight) => (amount * weight) / total)
  const parts = exact.map(Math.floor)
  const left = amount - parts.reduce((a, b) => a + b, 0)
  const order = exact.map((value, i) => ({ i, rest: value - parts[i] })).sort((a, b) => b.rest - a.rest)
  for (const { i } of order.slice(0, left)) parts[i]++
  return parts
}

export function BillSplitter({
  people,
  items,
  onItemsChange,
  tips = [0, 10, 15, 20],
  defaultTip = 10,
  formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`,
  className,
}: BillSplitterProps) {
  const [tip, setTip] = React.useState(String(defaultTip))
  const food = people.map(() => 0)
  for (const item of items) {
    const parts = share(
      item.price,
      people.map((person) => Number(item.people.includes(person.id)))
    )
    parts.forEach((part, i) => (food[i] += part))
  }
  const claimed = food.reduce((a, b) => a + b, 0)
  const open = items.filter((item) => item.people.length === 0)
  const tipTotal = Math.round((claimed * Number(tip)) / 100)
  const tipParts = share(tipTotal, food)
  const toggle = (item: BillItem, id: string) =>
    onItemsChange(
      items.map((one) =>
        one.id === item.id ? { ...one, people: one.people.includes(id) ? one.people.filter((other) => other !== id) : [...one.people, id] } : one
      )
    )
  return (
    <section
      aria-label="Split the bill"
      className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <ul className="divide-y divide-border/70 px-4">
        {items.map((item) => (
          <li key={item.id} className="py-3">
            <div className="flex items-baseline justify-between gap-3">
              <h4 className="min-w-0 truncate text-sm font-medium">{item.name}</h4>
              <span className="shrink-0 text-sm font-semibold tabular-nums">{formatPrice(item.price)}</span>
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              {people.map((person) => {
                const on = item.people.includes(person.id)
                return (
                  <button
                    key={person.id}
                    type="button"
                    aria-pressed={on}
                    aria-label={`${person.name} had ${item.name}`}
                    onClick={() => toggle(item, person.id)}
                    className={cn(
                      "relative cursor-pointer rounded-full outline-none transition-[opacity,scale,filter] duration-200 after:absolute after:-inset-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-90 motion-reduce:transition-none",
                      on ? "" : "opacity-45 grayscale hover:opacity-75"
                    )}
                  >
                    <SwankAvatar aria-hidden name={person.name} className="size-8" />
                    {on && (
                      <span
                        aria-hidden
                        className="absolute -right-0.5 -bottom-0.5 flex size-3.5 items-center justify-center rounded-full bg-brand-600 text-white ring-2 ring-card dark:bg-brand-500"
                      >
                        <Check strokeWidth={4} className="size-2" />
                      </span>
                    )}
                  </button>
                )
              })}
              <span className={cn("ml-auto text-right text-xs tabular-nums", item.people.length ? "text-muted-foreground" : tones.amber.text)}>
                {item.people.length === 0
                  ? "Who had this?"
                  : item.people.length === 1
                    ? people.find((person) => person.id === item.people[0])?.name.split(" ")[0]
                    : `${formatPrice(Math.round(item.price / item.people.length))} each`}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-3 border-t border-border/70 bg-muted/40 px-4 py-3">
        <span className="font-medium">Tip</span>
        <SegmentedControl
          label="Tip"
          value={tip}
          onValueChange={setTip}
          options={tips.map((one) => ({ value: String(one), label: one ? `${one}%` : "None" }))}
        />
      </div>
      <ul className="space-y-0.5 border-t border-border/70 p-2">
        {people.map((person, i) => (
          <li key={person.id} className="flex items-center gap-3 rounded-lg px-2 py-1.5">
            <SwankAvatar aria-hidden name={person.name} className="size-7" />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{person.name}</span>
              <span className="block text-xs text-muted-foreground tabular-nums">
                {food[i] ? `${formatPrice(food[i])}${tipParts[i] ? ` and ${formatPrice(tipParts[i])} tip` : ""}` : "Nothing yet"}
              </span>
            </span>
            <span className={cn("text-base font-semibold tracking-[-0.02em] tabular-nums", !food[i] && "text-muted-foreground")}>
              {formatPrice(food[i] + tipParts[i])}
            </span>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="flex items-center justify-between gap-3 border-t border-border/70 px-4 py-3">
        {open.length ? (
          <span className={cn("font-medium", tones.amber.text)}>{formatPrice(open.reduce((sum, item) => sum + item.price, 0))} not shared yet</span>
        ) : (
          <span className="text-muted-foreground">Together</span>
        )}
        <span className="text-lg font-semibold tracking-[-0.02em] tabular-nums">{formatPrice(claimed + tipTotal)}</span>
      </div>
    </section>
  )
}
