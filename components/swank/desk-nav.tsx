"use client"

import * as React from "react"
import { PanelLeftClose, PanelLeftOpen, SquarePen } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { IconButton } from "@/components/swank/icon-button"
import { Kbd } from "@/components/swank/kbd"
import { Tooltip } from "@/components/swank/tooltip"
import { cn } from "@/lib/utils"

export type DeskLink = { id: string; label: string; icon: React.ReactNode; /** One key, pressed with G first. */ key?: string; unread?: number }

export function DeskNav({
  title,
  sections,
  active,
  onSelect,
  onCreate,
  createLabel = "New",
  user,
  defaultSlim = false,
  onSlimChange,
  className,
}: {
  title: React.ReactNode
  sections: { label?: string; items: DeskLink[] }[]
  active: string
  onSelect: (id: string) => void
  /** Also runs on C. */ onCreate?: () => void
  createLabel?: string
  user: { name: string; note: string }
  /** Starts with icons only. */ defaultSlim?: boolean
  /** Called with the new state, so you can remember it. */ onSlimChange?: (slim: boolean) => void
  className?: string
}) {
  const [slim, setSlim] = React.useState(defaultSlim)
  const [waiting, setWaiting] = React.useState(false)
  const all = sections.flatMap((section) => section.items)
  const live = React.useRef({ all, onSelect, onCreate, waiting })
  React.useEffect(() => {
    live.current = { all, onSelect, onCreate, waiting }
  })
  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const down = (event: KeyboardEvent) => {
      if (event.defaultPrevented || document.querySelector("dialog:modal")) return
      if (event.metaKey || event.ctrlKey || event.altKey || (event.target as HTMLElement).closest?.("input,textarea,select,[contenteditable]")) return
      const key = event.key.toLowerCase()
      const state = live.current
      if (state.waiting) {
        clearTimeout(timer)
        setWaiting(false)
        const link = state.all.find((item) => item.key?.toLowerCase() === key)
        if (link) {
          event.preventDefault()
          state.onSelect(link.id)
        }
      } else if (key === "g") {
        setWaiting(true)
        timer = setTimeout(() => setWaiting(false), 1800)
      } else if (key === "c" && state.onCreate) {
        event.preventDefault()
        state.onCreate()
      }
    }
    addEventListener("keydown", down)
    return () => {
      removeEventListener("keydown", down)
      clearTimeout(timer)
    }
  }, [])
  // Slim rows show only an icon, so their name goes in a tooltip.
  const tip = (label: string, row: React.ReactElement<{ "aria-describedby"?: string }>) =>
    slim ? (
      <Tooltip label={label} placement="right-center">
        {row}
      </Tooltip>
    ) : (
      row
    )
  return (
    <aside
      aria-label="Sidebar"
      className={cn(
        "flex h-150 flex-col overflow-hidden rounded-3xl bg-sidebar p-2.5 text-[13px] text-sidebar-foreground ring-1 ring-border/70 transition-[width] duration-300 ease-out motion-reduce:transition-none",
        slim ? "w-15" : "w-62",
        className
      )}
    >
      <div className={cn("flex h-9 shrink-0 items-center", slim && "justify-center")}>
        <span className={cn("flex min-w-0 flex-1 items-center gap-2 overflow-hidden px-2 text-sm font-semibold whitespace-nowrap", slim && "hidden")}>
          {title}
        </span>
        <IconButton
          label={slim ? "Widen the sidebar" : "Make the sidebar slim"}
          aria-expanded={!slim}
          onClick={() => {
            setSlim(!slim)
            onSlimChange?.(!slim)
          }}
        >
          {slim ? <PanelLeftOpen /> : <PanelLeftClose />}
        </IconButton>
      </div>
      {onCreate && (
        <button
          type="button"
          onClick={onCreate}
          aria-label={createLabel}
          className="mt-2 flex h-10 cursor-pointer shrink-0 items-center gap-2.5 overflow-hidden rounded-2xl bg-background px-3 font-medium whitespace-nowrap shadow-xs ring-1 ring-border/70 transition-shadow outline-none hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SquarePen aria-hidden className="size-4 shrink-0" />
          {!slim && (
            <>
              <span className="flex-1 text-left">{createLabel}</span>
              <Kbd keys="c" />
            </>
          )}
        </button>
      )}
      <nav aria-label="Main" className="mt-3 min-h-0 flex-1 space-y-4 overflow-x-hidden overflow-y-auto">
        {sections.map((section, i) => (
          <div key={section.label ?? i}>
            {section.label &&
              (slim ? (
                <span aria-hidden className="mx-3 mb-2 block h-px bg-border" />
              ) : (
                <p className="px-2.5 pb-1 text-xs whitespace-nowrap text-muted-foreground">{section.label}</p>
              ))}
            <ul className="space-y-0.5 p-px">
              {section.items.map((item) => (
                <li key={item.id} className="[&>span]:w-full">
                  {tip(
                    item.label,
                    <button
                      type="button"
                      aria-label={item.unread ? `${item.label}, ${item.unread} unread` : item.label}
                      aria-current={active === item.id ? "page" : undefined}
                      onClick={() => onSelect(item.id)}
                      className="group relative flex h-9 w-full cursor-pointer items-center pointer-coarse:h-10 gap-2.5 rounded-xl px-2.5 whitespace-nowrap text-muted-foreground transition-colors outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-foreground/8 aria-[current=page]:font-medium aria-[current=page]:text-foreground [&_svg]:size-4.5 [&_svg]:shrink-0"
                    >
                      {item.icon}
                      {slim ? (
                        !!item.unread && (
                          <span
                            aria-hidden
                            className="absolute top-1.5 right-1.5 size-2 rounded-full bg-brand-600 ring-2 ring-sidebar dark:bg-brand-500"
                          />
                        )
                      ) : (
                        <>
                          <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
                          {item.key && (
                            <span
                              aria-hidden
                              className={cn(
                                "flex gap-1 transition-opacity",
                                waiting ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                                item.unread && !waiting && "group-hover:opacity-0"
                              )}
                            >
                              {!waiting && <Kbd keys="g" />}
                              <Kbd keys={item.key} />
                            </span>
                          )}
                          {!!item.unread && !waiting && (
                            <span
                              aria-hidden
                              className="absolute right-2.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1.5 text-[11px] font-semibold text-white tabular-nums dark:bg-brand-500"
                            >
                              {item.unread}
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="flex shrink-0 items-center gap-2.5 overflow-hidden border-t border-border/70 px-1 pt-2.5 pb-1 whitespace-nowrap">
        <SwankAvatar name={user.name} status="online" className="size-8 shrink-0" />
        {!slim && (
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate font-medium">{user.name}</span>
            <span className="block truncate text-xs text-muted-foreground">{waiting ? "Now press a letter" : user.note}</span>
          </span>
        )}
      </div>
    </aside>
  )
}
