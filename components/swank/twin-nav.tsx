"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, ChevronDown, PanelLeftClose, PanelLeftOpen, Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type TwinArea = {
  id: string
  label: string
  icon: React.ReactNode
  dot?: boolean
  groups: { label?: string; items: { id: string; label: string; meta?: string; color?: string }[] }[]
  action?: { label: string; onSelect: () => void }
}

export function TwinNav({
  mark,
  areas,
  active,
  onSelect,
  children,
  className,
}: {
  mark: React.ReactNode
  areas: TwinArea[]
  active: string
  onSelect: (id: string) => void
  /** Bottom of the rail, such as an avatar. */ children?: React.ReactNode
  className?: string
}) {
  const [area, setArea] = React.useState(
    () => areas.find((item) => item.groups.some((group) => group.items.some((link) => link.id === active)))?.id ?? areas[0].id
  )
  const [open, setOpen] = React.useState(true)
  const [shut, setShut] = React.useState<string[]>([])
  const now = areas.find((item) => item.id === area)!
  const move = (event: React.KeyboardEvent<HTMLElement>) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const list = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")]
    const next = (list.indexOf(document.activeElement as HTMLButtonElement) + step + list.length) % list.length
    list[next].focus()
    setArea(areas[next].id)
    setOpen(true)
  }
  const at = areas.indexOf(now)
  return (
    <div
      className={cn("flex h-150 w-fit overflow-hidden rounded-3xl bg-sidebar text-[13px] text-sidebar-foreground ring-1 ring-border/70", className)}
    >
      <div className="flex w-16 shrink-0 flex-col items-center border-r border-border/70 py-3.5">
        <span className="mb-4 flex size-10 items-center justify-center [&_svg]:size-6">{mark}</span>
        <div role="tablist" aria-label="Areas" aria-orientation="vertical" onKeyDown={move} className="relative space-y-1.5">
          <span
            aria-hidden
            className="absolute top-0 left-0 size-11 rounded-2xl bg-foreground transition-transform duration-350 ease-[cubic-bezier(.3,1.25,.5,1)] motion-reduce:transition-none"
            style={{ transform: `translateY(${at * 50}px)` }}
          />
          {areas.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={area === item.id}
              aria-label={item.label}
              title={item.label}
              tabIndex={area === item.id ? 0 : -1}
              onClick={() => {
                setOpen(area === item.id ? !open : true)
                setArea(item.id)
              }}
              className="relative flex size-11 items-center justify-center rounded-2xl text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-selected:text-background [&_svg]:size-5"
            >
              {item.icon}
              {item.dot && (
                <span className="absolute top-2 right-2 size-2 rounded-full bg-red-500 ring-2 ring-sidebar">
                  <span className="sr-only">New</span>
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="mt-auto flex flex-col items-center gap-2">
          <IconButton label={open ? "Hide panel" : "Show panel"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <PanelLeftClose /> : <PanelLeftOpen />}
          </IconButton>
          {children}
        </div>
      </div>
      <div
        inert={!open}
        className={cn("overflow-hidden transition-[width] duration-350 ease-out motion-reduce:transition-none", open ? "w-60" : "w-0")}
      >
        <div
          key={area}
          role="tabpanel"
          aria-label={now.label}
          className="flex h-full w-60 flex-col p-3 transition-[opacity,translate] duration-300 starting:-translate-x-2 starting:opacity-0"
        >
          <h2 className="px-2 pt-2 pb-3 text-lg font-semibold tracking-[-0.025em]">{now.label}</h2>
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto">
            {now.groups.map((group, i) => {
              const key = `${area}${group.label ?? i}`
              const folded = shut.includes(key)
              return (
                <div key={key}>
                  {group.label && (
                    <button
                      type="button"
                      aria-expanded={!folded}
                      onClick={() => setShut(folded ? shut.filter((item) => item !== key) : [...shut, key])}
                      className="flex h-7 w-full items-center gap-1 rounded-md px-2 text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {group.label}
                      <ChevronDown aria-hidden className={cn("size-3 transition-transform", folded && "-rotate-90")} />
                    </button>
                  )}
                  <Collapse open={!folded}>
                    <ul className="space-y-0.5 p-0.5">
                      {group.items.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            aria-current={active === item.id ? "page" : undefined}
                            onClick={() => onSelect(item.id)}
                            className="flex h-8.5 w-full items-center gap-2.5 rounded-xl px-2 text-left transition-colors outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-background aria-[current=page]:font-medium aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-border/70"
                          >
                            {item.color && <span aria-hidden className="size-2.5 shrink-0 rounded-[4px]" style={{ background: item.color }} />}
                            <span className="min-w-0 flex-1 truncate">{item.label}</span>
                            <span className="text-xs text-muted-foreground tabular-nums">{item.meta}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </Collapse>
                </div>
              )
            })}
          </div>
          {now.action && (
            <SwankButton className="mt-3 w-full" onClick={now.action.onSelect}>
              <Plus />
              {now.action.label}
            </SwankButton>
          )}
        </div>
      </div>
    </div>
  )
}
