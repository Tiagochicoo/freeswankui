"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type UnderlineTab<T extends string> = { value: T; label: string; icon?: React.ReactNode; count?: number }

export type UnderlineTabsProps<T extends string> = {
  label: string
  tabs: UnderlineTab<T>[]
  value: T
  onValueChange: (value: T) => void
  /** Sits at the end of the row. */
  trailing?: React.ReactNode
  className?: string
}

export function UnderlineTabs<T extends string>({ label, tabs, value, onValueChange, trailing, className }: UnderlineTabsProps<T>) {
  const list = React.useRef<HTMLDivElement>(null)
  const [line, setLine] = React.useState<{ left: number; width: number }>()
  React.useLayoutEffect(() => {
    const measure = () => {
      const tab = list.current?.querySelector<HTMLElement>("[aria-selected=true]")
      if (tab?.offsetWidth) setLine({ left: tab.offsetLeft, width: tab.offsetWidth })
    }
    measure()
    // On a narrow screen the row scrolls, so bring the current tab into it.
    const row = list.current!
    const tab = row.querySelector<HTMLElement>("[aria-selected=true]")
    if (tab && row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" })
    const observer = new ResizeObserver(measure)
    observer.observe(list.current!)
    return () => observer.disconnect()
  }, [value, tabs.length])
  return (
    <div className={cn("flex min-h-11 items-stretch justify-between gap-3 border-b border-border/70 text-[13px]", className)}>
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        className="relative flex min-w-0 gap-5 overflow-x-auto [scrollbar-width:none]"
        onKeyDown={(event) => {
          const at = tabs.findIndex((tab) => tab.value === value)
          const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[event.key]
          if (to === undefined) return
          event.preventDefault()
          const next = (to + tabs.length) % tabs.length
          onValueChange(tabs[next].value)
          list.current?.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus()
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={tab.value === value}
            tabIndex={tab.value === value ? 0 : -1}
            onClick={() => onValueChange(tab.value)}
            className="flex cursor-pointer items-center gap-2 rounded-md font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-selected:text-foreground [&_svg]:size-4"
          >
            {tab.icon}
            {tab.label}
            {tab.count !== undefined && (
              <span className="rounded-md bg-foreground/6 px-1.5 text-xs leading-5 font-normal text-muted-foreground tabular-nums">{tab.count}</span>
            )}
          </button>
        ))}
        {line && (
          <span
            aria-hidden
            className="absolute bottom-0 h-0.5 rounded-full bg-foreground transition-[left,width] duration-300 ease-[cubic-bezier(0.25,1.1,0.5,1)] motion-reduce:transition-none"
            style={line}
          />
        )}
      </div>
      {trailing && <div className="flex shrink-0 items-center gap-1.5">{trailing}</div>}
    </div>
  )
}
