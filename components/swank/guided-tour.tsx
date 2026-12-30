"use client"

import * as React from "react"
import { X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { lifted } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type TourStep = {
  /** A CSS selector for the part to show. Without one, or when nothing matches, the card sits in the middle. */
  target?: string
  title: string
  text: React.ReactNode
}

export type GuidedTourProps = {
  steps: TourStep[]
  open: boolean
  /** `finished` is true when the last step was reached. */
  onClose: (finished: boolean) => void
  /** Space around the part, in pixels. */
  padding?: number
  finishLabel?: string
}

type Spot = { x: number; y: number; w: number; h: number }
const gap = 12

export function GuidedTour({ steps, open, onClose, padding = 6, finishLabel = "Done" }: GuidedTourProps) {
  const id = React.useId()
  const layer = React.useRef<HTMLDialogElement>(null)
  const card = React.useRef<HTMLDivElement>(null)
  const forward = React.useRef<HTMLButtonElement>(null)
  const [at, setAt] = React.useState(0)
  const [spot, setSpot] = React.useState<Spot | null>(null)
  const [place, setPlace] = React.useState<{ x: number; y: number }>()
  const step = steps[Math.min(at, steps.length - 1)]
  const last = at >= steps.length - 1

  // Runs before the card is measured, because a closed dialog has no size.
  React.useLayoutEffect(() => {
    if (!open) return layer.current?.close()
    setAt(0)
    if (!layer.current?.open) layer.current?.showModal()
  }, [open])

  React.useLayoutEffect(() => {
    if (!open) return
    const node = step?.target ? document.querySelector(step.target) : null
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const measure = () => {
      const box = node?.getBoundingClientRect()
      const seen = box && box.width > 0 && box.height > 0
      const next = seen ? { x: box.left - padding, y: box.top - padding, w: box.width + padding * 2, h: box.height + padding * 2 } : null
      setSpot(next)
      const [w, h] = [card.current?.offsetWidth ?? 0, card.current?.offsetHeight ?? 0]
      const within = (value: number, size: number, limit: number) => Math.max(gap, Math.min(value, limit - size - gap))
      if (!next) return setPlace({ x: (innerWidth - w) / 2, y: (innerHeight - h) / 2 })
      const below = next.y + next.h + gap
      const middle = within(next.x + next.w / 2 - w / 2, w, innerWidth)
      const level = within(next.y, h, innerHeight)
      if (below + h + gap <= innerHeight) setPlace({ x: middle, y: below })
      else if (next.y - gap * 2 - h >= 0) setPlace({ x: middle, y: next.y - gap - h })
      else if (next.x + next.w + gap * 2 + w <= innerWidth) setPlace({ x: next.x + next.w + gap, y: level })
      else if (next.x - gap * 2 - w >= 0) setPlace({ x: next.x - gap - w, y: level })
      // The part fills the screen, so the card goes over its lower edge.
      else setPlace({ x: middle, y: innerHeight - h - gap })
    }
    node?.scrollIntoView({ block: "center", inline: "nearest", behavior: calm ? "auto" : "smooth" })
    measure()
    forward.current?.focus({ preventScroll: true })
    const observer = new ResizeObserver(measure)
    if (node) observer.observe(node)
    if (card.current) observer.observe(card.current)
    addEventListener("resize", measure)
    addEventListener("scroll", measure, { capture: true, passive: true })
    return () => {
      observer.disconnect()
      removeEventListener("resize", measure)
      removeEventListener("scroll", measure, { capture: true })
    }
  }, [open, at, step?.target, padding])

  const glide = "duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
  return (
    <dialog
      ref={layer}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-text`}
      onCancel={(event) => {
        event.preventDefault()
        onClose(false)
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" && !last) setAt(at + 1)
        if (event.key === "ArrowLeft" && at) setAt(at - 1)
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent text-[13px] text-popover-foreground opacity-0 transition-[opacity,overlay,display] transition-discrete duration-200 backdrop:bg-transparent open:opacity-100 starting:open:opacity-0"
    >
      {/* The shadow of this box is what dims the page. */}
      <div
        aria-hidden
        className={cn(
          "absolute rounded-xl shadow-[0_0_0_200vmax_rgb(0_0_0/0.5)] ring-2 ring-white/90 transition-[left,top,width,height] dark:shadow-[0_0_0_200vmax_rgb(0_0_0/0.68)] dark:ring-white/70",
          glide,
          !spot && "ring-0"
        )}
        style={spot ? { left: spot.x, top: spot.y, width: spot.w, height: spot.h } : { left: "50%", top: "50%", width: 0, height: 0 }}
      />
      <div
        ref={card}
        className={cn(
          "absolute w-80 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-popover p-4 transition-[left,top]",
          glide,
          lifted,
          !place && "opacity-0"
        )}
        style={place && { left: place.x, top: place.y }}
      >
        <div key={at} aria-live="polite" className="transition-opacity duration-300 starting:opacity-0">
          <h2 id={`${id}-title`} className="pr-8 text-sm font-semibold tracking-[-0.01em]">
            {step?.title}
          </h2>
          <div id={`${id}-text`} className="mt-1 leading-5 text-pretty text-muted-foreground">
            {step?.text}
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <span className="mr-auto flex items-center gap-1" role="img" aria-label={`Step ${at + 1} of ${steps.length}`}>
            {steps.map((one, i) => (
              <span
                key={one.title}
                className={cn(
                  "h-1.5 rounded-full transition-[width,background-color] duration-300",
                  i === at ? "w-4 bg-foreground" : i < at ? "w-1.5 bg-foreground/45" : "w-1.5 bg-foreground/15"
                )}
              />
            ))}
          </span>
          {at > 0 && (
            <SwankButton variant="ghost" size="sm" onClick={() => setAt(at - 1)}>
              Back
            </SwankButton>
          )}
          <SwankButton ref={forward} variant="primary" size="sm" onClick={() => (last ? onClose(true) : setAt(at + 1))}>
            {last ? finishLabel : "Next"}
          </SwankButton>
        </div>
        <SwankButton variant="ghost" size="icon-sm" aria-label="End the tour" className="absolute top-2.5 right-2.5" onClick={() => onClose(false)}>
          <X />
        </SwankButton>
      </div>
    </dialog>
  )
}
