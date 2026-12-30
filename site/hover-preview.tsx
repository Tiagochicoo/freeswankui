import * as React from "react"

import { cn } from "@/lib/utils"
import { find, sectionOf, type Item } from "./catalog"
import { ScaledDemo, ScaledFrame, useTheme } from "./ui"

const width = 320
const openDelay = 250
const switchDelay = 70
const closeDelay = 120

type Shown = { layers: { id: number; item: Item }[]; left: number; top: number; closing: boolean }

/**
 * Shows a live preview beside any link with a `data-preview` item name inside `list`.
 * Opens for a mouse or for keyboard focus. Touch has no hover, so it is left alone.
 */
export function HoverPreview({ list }: { list: React.RefObject<HTMLElement | null> }) {
  const { theme } = useTheme()
  const card = React.useRef<HTMLDivElement>(null)
  const [shown, setShown] = React.useState<Shown | null>(null)

  React.useEffect(() => {
    const node = list.current!
    let timer = 0
    let id = 0
    let link: HTMLElement | null = null
    let open = false

    const place = (target: HTMLElement) => {
      const row = target.getBoundingClientRect()
      const height = card.current?.offsetHeight || 244
      return {
        left: node.getBoundingClientRect().right + 8,
        top: Math.max(64, Math.min(row.top + row.height / 2 - height / 2, innerHeight - height - 12)),
      }
    }
    const show = (target: HTMLElement) => {
      if (target === link) return
      link = target
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        const item = find(target.dataset.preview!)
        if (!item || !target.isConnected) return
        open = true
        const layer = { id: ++id, item }
        setShown((now) => ({ layers: [...(now?.layers.slice(-1) ?? []), layer], closing: false, ...place(target) }))
      }, open ? switchDelay : openDelay)
    }
    const hide = (delay: number) => {
      link = null
      clearTimeout(timer)
      if (!open) return
      timer = window.setTimeout(() => {
        open = false
        setShown((now) => now && { ...now, closing: true })
        timer = window.setTimeout(() => setShown(null), 180)
      }, delay)
    }

    const linkOf = (event: Event) => (event.target as Element).closest<HTMLElement>("[data-preview]")
    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      const target = linkOf(event)
      if (target) show(target)
      else hide(closeDelay)
    }
    const onLeave = () => hide(closeDelay)
    const onFocus = (event: FocusEvent) => {
      const target = linkOf(event)
      if (target?.matches(":focus-visible")) show(target)
    }
    const onClick = () => hide(0)
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && hide(0)
    const onScroll = () => {
      const target = link
      if (open && target) setShown((now) => now && { ...now, ...place(target) })
    }

    node.addEventListener("pointerover", onOver)
    node.addEventListener("pointerleave", onLeave)
    node.addEventListener("focusin", onFocus)
    node.addEventListener("focusout", onLeave)
    node.addEventListener("click", onClick)
    node.addEventListener("scroll", onScroll, { passive: true })
    addEventListener("keydown", onKey)
    return () => {
      clearTimeout(timer)
      node.removeEventListener("pointerover", onOver)
      node.removeEventListener("pointerleave", onLeave)
      node.removeEventListener("focusin", onFocus)
      node.removeEventListener("focusout", onLeave)
      node.removeEventListener("click", onClick)
      node.removeEventListener("scroll", onScroll)
      removeEventListener("keydown", onKey)
    }
  }, [list])

  if (!shown) return null
  const item = shown.layers.at(-1)!.item
  return (
    <div
      ref={card}
      aria-hidden
      inert
      data-hover-preview={item.name}
      className="pointer-events-none fixed top-0 z-40 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
      style={{ left: shown.left, width, transform: `translateY(${shown.top}px)` }}
    >
      <div
        className={cn(
          "origin-left rounded-[18px] bg-popover p-1 text-popover-foreground shadow-xl ring-1 ring-border transition-[opacity,transform] duration-200 ease-out starting:opacity-0 motion-safe:starting:-translate-x-1.5 motion-safe:starting:scale-[0.98]",
          shown.closing && "opacity-0 duration-150 motion-safe:-translate-x-1.5 motion-safe:scale-[0.98]"
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-background ring-1 ring-border/50">
          {shown.layers.map((layer) => (
            <div
              key={layer.id}
              className="fade-in absolute inset-0 bg-background"
              onAnimationEnd={(event) => {
                // The new preview now covers the old one, so the old one can go.
                if (event.target === event.currentTarget) setShown((now) => now && { ...now, layers: now.layers.slice(-1) })
              }}
            >
              {layer.item.kind === "page" ? <ScaledFrame name={layer.item.name} title="" theme={theme} /> : <ScaledDemo item={layer.item} />}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 px-2.5 py-2 text-[13px]">
          <span className="truncate font-medium">{item.title}</span>
          <span className="shrink-0 text-xs text-muted-foreground">{sectionOf(item).label}</span>
        </div>
      </div>
    </div>
  )
}
