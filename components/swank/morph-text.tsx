import * as React from "react"

import { useEvery } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

/** Gives each letter a name such as "a1" for the second "a", so both words can share it. */
function named(word: string) {
  const seen: Record<string, number> = {}
  return [...word].map((letter) => {
    const key = letter.toLowerCase()
    seen[key] = (seen[key] ?? -1) + 1
    return { id: key + seen[key], letter }
  })
}

/** Swaps one word for the next. Letters the two words have in common travel to their new spot. */
export function MorphText({ words, hold = 2200, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { words: string[]; hold?: number }) {
  const [index, setIndex] = React.useState(0)
  const word = words[index % words.length] ?? ""
  const box = React.useRef<HTMLSpanElement>(null)
  const before = React.useRef<{ places: Map<string, number>; width: number } | null>(null)
  useEvery(hold, words.length > 1, () => setIndex((now) => (now + 1) % words.length))

  React.useLayoutEffect(() => {
    const node = box.current!
    const places = new Map([...node.children].map((child) => [(child as HTMLElement).dataset.id!, (child as HTMLElement).offsetLeft]))
    const width = node.offsetWidth
    const last = before.current
    before.current = { places, width }
    if (!last || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const easing = "cubic-bezier(0.3, 1, 0.3, 1)"
    // The word is centered while it changes, so both words share a middle.
    const shift = (width - last.width) / 2
    ;[...node.children].forEach((child, i) => {
      const old = last.places.get((child as HTMLElement).dataset.id!)
      const now = (child as HTMLElement).offsetLeft
      child.animate(
        old === undefined
          ? [{ opacity: 0, filter: "blur(6px)", transform: "translateY(0.25em) scale(0.8)" }, { opacity: 1, filter: "blur(0)", transform: "none" }]
          : [{ transform: `translateX(${old - now + shift}px)` }, { transform: "none" }],
        { duration: 650, easing, delay: old === undefined ? 120 + i * 25 : 0, fill: "backwards" }
      )
    })
  }, [word])

  return (
    <span className={cn("inline-block text-center whitespace-nowrap", className)} {...props}>
      <span className="sr-only">{words.join(", ")}</span>
      <span ref={box} aria-hidden className="relative inline-block">
        {named(word).map(({ id, letter }) => <span key={id} data-id={id} className="inline-block whitespace-pre">{letter}</span>)}
      </span>
    </span>
  )
}
