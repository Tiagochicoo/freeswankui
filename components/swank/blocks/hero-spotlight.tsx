import * as React from "react"
import { ChevronRight } from "lucide-react"

import { ActionLink } from "@/components/swank/action-link"
import { SectionHeading } from "@/components/swank/section-heading"
import { cn } from "@/lib/utils"

export type HeroSpotlightProps = {
  notice?: { text: string; href: string }
  title: React.ReactNode
  text: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
  /** The product picture. */ children?: React.ReactNode
  className?: string
}

export function HeroSpotlight({ notice, title, text, primary, secondary, children, className }: HeroSpotlightProps) {
  return (
    <section className={cn("relative isolate w-full overflow-hidden px-5 pt-20 sm:pt-24", className)}>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,--alpha(var(--color-blue-500)/18%),transparent)]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] mask-[radial-gradient(70%_60%_at_50%_0%,#000,transparent)] bg-size-[56px_56px] opacity-60"
      />
      {notice && (
        <div className="mb-6 flex justify-center">
          <a
            href={notice.href}
            className="group flex items-center gap-2 rounded-full bg-background/80 py-1 pr-3 pl-1.5 text-[13px] shadow-xs ring-1 ring-border backdrop-blur transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-medium text-white dark:bg-blue-500">New</span>
            {notice.text}
            <ChevronRight aria-hidden className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      )}
      <SectionHeading as="h1" title={title}>
        {text}
      </SectionHeading>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ActionLink href={primary.href} arrow>
          {primary.label}
        </ActionLink>
        {secondary && (
          <ActionLink href={secondary.href} tone="outline">
            {secondary.label}
          </ActionLink>
        )}
      </div>
      {children && (
        <div className="mx-auto mt-14 max-h-96 max-w-4xl overflow-hidden mask-[linear-gradient(to_bottom,#000_65%,transparent)] pb-10">
          {children}
        </div>
      )}
    </section>
  )
}
