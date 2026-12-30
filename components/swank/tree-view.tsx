"use client"

import * as React from "react"
import { ChevronRight, FileText, Folder, FolderOpen } from "lucide-react"

import { cn } from "@/lib/utils"

export type TreeItem = { id: string; label: string; icon?: React.ReactNode; detail?: React.ReactNode; items?: TreeItem[] }

export type TreeViewProps = {
  label: string
  items: TreeItem[]
  selected?: string
  onSelect?: (item: TreeItem) => void
  /** Ids of the branches that start open. */ defaultOpen?: string[]
  className?: string
}

export function TreeView({ label, items, selected, onSelect, defaultOpen = [], className }: TreeViewProps) {
  const root = React.useRef<HTMLUListElement>(null)
  const [open, setOpen] = React.useState(() => new Set(defaultOpen))
  const [stop, setStop] = React.useState(selected ?? items[0]?.id)
  const set = (id: string, value: boolean) =>
    setOpen((old) => {
      const copy = new Set(old)
      if (value) copy.add(id)
      else copy.delete(id)
      return copy
    })
  const focus = (node?: Element | null) => (node as HTMLElement | null)?.focus()
  const onKeyDown = (event: React.KeyboardEvent, item: TreeItem) => {
    event.stopPropagation()
    const all = [...(root.current?.querySelectorAll("[role=treeitem]") ?? [])]
    const at = all.indexOf(event.currentTarget)
    const branch = Boolean(item.items)
    if (event.key === "ArrowDown") focus(all[at + 1])
    else if (event.key === "ArrowUp") focus(all[at - 1])
    else if (event.key === "Home") focus(all[0])
    else if (event.key === "End") focus(all.at(-1))
    else if (event.key === "ArrowRight" && branch) open.has(item.id) ? focus(all[at + 1]) : set(item.id, true)
    else if (event.key === "ArrowLeft")
      branch && open.has(item.id) ? set(item.id, false) : focus(event.currentTarget.parentElement?.closest("[role=treeitem]"))
    else if (event.key === "Enter" || event.key === " ") press(item)
    else if (event.key.length === 1)
      focus([...all.slice(at + 1), ...all].find((node) => node.getAttribute("aria-label")?.toLowerCase().startsWith(event.key.toLowerCase())))
    else return
    event.preventDefault()
  }
  const press = (item: TreeItem) => {
    if (item.items) set(item.id, !open.has(item.id))
    onSelect?.(item)
  }
  const draw = (list: TreeItem[], depth: number): React.ReactNode =>
    list.map((item) => {
      const isOpen = open.has(item.id)
      return (
        <li
          key={item.id}
          role="treeitem"
          aria-label={item.label}
          aria-expanded={item.items ? isOpen : undefined}
          aria-selected={item.id === selected}
          tabIndex={item.id === stop ? 0 : -1}
          onFocus={(event) => {
            event.stopPropagation()
            setStop(item.id)
          }}
          onKeyDown={(event) => onKeyDown(event, item)}
          className="outline-none focus-visible:[&>div]:outline-2 focus-visible:[&>div]:-outline-offset-1 focus-visible:[&>div]:outline-ring"
        >
          <div
            onClick={() => press(item)}
            className={cn(
              "flex h-7.5 cursor-pointer items-center gap-1.5 rounded-lg pr-2 transition-colors duration-100 hover:bg-foreground/4 pointer-coarse:h-10 [&_svg]:size-3.5 [&_svg]:shrink-0",
              item.id === selected && "bg-foreground/7 font-medium"
            )}
            style={{ paddingLeft: 6 + depth * 14 }}
          >
            <ChevronRight
              aria-hidden
              className={cn("text-muted-foreground transition-[rotate] duration-200 motion-reduce:transition-none", isOpen && "rotate-90", !item.items && "invisible")}
            />
            <span className="text-muted-foreground">{item.icon ?? (item.items ? isOpen ? <FolderOpen /> : <Folder /> : <FileText />)}</span>
            <span className="truncate">{item.label}</span>
            {item.detail && <span className="ml-auto shrink-0 text-xs font-normal text-muted-foreground">{item.detail}</span>}
          </div>
          {item.items && isOpen && (
            <ul role="group" className="relative transition-[opacity,translate] duration-200 starting:-translate-y-1 starting:opacity-0 motion-reduce:transition-none">
              <span aria-hidden className="absolute inset-y-0.5 w-px bg-foreground/10" style={{ left: 12 + depth * 14 }} />
              {draw(item.items, depth + 1)}
            </ul>
          )}
        </li>
      )
    })
  return (
    <ul ref={root} role="tree" aria-label={label} className={cn("w-full text-[13px]", className)}>
      {draw(items, 0)}
    </ul>
  )
}
