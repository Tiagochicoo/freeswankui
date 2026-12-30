import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-spotlight { from { --swank-x: 0% } to { --swank-x: 100% } } @property --swank-x { syntax: '<percentage>'; inherits: true; initial-value: 50% }"

/** Keeps a sentence nearly dark and lets a small lamp pass over it, steered by the mouse if there is one. */
export function SpotlightText({ text, size = "9rem", className, style, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; size?: string }) {
  const light = React.useRef<HTMLSpanElement>(null)
  return (
    <span
      className={cn("group relative inline-block", className)}
      style={{ "--swank-size": size, ...style } as React.CSSProperties}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        light.current?.style.setProperty("--swank-at", `${event.clientX - box.left}px ${event.clientY - box.top}px`)
      }}
      onPointerLeave={() => light.current?.style.removeProperty("--swank-at")}
      {...props}
    >
      <style href="swank-spotlight" precedence="default">{keyframes}</style>
      <span className="opacity-20">{text}</span>
      <span
        ref={light}
        aria-hidden
        className="absolute inset-0 animate-[swank-spotlight_4s_ease-in-out_infinite_alternate] [mask-image:radial-gradient(circle_var(--swank-size)_at_var(--swank-at,var(--swank-x)_50%),#000_25%,transparent)] motion-reduce:animate-none motion-reduce:[mask-image:none]"
      >
        {text}
      </span>
    </span>
  )
}
