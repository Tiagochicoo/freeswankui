"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type BottomBarItem = {
  value: string
  label: string
  icon: React.ReactNode
  /** Makes the tab a link instead of a button. */
  href?: string
  /** A number, or true for a plain dot. */
  badge?: number | boolean
}

export type BottomBarProps = {
  label: string
  /** Three to five tabs. */
  items: BottomBarItem[]
  value: string
  onValueChange: (value: string) => void
  /** A round button in the middle for the main thing to do. */
  action?: { label: string; icon: React.ReactNode; onPress: () => void }
  /** Keeps the bar at the bottom of the screen, clear of the home indicator. */
  fixed?: boolean
  className?: string
}

export function BottomBar({ label, items, value, onValueChange, action, fixed, className }: BottomBarProps) {
  const root = React.useRef<HTMLUListElement>(null)
  const [pill, setPill] = React.useState<number>()
  React.useLayoutEffect(() => {
    const measure = () => {
      const tab = root.current?.querySelector<HTMLElement>("[aria-current=page]")?.parentElement
      setPill(tab ? tab.offsetLeft + tab.offsetWidth / 2 : undefined)
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (root.current) observer.observe(root.current)
    return () => observer.disconnect()
  }, [value, items.length])
  const middle = Math.ceil(items.length / 2)
  const tab = (item: BottomBarItem) => {
    const open = item.value === value
    const badge = item.badge === true ? "new" : item.badge || undefined
    const Tag = (item.href ? "a" : "button") as "button"
    return (
      <li key={item.value} className="flex min-w-0 flex-1 justify-center">
        <Tag
          {...(item.href ? ({ href: item.href } as object) : { type: "button" })}
          aria-current={open ? "page" : undefined}
          aria-label={badge ? `${item.label}, ${badge === "new" ? "something new" : `${badge} new`}` : undefined}
          onClick={() => onValueChange(item.value)}
          className={cn(
            "relative flex h-14 w-full max-w-20 cursor-pointer touch-manipulation flex-col items-center justify-center gap-1 rounded-xl text-[11px] leading-none font-medium outline-none transition-[color,scale] duration-200 select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring active:scale-94 motion-reduce:transition-none",
            open ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <span
            aria-hidden
            className={cn(
              "relative flex h-7 items-center transition-[translate] duration-300 [&_svg]:size-5 motion-reduce:transition-none",
              open && "[&_svg]:stroke-[2.25]"
            )}
          >
            {item.icon}
            {badge && (
              <span
                className={cn(
                  "absolute left-[calc(100%-6px)] flex items-center justify-center rounded-full bg-red-600 text-[10px] font-semibold text-white tabular-nums ring-2 ring-background",
                  badge === "new" ? "top-0.5 size-2" : "-top-0.5 h-4 min-w-4 px-1"
                )}
              >
                {badge !== "new" && (badge > 99 ? "99+" : badge)}
              </span>
            )}
          </span>
          <span className="max-w-full truncate">{item.label}</span>
        </Tag>
      </li>
    )
  }
  return (
    <nav
      aria-label={label}
      className={cn(
        "w-full border-t border-foreground/8 bg-background/85 px-2 backdrop-blur-xl backdrop-saturate-150",
        fixed && "fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)]",
        className
      )}
    >
      <ul ref={root} className="relative mx-auto flex max-w-md items-center py-1">
        {pill !== undefined && (
          <li
            aria-hidden
            role="presentation"
            className="absolute top-2 h-7 w-13 -translate-x-1/2 rounded-full bg-foreground/7 transition-[left] duration-350 ease-[cubic-bezier(0.25,1.2,0.4,1)] motion-reduce:transition-none dark:bg-white/12"
            style={{ left: pill }}
          />
        )}
        {items.slice(0, action ? middle : undefined).map(tab)}
        {action && (
          <li className="flex flex-1 justify-center">
            <button
              type="button"
              aria-label={action.label}
              onClick={action.onPress}
              className="flex size-12 cursor-pointer touch-manipulation items-center justify-center rounded-full bg-primary bg-linear-to-b from-white/15 to-white/0 text-primary-foreground shadow-[0_2px_4px_rgb(0_0_0/0.15),0_8px_18px_-4px_rgb(0_0_0/0.35)] inset-shadow-[0_1px_0_rgb(255_255_255/0.2)] outline-none transition-[scale,background-color] duration-200 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-92 motion-reduce:transition-none dark:from-white/70 [&_svg]:size-5"
            >
              {action.icon}
            </button>
          </li>
        )}
        {action && items.slice(middle).map(tab)}
      </ul>
    </nav>
  )
}
