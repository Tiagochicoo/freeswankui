import * as React from "react"

import { Letters } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

type Body = { node: HTMLElement; x: number; y: number; turn: number; vx: number; vy: number; vt: number; hx: number; hy: number }

/** Letters on springs that get out of the pointer's way and wobble back. */
export function SpringText({ text, reach = 110, strength = 1, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; reach?: number; strength?: number }) {
  const box = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const root = box.current!
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let bodies: Body[] = []
    const measure = () => {
      const from = root.getBoundingClientRect()
      bodies = [...root.querySelectorAll<HTMLElement>("[data-letter]")].map((node) => {
        const transform = node.style.transform
        node.style.transform = ""
        const at = node.getBoundingClientRect()
        node.style.transform = transform
        return { node, x: 0, y: 0, turn: 0, vx: 0, vy: 0, vt: 0, hx: at.left - from.left + at.width / 2, hy: at.top - from.top + at.height / 2 }
      })
    }
    const pointer = { x: -9999, y: -9999 }
    let frame = 0
    const run = () => {
      let energy = 0
      for (const body of bodies) {
        const [dx, dy] = [body.hx - pointer.x, body.hy - pointer.y]
        const far = Math.hypot(dx, dy) || 1
        const push = Math.max(0, 1 - far / reach) ** 1.5 * 34 * strength
        body.vx = (body.vx + ((dx / far) * push - body.x) * 0.14) * 0.84
        body.vy = (body.vy + ((dy / far) * push - body.y) * 0.14) * 0.84
        body.vt = (body.vt + ((dx / far) * push * 0.7 - body.turn) * 0.14) * 0.84
        body.x += body.vx
        body.y += body.vy
        body.turn += body.vt
        energy += Math.abs(body.vx) + Math.abs(body.vy) + Math.abs(body.x) * 0.01
        body.node.style.transform = `translate(${body.x.toFixed(2)}px, ${body.y.toFixed(2)}px) rotate(${body.turn.toFixed(2)}deg)`
      }
      frame = energy > 0.05 ? requestAnimationFrame(run) : 0
    }
    const move = (event: PointerEvent) => {
      const from = root.getBoundingClientRect()
      pointer.x = event.clientX - from.left
      pointer.y = event.clientY - from.top
      if (!frame) frame = requestAnimationFrame(run)
    }
    const gone = () => {
      pointer.x = pointer.y = -9999
    }
    const sizes = new ResizeObserver(measure)
    sizes.observe(root)
    document.fonts?.ready.then(measure)
    addEventListener("pointermove", move, { passive: true })
    document.documentElement.addEventListener("pointerleave", gone)
    return () => {
      sizes.disconnect()
      removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", gone)
      cancelAnimationFrame(frame)
    }
  }, [text, reach, strength])
  return (
    <span ref={box} className={cn("inline-block cursor-default select-none", className)} {...props}>
      <Letters text={text}>{(letter, index) => <span key={index} data-letter className="inline-block will-change-transform">{letter}</span>}</Letters>
    </span>
  )
}
