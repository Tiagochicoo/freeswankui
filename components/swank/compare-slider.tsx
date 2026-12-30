import * as React from "react"
import { ChevronsLeftRight } from "lucide-react"

import { cn } from "@/lib/utils"

type Picture = { src: string; alt: string; className?: string }

/** Two versions of a picture with a handle between them. Drag it or use the arrow keys. */
export function CompareSlider({ before, after, defaultValue = 50, labels = ["Before", "After"], className, ...props }: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & { before: Picture; after: Picture; defaultValue?: number; labels?: [string, string] }) {
  const [at, setAt] = React.useState(defaultValue)
  const tag = "absolute top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white backdrop-blur"
  return (
    <div className={cn("relative h-80 w-full overflow-hidden rounded-2xl select-none has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background", className)} {...props}>
      <img src={after.src} alt={after.alt} draggable={false} className={cn("absolute inset-0 size-full object-cover", after.className)} />
      <span className={cn(tag, "right-3")}>{labels[1]}</span>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>
        <img src={before.src} alt={before.alt} draggable={false} className={cn("absolute inset-0 size-full object-cover", before.className)} />
        <span className={cn(tag, "left-3")}>{labels[0]}</span>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgb(0_0_0/0.35)]" style={{ left: `${at}%` }}>
        <span className="absolute top-1/2 left-1/2 flex size-9 -translate-1/2 items-center justify-center rounded-full bg-white text-zinc-900 shadow-lg"><ChevronsLeftRight className="size-4" /></span>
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
        onChange={(event) => setAt(Number(event.target.value))}
        onPointerMove={(event) => {
          if (!event.buttons) return
          const box = event.currentTarget.getBoundingClientRect()
          setAt(Math.max(0, Math.min(100, ((event.clientX - box.left) / box.width) * 100)))
        }}
      />
    </div>
  )
}
