import * as React from "react"

import { ActionLink } from "@/components/swank/action-link"
import { cn } from "@/lib/utils"

export function CtaPanel({
  title,
  text,
  primary,
  secondary,
  note,
  art,
  className,
}: {
  title: string
  text?: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
  note?: string
  /** Fills the panel behind the text. */ art?: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-14", className)}>
      <div className={cn("relative isolate overflow-hidden rounded-4xl px-6 py-16 text-center sm:py-20", art ? "text-white" : "bg-muted/60")}>
        {art && (
          <>
            <div aria-hidden className="absolute inset-0 -z-20">
              {art}
            </div>
            <div aria-hidden className="absolute inset-0 -z-10 bg-black/50" />
          </>
        )}
        <h2 className="mx-auto max-w-2xl text-3xl leading-[1.08] font-semibold tracking-[-0.04em] text-balance sm:text-5xl">{title}</h2>
        {text && (
          <p className={cn("mx-auto mt-4 max-w-lg text-base leading-7 text-pretty", art ? "text-white/80" : "text-muted-foreground")}>{text}</p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ActionLink href={primary.href} arrow className={cn(art && "bg-white text-black hover:bg-white/90")}>
            {primary.label}
          </ActionLink>
          {secondary && (
            <ActionLink
              href={secondary.href}
              tone="outline"
              className={cn(art && "bg-white/12 text-white ring-white/30 backdrop-blur hover:bg-white/20 dark:bg-white/12 dark:hover:bg-white/20")}
            >
              {secondary.label}
            </ActionLink>
          )}
        </div>
        {note && <p className={cn("mt-6 text-[13px]", art ? "text-white/65" : "text-muted-foreground")}>{note}</p>}
      </div>
    </section>
  )
}
