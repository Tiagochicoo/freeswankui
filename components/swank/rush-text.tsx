import * as React from "react"

import { cn } from "@/lib/utils"

/** A value that races to the next one in a blur. */
export function RushText({ value, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { value: string | number }) {
  const id = React.useId()
  const blur = React.useRef<SVGFEGaussianBlurElement>(null)
  const line = React.useRef<HTMLSpanElement>(null)
  const [shown, setShown] = React.useState(value)
  const last = React.useRef(value)
  React.useEffect(() => {
    if (last.current === value) return
    last.current = value
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(value)
    let [frame, began, swapped] = [0, 0, false]
    const run = (now: number) => {
      began ||= now
      const t = Math.min(1, (now - began) / 620)
      const out = t < 0.35
      if (!out && !swapped) {
        swapped = true
        setShown(value)
      }
      // Speeds up to the left, then arrives from the right and slows down.
      const pace = out ? (t / 0.35) ** 2 : (1 - (t - 0.35) / 0.65) ** 3
      blur.current?.setAttribute("stdDeviation", `${pace * 26} 0`)
      if (line.current) {
        line.current.style.transform = `translateX(${(out ? -1 : 1) * pace * 0.9}em) skewX(${-pace * 14}deg)`
        line.current.style.opacity = String(1 - pace * 0.55)
        line.current.style.filter = t < 1 ? `url("#${id}")` : ""
      }
      if (t < 1) frame = requestAnimationFrame(run)
    }
    frame = requestAnimationFrame(run)
    return () => {
      cancelAnimationFrame(frame)
      setShown(value)
    }
  }, [value, id])
  return (
    <span className={cn("relative inline-block tabular-nums", className)} {...props}>
      <svg aria-hidden className="absolute size-0">
        <filter id={id} x="-50%" width="200%" y="-10%" height="120%"><feGaussianBlur ref={blur} stdDeviation="0 0" /></filter>
      </svg>
      <span ref={line} className="inline-block italic">{shown}</span>
    </span>
  )
}
