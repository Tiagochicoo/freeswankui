import * as React from "react"

import { CursorArea } from "@/components/swank/cursor-area"
import { cn } from "@/lib/utils"

/** Crosshairs with a live position. Press and drag to measure a box. */
export function RulerCursor({ className, children, onPointerDown, ...props }: Omit<React.ComponentProps<typeof CursorArea>, "cursor">) {
  const across = React.useRef<HTMLDivElement>(null)
  const down = React.useRef<HTMLDivElement>(null)
  const box = React.useRef<HTMLDivElement>(null)
  const from = React.useRef<{ x: number; y: number } | null>(null)
  React.useEffect(() => {
    const end = () => {
      from.current = null
      if (box.current) box.current.hidden = true
    }
    addEventListener("pointerup", end)
    addEventListener("pointercancel", end)
    return () => {
      removeEventListener("pointerup", end)
      removeEventListener("pointercancel", end)
    }
  }, [])
  return (
    <CursorArea
      follow={1}
      className={cn("select-none", className)}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        if (event.pointerType === "touch") return
        const area = event.currentTarget.getBoundingClientRect()
        from.current = { x: event.clientX - area.left, y: event.clientY - area.top }
      }}
      onMove={(node, x, y) => {
        across.current!.style.transform = `translateY(${y}px)`
        down.current!.style.transform = `translateX(${x}px)`
        const label = node.querySelector<HTMLElement>("[data-label]")!
        // The label moves to the other side before it would be cut off.
        const area = node.offsetParent as HTMLElement
        label.style.translate = `${x > area.clientWidth - 96 ? "calc(-100% - 24px)" : "0"} ${y > area.clientHeight - 44 ? "calc(-100% - 24px)" : "0"}`
        const start = from.current
        label.textContent = start ? `${Math.round(Math.abs(x - start.x))} × ${Math.round(Math.abs(y - start.y))}` : `${Math.round(x)}, ${Math.round(y)}`
        if (start) {
          box.current!.hidden = false
          Object.assign(box.current!.style, { left: `${Math.min(x, start.x)}px`, top: `${Math.min(y, start.y)}px`, width: `${Math.abs(x - start.x)}px`, height: `${Math.abs(y - start.y)}px` })
        }
      }}
      cursor={() => <span data-label className="absolute top-3 left-3 w-max rounded-md bg-foreground px-1.5 py-1 font-mono text-[11px] leading-none text-background shadow-md tabular-nums" />}
      {...props}
    >
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden text-foreground/40">
        <div className="absolute inset-x-0 top-0 h-5 border-b border-border bg-background/80 [background-image:repeating-linear-gradient(to_right,currentColor_0_1px,transparent_1px_50px),repeating-linear-gradient(to_right,currentColor_0_1px,transparent_1px_10px)] [background-position:0_100%,0_100%] [background-size:100%_10px,100%_5px] bg-no-repeat" />
        <div className="absolute inset-y-0 left-0 w-5 border-r border-border bg-background/80 [background-image:repeating-linear-gradient(to_bottom,currentColor_0_1px,transparent_1px_50px),repeating-linear-gradient(to_bottom,currentColor_0_1px,transparent_1px_10px)] [background-position:100%_0,100%_0] [background-size:10px_100%,5px_100%] bg-no-repeat" />
        <div className="absolute top-0 left-0 size-5 border-r border-b border-border bg-background" />
        <div ref={across} className="absolute inset-x-0 top-0 h-px bg-indigo-500/70" />
        <div ref={down} className="absolute inset-y-0 left-0 w-px bg-indigo-500/70" />
        <div ref={box} hidden className="absolute rounded-[1px] bg-indigo-500/12 ring-1 ring-indigo-500" />
      </div>
    </CursorArea>
  )
}
