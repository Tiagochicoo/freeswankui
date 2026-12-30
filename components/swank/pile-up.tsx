import * as React from "react"

import { cn } from "@/lib/utils"

/** Holds each section in place while the next one slides over it, leaving a thin edge of the ones below. */
export function PileUp({ top = 24, step = 14, className, children, ...props }: React.ComponentProps<"div"> & { top?: number; step?: number }) {
  const box = React.useRef<HTMLDivElement>(null)
  const cards = React.Children.toArray(children)
  React.useEffect(() => {
    const node = box.current!
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const paint = () => {
      frame = 0
      const rows = [...node.children] as HTMLElement[]
      const tops = rows.map((row) => row.getBoundingClientRect().top)
      rows.forEach((row, i) => {
        const next = tops[i + 1]
        const covered = next === undefined ? 0 : Math.max(0, Math.min(1, 1 - (next - tops[i] - step) / row.offsetHeight))
        ;(row.firstElementChild as HTMLElement).style.transform = `scale(${1 - covered * 0.05 * Math.min(3, rows.length - 1 - i)})`
      })
    }
    const wake = () => {
      frame ||= requestAnimationFrame(paint)
    }
    addEventListener("scroll", wake, { capture: true, passive: true })
    addEventListener("resize", wake)
    wake()
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener("scroll", wake, { capture: true })
      removeEventListener("resize", wake)
    }
  }, [step, cards.length])
  return (
    <div ref={box} className={cn("space-y-6", className)} {...props}>
      {cards.map((card, i) => <div key={i} className="sticky" style={{ top: top + i * step }}><div className="origin-top">{card}</div></div>)}
    </div>
  )
}
