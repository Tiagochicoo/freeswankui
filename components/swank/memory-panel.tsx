"use client"

import * as React from "react"
import { Pause, Pencil, Play, Trash2, Undo2 } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { Switch } from "@/components/swank/switch"
import { cn } from "@/lib/utils"

export type MemoryItem = { id: string; text: string; group: string; paused?: boolean; when?: string }
export type MemoryPanelProps = {
  memories: MemoryItem[]
  onChange: (memories: MemoryItem[]) => void
  enabled?: boolean
  onEnabledChange?: (enabled: boolean) => void
  className?: string
}

export function MemoryPanel({ memories, onChange, enabled = true, onEnabledChange, className }: MemoryPanelProps) {
  const [group, setGroup] = React.useState("All")
  const [editing, setEditing] = React.useState<MemoryItem>()
  const [gone, setGone] = React.useState<{ item: MemoryItem; at: number }>()
  const groups = [...new Set(memories.map((memory) => memory.group))]
  const save = () => {
    if (editing?.text.trim()) onChange(memories.map((memory) => (memory.id === editing.id ? editing : memory)))
    setEditing(undefined)
  }
  return (
    <section aria-label="Memory" className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="p-4">
        <Switch
          row
          label="Remember things about me"
          description="Used to make answers fit you better."
          checked={enabled}
          onCheckedChange={(on) => onEnabledChange?.(on)}
        />
      </div>
      <div inert={!enabled} className={cn("border-t border-border/70 transition-opacity", !enabled && "opacity-40")}>
        <div role="group" aria-label="Filter" className="flex gap-1.5 overflow-x-auto px-4 pt-3">
          {["All", ...groups].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={group === name}
              onClick={() => setGroup(name)}
              className="h-7 shrink-0 rounded-full px-3 text-xs font-medium transition-colors hover:not-aria-pressed:bg-muted ring-1 ring-border outline-none ring-inset focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background"
            >
              {name}
            </button>
          ))}
        </div>
        <ul className="p-2">
          {memories
            .filter((memory) => group === "All" || memory.group === group)
            .map((memory) => (
              <li key={memory.id} className="group flex min-h-10 items-center gap-2 rounded-lg px-2 hover:bg-muted/60">
                {editing?.id === memory.id ? (
                  <input
                    autoFocus
                    aria-label="Edit memory"
                    value={editing.text}
                    onChange={(event) => setEditing({ ...editing, text: event.target.value })}
                    onBlur={save}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") save()
                      if (event.key === "Escape") setEditing(undefined)
                    }}
                    className="h-8 min-w-0 flex-1 rounded-md bg-background px-2 ring-2 ring-ring outline-none dark:bg-input/30"
                  />
                ) : (
                  <span className={cn("min-w-0 flex-1 py-1.5 leading-5", memory.paused && "text-muted-foreground")}>
                    {memory.text}
                    {memory.paused && <Badge className="ml-2">Paused</Badge>}
                  </span>
                )}
                <span className="flex opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100">
                  <IconButton small label="Edit" onClick={() => setEditing(memory)}>
                    <Pencil />
                  </IconButton>
                  <IconButton
                    small
                    label={memory.paused ? "Use again" : "Pause"}
                    onClick={() => onChange(memories.map((item) => (item.id === memory.id ? { ...item, paused: !item.paused } : item)))}
                  >
                    {memory.paused ? <Play /> : <Pause />}
                  </IconButton>
                  <IconButton
                    small
                    label="Forget"
                    onClick={() => {
                      setGone({ item: memory, at: memories.indexOf(memory) })
                      onChange(memories.filter((item) => item.id !== memory.id))
                    }}
                  >
                    <Trash2 />
                  </IconButton>
                </span>
              </li>
            ))}
        </ul>
        {gone && (
          <div role="status" className="mx-3 mb-3 flex h-10 items-center justify-between rounded-xl bg-muted pr-1.5 pl-3">
            Forgotten
            <SwankButton
              size="sm"
              variant="ghost"
              onClick={() => {
                const next = [...memories]
                next.splice(gone.at, 0, gone.item)
                onChange(next)
                setGone(undefined)
              }}
            >
              <Undo2 />
              Undo
            </SwankButton>
          </div>
        )}
      </div>
    </section>
  )
}
