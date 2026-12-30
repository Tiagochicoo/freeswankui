import * as React from "react"

import { cn } from "@/lib/utils"

/** A card that leans toward the pointer. Children with a translate-z class float above it. */
export function TiltCard({ tilt = 12, shine = true, className, children, ...props }: React.ComponentProps<"div"> & { tilt?: number; shine?: boolean }) {
  const card = React.useRef<HTMLDivElement>(null)
  return (
    <div
      className="group/tilt [perspective:900px]"
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return
        const box = event.currentTarget.getBoundingClientRect()
        const [x, y] = [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height]
        const style = card.current!.style
        style.setProperty("--swank-rx", `${(0.5 - y) * 2 * tilt}deg`)
        style.setProperty("--swank-ry", `${(x - 0.5) * 2 * tilt}deg`)
        style.setProperty("--swank-at", `${x * 100}% ${y * 100}%`)
      }}
      onPointerLeave={() => ["--swank-rx", "--swank-ry"].forEach((name) => card.current!.style.removeProperty(name))}
    >
      <div
        ref={card}
        className={cn("relative [transform:rotateX(var(--swank-rx,0deg))_rotateY(var(--swank-ry,0deg))] transition-transform duration-300 ease-out [transform-style:preserve-3d] motion-reduce:transform-none", className)}
        {...props}
      >
        {children}
        {shine && <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_var(--swank-at,50%_0%),rgb(255_255_255/0.35),transparent_55%)] opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover/tilt:opacity-100" />}
      </div>
    </div>
  )
}
