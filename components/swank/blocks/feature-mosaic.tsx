import * as React from "react"

import { cn } from "@/lib/utils"

export type MosaicCard = { title: string; text: string; /** Takes two columns. */ wide?: boolean; picture: React.ReactNode }

export function FeatureMosaic({ heading, cards, className }: { heading?: React.ReactNode; cards: MosaicCard[]; className?: string }) {
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      {heading && <div className="mb-10">{heading}</div>}
      <ul className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <li
            key={card.title}
            className={cn("group flex flex-col overflow-hidden rounded-3xl bg-card shadow-xs ring-1 ring-border/70", card.wide && "md:col-span-2")}
          >
            <div className="relative h-56 overflow-hidden bg-muted/40">{card.picture}</div>
            <div className="border-t border-border/70 p-5">
              <h3 className="font-semibold tracking-[-0.01em]">{card.title}</h3>
              <p className="mt-1 text-sm leading-6 text-pretty text-muted-foreground">{card.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
