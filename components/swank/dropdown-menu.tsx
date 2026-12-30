"use client"

import * as React from "react"
import { Check, ChevronRight } from "lucide-react"

import { SwankButton, type SwankButtonProps } from "@/components/swank/button"
import { Kbd } from "@/components/swank/kbd"
import { aim, floating, openWithArrows, type Placement } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type MenuItem =
  | "separator"
  | {
      label: string
      icon?: React.ReactNode
      /** A shortcut to show, such as "mod+c". */
      keys?: string
      danger?: boolean
      disabled?: boolean
      /** Set to true or false to show the row as a checkbox. */
      checked?: boolean
      onSelect?: () => void
      items?: MenuItem[]
    }

/** The menu itself. DropdownMenu and ContextMenu both use it. */
export function MenuList({
  id,
  label,
  items,
  onClose,
  placement,
  menuRef,
  className,
  style,
}: {
  id: string
  label: string
  items: MenuItem[]
  onClose: () => void
  placement?: Placement
  menuRef?: React.RefObject<HTMLDivElement | null>
  className?: string
  style?: React.CSSProperties
}) {
  const typed = React.useRef({ text: "", at: 0 })
  const wait = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(wait.current), [])
  /** Resting on a row opens its submenu and closes the one next to it. */
  const rest = (row: HTMLElement) => {
    clearTimeout(wait.current)
    wait.current = setTimeout(() => {
      const own = row.hasAttribute("popovertarget") ? (row.nextElementSibling as HTMLElement) : null
      row.parentElement?.querySelectorAll<HTMLElement>(":scope > [role=menu]:popover-open").forEach((menu) => menu !== own && menu.hidePopover())
      if (own && !own.matches(":popover-open")) own.showPopover({ source: row })
    }, 140)
  }
  const rows = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>(":scope > [role^=menuitem]:not([aria-disabled=true])")]
  return (
    <div
      ref={menuRef}
      id={id}
      popover="auto"
      role="menu"
      tabIndex={-1}
      aria-label={label}
      style={style}
      onToggle={(event) => {
        if (event.target !== event.currentTarget) return
        if (event.newState !== "open") {
          // Closing a submenu drops focus, so hand it back to the row that opened it.
          const row = event.currentTarget.previousElementSibling
          const lost = document.activeElement === document.body || event.currentTarget.contains(document.activeElement)
          if (lost && row?.matches("[role^=menuitem]")) (row as HTMLElement).focus({ preventScroll: true })
          return
        }
        aim(event.currentTarget)
        // From the keyboard the first row is ready to press. With a pointer nothing is marked yet.
        const keyboard = document.activeElement?.matches(":focus-visible")
        ;(keyboard ? rows(event.currentTarget)[0] : event.currentTarget)?.focus({ preventScroll: true })
      }}
      onPointerEnter={() => clearTimeout(wait.current)}
      onKeyDown={(event) => {
        event.stopPropagation()
        if (event.key === "Tab") return onClose()
        const all = rows(event.currentTarget)
        const at = all.indexOf(document.activeElement as HTMLElement)
        const moves: Record<string, number> = {
          ArrowDown: (at + 1) % all.length,
          ArrowUp: at <= 0 ? all.length - 1 : at - 1,
          Home: 0,
          End: all.length - 1,
        }
        if (event.key in moves) all[moves[event.key]]?.focus()
        else if (event.key === "ArrowRight") all[at]?.hasAttribute("popovertarget") && all[at].click()
        else if (event.key === "ArrowLeft") event.currentTarget.parentElement?.closest("[role=menu]") && event.currentTarget.hidePopover()
        else if (event.key.length === 1 && event.key !== " ") {
          const text = (event.timeStamp - typed.current.at > 700 ? "" : typed.current.text) + event.key.toLowerCase()
          typed.current = { text, at: event.timeStamp }
          all.find((row) => row.textContent?.trim().toLowerCase().startsWith(text))?.focus()
        } else return
        event.preventDefault()
      }}
      className={cn(floating(placement), "min-w-48 p-1 leading-5 select-none", className)}
    >
      {items.map((item, i) => {
        if (item === "separator") return <div key={i} role="separator" className="-mx-1 my-1 h-px bg-foreground/8" />
        const sub = `${id}-${i}`
        return (
          <React.Fragment key={item.label}>
            <button
              type="button"
              role={item.checked === undefined ? "menuitem" : "menuitemcheckbox"}
              aria-checked={item.checked}
              aria-disabled={item.disabled}
              aria-haspopup={item.items ? "menu" : undefined}
              tabIndex={-1}
              popoverTarget={item.items ? sub : undefined}
              onPointerEnter={(event) => event.pointerType === "mouse" && rest(event.currentTarget)}
              onPointerMove={(event) => {
                const row = event.currentTarget
                if (row !== document.activeElement && !row.matches(":has(+ :popover-open)")) row.focus({ preventScroll: true })
              }}
              onClick={() => {
                if (item.disabled || item.items) return
                item.onSelect?.()
                onClose()
              }}
              className={cn(
                "flex h-8 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 text-left whitespace-nowrap outline-none focus:bg-accent focus:text-accent-foreground active:bg-foreground/9 aria-disabled:pointer-events-none aria-disabled:opacity-45 pointer-coarse:h-10 [&:has(+:popover-open)]:bg-accent [&_svg]:size-3.5 [&_svg]:shrink-0 [&>svg:first-child]:text-muted-foreground",
                item.danger && "text-red-700 focus:bg-red-500/10 focus:text-red-700 [&>svg:first-child]:text-current dark:text-red-400 dark:focus:text-red-400"
              )}
            >
              {item.icon}
              <span className="flex-1 truncate">{item.label}</span>
              {item.checked && <Check aria-hidden strokeWidth={2.5} />}
              {item.keys && <Kbd keys={item.keys} className="ml-4 bg-transparent px-0 tracking-wide" />}
              {item.items && <ChevronRight aria-hidden className="-mr-0.5 ml-4 text-muted-foreground" />}
            </button>
            {item.items && <MenuList id={sub} label={item.label} items={item.items} onClose={onClose} placement="right-start" />}
          </React.Fragment>
        )
      })}
    </div>
  )
}

export type DropdownMenuProps = {
  label: string
  items: MenuItem[]
  trigger: React.ReactNode
  triggerProps?: SwankButtonProps
  placement?: Placement
  className?: string
}

/** Arrow keys, Home, End, type-ahead, Escape, and left and right for submenus. */
export function DropdownMenu({ label, items, trigger, triggerProps, placement, className }: DropdownMenuProps) {
  const id = React.useId()
  const menu = React.useRef<HTMLDivElement>(null)
  return (
    <>
      <SwankButton aria-haspopup="menu" popoverTarget={id} onKeyDown={openWithArrows} {...triggerProps}>
        {trigger}
      </SwankButton>
      <MenuList
        id={id}
        menuRef={menu}
        label={label}
        items={items}
        placement={placement}
        onClose={() => menu.current?.hidePopover()}
        className={className}
      />
    </>
  )
}
