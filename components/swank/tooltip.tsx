"use client"

import * as React from "react"

import { Kbd } from "@/components/swank/kbd"
import { floating, type Placement } from "@/components/swank/popover"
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
    timer.current = setTimeout(() => tip.current?.showPopover({ source }), wait)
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
          "pointer-events-none rounded-lg bg-neutral-900 px-2 py-1 text-xs font-medium text-white ring-0 dark:bg-neutral-100 dark:text-neutral-900"
        )}
      >
        {label}
        {keys && <Kbd keys={keys} className="ml-2 h-4 bg-white/15 px-1 text-[10px] text-inherit dark:bg-black/10" />}
      </div>
    </span>
  )
}
