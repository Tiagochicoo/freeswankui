"use client"

import * as React from "react"
import { ChevronDown, PanelLeftClose, PanelLeftOpen, Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { IconButton } from "@/components/swank/icon-button"
import { Tooltip } from "@/components/swank/tooltip"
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
  const id = React.useId()
  const home = areas.find((item) => item.groups.some((group) => group.items.some((link) => link.id === active)))?.id ?? areas[0].id
  const [area, setArea] = React.useState(home)
  const [last, setLast] = React.useState(active)
  // A page chosen somewhere else brings its area along.
  if (last !== active) {
    setLast(active)
    setArea(home)
  }
  const [open, setOpen] = React.useState(true)
  const [shut, setShut] = React.useState<string[]>([])
  const now = areas.find((item) => item.id === area) ?? areas[0]
  const move = (event: React.KeyboardEvent<HTMLElement>) => {
    const list = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")]
    const at = list.indexOf(document.activeElement as HTMLButtonElement)
    const moves: Record<string, number> = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: list.length - 1 }
    if (!(event.key in moves)) return
    event.preventDefault()
    const next = (moves[event.key] + list.length) % list.length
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
        <div role="tablist" aria-label="Areas" aria-orientation="vertical" onKeyDown={move} className="relative flex flex-col gap-1.5">
          <span
            aria-hidden
            className="absolute top-0 left-0 size-11 rounded-2xl bg-foreground bg-linear-to-b from-white/18 to-white/0 shadow-[0_1px_1px_rgb(0_0_0/0.1),0_3px_8px_-2px_rgb(0_0_0/0.3)] transition-transform dark:from-white/70 duration-350 ease-[cubic-bezier(.3,1.25,.5,1)] motion-reduce:transition-none"
            style={{ transform: `translateY(${at * 50}px)` }}
          />
          {areas.map((item) => (
            <Tooltip key={item.id} label={item.label} placement="right-center">
              <button
                type="button"
                role="tab"
                id={`${id}-${item.id}`}
                aria-controls={`${id}-panel`}
                aria-selected={area === item.id}
                aria-label={item.label}
                tabIndex={area === item.id ? 0 : -1}
                onClick={() => {
                  setOpen(area === item.id ? !open : true)
                  setArea(item.id)
                }}
                className="relative flex size-11 cursor-pointer items-center justify-center rounded-2xl text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-selected:text-background [&_svg]:size-5"
              >
                {item.icon}
                {item.dot && (
                  <span className="absolute top-2 right-2 size-2 rounded-full bg-red-500 ring-2 ring-sidebar">
                    <span className="sr-only">New</span>
                  </span>
                )}
              </button>
            </Tooltip>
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
          id={`${id}-panel`}
          aria-labelledby={`${id}-${now.id}`}
          className="flex h-full w-60 max-[360px]:w-full flex-col p-3 transition-[opacity,translate] duration-300 motion-reduce:transition-none starting:-translate-x-2 starting:opacity-0"
        >
          <h2 className="px-2 pt-2 pb-3 text-lg font-semibold tracking-[-0.025em]">{now.label}</h2>
          <div className="-mx-1 min-h-0 flex-1 space-y-3 overflow-y-auto px-1">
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
                      className="relative flex h-7 w-full cursor-pointer items-center gap-1 rounded-md after:absolute after:-inset-y-0.5 after:inset-x-0 pointer-coarse:h-10 px-2 text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {group.label}
                      <ChevronDown aria-hidden className={cn("size-3 transition-transform duration-200 motion-reduce:transition-none", folded && "-rotate-90")} />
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
                            className="flex h-8.5 w-full cursor-pointer items-center gap-2.5 pointer-coarse:h-10 rounded-xl px-2 text-left transition-colors outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-background aria-[current=page]:font-medium aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-border/70"
                          >
                            {item.color && <span aria-hidden className="size-2.5 shrink-0 rounded-[min(4px,var(--radius,4px))]" style={{ background: item.color, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.1)" }} />}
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
