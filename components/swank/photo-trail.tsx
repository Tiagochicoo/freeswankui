import * as React from "react"

import { cn } from "@/lib/utils"

/** Pictures that drop behind the pointer like prints on a table. */
export function PhotoTrail({ images, gap = 70, idle = false, className, children, ...props }: React.ComponentProps<"div"> & { images: { src: string; alt: string }[]; gap?: number; idle?: boolean }) {
  const area = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const box = area.current!
    const prints = [...box.querySelectorAll<HTMLElement>("[data-print]")]
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const last = { x: -999, y: -999 }
    let [turn, frame, inside] = [0, 0, false]
    const drop = (x: number, y: number) => {
      const [dx, dy] = [x - last.x, y - last.y]
      if (Math.hypot(dx, dy) < gap) return
      const first = last.x < -900
      Object.assign(last, { x, y })
      const print = prints[turn++ % prints.length]
      const lean = (Math.sin(turn * 47) * 14).toFixed(1)
      print.style.zIndex = String(turn % 1000)
      const place = `translate(${x - print.offsetWidth / 2}px, ${y - print.offsetHeight / 2}px)`
      const from = first ? place : `translate(${x - dx * 0.5 - print.offsetWidth / 2}px, ${y - dy * 0.5 - print.offsetHeight / 2}px)`
      print.getAnimations().forEach((animation) => animation.cancel())
      print.animate(
        [
          { transform: `${from} scale(0.6) rotate(0deg)`, opacity: 0 },
          { transform: `${place} scale(1) rotate(${lean}deg)`, opacity: 1, offset: 0.22, easing: "linear" },
          { transform: `${place} scale(1) rotate(${lean}deg)`, opacity: 1, offset: 0.72, easing: "ease-in" },
          { transform: `${place} translateY(24px) scale(0.86) rotate(${lean}deg)`, opacity: 0 },
        ],
        { duration: 1500, easing: "cubic-bezier(0.2, 1.2, 0.4, 1)" }
      )
    }
    const move = (event: PointerEvent) => {
      inside = true
      const from = box.getBoundingClientRect()
      drop(event.clientX - from.left, event.clientY - from.top)
    }
    const leave = () => {
      inside = false
    }
    const stroll = (now: number) => {
      if (!inside) drop(box.clientWidth * (0.5 + 0.34 * Math.cos(now / 900)), box.clientHeight * (0.5 + 0.26 * Math.sin(now / 560)))
      frame = requestAnimationFrame(stroll)
    }
    if (idle) frame = requestAnimationFrame(stroll)
    box.addEventListener("pointermove", move)
    box.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      box.removeEventListener("pointermove", move)
      box.removeEventListener("pointerleave", leave)
    }
  }, [gap, idle, images])
  return (
    <div ref={area} className={cn("relative isolate overflow-hidden", className)} {...props}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {Array.from({ length: Math.max(12, images.length) }, (_, i) => (
          <img key={i} data-print src={images[i % images.length].src} alt="" className="absolute top-0 left-0 h-36 w-28 rounded-lg border-4 border-white object-cover opacity-0 shadow-lg" />
        ))}
      </div>
      {children}
    </div>
  )
}
