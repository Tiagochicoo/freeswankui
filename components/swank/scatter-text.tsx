import * as React from "react"

import { Letters } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const rand = (n: number) => Math.abs((Math.sin(n * 91.7 + 4.1) * 43758.5) % 1)

/** Hover it and the letters jump loose and hang there, tilted but in order, so you can still read them. Leave and they line up again. */
export function ScatterText({ text, spread = 0.6, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; spread?: number }) {
  return (
    <span className={cn("group/scatter inline-block cursor-default select-none", className)} {...props}>
      <Letters text={text}>
        {(letter, index, count) => {
          // Neighbors alternate between high and low, and the word opens up from its middle, so letters never swap or cover each other.
          const up = (index % 2 ? 1 : -1) * (0.35 + rand(index + 50) * 0.65) * 0.5 * spread
          const along = ((index - (count - 1) / 2) / count) * 0.7 * Math.min(1, spread) + (rand(index) - 0.5) * 0.08
          return (
            <span
              key={index}
              className="inline-block transition-transform duration-[900ms] ease-[cubic-bezier(0.3,1.5,0.5,1)] group-hover/scatter:[transform:var(--swank-away)] group-hover/scatter:duration-500 group-hover/scatter:ease-[cubic-bezier(0.2,1.4,0.4,1)] motion-reduce:transform-none!"
              // The padding keeps a place for the letters, so they never reach the text above or below.
              style={{ "--swank-away": `translate(${along.toFixed(3)}em, ${up.toFixed(3)}em) rotate(${Math.round((rand(index + 90) - 0.5) * 52)}deg)`, transitionDelay: `${index * 8}ms`, paddingBlock: `${(spread * 0.38).toFixed(3)}em` } as React.CSSProperties}
            >
              {letter}
            </span>
          )
        }}
      </Letters>
    </span>
  )
}
