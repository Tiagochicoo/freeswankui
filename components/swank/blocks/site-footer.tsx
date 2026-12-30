import * as React from "react"

import { Badge } from "@/components/swank/badge"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

export type FooterColumn = { title: string; links: { label: string; href: string; tag?: string }[] }

export function SiteFooter({
  brand,
  text,
  columns,
  status,
  legal,
  social,
  wordmark,
  className,
  children,
}: {
  brand: React.ReactNode
  text: string
  columns: FooterColumn[]
  status?: { label: string; href: string; ok?: boolean }
  legal: string
  social?: { label: string; href: string; icon: React.ReactNode }[]
  /** Set very large along the bottom edge. */ wordmark?: string
  className?: string
  /** Sits under the text, such as a form to sign up for mail. */ children?: React.ReactNode
}) {
  return (
    <footer className={cn("w-full overflow-hidden border-t border-border/70 bg-background text-sm", className)}>
      <div className="mx-auto max-w-6xl px-5 pt-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_2fr]">
          <div>
            <span className="flex items-center gap-2 text-base font-semibold tracking-[-0.03em]">{brand}</span>
            <p className="mt-3 max-w-64 leading-6 text-muted-foreground">{text}</p>
            {children && <div className="mt-5 max-w-72">{children}</div>}
            {status && (
              <a
                href={status.href}
                className="relative mt-5 inline-flex items-center after:absolute after:-inset-1 pointer-coarse:after:-inset-1.5 gap-2 rounded-full px-3 py-1.5 text-[13px] ring-1 ring-border transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  className={cn(
                    "size-2 rounded-full ring-3",
                    status.ok === false ? "bg-amber-500 ring-amber-500/20" : "bg-emerald-500 ring-emerald-500/20"
                  )}
                />
                {status.label}
              </a>
            )}
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="font-medium">{column.title}</h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="relative inline-flex items-center gap-2 rounded-sm text-muted-foreground transition-colors outline-none after:absolute after:-inset-x-2 after:-inset-y-1.5 pointer-coarse:after:-inset-y-2.5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {link.label}
                        {link.tag && <Badge tone="blue">{link.tag}</Badge>}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border/70 py-6 text-[13px] text-muted-foreground">
          <p>{legal}</p>
          <div className="ml-auto flex items-center gap-1">
            {social?.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="relative flex size-9 pointer-coarse:after:absolute pointer-coarse:after:-inset-0.5 items-center justify-center rounded-lg transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4.5"
              >
                {item.icon}
              </a>
            ))}
            <ThemeToggle />
          </div>
        </div>
      </div>
      {wordmark && (
        <p
          aria-hidden
          className="-mb-[0.24em] bg-linear-to-b from-foreground/14 to-foreground/3 bg-clip-text text-center text-[clamp(5rem,22vw,19rem)] leading-none font-semibold tracking-[-0.07em] text-transparent select-none"
        >
          {wordmark}
        </p>
      )}
    </footer>
  )
}
