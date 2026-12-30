"use client"

import { CornerDownRight, X } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type LearnedRule = { id: string; rule: string; from: { who: string; text: string }[]; state: "new" | "kept" }

export function LearnedRules({
  rules,
  onKeep,
  onForget,
  className,
}: {
  rules: LearnedRule[]
  onKeep: (id: string) => void
  onForget: (id: string) => void
  className?: string
}) {
  return (
    <section aria-label="Learned rules" className={cn("w-full space-y-3 text-[13px]", className)}>
      {rules
        .toSorted((a, b) => Number(b.state === "new") - Number(a.state === "new"))
        .map((rule) => (
          <div key={rule.id} className={cn("rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border", rule.state === "new" && "ring-brand-500/40")}>
            <ul className="space-y-1.5">
              {rule.from.map((note) => (
                <li key={note.text} className="flex items-start gap-2 text-muted-foreground">
                  <SwankAvatar name={note.who} className="mt-px size-4.5 text-[7px]" />
                  <span className="leading-5">"{note.text}"</span>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex items-start gap-2">
              <CornerDownRight aria-hidden className="mt-0.5 ml-0.5 size-4 shrink-0 text-brand-600 dark:text-brand-400" />
              <p className="flex-1 leading-5 font-medium">{rule.rule}</p>
              {rule.state === "kept" && (
                <IconButton small label="Forget this rule" className="-my-1 -mr-1" onClick={() => onForget(rule.id)}>
                  <X />
                </IconButton>
              )}
            </div>
            {rule.state === "new" && (
              <div className="mt-3 flex items-center gap-2 border-t border-border/70 pt-3">
                <Badge tone="blue">New rule</Badge>
                <SwankButton size="sm" className="ml-auto" onClick={() => onForget(rule.id)}>
                  Forget
                </SwankButton>
                <SwankButton size="sm" variant="primary" onClick={() => onKeep(rule.id)}>
                  Keep
                </SwankButton>
              </div>
            )}
          </div>
        ))}
      {rules.length === 0 && <p className="py-8 text-center text-muted-foreground">No rules yet. Corrections you give will show up here.</p>}
    </section>
  )
}
