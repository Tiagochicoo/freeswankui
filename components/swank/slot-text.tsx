import * as React from "react"

import { Letters, useSeen } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

// Every letter rolls past others of about its own width, so none is squeezed or cut.
const reels: [RegExp, string][] = [[/[0-9]/, "4716390258"], [/[mw]/, "mwmw"], [/[MW]/, "MWMW"], [/[iljtfrI.,:;!'|]/, "itfjlr"], [/[A-Z]/, "AEGRSUNKOTHB"], [/./, "aegsunkohdbp"]]

/** Rolls every letter through the alphabet like a fruit machine until your text lines up. */
export function SlotText({ text, turns = 8, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; turns?: number }) {
  const [ref, seen] = useSeen<HTMLSpanElement>()
  return (
    <span ref={ref} className={cn("inline-block", className)} {...props}>
      <Letters text={text}>
        {(letter, index) => {
          const reel = reels.find(([kind]) => kind.test(letter))?.[1] ?? letter
          const length = turns + (index % 3) * 2
          return (
            <span key={index} className="relative inline-block -mx-[0.25em] -my-[0.1em] overflow-clip px-[0.25em] py-[0.1em] align-bottom leading-[1.2] [mask-image:linear-gradient(transparent,transparent_0.06em,#000_0.24em,#000_calc(100%_-_0.16em),transparent)]">
              <span className="invisible">{letter}</span>
              <span
                className="absolute inset-x-0 top-[0.1em] flex flex-col items-center transition-transform ease-[cubic-bezier(0.15,0.85,0.2,1.04)] motion-reduce:transition-none"
                style={{ transform: `translateY(${seen ? -length * 1.2 : 0}em)`, transitionDuration: `${1100 + index * 90}ms` }}
              >
                {Array.from({ length }, (_, i) => <span key={i} className="opacity-50">{reel[(index * 5 + i * 7) % reel.length]}</span>)}
                <span>{letter}</span>
              </span>
            </span>
          )
        }}
      </Letters>
    </span>
  )
}
