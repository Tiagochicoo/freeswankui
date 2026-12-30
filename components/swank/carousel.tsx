import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { useEvery } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

/** Slides on a native scroll area, so swiping feels right everywhere. */
export function Carousel({ label, slideClassName = "basis-full", auto, className, children, ...props }: React.ComponentProps<"div"> & { label: string; slideClassName?: string; auto?: number }) {
  const slides = React.Children.toArray(children)
  const track = React.useRef<HTMLDivElement>(null)
  const [{ at, stops }, setPlace] = React.useState({ at: 0, stops: 1 })
  const [busy, setBusy] = React.useState(false)
  const read = React.useCallback(() => {
    const node = track.current!
    const first = node.firstElementChild as HTMLElement | null
    if (!first) return
    const second = first.nextElementSibling as HTMLElement | null
    const step = second ? second.offsetLeft - first.offsetLeft : node.clientWidth
    const stops = Math.max(1, Math.round((node.scrollWidth - node.clientWidth) / step) + 1)
    setPlace({ at: Math.min(stops - 1, Math.round(node.scrollLeft / step)), stops })
  }, [])
  React.useEffect(() => {
    const observer = new ResizeObserver(read)
    observer.observe(track.current!)
    return () => observer.disconnect()
  }, [read, slides.length])
  const go = (index: number) => {
    const node = track.current!
    const slide = node.children[(index + stops) % stops] as HTMLElement
    node.scrollTo({ left: slide.offsetLeft - (node.firstElementChild as HTMLElement).offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }
  useEvery(auto ?? 4000, Boolean(auto) && !busy, () => go(at + 1))
  const arrow = "flex size-9 items-center justify-center rounded-full ring-1 ring-border outline-none shadow-xs transition-[background-color,scale] hover:bg-muted active:scale-95 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-35"
  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("w-full", className)}
      onPointerEnter={() => setBusy(true)}
      onPointerLeave={() => setBusy(false)}
      onFocus={() => setBusy(true)}
      onBlur={() => setBusy(false)}
      {...props}
    >
      <div ref={track} tabIndex={0} aria-label={`${label}, slides`} role="region" onScroll={read} className="-m-1 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain rounded-2xl p-1 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring">
        {slides.map((slide, i) => (
          <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} className={cn("min-w-0 shrink-0 grow-0 snap-start scroll-ml-1", slideClassName)}>{slide}</div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex">
          {Array.from({ length: stops }, (_, i) => (
            <button key={i} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={i === at || undefined} onClick={() => go(i)} className="group/dot rounded-sm px-1 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className={cn("block h-1.5 rounded-full transition-all duration-300", i === at ? "w-5 bg-foreground" : "w-1.5 bg-muted-foreground/35 group-hover/dot:bg-muted-foreground")} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous slide" disabled={at === 0} onClick={() => go(at - 1)} className={arrow}><ChevronLeft aria-hidden className="size-4" /></button>
          <button type="button" aria-label="Next slide" disabled={at >= stops - 1} onClick={() => go(at + 1)} className={arrow}><ChevronRight aria-hidden className="size-4" /></button>
        </div>
      </div>
    </div>
  )
}
