"use client"

import * as React from "react"
import { Pencil } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type PromptNode = { id: string; text: string; parent?: string }
export type PromptVersionsProps = {
  nodes: PromptNode[]
  /** The last prompt of the active branch. */ active: string
  onChange: (nodes: PromptNode[], active: string) => void
  className?: string
}

export function PromptVersions({ nodes, active, onChange, className }: PromptVersionsProps) {
  const [editing, setEditing] = React.useState<string>()
  const [draft, setDraft] = React.useState("")
  const path = new Set<string>()
  for (let node = nodes.find((n) => n.id === active); node; node = nodes.find((n) => n.id === node!.parent)) path.add(node.id)
  const children = (id?: string) => nodes.filter((node) => node.parent === id)
  const leaf = (id: string): string => {
    const next = children(id).at(-1)
    return next ? leaf(next.id) : id
  }
  const rows: { node: PromptNode; depth: number; lanes: number[] }[] = []
  const walk = (node: PromptNode, depth: number, lanes: number[]) => {
    rows.push({ node, depth, lanes })
    const next = children(node.id)
    next.slice(1).forEach((child) => walk(child, depth + 1, [...lanes, depth]))
    if (next[0]) walk(next[0], depth, lanes)
  }
  children(undefined).forEach((node) => walk(node, 0, []))
  const save = (node: PromptNode) => {
    if (!draft.trim()) return
    const id = crypto.randomUUID()
    onChange([...nodes, { id, text: draft.trim(), parent: node.parent }], id)
    setEditing(undefined)
  }
  return (
    <ol className={cn("w-full text-[13px]", className)}>
      {rows.map(({ node, depth }, i) => {
        const on = path.has(node.id)
        const up = rows.findLastIndex((row, j) => j < i && row.node.id === node.parent)
        const branch = up >= 0 && rows[up].depth < depth
        return (
          <li key={node.id} className="group relative flex min-h-11 items-center" style={{ paddingLeft: 28 + depth * 20 }}>
            <svg aria-hidden className="pointer-events-none absolute left-0 overflow-visible" style={{ top: 0 }} width={28 + depth * 20} height="44">
              {up >= 0 && (
                <path
                  fill="none"
                  strokeWidth="2"
                  strokeDasharray={on ? undefined : "3 3"}
                  className={on ? tones.blue.stroke : tones.gray.stroke}
                  d={
                    branch
                      ? `M${9 + rows[up].depth * 20} ${22 - (i - up) * 44 + 6} V8 Q${9 + rows[up].depth * 20} 22 ${9 + depth * 20 - 5} 22`
                      : `M${9 + depth * 20} ${22 - (i - up) * 44 + 6} V16`
                  }
                />
              )}
              <circle
                cx={9 + depth * 20}
                cy="22"
                r="4.5"
                strokeWidth="2"
                className={cn("fill-background", on ? tones.blue.stroke : tones.gray.stroke, node.id === active && "fill-brand-500")}
              />
            </svg>
            {editing === node.id ? (
              <input
                autoFocus
                aria-label="Edit prompt"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") save(node)
                  if (event.key === "Escape") setEditing(undefined)
                }}
                onBlur={() => setEditing(undefined)}
                className="h-8 w-full rounded-lg bg-background px-2.5 ring-2 ring-ring outline-none dark:bg-input/30"
              />
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onChange(nodes, leaf(node.id))}
                  className={cn(
                    "min-w-0 flex-1 truncate rounded-lg px-2 py-1.5 text-left outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                    !on && "text-muted-foreground"
                  )}
                >
                  {node.text}
                </button>
                <IconButton
                  small
                  label="Edit in a new branch"
                  className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                  onClick={() => {
                    setDraft(node.text)
                    setEditing(node.id)
                  }}
                >
                  <Pencil />
                </IconButton>
              </>
            )}
          </li>
        )
      })}
    </ol>
  )
}
