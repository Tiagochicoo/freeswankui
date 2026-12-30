import * as React from "react"

import { Letters, useSeen } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const reel = "aegmrsunkoth"

/** Rolls every letter through the alphabet like a fruit machine until your text lines up. */
export function SlotText({ text, turns = 8, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; turns?: number }) {
  const [ref, seen] = useSeen<HTMLSpanElement>()
  return (
    <span ref={ref} className={cn("inline-block", className)} {...props}>
      <Letters text={text}>
        {(letter, index) => {
          const length = turns + (index % 3) * 2
          return (
            <span key={index} className="relative inline-block overflow-clip [overflow-clip-margin:0.05em] align-bottom leading-[1.2]">
              <span className="invisible">{letter}</span>
              <span
                className="absolute inset-x-0 top-0 flex flex-col items-center transition-transform ease-[cubic-bezier(0.15,0.85,0.2,1.04)] motion-reduce:transition-none"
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
