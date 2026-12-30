"use client"

import * as React from "react"

import { SwankButton, type SwankButtonProps } from "@/components/swank/button"
import { cn } from "@/lib/utils"

const areas = {
  "bottom-start": "my-1.5 [position-area:block-end_span-inline-end]",
  "bottom-end": "my-1.5 [position-area:block-end_span-inline-start]",
  "bottom-center": "my-1.5 [position-area:block-end]",
  "top-start": "my-1.5 [position-area:block-start_span-inline-end]",
  "top-end": "my-1.5 [position-area:block-start_span-inline-start]",
  "top-center": "my-1.5 [position-area:block-start]",
  "right-start": "mx-1.5 [position-area:inline-end_span-block-end]",
}

export type Placement = keyof typeof areas

/** Classes for any element with the `popover` attribute. CSS anchor positioning places it next to the button that opened it. */
export function floating(placement: Placement = "bottom-start") {
  return cn(
    "fixed inset-auto m-0 rounded-xl bg-popover text-[13px] text-popover-foreground shadow-lg ring-1 ring-border outline-none [position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
    "transition-[opacity,translate] duration-150 starting:open:-translate-y-1 starting:open:opacity-0 motion-reduce:transition-none",
    areas[placement]
  )
}

export type PopoverProps = {
  label: string
  /** What the trigger button shows. */
  trigger: React.ReactNode
  triggerProps?: SwankButtonProps
  placement?: Placement
  title?: string
  description?: string
  /** Pass a function to get a `close` callback. */
  children?: React.ReactNode | ((close: () => void) => React.ReactNode)
  className?: string
}

/** Opens on press, closes on Escape or a press outside, and returns focus to the trigger. */
export function Popover({ label, trigger, triggerProps, placement, title, description, children, className }: PopoverProps) {
  const id = React.useId()
  const panel = React.useRef<HTMLDivElement>(null)
  return (
    <>
      <SwankButton aria-haspopup="dialog" popoverTarget={id} {...triggerProps}>
        {trigger}
      </SwankButton>
      <div ref={panel} id={id} popover="auto" role="dialog" aria-label={label} className={cn(floating(placement), "w-72 p-4", className)}>
        {title && <h3 className="font-semibold tracking-[-0.01em]">{title}</h3>}
        {description && <p className="mt-0.5 text-muted-foreground">{description}</p>}
        {typeof children === "function" ? children(() => panel.current?.hidePopover()) : children}
      </div>
    </>
  )
}
