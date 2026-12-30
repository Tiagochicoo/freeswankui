"use client"

import * as React from "react"

import { floating, type Placement } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type HoverCardProps = {
  /** The card's content. */ card: React.ReactNode
  children: React.ReactNode
  placement?: Placement
  href?: string
  className?: string
}

export function HoverCard({ card, children, placement = "bottom-start", href = "#", className }: HoverCardProps) {
  const id = React.useId()
  const panel = React.useRef<HTMLSpanElement>(null)
  const link = React.useRef<HTMLAnchorElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  const later = (action: () => void, wait: number) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(action, wait)
  }
  const show = (wait: number) => later(() => panel.current?.showPopover({ source: link.current! }), wait)
  const hide = (wait = 200) => later(() => panel.current?.hidePopover(), wait)
  return (
    <span
      onPointerEnter={(event) => event.pointerType === "mouse" && show(350)}
      onPointerLeave={() => hide()}
      onKeyDown={(event) => event.key === "Escape" && hide(0)}
    >
      <a
        ref={link}
        href={href}
        aria-describedby={id}
        onFocus={(event) => event.target.matches(":focus-visible") && show(0)}
        onBlur={() => hide()}
        className="relative rounded-sm font-medium underline after:absolute after:-inset-x-1 after:-inset-y-2 pointer-coarse:after:-inset-y-3 decoration-foreground/25 underline-offset-3 outline-none hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {children}
      </a>
      <span ref={panel} id={id} popover="manual" className={cn(floating(placement), "w-64 p-4 text-left leading-5 font-normal", className)}>
        {card}
      </span>
    </span>
  )
}
