import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

/** A card that grows into a full view. Escape or a click outside closes it. */
export function ExpandCard({ title, details, className, children, ...props }: Omit<React.ComponentProps<"button">, "title"> & { title: string; details: React.ReactNode }) {
  const card = React.useRef<HTMLButtonElement>(null)
  const view = React.useRef<HTMLDialogElement>(null)
  const move = (closing: boolean) => {
    const [from, to] = [card.current!.getBoundingClientRect(), view.current!.getBoundingClientRect()]
    const small = `translate(${from.left + from.width / 2 - to.left - to.width / 2}px, ${from.top + from.height / 2 - to.top - to.height / 2}px) scale(${from.width / to.width}, ${from.height / to.height})`
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const steps = [{ transform: small, opacity: 0.4 }, { transform: "none", opacity: 1 }]
    return view.current!.animate(closing ? steps.reverse() : steps, { duration: still ? 0 : closing ? 240 : 420, easing: closing ? "ease-in" : "cubic-bezier(0.2, 1.1, 0.3, 1)", fill: closing ? "forwards" : "none" })
  }
  const close = async () => {
    const animation = move(true)
    await animation.finished.catch(() => {})
    view.current?.close()
    animation.cancel()
  }
  return (
    <>
      <button
        ref={card}
        type="button"
        aria-haspopup="dialog"
        className={cn("block rounded-2xl text-left transition-transform outline-none hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", className)}
        onClick={() => {
          view.current!.showModal()
          move(false)
        }}
        {...props}
      >
        {children}
      </button>
      <dialog
        ref={view}
        aria-label={title}
        className="m-auto w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-3xl bg-card p-0 text-card-foreground shadow-2xl ring-1 ring-border outline-none backdrop:bg-black/50 backdrop:backdrop-blur-sm"
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div>
          <button type="button" aria-label="Close" onClick={close} className="absolute top-3 right-3 z-10 flex size-8 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur outline-none hover:bg-background focus-visible:ring-2 focus-visible:ring-ring">
            <X aria-hidden className="size-4" />
          </button>
          {details}
        </div>
      </dialog>
    </>
  )
}
