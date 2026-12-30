import * as React from "react"

import { cn } from "@/lib/utils"

const sides = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(270deg)", "rotateX(90deg)", "rotateX(-90deg)"]

/** A cube with type on every side. It turns slowly and leans toward the pointer. */
export function WordCube({ words, size = 180, className, style, ...props }: Omit<React.ComponentProps<"div">, "children"> & { words: string[]; size?: number }) {
  const cube = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const node = cube.current!
    const goal = { x: -24, y: 0 }
    const now = { x: -24, y: 32 }
    let [frame, last, spin] = [0, 0, 32]
    const move = (event: PointerEvent) => {
      const box = node.parentElement!.getBoundingClientRect()
      goal.x = -Math.max(-1, Math.min(1, (event.clientY - box.top - box.height / 2) / 300)) * 50
      goal.y = Math.max(-1, Math.min(1, (event.clientX - box.left - box.width / 2) / 300)) * 60
    }
    const run = (time: number) => {
      const delta = Math.min(0.05, (time - (last || time)) / 1000)
      last = time
      spin += delta * 14
      now.x += (goal.x - now.x) * delta * 4
      now.y += (spin + goal.y - now.y) * delta * 4
      node.style.transform = `rotateX(${now.x}deg) rotateY(${now.y}deg)`
      frame = requestAnimationFrame(run)
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    addEventListener("pointermove", move, { passive: true })
    frame = requestAnimationFrame(run)
    return () => {
      removeEventListener("pointermove", move)
      cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <div role="img" aria-label={words.join(", ")} className={cn("[perspective:900px]", className)} style={{ width: size, height: size, ...style }} {...props}>
      <div ref={cube} aria-hidden className="relative size-full [transform-style:preserve-3d]" style={{ transform: "rotateX(-24deg) rotateY(32deg)" }}>
        {sides.map((side, i) => (
          <div key={side} className="absolute inset-0 flex flex-col justify-between overflow-hidden border border-foreground/15 bg-background/70 p-[6%] leading-none font-semibold tracking-[-0.04em]" style={{ transform: `${side} translateZ(${size / 2}px)`, fontSize: size / 9 }}>
            {Array.from({ length: 6 }, (_, row) => <span key={row} className="whitespace-nowrap" style={{ opacity: 1 - row * 0.16 }}>{words[i % words.length]}</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}
