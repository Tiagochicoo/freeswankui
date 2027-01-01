"use client"

import * as React from "react"
import { Wallet } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { Slider } from "@/components/swank/slider"
import { cn } from "@/lib/utils"

export type BudgetPot = {
  id: string
  name: string
  icon?: React.ReactNode
  /** What was set aside for the month. */
  budget: number
  spent: number
}

export type BudgetPotsProps = {
  pots: BudgetPot[]
  /** Called with the new budgets after money was moved. */
  onPotsChange: (pots: BudgetPot[]) => void
  /** How much of the month has passed, from 0 to 1. Draws a mark to compare with. */
  month?: number
  formatPrice?: (amount: number) => string
  className?: string
}

export function BudgetPots({
  pots,
  onPotsChange,
  month,
  formatPrice = (amount) => `$${amount.toLocaleString("en-US")}`,
  className,
}: BudgetPotsProps) {
  const [open, setOpen] = React.useState<string>()
  const [from, setFrom] = React.useState("")
  const [amount, setAmount] = React.useState(0)
  const left = (pot: BudgetPot) => pot.budget - pot.spent
  const total = pots.reduce((sum, pot) => sum + left(pot), 0)
  const source = pots.find((pot) => pot.id === from)
  const start = (pot: BudgetPot) => {
    if (open === pot.id) return setOpen(undefined)
    const richest = pots.filter((one) => one.id !== pot.id).toSorted((a, b) => left(b) - left(a)).at(0)
    setOpen(pot.id)
    setFrom(richest?.id ?? "")
    setAmount(Math.max(0, Math.min(richest ? left(richest) : 0, left(pot) < 0 ? -left(pot) : 20)))
  }
  const most = source ? Math.max(0, left(source)) : 0
  const moving = Math.min(amount, most)
  const move = (pot: BudgetPot) => {
    onPotsChange(
      pots.map((one) =>
        one.id === pot.id ? { ...one, budget: one.budget + moving } : one.id === from ? { ...one, budget: one.budget - moving } : one
      )
    )
    setOpen(undefined)
  }
  return (
    <section aria-label="Budget" className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="px-4 pt-4 pb-2">
        <p className="text-muted-foreground">Left to spend</p>
        <p aria-live="polite" className="text-3xl leading-9 font-semibold tracking-[-0.04em] tabular-nums">
          {formatPrice(total)}
        </p>
      </div>
      <ul className="p-1.5">
        {pots.map((pot) => {
          const rest = left(pot)
          const used = pot.budget ? pot.spent / pot.budget : 1
          const over = rest < 0
          const fast = !over && month !== undefined && used > month + 0.1
          const chosen = open === pot.id
          const others = pots.filter((one) => one.id !== pot.id)
          return (
            <li key={pot.id} className={cn("rounded-xl transition-colors duration-200", chosen && "bg-muted/60")}>
              <button
                type="button"
                aria-expanded={chosen}
                onClick={() => start(pot)}
                className="w-full cursor-pointer rounded-xl p-2.5 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-lg [&_svg]:size-4",
                      tones[over ? "red" : fast ? "amber" : "blue"].soft
                    )}
                  >
                    {pot.icon ?? <Wallet />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{pot.name}</span>
                    <span className="block text-xs text-muted-foreground tabular-nums">
                      {formatPrice(pot.spent)} of {formatPrice(pot.budget)}
                    </span>
                  </span>
                  <span className={cn("text-right font-semibold tabular-nums", over && tones.red.text)}>
                    {formatPrice(Math.abs(rest))}
                    <span className={cn("block text-xs font-normal", over ? "" : fast ? tones.amber.text : "text-muted-foreground")}>
                      {over ? "too much" : fast ? "going fast" : "left"}
                    </span>
                  </span>
                </span>
                <span className="relative mt-2.5 block h-2 rounded-full bg-foreground/8">
                  <span
                    className={cn(
                      "absolute inset-y-0 left-0 rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none",
                      tones[over ? "red" : fast ? "amber" : "blue"].solid
                    )}
                    style={{ width: `${Math.min(1, used) * 100}%` }}
                  />
                  {month !== undefined && (
                    <span
                      aria-hidden
                      className="absolute -inset-y-0.5 w-0.5 -translate-x-1/2 rounded-full bg-foreground/45 ring-2 ring-card"
                      style={{ left: `${month * 100}%` }}
                    />
                  )}
                </span>
              </button>
              <Collapse open={chosen}>
                <form
                  className="space-y-3 px-2.5 pt-2 pb-3"
                  onSubmit={(event) => {
                    event.preventDefault()
                    if (moving > 0) move(pot)
                  }}
                >
                  <div role="radiogroup" aria-label="Take it from" className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-0.5 text-muted-foreground">Take from</span>
                    {others.map((one) => (
                      <label
                        key={one.id}
                        className="inline-flex h-7 cursor-pointer items-center rounded-md bg-background px-2.5 text-xs font-medium ring-1 ring-border has-checked:bg-brand-500/10 has-checked:ring-2 has-checked:ring-brand-500 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-disabled:cursor-default has-disabled:opacity-45"
                      >
                        <input
                          type="radio"
                          name={`from-${pot.id}`}
                          className="sr-only"
                          disabled={left(one) <= 0}
                          checked={from === one.id}
                          onChange={() => setFrom(one.id)}
                        />
                        {one.name}
                      </label>
                    ))}
                  </div>
                  <Slider label="Amount" value={moving} min={0} max={Math.max(1, most)} step={1} format={formatPrice} onValueChange={setAmount} />
                  <SwankButton type="submit" variant="primary" disabled={moving <= 0} className="w-full">
                    Move {formatPrice(moving)} to {pot.name}
                  </SwankButton>
                </form>
              </Collapse>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
