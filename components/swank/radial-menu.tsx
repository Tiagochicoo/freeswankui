"use client"

import * as React from "react"
import { X } from "lucide-react"

import { lifted } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type RadialItem = { id: string; label: string; icon: React.ReactNode; danger?: boolean; disabled?: boolean; onSelect?: () => void }

export type RadialMenuProps = {
  /** The accessible name of the menu. */
  label: string
  /** Three to eight work best. The first one is at the top. */
  items: RadialItem[]
  /** The area that opens it. */
  children: React.ReactNode
  className?: string
}

const [outer, inner, box] = [112, 56, 240]
const spot = (radius: number, angle: number) =>
  `${(box / 2 + Math.sin(angle) * radius).toFixed(2)} ${(box / 2 - Math.cos(angle) * radius).toFixed(2)}`

/** One slice of the ring, with the same gap along its whole side. */
function slice(from: number, to: number) {
  const [a, b] = [from + 1.5 / outer, to - 1.5 / outer]
  const [c, d] = [from + 1.5 / inner, to - 1.5 / inner]
  return `M${spot(outer, a)}A${outer} ${outer} 0 0 1 ${spot(outer, b)}L${spot(inner, d)}A${inner} ${inner} 0 0 0 ${spot(inner, c)}Z`
}

export function RadialMenu({ label, items, children, className }: RadialMenuProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const menu = React.useRef<HTMLDivElement>(null)
  const hold = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const from = React.useRef<HTMLElement | null>(null)
  const pressed = React.useRef(false)
  const [at, setAt] = React.useState<{ x: number; y: number }>()
  const [active, setActive] = React.useState<number>()
  const open = at !== undefined
  const step = (Math.PI * 2) / items.length
  const close = React.useCallback((refocus = false) => {
    setAt(undefined)
    setActive(undefined)
    if (refocus) from.current?.focus({ preventScroll: true })
  }, [])
  const show = (x: number, y: number) => {
    const room = box / 2 + 8
    from.current = document.activeElement as HTMLElement | null
    setAt({ x: Math.max(room, Math.min(x, innerWidth - room)), y: Math.max(room, Math.min(y, innerHeight - room)) })
  }
  React.useEffect(() => () => clearTimeout(hold.current), [])
  React.useLayoutEffect(() => {
    const node = menu.current
    if (!node) return
    if (!open) {
      if (node.matches(":popover-open")) node.hidePopover()
      return
    }
    if (!node.matches(":popover-open")) node.showPopover()
    node.focus({ preventScroll: true })
    const outside = (event: PointerEvent) => !node.contains(event.target as Node) && close()
    const leave = () => close()
    addEventListener("pointerdown", outside)
    addEventListener("scroll", leave, { passive: true, capture: true })
    addEventListener("resize", leave)
    return () => {
      removeEventListener("pointerdown", outside)
      removeEventListener("scroll", leave, { capture: true })
      removeEventListener("resize", leave)
    }
  }, [open, close])

  const choose = (i?: number) => {
    const item = i === undefined ? undefined : items[i]
    if (item?.disabled) return
    close(true)
    item?.onSelect?.()
  }
  /** Which slice the pointer is in. Past the ring still counts, so a quick flick works. */
  const sliceAt = (x: number, y: number) => {
    const middle = menu.current!.getBoundingClientRect()
    const [dx, dy] = [x - middle.left - middle.width / 2, y - middle.top - middle.height / 2]
    if (Math.hypot(dx, dy) < inner) return
    const i = Math.round(((Math.atan2(dx, -dy) + Math.PI * 2) % (Math.PI * 2)) / step) % items.length
    return items[i].disabled ? undefined : i
  }
  const move = (by: number) => {
    let next = active === undefined ? (by > 0 ? -1 : 0) : active
    for (let i = 0; i < items.length; i++) {
      next = (next + by + items.length) % items.length
      if (!items[next].disabled) return setActive(next)
    }
  }
  return (
    <div
      ref={root}
      className={className}
      onContextMenu={(event) => {
        event.preventDefault()
        clearTimeout(hold.current)
        if (menu.current?.contains(event.target as Node)) return
        // The menu key reports no position, so open over the middle.
        const area = event.currentTarget.getBoundingClientRect()
        const keyboard = event.clientX === 0 && event.clientY === 0
        pressed.current = event.nativeEvent.buttons > 0
        show(keyboard ? area.left + area.width / 2 : event.clientX, keyboard ? area.top + area.height / 2 : event.clientY)
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse" || menu.current?.contains(event.target as Node)) return
        const { clientX, clientY } = event
        hold.current = setTimeout(() => {
          pressed.current = true
          show(clientX, clientY)
        }, 420)
      }}
      onPointerMove={(event) => {
        if (open) setActive(sliceAt(event.clientX, event.clientY))
        else if (Math.hypot(event.movementX, event.movementY) > 4) clearTimeout(hold.current)
      }}
      onPointerUp={(event) => {
        clearTimeout(hold.current)
        // Still held from opening it: letting go over a slice picks it, letting go in the middle keeps it open.
        if (!open || !pressed.current) return
        pressed.current = false
        const i = sliceAt(event.clientX, event.clientY)
        if (i !== undefined) choose(i)
      }}
      onPointerCancel={() => clearTimeout(hold.current)}
      onTouchMove={() => !open && clearTimeout(hold.current)}
    >
      {children}
      <div
        ref={menu}
        popover="manual"
        role="menu"
        tabIndex={-1}
        aria-label={label}
        aria-activedescendant={active === undefined ? undefined : `radial-${items[active].id}`}
        onPointerMove={(event) => setActive(sliceAt(event.clientX, event.clientY))}
        onClick={(event) => choose(sliceAt(event.clientX, event.clientY))}
        onKeyDown={(event) => {
          const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
          if (by) move(by)
          else if (event.key === "Enter" || event.key === " ") active !== undefined && choose(active)
          else if (event.key === "Escape") close(true)
          else if (event.key === "Tab") close()
          else if (event.key.length === 1) {
            const i = items.findIndex((item) => !item.disabled && item.label.toLowerCase().startsWith(event.key.toLowerCase()))
            if (i >= 0) setActive(i)
          } else return
          if (event.key !== "Tab") event.preventDefault()
        }}
        style={{ left: at?.x, top: at?.y, width: box, height: box }}
        className="fixed inset-auto m-0 -translate-1/2 scale-75 cursor-pointer touch-none overflow-visible rounded-full bg-transparent p-0 text-[13px] opacity-0 outline-none select-none transition-[opacity,scale,overlay,display] transition-discrete duration-100 open:scale-100 open:opacity-100 open:duration-260 open:ease-[cubic-bezier(0.2,1.4,0.4,1)] starting:open:scale-60 starting:open:opacity-0 motion-reduce:transition-none"
      >
        <span aria-hidden className={cn("absolute inset-1 rounded-full bg-popover", lifted)} />
        <svg aria-hidden viewBox={`0 0 ${box} ${box}`} className="absolute inset-0">
          {items.map((item, i) => (
            <path
              key={item.id}
              d={slice(i * step - step / 2, i * step + step / 2)}
              className={cn(
                "transition-[fill] duration-150",
                i === active ? (item.danger ? "fill-red-600" : "fill-primary") : "fill-foreground/[0.035] dark:fill-white/5"
              )}
            />
          ))}
        </svg>
        {items.map((item, i) => (
          <span
            key={item.id}
            id={`radial-${item.id}`}
            role="menuitem"
            aria-label={item.label}
            aria-disabled={item.disabled}
            className={cn(
              "absolute flex size-8 -translate-1/2 items-center justify-center transition-[color,scale] duration-150 [&_svg]:size-4.5",
              i === active
                ? item.danger
                  ? "scale-112 text-white"
                  : "scale-112 text-primary-foreground"
                : item.danger
                  ? "text-red-700 dark:text-red-400"
                  : "text-foreground/75",
              item.disabled && "opacity-35"
            )}
            style={{ left: box / 2 + Math.sin(i * step) * ((outer + inner) / 2), top: box / 2 - Math.cos(i * step) * ((outer + inner) / 2) }}
          >
            {item.icon}
          </span>
        ))}
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 m-auto flex size-26 items-center justify-center rounded-full bg-popover px-3 text-center leading-4.5 font-semibold text-balance",
            active === undefined && "text-muted-foreground"
          )}
        >
          {active === undefined ? <X className="size-4" /> : items[active].label}
        </span>
      </div>
    </div>
  )
}
