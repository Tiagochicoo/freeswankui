import * as React from "react"

import { cn } from "@/lib/utils"

const sheet = `
@property --swank-x { syntax: "<number>"; inherits: true; initial-value: 0.5 }
@property --swank-y { syntax: "<number>"; inherits: true; initial-value: 0.3 }
@property --swank-near { syntax: "<number>"; inherits: true; initial-value: 0 }`

/**
 * A card that leans toward the pointer while the light moves over it. Children with a translate-z class float
 * above it. They can follow the light too, with var(--swank-x) and var(--swank-y), which run from 0 to 1.
 */
export function TiltCard({
  tilt = 12,
  shine = true,
  lift = true,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** The most it leans, in degrees. */
  tilt?: number
  shine?: boolean
  /** Comes a little closer while the pointer is over it. */
  lift?: boolean
}) {
  const stage = React.useRef<HTMLDivElement>(null)
  const set = (x: number, y: number, near: number) => {
    const { style } = stage.current!
    style.setProperty("--swank-x", String(x))
    style.setProperty("--swank-y", String(y))
    style.setProperty("--swank-near", String(near))
  }
  return (
    <div
      ref={stage}
      className="max-w-full [perspective:1000px] [transition:--swank-x_260ms_cubic-bezier(0.2,0.8,0.3,1),--swank-y_260ms_cubic-bezier(0.2,0.8,0.3,1),--swank-near_400ms_ease-out]"
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return
        const box = event.currentTarget.getBoundingClientRect()
        const at = (value: number) => Math.round(Math.max(0, Math.min(1, value)) * 1000) / 1000
        set(at((event.clientX - box.left) / box.width), at((event.clientY - box.top) / box.height), 1)
      }}
      onPointerLeave={() => ["--swank-x", "--swank-y", "--swank-near"].forEach((name) => stage.current!.style.removeProperty(name))}
    >
      <style href="swank-tilt" precedence="default">{sheet}</style>
      <div
        className={cn("relative [transform-style:preserve-3d] motion-reduce:transform-none!", className)}
        {...props}
        style={{
          transform: `translateZ(calc(var(--swank-near) * ${lift ? 24 : 0}px)) rotateX(calc((0.5 - var(--swank-y)) * var(--swank-near) * ${tilt * 2}deg)) rotateY(calc((var(--swank-x) - 0.5) * var(--swank-near) * ${tilt * 2}deg))`,
          ...props.style,
        }}
      >
        {children}
        {shine && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light"
            style={{ opacity: "calc(0.35 + var(--swank-near) * 0.65)", background: "radial-gradient(circle at calc(var(--swank-x) * 100%) calc(var(--swank-y) * 100%), rgb(255 255 255 / 0.95), rgb(255 255 255 / 0.25) 35%, transparent 62%)" }}
          />
        )}
      </div>
    </div>
  )
}
