"use client"

import * as React from "react"
import { ArrowUpRight, Check, CreditCard, FileText } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { ConfirmDialog } from "@/components/swank/dialog"
import { EmptyState } from "@/components/swank/empty-state"
import { NoticeBar } from "@/components/swank/notice-bar"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { toast } from "@/components/swank/toaster"
import { act, messageOf } from "@/components/saas/act"
import { AppLink, useNav } from "@/components/saas/nav"
import { Ready } from "@/components/saas/states"
import { api } from "@/lib/saas/api"
import { planOf, plans, priceOf, type Period, type Plan } from "@/lib/saas/config"
import { longDate, money } from "@/lib/saas/format"
import type { Workspace } from "@/lib/saas/types"
import { refresh, useData } from "@/lib/saas/use-data"
import { cn } from "@/lib/utils"

export function Billing() {
  const { data, error } = useData("workspace", api.workspace)
  const { data: projects = [] } = useData("projects", api.projects)
  const { data: members = [] } = useData("members", api.members)
  return (
    <Ready data={data} error={error}>
      {(workspace) => (
        <>
          <CurrentPlan workspace={workspace} projects={projects.filter((project) => project.status !== "Done").length} people={members.length} />
          <Plans workspace={workspace} />
          <Payment workspace={workspace} />
          <Invoices />
        </>
      )}
    </Ready>
  )
}

function Usage({ label, used, limit }: { label: string; used: number; limit: number }) {
  const share = used / limit
  return (
    <div>
      <p className="flex justify-between">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-muted-foreground tabular-nums">
          <span className="font-medium text-foreground">{used}</span> of {limit}
        </span>
      </p>
      <span role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={limit} aria-valuenow={Math.min(used, limit)} className="mt-2 block h-1.5 overflow-hidden rounded-full bg-foreground/10">
        <span className={cn("block h-full rounded-full transition-[width] duration-500", share >= 1 ? "bg-amber-500" : "bg-brand-600 dark:bg-brand-500")} style={{ width: `${Math.min(100, share * 100)}%` }} />
      </span>
    </div>
  )
}

function CurrentPlan({ workspace, projects, people }: { workspace: Workspace; projects: number; people: number }) {
  const [asking, setAsking] = React.useState(false)
  const plan = planOf(workspace.plan)
  return (
    <Panel>
      {workspace.ends && (
        <NoticeBar tone="amber" className="m-3 mb-0" action={{ label: "Keep my plan", onClick: () => void act(api.keepPlan(), "Your plan goes on") }}>
          {plan.name} ends on {longDate(workspace.ends)}. After that you are on Free.
        </NoticeBar>
      )}
      <div className="flex flex-wrap items-start justify-between gap-4 p-4 text-[13px]">
        <div>
          <h2 className="text-muted-foreground">Your plan</h2>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.03em]">{plan.name}</p>
          <p className="mt-0.5 text-muted-foreground">
            {plan.monthly === 0 ? "Free, for as long as you like" : `${money(priceOf(plan, workspace.period))} a ${workspace.period}${workspace.ends ? "" : `, renews on ${longDate(workspace.renews)}`}`}
          </p>
        </div>
        {plan.monthly > 0 && !workspace.ends && (
          <SwankButton variant="ghost" className="max-sm:-ml-3" onClick={() => setAsking(true)}>
            Cancel plan
          </SwankButton>
        )}
      </div>
      <div className="grid gap-x-8 gap-y-4 border-t border-border/70 p-4 text-[13px] sm:grid-cols-2">
        <Usage label="Open projects" used={projects} limit={plan.projects} />
        <Usage label="People" used={people} limit={plan.people} />
      </div>
      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title={`Cancel ${plan.name}?`}
        description={`You keep it until ${longDate(workspace.renews)}. After that you are on Free, with room for ${plans[0].projects} open projects.`}
        confirmLabel="Cancel plan"
        onConfirm={async () => {
          try {
            await api.endPlan()
            toast("Your plan will not renew", { tone: "success" })
          } catch (error) {
            toast(messageOf(error), { tone: "error", duration: 8000 })
          }
          refresh()
        }}
      />
    </Panel>
  )
}

