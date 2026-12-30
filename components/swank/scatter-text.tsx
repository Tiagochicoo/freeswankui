import * as React from "react"

import { Letters } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const rand = (n: number) => Math.abs((Math.sin(n * 91.7 + 4.1) * 43758.5) % 1)

/** Hover it and the letters fly off in all directions. Leave and they line up again. */
export function ScatterText({ text, spread = 1.6, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; spread?: number }) {
  return (
    <span className={cn("group/scatter inline-block cursor-default select-none", className)} {...props}>
      <Letters text={text}>
        {(letter, index) => (
          <span
            key={index}
            className="inline-block transition-transform duration-[900ms] ease-[cubic-bezier(0.3,1.5,0.5,1)] group-hover/scatter:[transform:var(--swank-away)] group-hover/scatter:duration-500 group-hover/scatter:ease-out motion-reduce:transform-none!"
            style={{ "--swank-away": `translate(${((rand(index) - 0.5) * 2 * spread).toFixed(2)}em, ${((rand(index + 50) - 0.5) * 2 * spread).toFixed(2)}em) rotate(${Math.round((rand(index + 90) - 0.5) * 300)}deg)`, transitionDelay: `${index * 8}ms` } as React.CSSProperties}
          >
            {letter}
          </span>
        )}
      </Letters>
    </span>
  )
}
