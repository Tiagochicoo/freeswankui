import * as React from "react"

import { cn } from "@/lib/utils"

/** Lets a word in running text open a small photo above it on hover or focus. */
export function PeekWord({
  src,
  alt,
  caption,
  open = false,
  href,
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & {
  src: string
  alt: string
  /** A line under the photo. */
  caption?: string
  /** Shows the photo without a pointer. */
  open?: boolean
}) {
  const card = React.useRef<HTMLSpanElement>(null)
  return (
    <a
      href={href}
      data-open={open || undefined}
      tabIndex={0}
      className={cn("group/peek relative inline-block font-medium text-foreground underline decoration-foreground/30 decoration-dotted underline-offset-4 outline-none hover:decoration-foreground focus-visible:rounded focus-visible:ring-2 focus-visible:ring-ring", className)}
      onPointerEnter={(event) => {
        // Near the edge of the window the photo moves inward.
        const box = event.currentTarget.getBoundingClientRect()
        const [middle, half] = [box.left + box.width / 2, 108]
        card.current!.style.marginLeft = `${Math.max(0, half - middle) - Math.max(0, middle + half - document.documentElement.clientWidth)}px`
      }}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        const x = (event.clientX - box.left) / box.width - 0.5
        card.current!.style.translate = `calc(-50% + ${x * 40}px) 0`
        card.current!.style.rotate = `${x * 10}deg`
      }}
      {...props}
    >
      {children}
      <span ref={card} className="pointer-events-none invisible absolute bottom-full left-1/2 z-50 mb-2 block w-48 origin-bottom -translate-x-1/2 scale-75 opacity-0 transition-[scale,opacity,translate,rotate,visibility] duration-300 ease-[cubic-bezier(0.3,1.3,0.5,1)] group-hover/peek:visible group-hover/peek:scale-100 group-hover/peek:opacity-100 group-focus-visible/peek:visible group-focus-visible/peek:scale-100 group-focus-visible/peek:opacity-100 group-data-open/peek:visible group-data-open/peek:scale-100 group-data-open/peek:opacity-100 motion-reduce:transition-none">
        <span className="block rounded-2xl bg-popover p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.12),0_18px_36px_-12px_rgb(0_0_0/0.45)] ring-1 ring-border">
          <img src={src} alt={alt} className="h-32 w-full rounded-[10px] object-cover" />
          {caption && <span className="block px-1.5 pt-1.5 pb-0.5 text-left text-xs leading-snug font-medium tracking-normal text-popover-foreground">{caption}</span>}
        </span>
      </span>
    </a>
  )
}
