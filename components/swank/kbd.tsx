"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const symbols: Record<string, [string, string]> = {
  mod: ["⌘", "Command"],
  shift: ["⇧", "Shift"],
  alt: ["⌥", "Option"],
  enter: ["↵", "Enter"],
  esc: ["Esc", "Escape"],
  up: ["↑", "Up arrow"],
  down: ["↓", "Down arrow"],
}

const subscribe = () => () => {}
const onMac = () => /Mac|iPhone|iPad/.test(navigator.platform)

export type KbdProps = React.ComponentProps<"kbd"> & {
  /** Keys joined by "+", such as "mod+k". "mod" is Command on a Mac and Ctrl elsewhere. */
  keys: string
}

export function Kbd({ keys, className, ...props }: KbdProps) {
  const mac = React.useSyncExternalStore(subscribe, onMac, () => true)
  const parts = keys.split("+").map((key) => (key === "mod" && !mac ? ["Ctrl", "Control"] : (symbols[key] ?? [key.toUpperCase(), key])))
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center gap-0.5 rounded-md bg-muted px-1.5 font-sans text-[11px] font-medium text-muted-foreground",
        className
      )}
      {...props}
    >
      <span aria-hidden className="flex gap-0.5">
        {parts.map(([symbol]) => (
          <span key={symbol}>{symbol}</span>
        ))}
      </span>
      <span className="sr-only">{parts.map(([, name]) => name).join(" ")}</span>
    </kbd>
  )
}
