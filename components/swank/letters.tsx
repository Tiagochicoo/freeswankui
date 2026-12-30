import * as React from "react"

import { cn } from "@/lib/utils"

/** Text split into letters. Words stay in one piece when the line wraps, and screen readers get the plain text. */
export function Letters({
  text,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { text: string; children: (letter: string, index: number, count: number) => React.ReactNode }) {
  const words = text.split(" ")
  const count = [...text.replaceAll(" ", "")].length
  let index = 0
  return (
    <span className={cn("inline-block", className)} {...props}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <React.Fragment key={i}>
            <span className="inline-block whitespace-nowrap">{[...word].map((letter) => children(letter, index++, count))}</span>
            {i < words.length - 1 && " "}
          </React.Fragment>
        ))}
      </span>
    </span>
  )
}

const reduced = "(prefers-reduced-motion: reduce)"
/** True when the visitor prefers reduced motion. */
export function useStill() {
  return React.useSyncExternalStore(
    (change) => {
      const query = matchMedia(reduced)
      query.addEventListener("change", change)
      return () => query.removeEventListener("change", change)
    },
    () => matchMedia(reduced).matches,
    () => false
  )
}

/** Turns true the first time the element is on screen. */
export function useSeen<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const [seen, setSeen] = React.useState(false)
  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setSeen(true)
      observer.disconnect()
    }, { threshold: 0.2 })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])
  return [ref, seen] as const
}

/** Calls `step` every `ms` while `active`, and never under reduced motion. */
export function useEvery(ms: number, active: boolean, step: () => void) {
  const still = useStill()
  const latest = React.useRef(step)
  React.useEffect(() => {
    latest.current = step
  })
  React.useEffect(() => {
    if (!active || still) return
    const timer = setInterval(() => latest.current(), ms)
    return () => clearInterval(timer)
  }, [ms, active, still])
}
