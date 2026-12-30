import * as React from "react"

import { cn } from "@/lib/utils"

/** A closed hand of cards that spreads open on hover or focus. */
export function FanCards({ angle = 11, open = false, className, children, ...props }: React.ComponentProps<"div"> & { angle?: number; open?: boolean }) {
  const cards = React.Children.toArray(children)
  return (
    <div data-open={open || undefined} className={cn("group/fan grid w-fit place-items-center", className)} {...props}>
      {cards.map((card, i) => {
        const from = i - (cards.length - 1) / 2
        return (
          <div
            key={i}
            className="origin-[50%_130%] rotate-(--swank-shut) transition-[rotate,translate] duration-500 ease-[cubic-bezier(0.3,1.3,0.5,1)] [grid-area:1/1] group-focus-within/fan:rotate-(--swank-open) group-hover/fan:rotate-(--swank-open) group-data-open/fan:rotate-(--swank-open) hover:-translate-y-4 motion-reduce:transition-none"
            style={{ "--swank-shut": `${from * 2.5}deg`, "--swank-open": `${from * angle}deg`, transitionDelay: `${Math.abs(from) * 25}ms` } as React.CSSProperties}
          >
            {card}
          </div>
        )
      })}
    </div>
  )
}
