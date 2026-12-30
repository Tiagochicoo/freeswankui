import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-marquee { to { transform: translateX(calc(-100% - var(--swank-gap))) } }"

/** A row that scrolls forever. Copies of the content fill the row and are hidden from screen readers. */
export function Marquee({
  children,
  speed = 50,
  reverse = false,
  fade = true,
  pauseOnHover = true,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & { speed?: number; reverse?: boolean; fade?: boolean; pauseOnHover?: boolean }) {
  const box = React.useRef<HTMLDivElement>(null)
  const [{ copies, seconds, gap }, setSize] = React.useState({ copies: 2, seconds: 30, gap: 0 })
  React.useEffect(() => {
    const node = box.current!
    const measure = () => {
      const row = node.firstElementChild!.nextElementSibling as HTMLElement
      const gap = parseFloat(getComputedStyle(node).columnGap) || 0
      const width = row.offsetWidth + gap
      if (width > gap) setSize({ copies: Math.min(12, Math.ceil(node.offsetWidth / width) + 1), seconds: width / Math.max(speed, 1), gap })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    observer.observe(node.firstElementChild!.nextElementSibling!)
    return () => observer.disconnect()
  }, [speed])
  return (
    <div
      ref={box}
      className={cn(
        // Clips sideways only, so rings and shadows on the items stay whole.
        "group/marquee flex w-full gap-8 overflow-x-clip motion-reduce:overflow-x-auto",
        fade && "[mask-clip:no-clip] [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]",
        className
      )}
      style={{ "--swank-gap": `${gap}px`, ...style } as React.CSSProperties}
      {...props}
    >
      <style href="swank-marquee" precedence="default">{keyframes}</style>
      {Array.from({ length: copies }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          inert={i > 0}
          className={cn("flex shrink-0 items-center [gap:inherit] motion-safe:animate-[swank-marquee_linear_infinite] motion-reduce:nth-[n+3]:hidden", pauseOnHover && "group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]")}
          style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : undefined }}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
