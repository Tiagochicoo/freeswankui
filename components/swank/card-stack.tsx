import * as React from "react"

import { cn } from "@/lib/utils"

/** A pile of cards. Click, drag or use the arrow keys to send the top one to the back. */
export function CardStack({
  label,
  onChange,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  label: string
  /** Runs with the index of the card that is now on top. */
  onChange?: (index: number) => void
}) {
  const cards = React.Children.toArray(children)
  const [top, setTop] = React.useState(0)
  const [drag, setDrag] = React.useState<number | null>(null)
  const [leaving, setLeaving] = React.useState<{ index: number; side: number } | null>(null)
  const start = React.useRef<{ x: number; time: number } | null>(null)
  const timer = React.useRef(0)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  const next = (side = 1) => {
    if (leaving || cards.length < 2) return
    setLeaving({ index: top, side })
    timer.current = window.setTimeout(() => {
      const to = (top + 1) % cards.length
      setTop(to)
      setLeaving(null)
      onChange?.(to)
    }, 240)
  }
  const drop = (event: React.PointerEvent) => {
    if (!start.current) return
    const far = event.clientX - start.current.x
    const quick = Math.abs(far) / Math.max(1, event.timeStamp - start.current.time) > 0.5
    start.current = null
    setDrag(null)
    if (Math.abs(far) < 5 || Math.abs(far) > 90 || (quick && Math.abs(far) > 24)) next(far < -5 ? -1 : 1)
  }
  return (
    <div
      role="group"
      tabIndex={0}
      aria-roledescription="card stack"
      aria-label={`${label}, card ${top + 1} of ${cards.length}. Press the right arrow for the next card.`}
      className={cn("grid w-fit cursor-grab touch-pan-y place-items-center rounded-2xl outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background active:cursor-grabbing", className)}
      onPointerDown={(event) => {
        if (event.button || leaving || (event.target as Element).closest("button, a, input, textarea, select")) return
        start.current = { x: event.clientX, time: event.timeStamp }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => start.current && setDrag(event.clientX - start.current.x)}
      onPointerUp={drop}
      onPointerCancel={() => {
        start.current = null
        setDrag(null)
      }}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return
        event.preventDefault()
        next(event.key === "ArrowLeft" ? -1 : 1)
      }}
      {...props}
    >
      {cards.map((card, i) => {
        const place = (i - top + cards.length) % cards.length
        const gone = leaving?.index === i
        const held = place === 0 && drag !== null
        // The rest move up while the top card is pulled away or flies off.
        const lift = place === 0 ? 0 : leaving ? 1 : Math.min(1, Math.abs(drag ?? 0) / 160)
        const depth = Math.min(Math.max(0, place - lift), 3)
        return (
          <div
            key={i}
            aria-hidden={place > 0}
            inert={place > 0}
            className={cn("relative [grid-area:1/1] motion-reduce:transition-none", !held && (gone ? "transition-[transform,opacity] duration-250 ease-out" : "transition-[transform,opacity] duration-450 ease-[cubic-bezier(0.25,1.25,0.4,1)]"))}
            style={{
              zIndex: cards.length - place,
              opacity: gone ? 0 : place > 3 ? 0 : 1,
              transform: gone ? `translateX(${leaving.side * 85}%) rotate(${leaving.side * 14}deg)` : held ? `translateX(${drag}px) rotate(${drag / 22}deg)` : `translateY(${depth * 14}px) scale(${1 - depth * 0.055})`,
            }}
          >
            {card}
            <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl bg-black transition-opacity duration-300" style={{ opacity: depth * 0.025 }} />
          </div>
        )
      })}
    </div>
  )
}
