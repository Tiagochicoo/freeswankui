import * as React from "react"
import { ChevronsLeftRight } from "lucide-react"

import { cn } from "@/lib/utils"

type Picture = { src: string; alt: string; className?: string }

/** Two versions of a picture with a handle between them. Drag it or use the arrow keys. */
export function CompareSlider({
  before,
  after,
  defaultValue = 50,
  value,
  onValueChange,
  labels = ["Before", "After"],
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  before: Picture
  after: Picture
  defaultValue?: number
  /** Where the handle is, from 0 to 100, when you keep it yourself. */
  value?: number
  onValueChange?: (value: number) => void
  labels?: [string, string]
}) {
  const [own, setOwn] = React.useState(defaultValue)
  const [held, setHeld] = React.useState(false)
  const at = value ?? own
  const move = (next: number) => {
    setOwn(next)
    onValueChange?.(next)
  }
  // A step with the keys glides, a drag follows the pointer exactly.
  const glide = held ? undefined : "clip-path 220ms ease-out, left 220ms ease-out"
  const tag = "absolute top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] backdrop-blur-md transition-opacity duration-200"
  return (
    <div className={cn("group/compare relative h-80 w-full overflow-hidden rounded-2xl select-none has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background", className)} {...props}>
      <img src={after.src} alt={after.alt} draggable={false} className={cn("absolute inset-0 size-full object-cover", after.className)} />
      <span className={cn(tag, "right-3", at > 85 && "opacity-0")}>{labels[1]}</span>
      <div className="absolute inset-0 motion-reduce:transition-none!" style={{ clipPath: `inset(0 ${100 - at}% 0 0)`, transition: glide }}>
        <img src={before.src} alt={before.alt} draggable={false} className={cn("absolute inset-0 size-full object-cover", before.className)} />
      </div>
      <span className={cn(tag, "left-3", at < 15 && "opacity-0")}>{labels[0]}</span>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_0.5px_rgb(0_0_0/0.15),0_0_14px_rgb(0_0_0/0.4)] motion-reduce:transition-none!" style={{ left: `${at}%`, transition: glide }}>
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full bg-linear-to-b from-white to-zinc-200 text-zinc-800 shadow-[inset_0_1px_0_white,0_0_0_1px_rgb(0_0_0/0.08),0_6px_16px_rgb(0_0_0/0.35)] transition-[scale] duration-200 group-hover/compare:scale-108 group-active/compare:scale-95">
          <ChevronsLeftRight className="size-4.5" />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={at}
        aria-label={`${labels[0]} and ${labels[1].toLowerCase()}`}
        aria-valuetext={`${Math.round(at)}% ${labels[0].toLowerCase()}`}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        onChange={(event) => !held && move(Number(event.target.value))}
        onKeyDown={(event) => {
          // Half a percent per press would take forever.
          const step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[event.key]
          if (!step) return
          event.preventDefault()
          move(Math.max(0, Math.min(100, at + step)))
        }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          const box = event.currentTarget.getBoundingClientRect()
          move(Math.max(0, Math.min(100, ((event.clientX - box.left) / box.width) * 100)))
        }}
        onPointerMove={(event) => {
          if (!event.buttons) return
          setHeld(true)
          const box = event.currentTarget.getBoundingClientRect()
          move(Math.max(0, Math.min(100, ((event.clientX - box.left) / box.width) * 100)))
        }}
        onPointerUp={() => setHeld(false)}
        onPointerCancel={() => setHeld(false)}
      />
    </div>
  )
}
