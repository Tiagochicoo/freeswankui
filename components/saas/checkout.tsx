"use client"

import * as React from "react"
import { Check, Lock } from "lucide-react"

import { Panel } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { SwankButton } from "@/components/swank/button"
import { toast } from "@/components/swank/toaster"
import { messageOf } from "@/components/saas/act"
import { TextLink, useNav, useParam } from "@/components/saas/nav"
import { Page } from "@/components/saas/states"
import { api } from "@/lib/saas/api"
import { planOf, plans, priceOf, type Period } from "@/lib/saas/config"
import { money } from "@/lib/saas/format"
import { refresh } from "@/lib/saas/use-data"

/** The step before a payment. Nobody can pay here: `api.pay` is where your payment provider goes. */
export function Checkout() {
  const nav = useNav()
  const wanted = { plan: useParam("plan"), period: useParam("period") }
  const [chosen, setPeriod] = React.useState<Period>()
  const plan = plans.find((item) => item.id === wanted.plan && item.monthly > 0) ?? planOf("studio")
  const period = chosen ?? (wanted.period === "month" ? "month" : "year")
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState<string>()
  const total = priceOf(plan, period)
  const saved = plan.monthly * 12 - total

  const pay = async () => {
    setBusy(true)
    setProblem(undefined)
    try {
      await api.pay(plan.id, period)
      refresh()
      toast(`You are on ${plan.name}`, { tone: "success", description: "The invoice is on your billing page." })
      nav.go("/settings/billing", { replace: true })
    } catch (error) {
      setProblem(messageOf(error))
      setBusy(false)
    }
  }

  return (
    <Page title="Checkout" text="Check your order, then pay." className="max-w-4xl">
      <div className="grid items-start gap-4 text-[13px] md:grid-cols-[1.2fr_1fr]">
        <Panel className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold tracking-[-0.02em]">{plan.name} plan</h2>
            <SegmentedControl
              label="Pay by"
              options={[
                { value: "month", label: "Monthly" },
                { value: "year", label: "Yearly" },
              ]}
              value={period}
              onValueChange={setPeriod}
            />
          </div>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            {plan.features.map((feature) => (
              <li key={feature} className="flex gap-2.5">
                <Check aria-hidden className="mt-0.75 size-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
                {feature}
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2.5 border-t border-border/70 pt-5 tabular-nums *:flex *:justify-between">
            <div>
              <dt className="text-muted-foreground">{period === "year" ? `12 months at ${money(plan.monthly)}` : "One month"}</dt>
              <dd>{money(period === "year" ? plan.monthly * 12 : total)}</dd>
            </div>
            {period === "year" && (
              <div className="text-emerald-700 dark:text-emerald-400">
                <dt>Paying once a year</dt>
                <dd>-{money(saved)}</dd>
              </div>
            )}
            <div className="border-t border-border/70 pt-3 text-base font-semibold">
              <dt>Today</dt>
              <dd>{money(total)}</dd>
            </div>
          </dl>
        </Panel>
        <Panel className="p-5">
          <h2 className="text-base font-semibold tracking-[-0.02em]">Payment</h2>
          <div className="mt-4 rounded-xl border border-dashed border-foreground/25 bg-muted/40 p-4 leading-5 text-pretty">
            <p className="font-medium">Your payment provider goes here</p>
            <p className="mt-1 text-muted-foreground">
              This is a sample, so no card is asked for and nobody is charged. Connect a provider in <code className="font-mono text-xs">lib/saas/api.ts</code>, in the function <code className="font-mono text-xs">pay</code>.
            </p>
          </div>
          {problem && (
            <p role="alert" className="mt-4 rounded-xl bg-amber-500/12 p-3 text-pretty text-amber-900 dark:text-amber-200">
              {problem}
            </p>
          )}
          <SwankButton variant="primary" size="lg" loading={busy} onClick={() => void pay()} className="mt-4 w-full">
            <Lock />
            Pay {money(total)} with a sample card
          </SwankButton>
          <p className="mt-4 text-center text-xs leading-5 text-pretty text-muted-foreground">
            It renews every {period} until you cancel. See the <TextLink to="/terms">terms</TextLink>.
          </p>
        </Panel>
      </div>
    </Page>
  )
}
