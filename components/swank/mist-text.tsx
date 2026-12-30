import * as React from "react"

import { Letters, useSeen } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const keyframes = `
@keyframes swank-mist { from { opacity: 0; filter: blur(0.45em); transform: translate(var(--swank-x), 0.45em) scale(1.6) rotate(8deg) } 60% { opacity: 0.9; filter: blur(0.08em) } to { opacity: 1; filter: blur(0); transform: none } }
@keyframes swank-mist-loop { 0% { opacity: 0; filter: blur(0.45em); transform: translate(var(--swank-x), 0.45em) scale(1.6) rotate(8deg) } 28%, 68% { opacity: 1; filter: blur(0); transform: none } 100% { opacity: 0; filter: blur(0.45em); transform: translate(0.5em, -0.6em) scale(1.7) rotate(-8deg) } }`

/** Text that starts as fog and slowly becomes sharp. */
export function MistText({ text, loop = false, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; loop?: boolean }) {
  const [ref, seen] = useSeen<HTMLSpanElement>()
  return (
    <span ref={ref} className={cn("inline-block", className)} {...props}>
      <style href="swank-mist" precedence="default">{keyframes}</style>
      <Letters text={text}>
        {(letter, index) => (
          <span
            key={index}
            className={cn("inline-block", !seen ? "motion-safe:opacity-0" : loop ? "motion-safe:animate-[swank-mist-loop_6s_ease-in-out_infinite_both]" : "motion-safe:animate-[swank-mist_1.5s_cubic-bezier(0.2,0.7,0.3,1)_both]")}
            style={{ animationDelay: `${index * 60}ms`, "--swank-x": `${index % 2 ? 0.5 : -0.4}em` } as React.CSSProperties}
          >
            {letter}
          </span>
        )}
      </Letters>
    </span>
  )
}
