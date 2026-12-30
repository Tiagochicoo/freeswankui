import * as React from "react"

import { whileSeen } from "@/components/swank/canvas-stage"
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
    const paint = (turn: number) => {
      ;[...node.children].forEach((child, i) => {
        const angle = ((((i * step - turn) % 360) + 540) % 360) - 180
        const face = child as HTMLElement
        face.style.transform = `translate(-50%, -50%) rotateX(${-angle}deg) translateZ(${radius}em)`
        face.style.opacity = String(Math.max(0, Math.cos((angle * Math.PI) / 180)) ** 1.5)
      })
    }
    paint(0)
    if (still) return
    return whileSeen(node, (time) => {
      if (mode === "scroll") {
        const box = node.getBoundingClientRect()
        return paint((1 - (box.top + box.height / 2) / innerHeight) * 180)
      }
      // Rests on each line, then rolls to the next, so every line can be read.
      const part = (time / 1.9) % 1
      const roll = part < 0.55 ? 0 : 1 - (1 - (part - 0.55) / 0.45) ** 3
      paint((Math.floor(time / 1.9) + roll) * step)
    })
  }, [mode, step, radius])
  return (
    <div role="img" aria-label={lines.join(". ")} className={cn("relative h-[5em] w-full text-center font-semibold tracking-[-0.04em] [perspective:9em]", className)} {...props}>
      <div ref={box} aria-hidden className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: `translateZ(${-radius}em)` }}>
        {faces.map((line, i) => <span key={i} className="absolute top-1/2 left-1/2 leading-none whitespace-nowrap [backface-visibility:hidden]">{line}</span>)}
      </div>
    </div>
  )
}
