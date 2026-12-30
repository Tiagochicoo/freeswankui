import * as React from "react"

import { whileSeen } from "@/components/swank/canvas-stage"
import { cn } from "@/lib/utils"

/** Pictures that drop behind the pointer like prints on a table. */
export function PhotoTrail({ images, gap = 70, idle = false, className, children, ...props }: React.ComponentProps<"div"> & { images: { src: string; alt: string }[]; gap?: number; idle?: boolean }) {
  const area = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const box = area.current!
    const prints = [...box.querySelectorAll<HTMLElement>("[data-print]")]
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Nothing moves, so a preview shows a few prints already on the table.
      if (!idle) return
      const laid = prints.slice(0, 4)
      const lay = () => laid.forEach((print, i) => {
        const [x, y] = [box.clientWidth * (0.34 + i * 0.17), box.clientHeight * (i % 2 ? 0.46 : 0.32)]
        print.style.transform = `translate(${x - print.offsetWidth / 2}px, ${y - print.offsetHeight / 2}px) rotate(${[-8, 5, -3, 9][i]}deg)`
        print.style.opacity = "1"
      })
      const observer = new ResizeObserver(lay)
      observer.observe(box)
      return () => {
        observer.disconnect()
        laid.forEach((print) => print.removeAttribute("style"))
      }
    }
    const last = { x: -999, y: -999 }
    let [turn, inside] = [0, false]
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
        { duration: 1700, easing: "cubic-bezier(0.2, 1.2, 0.4, 1)" }
      )
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      inside = true
      const from = box.getBoundingClientRect()
      drop(event.clientX - from.left, event.clientY - from.top)
    }
    const leave = () => {
      inside = false
    }
    const stop = idle && whileSeen(box, (time) => {
      if (!inside) drop(box.clientWidth * (0.5 + 0.36 * Math.cos(time * 0.8)), box.clientHeight * (0.5 + 0.28 * Math.sin(time * 1.3)))
    })
    box.addEventListener("pointermove", move)
    box.addEventListener("pointerleave", leave)
    return () => {
      if (stop) stop()
      box.removeEventListener("pointermove", move)
      box.removeEventListener("pointerleave", leave)
    }
  }, [gap, idle, images])
  return (
    <div ref={area} className={cn("relative isolate overflow-hidden", className)} {...props}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {Array.from({ length: Math.max(12, images.length) }, (_, i) => (
          <img key={i} data-print src={images[i % images.length].src} alt="" className="absolute top-0 left-0 h-36 w-28 rounded-[min(4px,var(--radius,4px))] border-[5px] border-b-[18px] border-white object-cover opacity-0 shadow-[0_1px_2px_rgb(0_0_0/0.18),0_12px_28px_-6px_rgb(0_0_0/0.35)]" />
        ))}
      </div>
      {children}
    </div>
  )
}
