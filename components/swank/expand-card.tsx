import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

/** A card that grows into a full view. Escape or a click outside closes it. Start `details` with the same picture as the card and it grows in place. */
export function ExpandCard({
  title,
  details,
  onOpenChange,
  viewClassName,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "title"> & {
  title: string
  details: React.ReactNode
  onOpenChange?: (open: boolean) => void
  /** Classes for the open view, such as another max-w. */
  viewClassName?: string
}) {
  const card = React.useRef<HTMLButtonElement>(null)
  const view = React.useRef<HTMLDialogElement>(null)
  const inside = React.useRef<HTMLDivElement>(null)
  const closing = React.useRef(false)

  const morph = (back: boolean) => {
    const dialog = view.current!
    const [from, to] = [card.current!.getBoundingClientRect(), dialog.getBoundingClientRect()]
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    // Scaled evenly and cropped, so pictures and text never look stretched.
    const scale = Math.max(from.width / to.width, from.height / to.height)
    const [x, y] = [from.left + from.width / 2 - (to.left + to.width / 2), from.top - to.top]
    const [cropX, cropY] = [(to.width - from.width / scale) / 2, to.height - from.height / scale]
    const round = parseFloat(getComputedStyle(card.current!).borderRadius) || 16
    const small = { transform: `translate(${x}px, ${y}px) scale(${scale})`, clipPath: `inset(0px ${cropX}px ${cropY}px round ${round / scale}px)` }
    const full = { transform: "none", clipPath: "inset(0px 0px 0px round 24px)" }
    const timing = { duration: still ? 0 : back ? 300 : 480, easing: back ? "cubic-bezier(0.4, 0, 0.2, 1)" : "cubic-bezier(0.2, 0.9, 0.25, 1)", fill: back ? ("forwards" as const) : ("none" as const) }
    inside.current!.animate(back ? [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 1 }], timing)
    return dialog.animate(back ? [full, small] : [small, full], timing)
  }
  const open = () => {
    if (view.current!.open) return
    view.current!.showModal()
    onOpenChange?.(true)
    morph(false).finished.then(() => view.current?.open && !closing.current && (card.current!.style.opacity = "0")).catch(() => {})
  }
  const close = async () => {
    if (closing.current) return
    closing.current = true
    card.current!.style.opacity = ""
    view.current!.dataset.closing = ""
    const animation = morph(true)
    await animation.finished.catch(() => {})
    closing.current = false
    if (!view.current) return
    view.current.close()
    delete view.current.dataset.closing
    view.current.getAnimations({ subtree: true }).forEach((item) => item.cancel())
    onOpenChange?.(false)
  }
  return (
    <>
      <button
        ref={card}
        type="button"
        aria-haspopup="dialog"
        className={cn("group/expand block rounded-2xl text-left transition-[scale] duration-300 ease-out outline-none hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] motion-reduce:transition-none", className)}
        {...props}
        onClick={(event) => {
          props.onClick?.(event)
          if (!event.defaultPrevented) open()
        }}
      >
        {children}
      </button>
      <dialog
        ref={view}
        aria-label={title}
        className={cn(
          "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg origin-top overflow-x-hidden overflow-y-auto overscroll-contain rounded-3xl bg-transparent p-0 text-card-foreground outline-none",
          "backdrop:bg-black/55 backdrop:backdrop-blur-sm backdrop:transition-opacity backdrop:duration-300 data-closing:backdrop:opacity-0 starting:open:backdrop:opacity-0",
          viewClassName
        )}
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div ref={inside} className="relative bg-card">
          <button type="button" aria-label="Close" onClick={close} className="absolute top-3.5 right-3.5 z-10 flex size-9 items-center justify-center rounded-full bg-black/45 text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18)] backdrop-blur-md transition-colors outline-none hover:bg-black/65 focus-visible:ring-2 focus-visible:ring-white">
            <X aria-hidden className="size-4" />
          </button>
          {details}
        </div>
      </dialog>
    </>
  )
}
