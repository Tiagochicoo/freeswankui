"use client"

import * as React from "react"

import { type MenuItem, MenuList } from "@/components/swank/dropdown-menu"

export type ContextMenuProps = { label: string; items: MenuItem[]; children: React.ReactNode; className?: string }

export function ContextMenu({ label, items, children, className }: ContextMenuProps) {
  const id = React.useId()
  const menu = React.useRef<HTMLDivElement>(null)
  const [at, setAt] = React.useState({ x: 0, y: 0 })
  return (
    <div
      className={className}
      onContextMenu={(event) => {
        event.preventDefault()
        const box = event.currentTarget.getBoundingClientRect()
        const keyboard = event.clientX === 0 && event.clientY === 0
        const x = keyboard ? box.left + 16 : event.clientX
        const y = keyboard ? box.top + 16 : event.clientY
        menu.current?.showPopover()
        const size = menu.current?.getBoundingClientRect()
        setAt({
          x: Math.max(8, Math.min(x, innerWidth - (size?.width ?? 0) - 8)),
          y: Math.max(8, Math.min(y, innerHeight - (size?.height ?? 0) - 8)),
        })
      }}
    >
      {children}
      <MenuList
        id={id}
        menuRef={menu}
        label={label}
        items={items}
        onClose={() => menu.current?.hidePopover()}
        className="m-0 [position-area:none]"
        style={{ left: at.x, top: at.y }}
      />
    </div>
  )
}
