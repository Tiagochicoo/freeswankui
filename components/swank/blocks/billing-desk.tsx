"use client"

import * as React from "react"
import { Download, FileText } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Badge } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type BillingInvoice = { id: string; date: string; year: number; amount: number; state: "Paid" | "Due" | "Failed" }

export function BillingDesk({
  plan,
  usage,
  card,
  invoices,
  onChangePlan,
  onPay,
  className,
}: {
  plan: { name: string; price: number; every: string; renews: string }
  usage: { label: string; used: number; limit: number; unit?: string }[]
  card: { brand: string; last: string; expires: string; holder: string }
  invoices: BillingInvoice[]
  onChangePlan?: () => void
  onPay?: (id: string) => Promise<void> | void
  className?: string
}) {
  const years = [...new Set(invoices.map((invoice) => String(invoice.year)))]
  const [year, setYear] = React.useState(years[0])
  const [paid, setPaid] = React.useState<string[]>([])
  const [busy, setBusy] = React.useState("")
  const tone = { Paid: "green", Due: "amber", Failed: "red" } as const
  const list = invoices.filter((invoice) => String(invoice.year) === year)
  return (
    <section className={cn("mx-auto w-full max-w-5xl px-5 py-12 text-sm", className)}>
      <h2 className="text-2xl font-semibold tracking-[-0.03em]">Billing</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_320px]">
        <div className="rounded-3xl bg-card p-6 shadow-xs ring-1 ring-border/70">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-muted-foreground">Your plan</p>
              <p className="mt-1 text-2xl font-semibold tracking-[-0.03em]">{plan.name}</p>
              <p className="mt-1 text-muted-foreground tabular-nums">
                ${plan.price} {plan.every}, renews {plan.renews}
              </p>
            </div>
            <SwankButton onClick={onChangePlan}>Change plan</SwankButton>
          </div>
          <ul className="mt-7 space-y-5">
            {usage.map((item) => {
              const share = item.used / item.limit
              return (
                <li key={item.label}>
                  <p className="flex justify-between">
                    <span>{item.label}</span>
                    <span className="text-muted-foreground tabular-nums">
                      <span className="font-medium text-foreground">{item.used.toLocaleString("en-US")}</span> of {item.limit.toLocaleString("en-US")}
                      {item.unit && ` ${item.unit}`}
                    </span>
                  </p>
                  <span
                    role="meter"
                    aria-label={item.label}
                    aria-valuemin={0}
                    aria-valuemax={item.limit}
                    aria-valuenow={item.used}
                    className="mt-2 block h-2 overflow-hidden rounded-full bg-foreground/8"
                  >
                    <span
                      className={cn(
                        "block h-full rounded-full",
                        share > 0.9 ? "bg-red-500" : share > 0.75 ? "bg-amber-500" : "bg-brand-600 dark:bg-brand-500"
                      )}
                      style={{ width: `${Math.min(1, share) * 100}%` }}
                    />
                  </span>
                  {share > 0.75 && (
                    <p className="mt-1.5 text-[13px] text-amber-800 dark:text-amber-400">
                      {share >= 1 ? "You are over the limit" : `${Math.round((1 - share) * 100)}% left`}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
        <div className="flex flex-col rounded-3xl bg-card p-6 shadow-xs ring-1 ring-border/70">
          <div
            role="img"
            aria-label={`${card.brand} card ending in ${card.last}`}
            className="relative isolate flex aspect-[1.6] flex-col justify-between overflow-hidden rounded-2xl bg-linear-135 from-slate-700 to-slate-950 p-5 text-white shadow-lg"
          >
            <span aria-hidden className="absolute -top-16 -right-14 -z-10 size-52 rounded-full bg-white/8" />
            <span aria-hidden className="absolute -right-6 -bottom-24 -z-10 size-52 rounded-full bg-white/5" />
            <span className="flex justify-between">
              <span aria-hidden className="h-7 w-10 rounded-md bg-linear-135 from-amber-200 to-amber-500" />
              <span className="font-medium">{card.brand}</span>
            </span>
            <span>
              <span className="block font-mono text-base tracking-widest">•••• {card.last}</span>
              <span className="mt-2 flex justify-between text-xs text-white/70">
                <span>{card.holder}</span>
                <span className="tabular-nums">{card.expires}</span>
              </span>
            </span>
          </div>
          <SwankButton className="mt-4 w-full">Use another card</SwankButton>
        </div>
      </div>
      <div className="mt-10 flex items-center justify-between">
        <h3 className="text-base font-semibold">Invoices</h3>
        {years.length > 1 && <SegmentedControl label="Year" options={years} value={year} onValueChange={setYear} />}
      </div>
      <ul className="mt-3 divide-y divide-border/70 border-t border-border/70">
        {list.map((invoice) => {
          const state = paid.includes(invoice.id) ? "Paid" : invoice.state
          return (
            <li key={invoice.id} className="flex items-center gap-4 py-3">
              <FileText aria-hidden className="size-4.5 text-muted-foreground" />
              <span className="min-w-0 flex-1">
                <span className="block font-medium tabular-nums">{invoice.id}</span>
                <span className="block text-[13px] text-muted-foreground">{invoice.date}</span>
              </span>
              <Badge appearance="outline" tone={tone[state]}>
                {state}
              </Badge>
              <span className="w-16 text-right tabular-nums">${invoice.amount}</span>
              {state === "Paid" ? (
                <span className="flex w-19 justify-end">
                  <IconButton label={`Download ${invoice.id}`}>
                    <Download />
                  </IconButton>
                </span>
              ) : (
                <SwankButton
                  size="sm"
                  variant="primary"
                  className="w-19"
                  loading={busy === invoice.id}
                  onClick={async () => {
                    setBusy(invoice.id)
                    await onPay?.(invoice.id)
                    setBusy("")
                    setPaid([...paid, invoice.id])
                  }}
                >
                  Pay
                </SwankButton>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
