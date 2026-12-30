"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight, Quote } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type SpotlightQuote = { text: string; name: string; role: string; result?: { value: string; label: string }; art: React.ReactNode }

export function QuoteSpotlight({ quotes, className }: { quotes: SpotlightQuote[]; className?: string }) {
  const [at, setAt] = React.useState(0)
  const quote = quotes[at]
  const go = (by: number) => setAt((at + by + quotes.length) % quotes.length)
  return (
    <section aria-roledescription="carousel" aria-label="Customer quotes" className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      <div className="grid overflow-hidden rounded-4xl bg-card shadow-xs ring-1 ring-border/70 md:min-h-100 md:grid-cols-[1fr_340px]">
        <div className="flex flex-col p-7 sm:p-10">
          <Quote aria-hidden className="size-8 fill-current text-brand-600 dark:text-brand-500" />
          <figure
            key={at}
            aria-live="polite"
            className="mt-6 flex-1 transition-[opacity,translate] duration-500 motion-reduce:transition-none starting:translate-y-2 starting:opacity-0"
          >
            <blockquote className="text-xl leading-[1.4] font-medium tracking-[-0.02em] text-pretty sm:text-2xl">{quote.text}</blockquote>
            <figcaption className="mt-7 flex items-center gap-3 text-sm">
              <SwankAvatar name={quote.name} className="size-10" />
              <span>
                <span className="block font-semibold">{quote.name}</span>
                <span className="block text-muted-foreground">{quote.role}</span>
              </span>
            </figcaption>
          </figure>
          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-1.5">
              {quotes.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Quote ${i + 1}`}
                  aria-current={at === i}
                  onClick={() => setAt(i)}
                  className="group flex h-6 items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className={cn(
                      "h-1.5 rounded-full transition-[width,background-color] duration-300",
                      at === i ? "w-6 bg-foreground" : "w-1.5 bg-foreground/20 group-hover:bg-foreground/40"
                    )}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <IconButton label="Previous quote" variant="outline" className="rounded-full" onClick={() => go(-1)}>
                <ArrowLeft />
              </IconButton>
              <IconButton label="Next quote" variant="outline" className="rounded-full" onClick={() => go(1)}>
                <ArrowRight />
              </IconButton>
            </div>
          </div>
        </div>
        <div className="relative min-h-64 overflow-hidden">
          <div key={at} className="absolute inset-0 transition-opacity duration-700 starting:opacity-0">
            {quote.art}
          </div>
          {quote.result && (
            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-black/40 p-4 text-white backdrop-blur-md">
              <p className="text-3xl font-semibold tracking-[-0.04em] tabular-nums">{quote.result.value}</p>
              <p className="text-sm text-white/80">{quote.result.label}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
