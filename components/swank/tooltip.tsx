"use client"

import * as React from "react"

import { Kbd } from "@/components/swank/kbd"
import { floating, openFrom, type Placement } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type TooltipProps = {
  label: string
  /** A shortcut to show, such as "mod+k". */
  keys?: string
  placement?: Placement
  /** One focusable element. */
  children: React.ReactElement<{ "aria-describedby"?: string }>
}

let lastClosed = 0

export function Tooltip({ label, keys, placement = "top-center", children }: TooltipProps) {
  const id = React.useId()
  const tip = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  const show = (source: HTMLElement, wait: number) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => openFrom(tip.current, source), wait)
  }
  const hide = () => {
    clearTimeout(timer.current)
    if (!tip.current?.matches(":popover-open")) return
    tip.current.hidePopover()
    lastClosed = Date.now()
  }
  return (
    <span
      className="inline-flex"
      onPointerEnter={(event) => event.pointerType === "mouse" && show(event.currentTarget, Date.now() - lastClosed < 300 ? 0 : 450)}
      onPointerLeave={hide}
      onPointerDown={hide}
      onFocus={(event) => (event.target as HTMLElement).matches(":focus-visible") && show(event.currentTarget, 0)}
      onBlur={hide}
      onKeyDown={(event) => event.key === "Escape" && hide()}
    >
      {React.cloneElement(children, { "aria-describedby": id })}
      <div
        ref={tip}
        id={id}
        popover="manual"
        role="tooltip"
        className={cn(
          floating(placement),
          "pointer-events-none max-w-64 rounded-lg bg-neutral-900 px-2 py-1 text-xs leading-4 font-medium text-pretty text-white shadow-[0_4px_12px_-2px_rgb(0_0_0/0.28)] ring-0 inset-shadow-[0_1px_0_rgb(255_255_255/0.12)] dark:bg-neutral-100 dark:text-neutral-900 dark:shadow-[0_4px_12px_-2px_rgb(0_0_0/0.6)]"
        )}
      >
        {label}
        {keys && <Kbd keys={keys} className="ml-2 h-4 bg-white/15 px-1 text-[10px] text-inherit dark:bg-black/10" />}
      </div>
    </span>
  )
}
