import * as React from "react"

import { cn } from "@/lib/utils"

/** A word that shows a picture while you point at it or focus it. The picture leans with the pointer. */
export function HoverPreview({ src, alt, href, className, children, ...props }: React.ComponentProps<"a"> & { src: string; alt: string }) {
  const card = React.useRef<HTMLSpanElement>(null)
  return (
    <a
      href={href}
      tabIndex={0}
      className={cn("group/peek relative inline-block font-medium text-foreground underline decoration-foreground/30 decoration-dotted underline-offset-4 outline-none hover:decoration-foreground focus-visible:rounded focus-visible:ring-2 focus-visible:ring-ring", className)}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        const x = (event.clientX - box.left) / box.width - 0.5
        card.current!.style.translate = `calc(-50% + ${x * 40}px) 0`
        card.current!.style.rotate = `${x * 10}deg`
      }}
      {...props}
    >
      {children}
      <span ref={card} className="pointer-events-none invisible absolute bottom-full left-1/2 z-50 mb-2 block w-44 origin-bottom -translate-x-1/2 scale-75 opacity-0 transition-[scale,opacity,translate,rotate,visibility] duration-300 ease-[cubic-bezier(0.3,1.3,0.5,1)] group-hover/peek:visible group-hover/peek:scale-100 group-hover/peek:opacity-100 group-focus-visible/peek:visible group-focus-visible/peek:scale-100 group-focus-visible/peek:opacity-100 motion-reduce:transition-none">
        <img src={src} alt={alt} className="h-32 w-full rounded-xl object-cover shadow-xl ring-1 ring-black/10" />
      </span>
    </a>
  )
}
