import * as React from "react"

import { useSeen } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const hidden = {
  below: "translate-y-[0.6em] opacity-0",
  above: "-translate-y-[0.6em] opacity-0",
  blur: "opacity-0 blur-[8px]",
  scale: "scale-50 opacity-0",
}

/** Brings in a heading in small parts. You choose the parts and the side they come from. */
export function StaggerText({
  text,
  by = "letter",
  from = "below",
  delay = { letter: 28, word: 70, line: 130 }[by],
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { text: string; by?: "letter" | "word" | "line"; from?: keyof typeof hidden; delay?: number }) {
  const [ref, seen] = useSeen<HTMLSpanElement>()
  let index = 0
  const piece = (content: string, block = false) => {
    const wait = index++ * delay
    return (
      <span
        key={wait}
        className={cn("inline-block transition-[translate,scale,opacity,filter] duration-700 ease-[cubic-bezier(0.2,0.9,0.25,1)] motion-reduce:transition-none", block && "block", !seen && hidden[from])}
        style={{ transitionDelay: `${wait}ms` }}
      >
        {content}
      </span>
    )
  }
  return (
    <span ref={ref} className={cn("inline-block", className)} {...props}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {by === "line"
          ? text.split("\n").map((line) => piece(line, true))
          : text.split(/\s+/).map((word, i) => (
              <React.Fragment key={i}>
                {i > 0 && " "}
                {by === "word" ? piece(word) : <span className="inline-block whitespace-nowrap">{[...word].map((letter) => piece(letter))}</span>}
              </React.Fragment>
            ))}
      </span>
    </span>
  )
}
