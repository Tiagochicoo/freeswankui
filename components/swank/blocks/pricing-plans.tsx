"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { RollingNumber } from "@/components/swank/like-row"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type PricePlan = {
  id: string
  name: string
  text: string
  /** Per month. */ monthly: number
  /** Per month when paid yearly. */ yearly: number
  features: string[]
  action: string
  best?: string
}

export function PricingPlans({
  heading,
  plans,
  onChoose,
  currency = "$",
  className,
}: {
  heading?: React.ReactNode
  plans: PricePlan[]
  onChoose?: (id: string, period: "month" | "year") => void
  currency?: string
  className?: string
}) {
  const [period, setPeriod] = React.useState<"month" | "year">("year")
  const saved = Math.max(...plans.map((plan) => (plan.monthly ? Math.round((1 - plan.yearly / plan.monthly) * 100) : 0)))
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      {heading}
      <div className="mt-8 flex items-center justify-center gap-3">
        <SegmentedControl
          label="Pay by"
          options={[
            { value: "month", label: "Monthly" },
            { value: "year", label: "Yearly" },
          ]}
          value={period}
          onValueChange={setPeriod}
        />
        {saved > 0 && (
          <span
            className={cn("text-[13px] transition-colors", period === "year" ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground")}
          >
            Save up to {saved}%
          </span>
        )}
      </div>
      <ul className="mt-10 grid items-stretch gap-4 md:auto-cols-fr md:grid-flow-col">
        {plans.map((plan) => (
          <li
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-3xl bg-card p-6 shadow-xs ring-1 ring-border/70",
              plan.best && "shadow-xl ring-2 shadow-brand-600/10 ring-brand-600 dark:ring-brand-500"
            )}
          >
            {plan.best && (
              <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-1 text-xs font-medium text-white dark:bg-brand-500">
                {plan.best}
              </span>
            )}
            <h3 className="font-semibold">{plan.name}</h3>
            <p className="mt-1 min-h-10 text-sm leading-5 text-muted-foreground">{plan.text}</p>
            <p className="mt-5 flex items-baseline gap-1.5">
              <span className="flex text-4xl font-semibold tracking-[-0.045em]">
                {currency}
                <RollingNumber value={plan[period === "year" ? "yearly" : "monthly"]} />
              </span>
              <span className="text-sm text-muted-foreground">a month</span>
            </p>
            <p className="mt-1 h-5 text-[13px] text-muted-foreground">
              {plan.monthly === 0
                ? "Forever"
                : period === "year"
                  ? `${currency}${(plan.yearly * 12).toLocaleString("en-US")} once a year`
                  : "Stop any time"}
            </p>
            <SwankButton size="lg" variant={plan.best ? "primary" : undefined} className="mt-6 w-full" onClick={() => onChoose?.(plan.id, period)}>
              {plan.action}
            </SwankButton>
            <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-6 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2.5 leading-5">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600 dark:text-brand-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
