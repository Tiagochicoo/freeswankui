import * as React from "react"

import { cn } from "@/lib/utils"

/** Lines printed on a drum that turns. */
export function DrumText({ lines, mode = "auto", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { lines: string[]; mode?: "auto" | "scroll" }) {
  const box = React.useRef<HTMLDivElement>(null)
  const faces = Array.from({ length: Math.max(lines.length, Math.ceil(10 / lines.length) * lines.length) }, (_, i) => lines[i % lines.length])
  const step = 360 / faces.length
  const radius = 0.62 / Math.tan(Math.PI / faces.length)
  React.useEffect(() => {
    const node = box.current!
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = 0
    const paint = (turn: number) => {
      ;[...node.children].forEach((child, i) => {
        const angle = ((((i * step - turn) % 360) + 540) % 360) - 180
        const face = child as HTMLElement
        face.style.transform = `translate(-50%, -50%) rotateX(${-angle}deg) translateZ(${radius}em)`
        face.style.opacity = String(Math.max(0, Math.cos((angle * Math.PI) / 180)) ** 1.5)
      })
    }
    const run = (now: number) => {
      const box = node.getBoundingClientRect()
      if (mode === "scroll") paint((1 - (box.top + box.height / 2) / innerHeight) * 180)
      else if (box.bottom > 0 && box.top < innerHeight) paint(now / 45)
      frame = requestAnimationFrame(run)
    }
    if (still) paint(0)
    else frame = requestAnimationFrame(run)
    return () => cancelAnimationFrame(frame)
  }, [mode, step, radius])
  return (
    <div role="img" aria-label={lines.join(". ")} className={cn("relative h-[5em] w-full text-center font-semibold tracking-[-0.04em] [perspective:9em]", className)} {...props}>
      <div ref={box} aria-hidden className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: `translateZ(${-radius}em)` }}>
        {faces.map((line, i) => <span key={i} className="absolute top-1/2 left-1/2 leading-none whitespace-nowrap [backface-visibility:hidden]">{line}</span>)}
      </div>
    </div>
  )
}
