"use client"

import * as React from "react"
import { Search } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type PickerNode = {
  id: string
  title: string
  detail?: string
  icon?: React.ReactNode
  tone?: Tone
  /** Other words that find it. */ also?: string
}
export type NodePickerProps = {
  label?: string
  groups: { label: string; items: PickerNode[] }[]
  onPick: (node: PickerNode) => void
  /** Called for Escape. */
  onClose?: () => void
  autoFocus?: boolean
  className?: string
}

export function NodePicker({ label = "Add a step", groups, onPick, onClose, autoFocus, className }: NodePickerProps) {
  const id = React.useId()
  const list = React.useRef<HTMLDivElement>(null)
  const [query, setQuery] = React.useState("")
  const [at, setAt] = React.useState(0)
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        words.every((word) => `${item.title} ${item.detail} ${item.also} ${group.label}`.toLowerCase().includes(word))
      ),
    }))
    .filter((group) => group.items.length)
  const flat = shown.flatMap((group) => group.items)
  const go = (next: number) => {
    const index = (next + flat.length) % flat.length
    setAt(index)
    list.current?.querySelectorAll("[role=option]")[index]?.scrollIntoView({ block: "nearest" })
  }
  return (
    <div
      onPointerDown={(event) => event.stopPropagation()}
      className={cn(
        "flex max-h-80 w-72 flex-col overflow-hidden rounded-2xl bg-popover text-[13px] text-popover-foreground shadow-lg ring-1 ring-border",
        className
      )}
    >
      <label className="flex h-11 shrink-0 items-center gap-2 border-b border-border/70 px-3.5">
        <Search aria-hidden className="size-4 text-muted-foreground" />
        <input
          autoFocus={autoFocus}
          role="combobox"
          aria-label={label}
          aria-expanded
          aria-controls={id}
          aria-activedescendant={flat[at] && `${id}-${flat[at].id}`}
          placeholder={label}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setAt(0)
          }}
          onKeyDown={(event) => {
            event.stopPropagation()
            if (event.key === "ArrowDown" && flat.length) go(at + 1)
            else if (event.key === "ArrowUp" && flat.length) go(at - 1)
            else if (event.key === "Enter" && flat[at]) onPick(flat[at])
            else if (event.key === "Escape" && onClose) onClose()
            else return
            event.preventDefault()
          }}
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
        />
      </label>
      <div ref={list} id={id} role="listbox" aria-label={label} className="min-h-0 overflow-y-auto overscroll-contain p-1.5">
        {shown.map((group) => (
          <div key={group.label} role="group" aria-label={group.label}>
            <p aria-hidden className="px-2 pt-2 pb-1 text-xs text-muted-foreground">
              {group.label}
            </p>
            {group.items.map((item) => (
              <div
                key={item.id}
                id={`${id}-${item.id}`}
                role="option"
                aria-selected={item === flat[at]}
                onPointerMove={() => setAt(flat.indexOf(item))}
                onClick={() => onPick(item)}
                className={cn("flex cursor-pointer items-center gap-2.5 rounded-xl p-1.5", item === flat[at] && "bg-muted")}
              >
                <span
                  className={cn("flex size-8 shrink-0 items-center justify-center rounded-[10px] [&_svg]:size-4", tones[item.tone ?? "gray"].soft)}
                >
                  {item.icon}
                </span>
                <span className="min-w-0">
                  <span className="block truncate leading-4.5 font-medium">{item.title}</span>
                  {item.detail && <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>}
                </span>
              </div>
            ))}
          </div>
        ))}
        {!flat.length && <p className="px-2 py-6 text-center text-muted-foreground">Nothing matches "{query}"</p>}
      </div>
    </div>
  )
}
