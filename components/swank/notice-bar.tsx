"use client"

import * as React from "react"
import { X } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type NoticeAction = { label: string; onClick: () => void }

export type NoticeBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** A short tag, such as "New". */
  tag?: React.ReactNode
  /** An icon in the color of the tone, in place of a tag. */
  icon?: React.ReactNode
  tone?: Tone
  /** The message. */
  children: React.ReactNode
  /** Your own button, or a label and a handler for a plain link after the message. */
  action?: React.ReactNode | NoticeAction
  /** Leave it out when the notice must stay. */
  onClose?: () => void
  /** Set it to false to fold the notice away. */
  open?: boolean
  /** A card or a composer. The notice tucks behind its top edge. */
  attachTo?: React.ReactNode
}

const isLink = (action: NoticeBarProps["action"]): action is NoticeAction =>
  typeof action === "object" && action !== null && !React.isValidElement(action) && "label" in action && "onClick" in action

export function NoticeBar({ tag, icon, tone, children, action, onClose, open = true, attachTo, className, ...props }: NoticeBarProps) {
  const attached = attachTo !== undefined
  const color = tones[tone ?? (attached ? "gray" : "violet")]
  const link = isLink(action) && (
    <>
      {" "}
      <button
        type="button"
        onClick={action.onClick}
        className={cn(
          "relative cursor-pointer rounded-sm font-medium underline decoration-current/35 underline-offset-3 transition-colors after:absolute after:-inset-x-1 after:-inset-y-1.5 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring pointer-coarse:after:-inset-y-2.5",
          !attached && "text-foreground"
        )}
      >
        {action.label}
      </button>
    </>
  )
  const bar = (
    <div
      role="note"
      inert={!open}
      {...(attached ? {} : props)}
      className={cn(
        "flex w-full items-center text-[13px] transition-[height,min-height,padding,margin,opacity] duration-250 ease-[cubic-bezier(0.2,1,0.3,1)] [interpolate-size:allow-keywords] motion-reduce:transition-none",
        attached
          ? "min-h-9 gap-2 py-1 pr-1.5 pl-3.5"
          : "min-h-12 gap-x-3 gap-y-2 rounded-2xl bg-card px-3 py-2 shadow-xs ring-1 ring-border/70 max-sm:flex-wrap",
        !attached && className,
        !open && "my-0 h-0 min-h-0 overflow-hidden py-0 opacity-0"
      )}
    >
      {tag && (
        <span
          className={cn(
            "flex h-6 shrink-0 items-center gap-1.5 rounded-lg px-2 text-xs font-medium [&_svg]:size-3.5",
            attached ? "bg-background/70 dark:bg-background/40" : cn("max-sm:mr-auto", color.soft)
          )}
        >
          {tag}
        </span>
      )}
      {icon && !tag && (
        <span aria-hidden className={cn("flex shrink-0 items-center justify-center [&_svg]:size-4", !attached && cn("size-7 rounded-lg", color.soft))}>
          {icon}
        </span>
      )}
      <div
        className={cn(
          "min-w-0 flex-1 leading-5 text-pretty",
          !attached && "text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground",
          // On a phone a tag keeps the first line, and the message gets the next one.
          !attached && tag && "max-sm:order-last max-sm:basis-full max-sm:px-1 max-sm:pb-1"
        )}
      >
        {children}
        {link}
      </div>
      {!isLink(action) && action}
      {onClose && (
        <SwankButton
          variant="ghost"
          size="icon-sm"
          aria-label="Close notice"
          onClick={onClose}
          className={cn(attached && "text-current opacity-70 hover:bg-current/10 hover:text-current hover:opacity-100 dark:hover:bg-current/10")}
        >
          <X />
        </SwankButton>
      )}
    </div>
  )
  if (!attached) return bar
  return (
    <div {...props} className={cn("w-full rounded-3xl transition-colors duration-250 motion-reduce:transition-none", open ? color.soft : "bg-transparent", className)}>
      {bar}
      {/* Its own color again, so the tone stays in the notice. */}
      <div className="text-foreground">{attachTo}</div>
    </div>
  )
}
