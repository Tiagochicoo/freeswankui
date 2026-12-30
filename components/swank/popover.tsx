"use client"

import * as React from "react"

import { SwankButton, type SwankButtonProps } from "@/components/swank/button"
import { cn } from "@/lib/utils"

const areas = {
  "bottom-start": "origin-top-left my-1.5 [position-area:block-end_span-inline-end]",
  "bottom-end": "origin-top-right my-1.5 [position-area:block-end_span-inline-start]",
  "bottom-center": "origin-top my-1.5 [position-area:block-end]",
  "top-start": "origin-bottom-left my-1.5 [position-area:block-start_span-inline-end]",
  "top-end": "origin-bottom-right my-1.5 [position-area:block-start_span-inline-start]",
  "top-center": "origin-bottom my-1.5 [position-area:block-start]",
  "right-center": "origin-left mx-1.5 [position-area:inline-end]",
  "right-start": "origin-top-left mx-1.5 [position-area:inline-end_span-block-end]",
}

/** The shadow and edge of everything that floats above the page. */
export const lifted =
  "shadow-[0_2px_4px_-1px_rgb(0_0_0/0.06),0_12px_28px_-6px_rgb(0_0_0/0.16)] ring-1 ring-foreground/9 dark:shadow-[0_12px_32px_-4px_rgb(0_0_0/0.65)] dark:ring-white/12 dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.05)]"

export type Placement = keyof typeof areas

/** Classes for any element with the `popover` attribute. CSS anchor positioning places it next to the button that opened it. */
export function floating(placement: Placement = "bottom-start") {
  return cn(
    "fixed inset-auto m-0 max-w-[calc(100vw-1rem)] rounded-xl bg-popover text-[13px] text-popover-foreground outline-none",
    "[position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline,block-end_span-all,block-start_span-all]",
    lifted,
    // It springs out of its trigger, and leaves faster than it came.
    "scale-[0.96] opacity-0 transition-[opacity,scale,overlay,display] transition-discrete duration-100 not-open:pointer-events-none motion-reduce:transition-none",
    "open:scale-100 open:opacity-100 open:duration-220 open:ease-[cubic-bezier(0.2,1.3,0.4,1)] starting:open:scale-[0.94] starting:open:opacity-0",
    areas[placement]
  )
}

/** Makes a panel grow out of the middle of its trigger, on whichever side it ended up. */
export function aim(panel: HTMLElement) {
  const trigger = document.querySelector(`[popovertarget="${CSS.escape(panel.id)}"]`)
  if (!trigger) return
  const from = trigger.getBoundingClientRect()
  const to = panel.getBoundingClientRect()
  const x = Math.min(to.width, Math.max(0, from.left + from.width / 2 - to.left))
  const y = Math.min(to.height, Math.max(0, from.top + from.height / 2 - to.top))
  panel.style.transformOrigin = `${x}px ${y}px`
}

/** Opens a panel next to an element. TypeScript 5 does not know the `source` option of showPopover yet, so it is typed here. */
export function openFrom(panel: HTMLElement | null, source: HTMLElement) {
  ;(panel?.showPopover as ((options: { source: HTMLElement }) => void) | undefined)?.call(panel, { source })
}

/** Opens a menu or a list from its button with the up and down keys too. */
export const openWithArrows = (event: React.KeyboardEvent<HTMLButtonElement>) => {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
  event.preventDefault()
  event.currentTarget.click()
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
      <div
        ref={panel}
        id={id}
        popover="auto"
        role="dialog"
        aria-label={label}
        onToggle={(event) => event.newState === "open" && event.target === event.currentTarget && aim(event.currentTarget)}
        className={cn(floating(placement), "w-72 p-4", className)}
      >
        {title && <h3 className="font-semibold tracking-[-0.01em]">{title}</h3>}
        {description && <p className="mt-1 text-pretty text-muted-foreground">{description}</p>}
        {typeof children === "function" ? children(() => panel.current?.hidePopover()) : children}
      </div>
    </>
  )
}
