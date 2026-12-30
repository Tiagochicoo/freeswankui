import * as React from "react"

import { cn } from "@/lib/utils"

/** A pile of cards. Click, swipe or use the arrow keys to send the top one to the back. */
export function CardStack({ label, className, children, ...props }: React.ComponentProps<"div"> & { label: string }) {
  const cards = React.Children.toArray(children)
  const [top, setTop] = React.useState(0)
  const [leaving, setLeaving] = React.useState<{ index: number; side: number } | null>(null)
  const start = React.useRef<number | null>(null)
  const next = (side = 1) => {
    if (leaving || cards.length < 2) return
    setLeaving({ index: top, side })
    setTimeout(() => {
      setTop((now) => (now + 1) % cards.length)
      setLeaving(null)
    }, 260)
  }
  return (
    <div
      role="group"
      tabIndex={0}
      aria-roledescription="card stack"
      aria-label={`${label}, card ${top + 1} of ${cards.length}. Press the right arrow for the next card.`}
      className={cn("grid w-fit cursor-pointer touch-pan-y place-items-center rounded-2xl outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background", className)}
      onPointerDown={(event) => (start.current = event.clientX)}
      onPointerUp={(event) => {
        if (start.current === null) return
        const far = event.clientX - start.current
        start.current = null
        next(far < -20 ? -1 : 1)
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
        event.preventDefault()
        next(event.key === "ArrowLeft" ? -1 : 1)
      }}
      {...props}
    >
      {cards.map((card, i) => {
        const place = (i - top + cards.length) % cards.length
        const gone = leaving?.index === i
        const depth = Math.min(place, 3)
        return (
          <div
            key={i}
            aria-hidden={place > 0}
            inert={place > 0}
            className="transition-[transform,opacity] duration-300 ease-out [grid-area:1/1] motion-reduce:transition-none"
            style={{
              zIndex: cards.length - place,
              opacity: place > 3 ? 0 : 1,
              transform: gone ? `translateX(${leaving.side * 75}%) rotate(${leaving.side * 12}deg)` : `translateY(${depth * 14}px) scale(${1 - depth * 0.055})`,
            }}
          >
            {card}
          </div>
        )
      })}
    </div>
  )
}
