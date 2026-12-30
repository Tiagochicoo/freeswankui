import * as React from "react"

import { cn } from "@/lib/utils"

/** A picture with a magnifying glass. Focus it and use the arrow keys to move the lens. */
export function LensImage({ src, alt, zoom = 2.5, size = 150, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { src: string; alt: string; zoom?: number; size?: number }) {
  const [at, setAt] = React.useState({ x: 0.62, y: 0.4 })
  const [box, setBox] = React.useState({ width: 0, height: 0 })
  const area = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setBox({ width: entry.contentRect.width, height: entry.contentRect.height }))
    observer.observe(area.current!)
    return () => observer.disconnect()
  }, [])
  const limit = (value: number) => Math.max(0, Math.min(1, value))
  return (
    <div
      ref={area}
      role="group"
      tabIndex={0}
      aria-label={`${alt}. Use the arrow keys to move the magnifier.`}
      className={cn("relative h-80 w-full cursor-none touch-none overflow-hidden rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)}
      onPointerMove={(event) => {
        const from = event.currentTarget.getBoundingClientRect()
        setAt({ x: limit((event.clientX - from.left) / from.width), y: limit((event.clientY - from.top) / from.height) })
      }}
      onKeyDown={(event) => {
        const move = { ArrowLeft: [-0.04, 0], ArrowRight: [0.04, 0], ArrowUp: [0, -0.04], ArrowDown: [0, 0.04] }[event.key]
        if (!move) return
        event.preventDefault()
        setAt((now) => ({ x: limit(now.x + move[0]), y: limit(now.y + move[1]) }))
      }}
      {...props}
    >
      <img src={src} alt={alt} draggable={false} className="absolute inset-0 size-full object-cover" />
      <div aria-hidden className="pointer-events-none absolute overflow-hidden rounded-full shadow-[0_12px_40px_rgb(0_0_0/0.4),inset_0_0_0_3px_white] ring-3 ring-white" style={{ width: size, height: size, left: at.x * box.width - size / 2, top: at.y * box.height - size / 2 }}>
        <img src={src} alt="" className="absolute max-w-none object-cover" style={{ width: box.width * zoom, height: box.height * zoom, left: size / 2 - at.x * box.width * zoom, top: size / 2 - at.y * box.height * zoom }} />
        <div className="absolute inset-0 rounded-full shadow-[inset_0_0_24px_rgb(0_0_0/0.35)]" />
      </div>
    </div>
  )
}
