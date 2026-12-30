import * as React from "react"

import { whileSeen } from "@/components/swank/canvas-stage"
import { cn } from "@/lib/utils"

// How each side sits, and which way it faces before the cube turns.
const sides: [string, number, number, number][] = [
  ["rotateY(0deg)", 0, 0, 1],
  ["rotateY(90deg)", 1, 0, 0],
  ["rotateY(180deg)", 0, 0, -1],
  ["rotateY(270deg)", -1, 0, 0],
  ["rotateX(90deg)", 0, -1, 0],
  ["rotateX(-90deg)", 0, 1, 0],
]

/** A cube with type on every side. It turns slowly and leans toward the pointer. */
export function WordCube({ words, size = 180, className, style, ...props }: Omit<React.ComponentProps<"div">, "children"> & { words: string[]; size?: number }) {
  const cube = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const node = cube.current!
    const goal = { x: -22, y: 0 }
    const now = { x: -22, y: 34 }
    let spin = 34
    const paint = () => {
      node.style.transform = `rotateX(${now.x}deg) rotateY(${now.y}deg)`
      const [a, b] = [(now.x * Math.PI) / 180, (now.y * Math.PI) / 180]
      sides.forEach(([, x, y, z], i) => {
        // Turn the side with the cube, then light it from the upper left.
        const [x1, z1] = [x * Math.cos(b) + z * Math.sin(b), z * Math.cos(b) - x * Math.sin(b)]
        const [y1, z2] = [y * Math.cos(a) - z1 * Math.sin(a), y * Math.sin(a) + z1 * Math.cos(a)]
        const light = Math.max(0, -x1 * 0.45 - y1 * 0.65 + z2 * 0.6)
        ;(node.children[i] as HTMLElement).style.setProperty("--swank-shade", `${Math.round((1 - Math.min(1, light)) * 26)}%`)
      })
    }
    paint()
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      const box = node.parentElement!.getBoundingClientRect()
      goal.x = -22 - Math.max(-1, Math.min(1, (event.clientY - box.top - box.height / 2) / 400)) * 26
      goal.y = Math.max(-1, Math.min(1, (event.clientX - box.left - box.width / 2) / 400)) * 40
    }
    addEventListener("pointermove", move, { passive: true })
    const stop = whileSeen(node.parentElement!, (_, delta) => {
      spin += delta * 14
      now.x += (goal.x - now.x) * delta * 4
      now.y += (spin + goal.y - now.y) * delta * 4
      paint()
    })
    return () => {
      removeEventListener("pointermove", move)
      stop()
    }
  }, [])
  return (
    <div role="img" aria-label={words.join(", ")} className={cn("relative [perspective:900px]", className)} style={{ width: size, height: size, ...style }} {...props}>
      <div aria-hidden className="absolute inset-x-[-12%] -bottom-[34%] h-[30%] rounded-[50%] bg-black/25 blur-2xl dark:bg-black/60" />
      <div ref={cube} aria-hidden className="relative size-full [transform-style:preserve-3d]">
        {sides.map(([side], i) => (
          <div
            key={side}
            className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-[color-mix(in_oklab,black_var(--swank-shade,0%),var(--card))] p-[7%] leading-none font-semibold tracking-[-0.04em] ring-1 ring-foreground/10 [backface-visibility:hidden] ring-inset"
            style={{ transform: `${side} translateZ(${size / 2}px)`, fontSize: size / 7.4 }}
          >
            {Array.from({ length: 5 }, (_, row) => <span key={row} className="whitespace-nowrap" style={{ opacity: 1 - row * 0.2 }}>{words[i % words.length]}</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}
