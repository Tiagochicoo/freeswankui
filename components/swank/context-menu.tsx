"use client"

import * as React from "react"

import { type MenuItem, MenuList } from "@/components/swank/dropdown-menu"

export type ContextMenuProps = { label: string; items: MenuItem[]; children: React.ReactNode; className?: string }

export function ContextMenu({ label, items, children, className }: ContextMenuProps) {
  const id = React.useId()
  const menu = React.useRef<HTMLDivElement>(null)
  const hold = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const held = React.useRef(false)
  React.useEffect(() => () => clearTimeout(hold.current), [])
  const [at, setAt] = React.useState({ x: 0, y: 0 })
  const open = (left: number, top: number, box: DOMRect) => {
    clearTimeout(hold.current)
    // The menu key and Shift F10 report no position, so start inside the element.
    const keyboard = left === 0 && top === 0
    const x = keyboard ? box.left + 16 : left
    const y = keyboard ? box.top + 16 : top
    const node = menu.current
    if (!node) return
    if (!node.matches(":popover-open")) node.showPopover()
    // Layout size, because the menu is still growing.
    const next = {
      x: Math.max(8, Math.min(x, innerWidth - node.offsetWidth - 8)),
      y: Math.max(8, Math.min(y, innerHeight - node.offsetHeight - 8)),
    }
    node.style.transformOrigin = `${x - next.x}px ${y - next.y}px`
    setAt(next)
  }
  return (
    <div
      className={className}
      onContextMenu={(event) => {
        event.preventDefault()
        if (menu.current?.contains(event.target as Node)) return
        const box = event.currentTarget.getBoundingClientRect()
        open(event.clientX, event.clientY, box)
      }}
      // Safari on a phone has no contextmenu event, so a long press opens it there.
      onTouchStart={(event) => {
        held.current = false
        if (menu.current?.contains(event.target as Node)) return
        const { clientX, clientY } = event.touches[0]
        const box = event.currentTarget.getBoundingClientRect()
        hold.current = setTimeout(() => {
          held.current = true
          open(clientX, clientY, box)
        }, 500)
      }}
      onTouchMove={() => clearTimeout(hold.current)}
      onTouchEnd={() => {
        clearTimeout(hold.current)
        // Lifting the finger counts as a press outside, which would close the menu again.
        if (held.current) setTimeout(() => !menu.current?.matches(":popover-open") && menu.current?.showPopover())
        held.current = false
      }}
      onTouchCancel={() => clearTimeout(hold.current)}
    >
      {children}
      <MenuList
        id={id}
        menuRef={menu}
        label={label}
        items={items}
        onClose={() => menu.current?.hidePopover()}
        className="m-0 [position-area:none] [position-try-fallbacks:none]"
        style={{ left: at.x, top: at.y }}
      />
    </div>
  )
}
