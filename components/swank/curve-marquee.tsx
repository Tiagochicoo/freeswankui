import * as React from "react"

import { cn } from "@/lib/utils"

/** Text that runs along a wave. */
export function CurveMarquee({
  text,
  bend = 0.6,
  ribbon = false,
  speed = 4,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "children" | "speed"> & { text: string; bend?: number; ribbon?: boolean; speed?: number }) {
  const id = React.useId()
  const line = React.useRef<SVGTextPathElement>(null)
  const sample = React.useRef<SVGTextElement>(null)
  const [unit, setUnit] = React.useState(300)
  const phrase = text + "\u00a0\u00a0·\u00a0\u00a0"
  const length = 1300
  React.useEffect(() => {
    const measure = () => setUnit(sample.current?.getComputedTextLength() || 300)
    measure()
    document.fonts?.ready.then(measure)
  }, [phrase])
  React.useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let [frame, last, at] = [0, 0, 0]
    const run = (now: number) => {
      at = (at + ((now - (last || now)) / 1000) * speed * 10) % unit
      last = now
      line.current?.setAttribute("startOffset", String(-unit - at))
      frame = requestAnimationFrame(run)
    }
    frame = requestAnimationFrame(run)
    return () => cancelAnimationFrame(frame)
  }, [speed, unit])
  const h = bend * 110
  const path = `M -120 150 C 80 ${150 - h * 1.6}, 260 ${150 - h * 1.6}, 500 150 S 920 ${150 + h * 1.6}, 1120 150`
  return (
    <svg role="img" aria-label={text} viewBox="0 0 1000 300" className={cn("w-full overflow-hidden text-[44px] font-semibold", className)} {...props}>
      <path id={id} d={path} fill="none" stroke={ribbon ? "currentColor" : "none"} strokeWidth={78} />
      <text ref={sample} visibility="hidden" className="whitespace-pre">{phrase}</text>
      <text dominantBaseline="central" className={cn("whitespace-pre", ribbon ? "fill-background" : "fill-current")}>
        <textPath ref={line} href={`#${id}`} startOffset={-unit}>{phrase.repeat(Math.ceil(length / unit) + 3)}</textPath>
      </text>
    </svg>
  )
}
