"use client"

import * as React from "react"
import { Circle, CircleHelp, Target, TriangleAlert, X } from "lucide-react"

import { Card } from "@/components/swank/card"
import { Collapse } from "@/components/swank/collapse"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type Cause = { id: string; text: string; state: "ruled-out" | "checking" | "likely" | "found" | "open"; proof?: string; causes?: Cause[] }

export function CauseFinder({ symptom, causes, className }: { symptom: string; causes: Cause[]; className?: string }) {
  const [closed, setClosed] = React.useState<string[]>([])
  const mark = {
    "ruled-out": <X aria-label="Ruled out" className="size-3.5 text-muted-foreground" />,
    checking: <Spinner className="size-3.5 text-brand-600 dark:text-brand-400" />,
    likely: <CircleHelp aria-label="Likely" className="size-3.5 text-amber-600 dark:text-amber-400" />,
    found: <Target aria-label="Cause" className="size-3.5 text-red-600 dark:text-red-400" />,
    open: <Circle aria-label="Not checked" className="size-3.5 text-muted-foreground/60" />,
  }
  const list = (items: Cause[], depth: number) => (
    <ul className={cn(depth > 0 && "ml-[17px] border-l border-border pl-3")}>
      {items.map((item) => {
        const open = !closed.includes(item.id)
        return (
          <li key={item.id} className="relative">
            {depth > 0 && <span aria-hidden className="absolute top-[17px] -left-3 w-2.5 border-t border-border" />}
            <button
              type="button"
              disabled={!item.causes && !item.proof}
              aria-expanded={item.causes || item.proof ? open : undefined}
              onClick={() => setClosed(open ? [...closed, item.id] : closed.filter((id) => id !== item.id))}
              className={cn(
                "flex min-h-8.5 w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left outline-none enabled:hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring",
                item.state === "found" && "bg-red-500/8 font-medium enabled:hover:bg-red-500/12"
              )}
            >
              <span className="shrink-0">{mark[item.state]}</span>
              <span
                className={cn(
                  "min-w-0 flex-1 leading-5",
                  item.state === "ruled-out" && "text-muted-foreground line-through decoration-foreground/30"
                )}
              >
                {item.text}
              </span>
            </button>
            <Collapse open={open}>
              {item.proof && <p className="pr-2 pb-1.5 pl-[30px] text-xs leading-4.5 text-muted-foreground">{item.proof}</p>}
              {item.causes && list(item.causes, depth + 1)}
            </Collapse>
          </li>
        )
      })}
    </ul>
  )
  return (
    <Card
      className={className}
      title={
        <span className="flex items-center gap-2">
          <TriangleAlert aria-hidden className="size-4 text-amber-600 dark:text-amber-400" />
          {symptom}
        </span>
      }
    >
      {list(causes, 0)}
    </Card>
  )
}
