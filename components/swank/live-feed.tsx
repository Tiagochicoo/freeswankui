import * as React from "react"

import { cn } from "@/lib/utils"

/** Keeps the latest few events on view. Each new one pushes in at the top and the oldest leaves. */
export function LiveFeed({ items, max = 4, className, ...props }: Omit<React.ComponentProps<"ul">, "children"> & { items: { id: string | number; content: React.ReactNode }[]; max?: number }) {
  const list = React.useRef<HTMLUListElement>(null)
  const places = React.useRef(new Map<string, number>())
  const shown = items.slice(0, max)
  const key = shown.map((item) => item.id).join()
  React.useLayoutEffect(() => {
    const rows = [...list.current!.children] as HTMLElement[]
    const now = new Map(rows.map((row) => [row.dataset.id!, row.offsetTop]))
    if (places.current.size && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rows.forEach((row) => {
        const [old, top] = [places.current.get(row.dataset.id!), now.get(row.dataset.id!)!]
        if (old === top) return
        row.animate(
          old === undefined ? [{ opacity: 0, transform: "translateY(-60%) scale(0.92)" }, { opacity: 1, transform: "none" }] : [{ transform: `translateY(${old - top}px)` }, { transform: "none" }],
          { duration: 550, easing: "cubic-bezier(0.25, 1.25, 0.4, 1)" }
        )
      })
    }
    places.current = now
  }, [key])
  return (
    <ul ref={list} className={cn("relative space-y-2 p-px [mask-image:linear-gradient(#000_65%,transparent)]", className)} {...props}>
      {shown.map((item) => <li key={item.id} data-id={item.id}>{item.content}</li>)}
    </ul>
  )
}
