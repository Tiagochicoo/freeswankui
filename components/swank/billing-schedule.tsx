"use client"

import { Plus, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { DatePicker } from "@/components/swank/date-picker"
import { MenuSelect } from "@/components/swank/menu-select"
import { NumberInput } from "@/components/swank/number-input"
import { cn } from "@/lib/utils"

export type BillingLine = { id: string; name: string; price: number; quantity: number; repeat: "Once" | "Monthly" | "Yearly" }
export type BillingPhase = { start: Date | undefined; months: number; lines: BillingLine[]; /** Percent. */ discount: number; minimum: number }

export function billingTotal(phase: BillingPhase) {
  const full = phase.lines.reduce(
    (sum, line) =>
      sum + line.price * line.quantity * (line.repeat === "Monthly" ? phase.months : line.repeat === "Yearly" ? Math.ceil(phase.months / 12) : 1),
    0
  )
  const after = full * (1 - phase.discount / 100)
  return { full, off: full - after, total: Math.max(after, phase.minimum) }
}

export function BillingSchedule({
  value,
  onValueChange,
  onSave,
  className,
}: {
  value: BillingPhase
  onValueChange: (value: BillingPhase) => void
  onSave?: () => void
  className?: string
}) {
  const set = (change: Partial<BillingPhase>) => onValueChange({ ...value, ...change })
  const line = (id: string, change: Partial<BillingLine>) =>
    set({ lines: value.lines.map((item) => (item.id === id ? { ...item, ...change } : item)) })
  const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" })
  const { full, off, total } = billingTotal(value)
  const cell = "h-8 min-w-0 rounded-lg bg-background px-2.5 ring-1 ring-border outline-none focus:ring-2 focus:ring-ring dark:bg-input/30"
  return (
    <section className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <DatePicker label="Starts" value={value.start} onValueChange={(start) => set({ start })} />
        <NumberInput label="Length" unit="months" min={1} max={60} value={value.months} onValueChange={(months) => set({ months })} />
      </div>
      <div className="border-t border-border/70 p-4">
        <h3 className="mb-2 font-medium">Products</h3>
        <ul className="space-y-2">
          {value.lines.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center gap-2">
              <input
                aria-label="Product name"
                value={item.name}
                onChange={(event) => line(item.id, { name: event.target.value })}
                className={cn(cell, "flex-1 basis-40")}
              />
              <input
                aria-label={`Quantity of ${item.name}`}
                type="number"
                min={1}
                value={item.quantity}
                onChange={(event) => line(item.id, { quantity: Math.max(1, Number(event.target.value)) })}
                className={cn(cell, "w-16 tabular-nums")}
              />
              <input
                aria-label={`Price of ${item.name}`}
                type="number"
                min={0}
                value={item.price}
                onChange={(event) => line(item.id, { price: Math.max(0, Number(event.target.value)) })}
                className={cn(cell, "w-24 tabular-nums")}
              />
              <MenuSelect
                label={`How often ${item.name} is billed`}
                options={["Once", "Monthly", "Yearly"]}
                value={item.repeat}
                onValueChange={(repeat) => line(item.id, { repeat })}
                align="end"
              />
              <SwankButton
                variant="ghost"
                size="icon-sm"
                aria-label={`Remove ${item.name}`}
                onClick={() => set({ lines: value.lines.filter((other) => other.id !== item.id) })}
              >
                <X />
              </SwankButton>
            </li>
          ))}
        </ul>
        <SwankButton
          size="sm"
          variant="ghost"
          className="mt-2 -ml-2"
          onClick={() =>
            set({ lines: [...value.lines, { id: crypto.randomUUID(), name: "New product", price: 100, quantity: 1, repeat: "Monthly" }] })
          }
        >
          <Plus />
          Add product
        </SwankButton>
      </div>
      <div className="grid gap-4 border-t border-border/70 p-4 sm:grid-cols-2">
        <NumberInput label="Discount" unit="%" min={0} max={100} value={value.discount} onValueChange={(discount) => set({ discount })} />
        <NumberInput label="Minimum" unit="USD" min={0} step={100} value={value.minimum} onValueChange={(minimum) => set({ minimum })} />
      </div>
      <footer className="flex items-end justify-between gap-3 border-t border-border/70 p-4">
        <div aria-live="polite">
          <p className="text-xs text-muted-foreground tabular-nums">
            {money(full)}
            {off > 0 && ` less ${money(off)}`}
            {total > full - off && ", raised to the minimum"}
          </p>
          <p className="text-xl font-semibold tracking-[-0.02em] tabular-nums">{money(total)}</p>
        </div>
        <SwankButton variant="primary" onClick={onSave}>
          Save schedule
        </SwankButton>
      </footer>
    </section>
  )
}
