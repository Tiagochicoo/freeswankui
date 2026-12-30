"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type Key = [symbol: string, name: string]
const symbols: Record<string, Key> = {
  enter: ["↵", "Enter"],
  esc: ["Esc", "Escape"],
  tab: ["Tab", "Tab"],
  space: ["Space", "Space"],
  backspace: ["⌫", "Backspace"],
  up: ["↑", "Up arrow"],
  down: ["↓", "Down arrow"],
  left: ["←", "Left arrow"],
  right: ["→", "Right arrow"],
}
const apple: Record<string, Key> = {
  mod: ["⌘", "Command"],
  ctrl: ["⌃", "Control"],
  shift: ["⇧", "Shift"],
  alt: ["⌥", "Option"],
}
const others: Record<string, Key> = {
  mod: ["Ctrl", "Control"],
  ctrl: ["Ctrl", "Control"],
  shift: ["Shift", "Shift"],
  alt: ["Alt", "Alt"],
}

const subscribe = () => () => {}
const onMac = () => /Mac|iPhone|iPad/.test(navigator.platform)

export type KbdProps = React.ComponentProps<"kbd"> & {
  /** Keys joined by "+", such as "mod+k". "mod" is Command on a Mac and Ctrl elsewhere. */
  keys: string
  /** Gives each key its own cap, for lists of shortcuts. */
  split?: boolean
}

const cap =
  "inline-flex h-5 min-w-5 items-center justify-center gap-0.5 rounded-md bg-muted px-1.5 font-sans text-[11px] font-medium text-muted-foreground"

export function Kbd({ keys, split, className, ...props }: KbdProps) {
  const mac = React.useSyncExternalStore(subscribe, onMac, () => true)
  const parts = keys.split("+").map((key): Key => symbols[key] ?? (mac ? apple : others)[key] ?? [key.toUpperCase(), key])
  const caps = parts.map(([symbol], i) => (
    <span key={i} className={split ? cn(cap, "h-6 min-w-6 bg-card text-foreground/80 shadow-[0_1px_0_var(--border)] ring-1 ring-border") : undefined}>
      {symbol}
    </span>
  ))
  return (
    <kbd className={cn(split ? "inline-flex gap-1 font-sans" : cap, className)} {...props}>
      <span aria-hidden className={cn("flex", split ? "gap-1" : "gap-0.5")}>
        {caps}
      </span>
      <span className="sr-only">{parts.map(([, name]) => name).join(" ")}</span>
    </kbd>
  )
}
