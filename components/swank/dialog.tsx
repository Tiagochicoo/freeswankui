"use client"

import * as React from "react"
import { X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type DialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  footer?: React.ReactNode
  children?: React.ReactNode
  className?: string
}

/** Uses the native dialog element, so focus stays inside and Escape closes it. On phones it is a sheet. */
export function Dialog({ open, onOpenChange, title, description, footer, children, className }: DialogProps) {
  const id = React.useId()
  const dialog = React.useRef<HTMLDialogElement>(null)
  const pressed = React.useRef(false)
  React.useEffect(() => {
    if (!open) return dialog.current?.close()
    if (!dialog.current?.open) dialog.current?.showModal()
    const page = document.documentElement
    const before = page.style.overflow
    page.style.overflow = "hidden"
    return () => {
      page.style.overflow = before
    }
  }, [open])
  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-text` : undefined}
      onClose={(event) => event.target === event.currentTarget && onOpenChange(false)}
      // Both ends of the press must be outside, so selecting text past the edge does not close it.
      onPointerDown={(event) => {
        pressed.current = event.target === event.currentTarget
      }}
      onClick={(event) => event.target === event.currentTarget && pressed.current && onOpenChange(false)}
      className={cn(
        "m-auto max-h-[85dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-popover text-[13px] text-popover-foreground shadow-[0_4px_10px_-2px_rgb(0_0_0/0.08),0_32px_64px_-16px_rgb(0_0_0/0.3)] ring-1 ring-foreground/9 dark:shadow-[0_32px_80px_-8px_rgb(0_0_0/0.8)] dark:ring-white/12 dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.05)]",
        "opacity-0 transition-[opacity,scale,translate,overlay,display] transition-discrete duration-150 not-open:pointer-events-none open:flex open:opacity-100 open:duration-300 open:ease-[cubic-bezier(0.2,1.15,0.4,1)] starting:open:opacity-0 motion-reduce:transition-none",
        "backdrop:bg-black/0 backdrop:transition-[background-color,overlay,display] backdrop:duration-200 backdrop:transition-discrete open:backdrop:bg-black/40 starting:open:backdrop:bg-black/0 dark:open:backdrop:bg-black/60",
        "sm:scale-[0.97] sm:open:scale-100 sm:starting:open:scale-[0.95]",
        "max-sm:mb-0 max-sm:max-w-none max-sm:translate-y-8 max-sm:rounded-b-none max-sm:pb-[env(safe-area-inset-bottom)] max-sm:open:translate-y-0 max-sm:open:ease-out max-sm:starting:open:translate-y-full",
        className
      )}
    >
      <header className="p-5 pr-14 pb-3">
        <h2 id={`${id}-title`} className="text-[15px] leading-5 font-semibold tracking-[-0.01em] text-balance">
          {title}
        </h2>
        {description && (
          <p id={`${id}-text`} className="mt-1 text-pretty text-muted-foreground">
            {description}
          </p>
        )}
      </header>
      {children && <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-1 pb-5">{children}</div>}
      {footer && (
        <footer className="flex justify-end gap-2 border-t border-foreground/8 bg-muted/40 px-5 py-3 max-sm:[&>button]:h-10 max-sm:[&>button]:flex-1">{footer}</footer>
      )}
      {/* Last in the order, so opening focuses the first field and not this button. */}
      <SwankButton variant="ghost" size="icon-sm" aria-label="Close" className="absolute top-3.5 right-3.5" onClick={() => onOpenChange(false)}>
        <X />
      </SwankButton>
    </dialog>
  )
}

export type ConfirmDialogProps = Omit<DialogProps, "footer"> & {
  confirmLabel: string
  /** Return a promise to keep the dialog open, with a spinner, until it settles. It stays open if the promise fails. */
  onConfirm: () => unknown
  danger?: boolean
}

export function ConfirmDialog({ confirmLabel, onConfirm, danger = true, ...props }: ConfirmDialogProps) {
  const [busy, setBusy] = React.useState(false)
  return (
    <Dialog
      {...props}
      footer={
        <>
          <SwankButton onClick={() => props.onOpenChange(false)}>Cancel</SwankButton>
          <SwankButton
            variant="primary"
            loading={busy}
            className={cn(danger && "bg-red-600 text-white hover:bg-red-700 active:bg-red-700 dark:from-white/16 dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.2)]")}
            onClick={async () => {
              const result = onConfirm()
              if (result instanceof Promise) {
                setBusy(true)
                try {
                  await result
                } catch {
                  return
                } finally {
                  setBusy(false)
                }
              }
              props.onOpenChange(false)
            }}
          >
            {confirmLabel}
          </SwankButton>
        </>
      }
    />
  )
}
