import * as React from "react"

import { cn } from "@/lib/utils"

/** A row of narrow slices. Point at one, or focus it, and it opens to the full picture. */
export function SliceGallery({ images, defaultOpen = 0, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { images: { src: string; alt: string; title?: string }[]; defaultOpen?: number }) {
  const [open, setOpen] = React.useState(defaultOpen)
  return (
    <div className={cn("flex h-80 w-full gap-2", className)} {...props}>
      {images.map((image, i) => (
        <button
          key={i}
          type="button"
          aria-expanded={open === i}
          aria-label={image.alt}
          onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(i)}
          onFocus={() => setOpen(i)}
          onClick={() => setOpen(i)}
          className="relative min-w-0 basis-0 overflow-hidden rounded-2xl transition-[flex-grow] duration-700 ease-[cubic-bezier(0.25,1,0.3,1)] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
          style={{ flexGrow: open === i ? 7 : 1 }}
        >
          <img src={image.src} alt="" draggable={false} className="absolute top-0 left-1/2 h-full w-full min-w-72 -translate-x-1/2 object-cover" />
          {image.title && (
            <span className={cn("absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-4 pt-12 text-left font-medium whitespace-nowrap text-white transition-opacity duration-300", open === i ? "opacity-100 delay-200" : "opacity-0")}>{image.title}</span>
          )}
        </button>
      ))}
    </div>
  )
}
