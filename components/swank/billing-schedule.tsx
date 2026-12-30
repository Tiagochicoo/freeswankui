"use client"

import { Plus, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { DatePicker } from "@/components/swank/date-picker"
import { MenuSelect } from "@/components/swank/menu-select"
import { NumberInput } from "@/components/swank/number-input"
import { cn } from "@/lib/utils"

export type BillingLine = { id: string; name: string; price: number; quantity: number; repeat: "Once" | "Monthly" | "Yearly" }
export type BillingPhase = { start: Date | undefined; months: number; lines: BillingLine[]; /** Percent. */ discount: number; minimum: number }

const times = (line: BillingLine, months: number) => (line.repeat === "Monthly" ? months : line.repeat === "Yearly" ? Math.ceil(months / 12) : 1)

export function billingTotal(phase: BillingPhase) {
  const full = phase.lines.reduce((sum, line) => sum + line.price * line.quantity * times(line, phase.months), 0)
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
  const sum = (item: BillingLine) => item.price * item.quantity * times(item, value.months)
  const row = "grid grid-cols-[4rem_1fr_1fr_1.75rem] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_4.5rem_6rem_6.5rem_6.5rem_1.75rem]"
  const cell =
    "h-8 min-w-0 rounded-lg bg-background px-2.5 ring-1 ring-border outline-none [appearance:textfield] focus:ring-2 focus:ring-ring [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none dark:bg-input/30"
  return (
    <section className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="grid grid-cols-1 gap-4 p-4 *:min-w-0 sm:grid-cols-2">
        <DatePicker label="Starts" value={value.start} onValueChange={(start) => set({ start })} />
        <NumberInput label="Length" unit="months" min={1} max={60} value={value.months} onValueChange={(months) => set({ months })} />
      </div>
      <div className="border-t border-border/70 p-4">
        <h3 className="mb-3 font-medium">Products</h3>
        <div aria-hidden className={cn(row, "mb-1.5 text-xs text-muted-foreground max-sm:hidden")}>
          <span>Name</span>
          <span>Quantity</span>
          <span>Price</span>
          <span>Billed</span>
          <span className="text-right">Sum</span>
        </div>
        {!value.lines.length && (
          <p className="rounded-xl border border-dashed border-border py-6 text-center text-muted-foreground">Add a product to start.</p>
        )}
        <ul className="space-y-2 max-sm:space-y-4">
          {value.lines.map((item) => (
            <li key={item.id} className={row}>
              <input
                aria-label="Product name"
                value={item.name}
                onChange={(event) => line(item.id, { name: event.target.value })}
                className={cn(cell, "w-full max-sm:col-span-3")}
              />
              <input
                aria-label={`Quantity of ${item.name}`}
                type="number"
                min={1}
                value={item.quantity}
                onChange={(event) => line(item.id, { quantity: Math.max(1, Number(event.target.value)) })}
                className={cn(cell, "w-full tabular-nums max-sm:col-start-1")}
              />
              <span className="relative">
                <span aria-hidden className="absolute inset-y-0 left-2.5 flex items-center text-muted-foreground">
                  $
                </span>
                <input
                  aria-label={`Price of ${item.name}`}
                  type="number"
                  min={0}
                  value={item.price}
                  onChange={(event) => line(item.id, { price: Math.max(0, Number(event.target.value)) })}
                  className={cn(cell, "w-full pl-5.5 tabular-nums")}
                />
              </span>
              <MenuSelect
                label={`How often ${item.name} is billed`}
                options={["Once", "Monthly", "Yearly"]}
                value={item.repeat}
                onValueChange={(repeat) => line(item.id, { repeat })}
                align="end"
                className="*:w-full *:justify-between"
              />
              <span className="text-right font-medium tabular-nums max-sm:order-1 max-sm:col-span-3 max-sm:text-left">
                <span className="font-normal text-muted-foreground sm:hidden">Sum </span>
                {money(sum(item))}
              </span>
              <SwankButton
                variant="ghost"
                size="icon-sm"
                className="max-sm:col-start-4 max-sm:row-start-1"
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
      <div className="grid grid-cols-1 gap-4 border-t border-border/70 p-4 *:min-w-0 sm:grid-cols-2">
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
