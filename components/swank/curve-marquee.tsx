import * as React from "react"

import { whileSeen } from "@/components/swank/canvas-stage"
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
    let at = 0
    return whileSeen(line.current!.ownerSVGElement!, (_, delta) => {
      at = (at + delta * speed * 10) % unit
      line.current?.setAttribute("startOffset", String(-unit - at))
    })
  }, [speed, unit])
  const h = bend * 110
  const path = `M -120 150 C 80 ${150 - h * 1.6}, 260 ${150 - h * 1.6}, 500 150 S 920 ${150 + h * 1.6}, 1120 150`
  return (
    <svg role="img" aria-label={text} viewBox="0 0 1000 300" className={cn("w-full overflow-hidden text-[44px] font-semibold tracking-[-0.02em] [mask-image:linear-gradient(to_right,transparent,#000_9%,#000_91%,transparent)]", className)} {...props}>
      {ribbon && (
        <>
          <path d={path} fill="none" stroke="black" strokeOpacity={0.12} strokeWidth={76} transform="translate(0 9)" className="blur-[5px]" />
          <path d={path} fill="none" stroke="currentColor" strokeWidth={78} />
          <path d={path} fill="none" stroke="white" strokeOpacity={0.35} strokeWidth={1.5} transform="translate(0 -36)" />
        </>
      )}
      <path id={id} d={path} fill="none" />
      <text ref={sample} visibility="hidden" className="whitespace-pre">{phrase}</text>
      <text dominantBaseline="central" className={cn("whitespace-pre", ribbon ? "fill-background" : "fill-current")}>
        <textPath ref={line} href={`#${id}`} startOffset={-unit}>{phrase.repeat(Math.ceil(length / unit) + 3)}</textPath>
      </text>
    </svg>
  )
}
