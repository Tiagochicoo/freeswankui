"use client"

import * as React from "react"
import { X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type SideSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  /** On phones every sheet comes from the bottom. */
  side?: "right" | "left" | "bottom"
  /** Buttons that stay in view under the content. */
  footer?: React.ReactNode
  children?: React.ReactNode
  className?: string
}

const places = {
  right:
    "sm:my-2 sm:mr-2 sm:ml-auto sm:h-[calc(100dvh-1rem)] sm:max-h-none sm:max-w-md sm:translate-x-[calc(100%+1rem)] sm:starting:open:translate-x-[calc(100%+1rem)]",
  left: "sm:my-2 sm:mr-auto sm:ml-2 sm:h-[calc(100dvh-1rem)] sm:max-h-none sm:max-w-md sm:translate-x-[calc(-100%-1rem)] sm:starting:open:translate-x-[calc(-100%-1rem)]",
  bottom:
    "sm:mx-auto sm:mt-auto sm:mb-2 sm:max-h-[85dvh] sm:max-w-xl sm:translate-y-[calc(100%+1rem)] sm:starting:open:translate-y-[calc(100%+1rem)]",
}

/** Uses the native dialog element, so focus stays inside, Escape closes it and focus returns to where it was. */
export function SideSheet({ open, onOpenChange, title, description, side = "right", footer, children, className }: SideSheetProps) {
  const id = React.useId()
  const sheet = React.useRef<HTMLDialogElement>(null)
  const pressed = React.useRef(false)
  const drag = React.useRef<{ x: number; y: number; at: number; axis: "x" | "y"; way: 1 | -1; by: number } | null>(null)

  React.useEffect(() => {
    if (!open) return sheet.current?.close()
    if (!sheet.current?.open) sheet.current?.showModal()
    const page = document.documentElement
    const before = page.style.overflow
    page.style.overflow = "hidden"
    return () => {
      page.style.overflow = before
    }
  }, [open])

  const endDrag = (event: React.PointerEvent) => {
    const now = drag.current
    if (!now || !sheet.current) return
    drag.current = null
    // Without the inline styles it slides on from here, either back or out.
    sheet.current.style.transition = ""
    sheet.current.style.translate = ""
    const speed = now.by / Math.max(1, event.timeStamp - now.at)
    if (event.type === "pointerup" && (now.by > 110 || (now.by > 24 && speed > 0.5))) onOpenChange(false)
  }

  return (
    <dialog
      ref={sheet}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-text` : undefined}
      onClose={(event) => event.target === event.currentTarget && onOpenChange(false)}
      onPointerDown={(event) => {
        pressed.current = event.target === event.currentTarget
      }}
      onClick={(event) => event.target === event.currentTarget && pressed.current && onOpenChange(false)}
      className={cn(
        "fixed inset-0 w-full flex-col overflow-hidden rounded-2xl bg-popover text-[13px] text-popover-foreground ring-1 ring-foreground/9 dark:ring-white/12 dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.05)]",
        "shadow-[0_8px_24px_-6px_rgb(0_0_0/0.12),0_32px_80px_-16px_rgb(0_0_0/0.3)] dark:shadow-[0_32px_80px_-8px_rgb(0_0_0/0.8)]",
        "transition-[translate,overlay,display] transition-discrete duration-200 ease-in not-open:pointer-events-none open:flex open:translate-x-0 open:translate-y-0 open:duration-450 open:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        "backdrop:bg-black/0 backdrop:transition-[background-color,overlay,display] backdrop:duration-250 backdrop:transition-discrete open:backdrop:bg-black/35 starting:open:backdrop:bg-black/0 dark:open:backdrop:bg-black/60",
        "max-sm:mt-auto max-sm:mb-0 max-sm:max-h-[88dvh] max-sm:max-w-none max-sm:translate-y-full max-sm:rounded-b-none max-sm:pb-[env(safe-area-inset-bottom)] max-sm:starting:open:translate-y-full",
        places[side],
        className
      )}
    >
      <header
        onPointerDown={(event) => {
          if (event.button || (event.target as Element).closest("button, a, input")) return
          const upward = side === "bottom" || innerWidth < 640
          event.currentTarget.setPointerCapture(event.pointerId)
          drag.current = {
            x: event.clientX,
            y: event.clientY,
            at: event.timeStamp,
            axis: upward ? "y" : "x",
            way: !upward && side === "left" ? -1 : 1,
            by: 0,
          }
        }}
        onPointerMove={(event) => {
          const now = drag.current
          if (!now || !sheet.current) return
          now.by = Math.max(0, (now.axis === "x" ? event.clientX - now.x : event.clientY - now.y) * now.way)
          sheet.current.style.transition = "none"
          sheet.current.style.translate = now.axis === "x" ? `${now.by * now.way}px 0` : `0 ${now.by}px`
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative shrink-0 cursor-grab touch-none p-5 pr-14 pb-4 select-none active:cursor-grabbing"
      >
        <span
          aria-hidden
          className={cn("absolute top-2 left-1/2 h-1 w-9 -translate-x-1/2 rounded-full bg-foreground/15", side !== "bottom" && "sm:hidden")}
        />
        <h2 id={`${id}-title`} className="text-[15px] leading-5 font-semibold tracking-[-0.01em] text-balance">
          {title}
        </h2>
        {description && (
          <p id={`${id}-text`} className="mt-1 text-pretty text-muted-foreground">
            {description}
          </p>
        )}
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-1 pb-5">{children}</div>
      {footer && (
        <footer className="flex shrink-0 justify-end gap-2 border-t border-foreground/8 bg-muted/40 px-5 py-3 max-sm:[&>button]:h-10 max-sm:[&>button]:flex-1">
          {footer}
        </footer>
      )}
      {/* Last in the order, so opening focuses the first field and not this button. */}
      <SwankButton variant="ghost" size="icon-sm" aria-label="Close" className="absolute top-3.5 right-3.5" onClick={() => onOpenChange(false)}>
        <X />
      </SwankButton>
    </dialog>
  )
}
