import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-gyro { from { transform: rotate3d(var(--swank-axis), 0deg) } to { transform: rotate3d(var(--swank-axis), 360deg) } }"
const axes = ["1, 0.2, 0", "0.2, 1, 0.1", "1, 1, 0", "0.3, -1, 0.2", "1, -0.6, 0.3"]

/** Nested metal rings that turn like a gyroscope. */
export function GyroRings({ rings = 5, size = 220, speed = 1, className, style, ...props }: Omit<React.ComponentProps<"div">, "children"> & { rings?: number; size?: number; speed?: number }) {
  return (
    <div aria-hidden className={cn("relative [perspective:700px]", className)} style={{ width: size, height: size, ...style }} {...props}>
      <style href="swank-gyro" precedence="default">{keyframes}</style>
      {Array.from({ length: rings }, (_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-[conic-gradient(from_20deg,#52525b,#f4f4f5,#71717a,#fafafa,#3f3f46,#e4e4e7,#52525b)] [mask:radial-gradient(farthest-side,transparent_calc(100%-var(--swank-thick)),#000_calc(100%-var(--swank-thick)+1px))] motion-safe:animate-[swank-gyro_linear_infinite]"
          style={{ inset: (i * size) / (rings * 2 + 1), "--swank-axis": axes[i % axes.length], "--swank-thick": `${Math.max(3, size / 26)}px`, transform: `rotate3d(${axes[i % axes.length]}, ${40 + i * 25}deg)`, animationDuration: `${(9 + i * 2.5) / speed}s`, animationDirection: i % 2 ? "reverse" : undefined } as React.CSSProperties}
        />
      ))}
      <div className="absolute inset-[42%] rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff,#a1a1aa_45%,#3f3f46)]" />
    </div>
  )
}
