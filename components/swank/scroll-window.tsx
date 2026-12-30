import * as React from "react"

import { cn } from "@/lib/utils"

/** A small window onto a picture that opens to full size as you scroll past. */
export function ScrollWindow({ src, alt, shape = "rounded-sm", intro, className, children, ...props }: React.ComponentProps<"section"> & { src: string; alt: string; shape?: "rounded-sm" | "circle"; /** Shown over the small window at the start. It fades as the picture opens. */ intro?: React.ReactNode }) {
  const track = React.useRef<HTMLElement>(null)
  const view = React.useRef<HTMLDivElement>(null)
  const first = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const [section, stage] = [track.current!, view.current!]
    const [picture, words] = [...stage.children] as HTMLElement[]
    // The nearest scrolling parent, or the page.
    let scroller: HTMLElement | null = section.parentElement
    while (scroller && !/auto|scroll/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = 0
    const paint = () => {
      frame = 0
      const inner = scroller ? scroller.clientHeight : innerHeight
      stage.style.height = `${inner}px`
      const start = section.getBoundingClientRect().top - (scroller ? scroller.getBoundingClientRect().top : 0)
      const t = still ? 1 : Math.max(0, Math.min(1, -start / Math.max(1, (section.offsetHeight - inner) * 0.8)))
      const ease = t * t * (3 - 2 * t)
      picture.style.clipPath = shape === "circle" ? `circle(${16 + ease * 60}%)` : `inset(${(1 - ease) * 28}% ${(1 - ease) * 34}% round ${(1 - ease) * 28}px)`
      ;(picture.firstElementChild as HTMLElement).style.transform = `scale(${1.18 - ease * 0.18})`
      if (first.current) {
        first.current.style.opacity = String(Math.max(0, 1 - t * 3))
        first.current.style.transform = `translateY(${-t * 60}px)`
        first.current.style.visibility = t > 0.34 ? "hidden" : ""
      }
      words.style.opacity = String(Math.max(0, (t - 0.7) / 0.3))
      words.style.transform = `translateY(${(1 - Math.max(0, (t - 0.7) / 0.3)) * 24}px)`
    }
    const wake = () => {
      frame ||= requestAnimationFrame(paint)
    }
    paint()
    const target = scroller ?? window
    target.addEventListener("scroll", wake, { passive: true })
    addEventListener("resize", wake)
    return () => {
      cancelAnimationFrame(frame)
      target.removeEventListener("scroll", wake)
      removeEventListener("resize", wake)
    }
  }, [shape])
  return (
    <section ref={track} className={cn("relative h-[250vh]", className)} {...props}>
      <div ref={view} className="sticky top-0 h-dvh overflow-hidden">
        <div className="absolute inset-0"><img src={src} alt={alt} className="size-full object-cover" /></div>
        <div className="relative flex size-full items-center justify-center text-center text-white">{children}</div>
        {intro && <div ref={first} className="pointer-events-none absolute inset-0">{intro}</div>}
      </div>
    </section>
  )
}
