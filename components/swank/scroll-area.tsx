"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type ScrollAreaProps = React.ComponentProps<"div"> & {
  label: string
  orientation?: "vertical" | "horizontal"
  /** Fades the edges that have more content. */ fade?: boolean
}

export function ScrollArea({ label, orientation = "vertical", fade = true, className, children, ...props }: ScrollAreaProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const [edge, setEdge] = React.useState({ start: false, end: false })
  const down = orientation === "vertical"
  React.useEffect(() => {
    const node = box.current!
    const update = () => {
      const [at, size, full] = down ? [node.scrollTop, node.clientHeight, node.scrollHeight] : [node.scrollLeft, node.clientWidth, node.scrollWidth]
      setEdge({ start: at > 2, end: at + size < full - 2 })
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    node.addEventListener("scroll", update, { passive: true })
    return () => {
      observer.disconnect()
      node.removeEventListener("scroll", update)
    }
  }, [down])
  const mask = `linear-gradient(to ${down ? "bottom" : "right"}, ${edge.start ? "transparent, #000 28px" : "#000, #000"}, ${edge.end ? "#000 calc(100% - 28px), transparent" : "#000"})`
  return (
    <div
      ref={box}
      role="region"
      aria-label={label}
      tabIndex={0}
      style={fade ? { maskImage: mask } : undefined}
      className={cn(
        "overscroll-contain rounded-[inherit] [scrollbar-color:transparent_transparent] [scrollbar-width:thin] hover:[scrollbar-color:color-mix(in_oklab,var(--foreground)_28%,transparent)_transparent] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring focus-visible:[scrollbar-color:color-mix(in_oklab,var(--foreground)_28%,transparent)_transparent]",
        down ? "overflow-x-hidden overflow-y-auto" : "overflow-x-auto overflow-y-hidden",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
