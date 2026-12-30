import * as React from "react"

import { cn } from "@/lib/utils"

/** A closed hand of cards that spreads open on hover, focus or a tap. The card you point at comes forward and its neighbors make room. */
export function FanCards({
  angle = 11,
  open = false,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Degrees between two cards when open. */
  angle?: number
  open?: boolean
}) {
  const cards = React.Children.toArray(children)
  const [spread, setSpread] = React.useState(false)
  const [front, setFront] = React.useState(-1)
  const wide = open || spread || front >= 0
  return (
    <div
      className={cn("grid w-fit place-items-center", className)}
      onPointerEnter={(event) => event.pointerType === "mouse" && setSpread(true)}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return
        setSpread(false)
        setFront(-1)
      }}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setFront(-1)}
      onKeyDown={(event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
        if (!step || front < 0) return
        event.preventDefault()
        const next = (event.currentTarget.children[Math.max(0, Math.min(cards.length - 1, front + step))] as HTMLElement).firstElementChild as HTMLElement | null
        next?.focus()
      }}
      {...props}
    >
      {cards.map((card, i) => {
        const from = i - (cards.length - 1) / 2
        const push = front < 0 || front === i ? 0 : Math.sign(i - front) * Math.max(0, 7 - 2 * Math.abs(i - front))
        return (
          <div
            key={i}
            onPointerEnter={(event) => event.pointerType === "mouse" && setFront(i)}
            onClick={() => setFront(i)}
            onFocus={() => setFront(i)}
            className="origin-[50%_150%] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.25,1.25,0.4,1)] will-change-transform [grid-area:1/1] motion-reduce:transition-none"
            style={{
              transform: `rotate(${from * (wide ? angle : 2.5) + push}deg) translateY(${front === i ? -22 : 0}px) scale(${front === i ? 1.06 : 1})`,
              filter: front >= 0 && front !== i ? "brightness(0.9)" : undefined,
              transitionDelay: front >= 0 ? "0ms" : `${Math.abs(from) * 25}ms`,
            }}
          >
            {card}
          </div>
        )
      })}
    </div>
  )
}
