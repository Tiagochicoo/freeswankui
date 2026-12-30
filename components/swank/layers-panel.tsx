"use client"

import * as React from "react"
import { Eye, EyeOff, LockKeyhole, LockOpen, type LucideIcon, Square } from "lucide-react"

import { cn } from "@/lib/utils"

export type Layer = {
  id: string
  name: string
  /** An icon or a small picture. */ icon?: React.ReactNode
  /** Steps it is set in, for a layer inside a group. */ depth?: number
  hidden?: boolean
  locked?: boolean
}
export type LayersPanelProps = {
  label?: string
  /** The front layer first. */
  layers: Layer[]
  onLayersChange: (layers: Layer[]) => void
  selected?: string[]
  onSelect?: (id: string, add: boolean) => void
  onRemove?: (id: string) => void
  className?: string
}

const rowHeight = 34

export function LayersPanel({ label = "Layers", layers, onLayersChange, selected = [], onSelect, onRemove, className }: LayersPanelProps) {
  const list = React.useRef<HTMLUListElement>(null)
  const [renaming, setRenaming] = React.useState<{ id: string; name: string }>()
  const [drag, setDrag] = React.useState<{ id: string; from: number; y: number; dy: number; moved: boolean } | null>(null)
  const change = (id: string, next: Partial<Layer>) => onLayersChange(layers.map((layer) => (layer.id === id ? { ...layer, ...next } : layer)))
  const reorder = (from: number, to: number) => {
    const next = [...layers]
    next.splice(to, 0, ...next.splice(from, 1))
    onLayersChange(next)
  }
  const target = drag ? Math.max(0, Math.min(layers.length - 1, drag.from + Math.round(drag.dy / rowHeight))) : 0
  const save = () => {
    if (renaming?.name.trim()) change(renaming.id, { name: renaming.name.trim() })
    setRenaming(undefined)
  }
  const focusRow = (at: number) => list.current?.querySelectorAll<HTMLElement>("[data-row]")[at]?.focus()
  const stop = () => {
    if (drag?.moved && target !== drag.from) reorder(drag.from, target)
    setDrag(null)
  }
  return (
    <ul ref={list} aria-label={label} className={cn("w-full text-[13px] select-none", className)}>
      {layers.map((layer, i) => {
        const held = drag?.moved && drag.id === layer.id
        const shift = !drag?.moved || held ? 0 : i > drag.from && i <= target ? -rowHeight : i < drag.from && i >= target ? rowHeight : 0
        const on = selected.includes(layer.id)
        const toggle = (key: "hidden" | "locked", name: string, Icon: LucideIcon) => (
          <button
            type="button"
            aria-label={`${name} ${layer.name}`}
            aria-pressed={Boolean(layer[key])}
            onClick={() => change(layer.id, { [key]: !layer[key] })}
            className={cn(
              "flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-foreground/8 hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:size-8 pointer-coarse:opacity-100 [&_svg]:size-3.5",
              layer[key] && "text-foreground/80",
              !layer[key] && "opacity-0 group-hover:opacity-100"
            )}
          >
            <Icon />
          </button>
        )
        return (
          <li
            key={layer.id}
            className={cn(
              "group relative flex items-center gap-0.5 rounded-lg pr-1",
              !held && (on ? "bg-brand-500/12" : "hover:bg-foreground/5"),
              held && "z-10 scale-[1.02] cursor-grabbing bg-popover shadow-[0_1px_2px_rgb(0_0_0/0.08),0_10px_24px_-8px_rgb(0_0_0/0.3)] ring-1 ring-border",
              drag?.moved && !held && "transition-transform duration-200 ease-[cubic-bezier(0.3,1.3,0.5,1)] motion-reduce:transition-none"
            )}
            style={{ height: rowHeight, transform: held ? `translateY(${drag!.dy}px)` : shift ? `translateY(${shift}px)` : undefined }}
          >
            {renaming?.id === layer.id ? (
              <input
                autoFocus
                aria-label="Layer name"
                value={renaming.name}
                onChange={(event) => setRenaming({ id: layer.id, name: event.target.value })}
                onFocus={(event) => event.target.select()}
                onBlur={save}
                onKeyDown={(event) => {
                  event.stopPropagation()
                  if (event.key === "Enter") save()
                  if (event.key === "Escape") setRenaming(undefined)
                }}
                className="mx-1.5 h-6 min-w-0 flex-1 rounded-md bg-background px-1.5 ring-2 ring-brand-500 outline-none"
              />
            ) : (
              <button
                type="button"
                data-row=""
                aria-pressed={on}
                onDoubleClick={() => setRenaming({ id: layer.id, name: layer.name })}
                onPointerDown={(event) => {
                  if (event.button !== 0) return
                  event.currentTarget.setPointerCapture(event.pointerId)
                  setDrag({ id: layer.id, from: i, y: event.clientY, dy: 0, moved: false })
                }}
                onPointerMove={(event) => {
                  if (!drag) return
                  const dy = event.clientY - drag.y
                  if (drag.moved || Math.abs(dy) > 4) setDrag({ ...drag, dy, moved: true })
                }}
                onPointerUp={stop}
                onPointerCancel={() => setDrag(null)}
                onClick={(event) => onSelect?.(layer.id, event.shiftKey)}
                onKeyDown={(event) => {
                  const way = { ArrowUp: -1, ArrowDown: 1 }[event.key]
                  if (way && event.altKey) {
                    if (layers[i + way]) reorder(i, i + way)
                  } else if (way) focusRow(i + way)
                  else if (event.key === "F2") setRenaming({ id: layer.id, name: layer.name })
                  else if ((event.key === "Delete" || event.key === "Backspace") && onRemove && !layer.locked) onRemove(layer.id)
                  else return
                  event.preventDefault()
                  event.stopPropagation()
                }}
                className={cn(
                  "flex h-full min-w-0 flex-1 touch-none items-center gap-2.5 rounded-lg px-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-500 [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
                  on && "font-medium",
                  layer.hidden && "text-muted-foreground"
                )}
                style={layer.depth ? { paddingLeft: 8 + layer.depth * 16 } : undefined}
              >
                <span className={cn("flex size-4.5 shrink-0 items-center justify-center", layer.hidden && "opacity-50")}>{layer.icon ?? <Square aria-hidden />}</span>
                <span className="truncate">{layer.name}</span>
              </button>
            )}
            {toggle("locked", "Lock", layer.locked ? LockKeyhole : LockOpen)}
            {toggle("hidden", "Hide", layer.hidden ? EyeOff : Eye)}
          </li>
        )
      })}
    </ul>
  )
}
