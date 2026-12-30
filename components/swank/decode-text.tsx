import * as React from "react"

import { useEvery, useSeen, useStill } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const noise = "abcdefghkmnopqrstuvxyz0123456789#%&*+=?/"

/** Shows scrambled characters first and fixes them from left to right until your text can be read. */
export function DecodeText({
  text,
  pace = 45,
  replayOnHover = true,
  className,
  onPointerEnter,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { text: string; pace?: number; replayOnHover?: boolean }) {
  const [ref, seen] = useSeen<HTMLSpanElement>()
  const still = useStill()
  const [step, setStep] = React.useState(0)
  const letters = [...text]
  const settled = still ? letters.length : Math.floor(step / 2) - 4
  const done = settled >= letters.length
  React.useEffect(() => setStep(0), [text])
  useEvery(pace / 2, seen && !done, () => setStep((now) => now + 1))
  return (
    <span
      ref={ref}
      className={cn("inline-block", className)}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        if (replayOnHover && done) setStep(0)
      }}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {letters.map((letter, i) => {
          if (letter === " " || i < settled) return <React.Fragment key={i}>{letter}</React.Fragment>
          return (
            // The real letter holds the space, so the line never jumps and wraps where it will wrap in the end.
            <span key={i} className="relative text-transparent">
              {letter}
              <span className="absolute left-1/2 -translate-x-1/2 text-foreground/45">{i < settled + 9 ? noise[(i * 7 + step * 13 + ((step * i) % 11)) % noise.length] : ""}</span>
            </span>
          )
        })}
      </span>
    </span>
  )
}
