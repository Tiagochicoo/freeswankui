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
  React.useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal()
    if (!open) dialog.current?.close()
  }, [open])
  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-text` : undefined}
      onClose={() => onOpenChange(false)}
      onClick={(event) => event.target === event.currentTarget && onOpenChange(false)}
      className={cn(
        "m-auto max-h-[85dvh] w-full max-w-md overflow-hidden rounded-2xl bg-popover text-[13px] text-popover-foreground shadow-xl ring-1 ring-border transition-[opacity,scale] duration-200 backdrop:bg-black/40 open:flex open:flex-col starting:open:scale-97 starting:open:opacity-0 max-sm:mb-0 max-sm:max-w-none max-sm:rounded-b-none motion-reduce:transition-none",
        className
      )}
    >
      <header className="flex items-start justify-between gap-4 p-5 pb-3">
        <div>
          <h2 id={`${id}-title`} className="text-[15px] font-semibold tracking-[-0.01em]">
            {title}
          </h2>
          {description && (
            <p id={`${id}-text`} className="mt-1 text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        <SwankButton variant="ghost" size="icon-sm" aria-label="Close" className="-mt-1 -mr-1.5" onClick={() => onOpenChange(false)}>
          <X />
        </SwankButton>
      </header>
      {children && <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-1 pb-5">{children}</div>}
      {footer && <footer className="flex justify-end gap-2 border-t border-border/70 px-5 py-3">{footer}</footer>}
    </dialog>
  )
}

export type ConfirmDialogProps = Omit<DialogProps, "footer"> & { confirmLabel: string; onConfirm: () => void; danger?: boolean }

export function ConfirmDialog({ confirmLabel, onConfirm, danger = true, ...props }: ConfirmDialogProps) {
  return (
    <Dialog
      {...props}
      footer={
        <>
          <SwankButton onClick={() => props.onOpenChange(false)}>Cancel</SwankButton>
          <SwankButton
            variant="primary"
            className={cn(danger && "bg-red-600 text-white hover:bg-red-700")}
            onClick={() => {
              onConfirm()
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
