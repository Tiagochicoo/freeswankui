"use client"

import * as React from "react"
import { ChevronDown, ShieldCheck } from "lucide-react"

import { Card } from "@/components/swank/card"
import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type GuardStage = { id: string; label: string; blocked: number; reasons: { label: string; count: number }[] }

export function GuardrailFunnel({ total, stages, className }: { total: number; stages: GuardStage[]; className?: string }) {
  const [open, setOpen] = React.useState<string | undefined>(stages.toSorted((a, b) => b.blocked - a.blocked)[0]?.id)
  let left = total
  const rows = stages.map((stage) => {
    const before = left
    left -= stage.blocked
    return { ...stage, before, after: left }
  })
  return (
    <Card
      className={className}
      title="Safety checks"
      description={`${left.toLocaleString("en-US")} of ${total.toLocaleString("en-US")} requests passed`}
    >
      <ol className="space-y-1.5">
        {rows.map((row) => (
          <li key={row.id} className="rounded-xl ring-1 ring-border/70 ring-inset">
            <button
              type="button"
              aria-expanded={open === row.id}
              onClick={() => setOpen(open === row.id ? undefined : row.id)}
              className="w-full rounded-xl px-3 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck aria-hidden className="size-4 text-muted-foreground" />
                <span className="font-medium">{row.label}</span>
                <span className="ml-auto text-red-700 tabular-nums dark:text-red-400">
                  {row.blocked ? `${row.blocked.toLocaleString("en-US")} stopped` : <span className="text-muted-foreground">none stopped</span>}
                </span>
                <ChevronDown aria-hidden className={cn("size-3.5 text-muted-foreground transition-[rotate]", open === row.id && "rotate-180")} />
              </span>
              <span aria-hidden className="mt-2.5 flex h-2 justify-center gap-0.5">
                <span className="rounded-l-full bg-red-500/70" style={{ width: `${(row.blocked / total) * 50}%` }} />
                <span className="bg-emerald-600 dark:bg-emerald-500" style={{ width: `${(row.after / total) * 100}%` }} />
                <span className="rounded-r-full bg-red-500/70" style={{ width: `${(row.blocked / total) * 50}%` }} />
              </span>
            </button>
            <Collapse open={open === row.id && row.reasons.length > 0}>
              <ul className="space-y-1.5 px-3 pt-0.5 pb-3">
                {row.reasons.map((reason) => (
                  <li key={reason.label} className="flex justify-between text-muted-foreground">
                    <span>{reason.label}</span>
                    <span className="tabular-nums">{reason.count.toLocaleString("en-US")}</span>
                  </li>
                ))}
              </ul>
            </Collapse>
          </li>
        ))}
      </ol>
    </Card>
  )
}
