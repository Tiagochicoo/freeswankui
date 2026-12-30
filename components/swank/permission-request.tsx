"use client"

import * as React from "react"
import { Check, KeyRound, ShieldCheck, ShieldX, X } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type PermissionLength = "Once" | "For an hour" | "Always"
export type PermissionRequestProps = {
  agent: string
  /** The right, such as "Read your calendar". */ right: string
  why: string
  /** Plain lines on what will happen. */ will: string[]
  wont?: string[]
  icon?: React.ReactNode
  onAnswer?: (length: PermissionLength | undefined) => void
  className?: string
}

export function PermissionRequest({ agent, right, why, will, wont = [], icon, onAnswer, className }: PermissionRequestProps) {
  const [length, setLength] = React.useState<PermissionLength>("Once")
  const [state, setState] = React.useState<"asking" | "allowed" | "denied">("asking")
  const answer = (allowed: boolean) => {
    setState(allowed ? "allowed" : "denied")
    onAnswer?.(allowed ? length : undefined)
  }
  if (state !== "asking")
    return (
      <div
        role="status"
        className={cn("flex items-center gap-2.5 rounded-2xl bg-card py-2 pr-2 pl-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}
      >
        {state === "allowed" ? (
          <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
        ) : (
          <ShieldX className="size-4 text-muted-foreground" />
        )}
        <span className="min-w-0 flex-1 truncate">
          {right}, <span className="text-muted-foreground">{state === "allowed" ? length.toLowerCase() : "not allowed"}</span>
        </span>
        <SwankButton
          size="sm"
          variant="ghost"
          onClick={() => {
            setState("asking")
            onAnswer?.(undefined)
          }}
        >
          {state === "allowed" ? "Take back" : "Change"}
        </SwankButton>
      </div>
    )
  return (
    <section aria-label={`${agent} asks: ${right}`} className={cn("rounded-2xl bg-card p-5 text-[13px] shadow-sm ring-1 ring-border/70", className)}>
      <div aria-hidden className="flex items-center gap-2">
        <AgentMark tile name={agent} className="size-9 rounded-xl" />
        <span className="h-px w-6 border-t border-dashed border-foreground/30" />
        <span className="flex size-9 items-center justify-center rounded-xl bg-muted [&_svg]:size-4">{icon ?? <KeyRound />}</span>
      </div>
      <h3 className="mt-4 text-sm font-semibold">
        {agent} would like to {right.charAt(0).toLowerCase() + right.slice(1)}
      </h3>
      <p className="mt-1 leading-5 text-muted-foreground">{why}</p>
      <ul className="mt-3 space-y-1.5">
        {will.map((line) => (
          <li key={line} className="flex gap-2">
            <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            {line}
          </li>
        ))}
        {wont.map((line) => (
          <li key={line} className="flex gap-2 text-muted-foreground">
            <X aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            {line}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl label="How long" options={["Once", "For an hour", "Always"]} value={length} onValueChange={setLength} />
        <span className="flex gap-2">
          <SwankButton onClick={() => answer(false)}>Deny</SwankButton>
          <SwankButton variant="primary" onClick={() => answer(true)}>
            Allow
          </SwankButton>
        </span>
      </div>
    </section>
  )
}
