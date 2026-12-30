"use client"

import * as React from "react"
import { Star } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type WallQuote = { text: string; name: string; role: string; stars?: number }

export function QuoteWall({
  heading,
  quotes,
  first = 6,
  className,
}: {
  heading?: React.ReactNode
  quotes: WallQuote[]
  /** How many show at the start. */ first?: number
  className?: string
}) {
  const [all, setAll] = React.useState(false)
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      {heading && <div className="mb-12">{heading}</div>}
      <div className="relative">
        <div className="gap-4 sm:columns-2 md:columns-3">
          {quotes.slice(0, all ? undefined : first).map((quote) => (
            <figure
              key={quote.name}
              className="mb-4 break-inside-avoid rounded-3xl bg-card p-5 shadow-xs ring-1 ring-border/70 transition-opacity duration-500 starting:opacity-0"
            >
              {quote.stars && (
                <span role="img" aria-label={`${quote.stars} of 5 stars`} className="mb-3 flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      aria-hidden
                      className={cn("size-3.5", i <= quote.stars! ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30")}
                    />
                  ))}
                </span>
              )}
              <blockquote className="text-sm leading-6 text-pretty">{quote.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-[13px]">
                <SwankAvatar name={quote.name} className="size-9" />
                <span>
                  <span className="block font-medium">{quote.name}</span>
                  <span className="block text-muted-foreground">{quote.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        {!all && quotes.length > first && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-36 items-end justify-center bg-linear-to-t from-background to-transparent">
            <SwankButton size="lg" className="pointer-events-auto rounded-full" onClick={() => setAll(true)}>
              Read {quotes.length - first} more
            </SwankButton>
          </div>
        )}
      </div>
    </section>
  )
}