function Plans({ workspace }: { workspace: Workspace }) {
  const [period, setPeriod] = React.useState<Period>(workspace.period)
  const nav = useNav()
  const label = (plan: Plan) => (plan.monthly > planOf(workspace.plan).monthly ? "Upgrade" : plan.id === workspace.plan ? `Pay by ${period}` : "Switch")
  return (
    <Panel>
      <PanelHeader
        title="Plans"
        description="One price for the whole team"
        action={
          <SegmentedControl
            label="Pay by"
            options={[
              { value: "month", label: "Monthly" },
              { value: "year", label: "Yearly" },
            ]}
            value={period}
            onValueChange={setPeriod}
          />
        }
      />
      <ul className="grid divide-border/70 border-t border-border/70 text-[13px] max-md:divide-y md:grid-cols-3 md:divide-x">
        {plans.map((plan) => {
          const current = plan.id === workspace.plan && (plan.monthly === 0 || period === workspace.period)
          return (
            <li key={plan.id} className="flex flex-col p-4">
              <h3 className="flex h-5 items-center gap-2 font-medium">
                {plan.name}
                {plan.id === workspace.plan && <Badge tone="blue">Yours</Badge>}
              </h3>
              <p className="mt-2 text-xl font-semibold tracking-[-0.03em] tabular-nums">
                {money(period === "year" ? plan.yearly : plan.monthly)}
                <span className="ml-1 text-[13px] font-normal tracking-normal text-muted-foreground">a month</span>
              </p>
              <ul className="mt-3 mb-5 space-y-1.5 text-muted-foreground">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check aria-hidden className="mt-0.75 size-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              {plan.monthly > 0 && (
                <SwankButton className="mt-auto" disabled={current} variant={plan.monthly > planOf(workspace.plan).monthly ? "primary" : "outline"} onClick={() => nav.go(`/checkout?plan=${plan.id}&period=${period}`)}>
                  {current ? "Current plan" : label(plan)}
                </SwankButton>
              )}
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}

function Payment({ workspace }: { workspace: Workspace }) {
  return (
    <Panel>
      <PanelHeader
        title="Payment"
        icon={<CreditCard />}
        description={workspace.card ? `${workspace.card.brand} ending in ${workspace.card.last4}, valid until ${workspace.card.expires}` : "No card yet. You need one for a paid plan."}
        action={
          workspace.card && (
            <SwankButton onClick={() => toast("Connect your payment provider", { description: "Most have a page where customers change their card. Open it from here." })}>
              Change card
              <ArrowUpRight />
            </SwankButton>
          )
        }
      />
    </Panel>
  )
}

function Invoices() {
  const { data, error } = useData("invoices", api.invoices)
  return (
    <Ready data={data} error={error}>
      {(invoices) => (
        <Panel>
          <PanelHeader title="Invoices" />
          {invoices.length ? (
            <ul className="px-4 pb-2 text-[13px]">
              {invoices.map((invoice) => (
                <li key={invoice.id} className="relative flex items-center gap-3 border-t border-border/70 py-3 transition-colors hover:bg-muted/30">
                  <FileText aria-hidden className="size-4 text-muted-foreground" />
                  <AppLink to={`/invoices/${invoice.id}`} className="font-medium tabular-nums after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    {invoice.id}
                  </AppLink>
                  <span className="min-w-0 flex-1 truncate text-muted-foreground">{longDate(invoice.date)}</span>
                  <Badge tone={invoice.paid ? "green" : "amber"}>{invoice.paid ? "Paid" : "Open"}</Badge>
                  <span className="w-16 text-right tabular-nums">{money(invoice.lines.reduce((sum, line) => sum + line.amount, 0))}</span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={<FileText />} title="No invoices yet" description="The first one shows up when you start a paid plan." />
          )}
        </Panel>
      )}
    </Ready>
  )
}
