"use client"

import * as React from "react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, tones } from "@/components/swank/badge"
import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type TrailCommit = {
  id: string
  message: string
  kind: "Feature" | "Fix" | "Docs" | "Cleanup" | "Merge"
  author: string
  when: string
  added: number
  removed: number
  files: string[]
}
const kindTone = { Feature: "blue", Fix: "red", Docs: "amber", Cleanup: "gray", Merge: "violet" } as const

export function CommitList({ commits, className }: { commits: TrailCommit[]; className?: string }) {
  const [open, setOpen] = React.useState<string | undefined>(commits[1]?.id)
  return (
    <ol className={cn("w-full text-[13px]", className)}>
      {commits.map((commit, i) => (
        <li key={commit.id} className="relative pl-7">
          {i < commits.length - 1 && <span aria-hidden className="absolute top-5 -bottom-2.5 left-[7px] w-0.5 bg-brand-500/50" />}
          <span
            aria-hidden
            className={cn(
              "absolute top-3 left-0.5 size-3 rounded-full border-2 border-brand-500 bg-background transition-colors",
              open === commit.id && "bg-brand-500"
            )}
          />
          <button
            type="button"
            aria-expanded={open === commit.id}
            onClick={() => setOpen(open === commit.id ? undefined : commit.id)}
            className="flex h-9 w-full items-center gap-2 rounded-lg px-1.5 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="min-w-0 flex-1 truncate font-medium">{commit.message}</span>
            <Badge tone={kindTone[commit.kind]}>{commit.kind}</Badge>
            <span className="w-9 text-right text-xs text-muted-foreground">{commit.when}</span>
          </button>
          <Collapse open={open === commit.id}>
            <div className="mx-1.5 mb-2 rounded-xl bg-muted/50 p-3">
              <p className="flex items-center gap-2">
                <SwankAvatar name={commit.author} className="size-5 text-[8px]" />
                {commit.author}
                <code className="text-xs text-muted-foreground">{commit.id}</code>
                <span className="ml-auto text-xs font-medium tabular-nums">
                  <span className={tones.green.text}>+{commit.added}</span> <span className={tones.red.text}>-{commit.removed}</span>
                </span>
              </p>
              <ul className="mt-2 space-y-0.5 font-mono text-xs text-muted-foreground">
                {commit.files.map((file) => (
                  <li key={file} className="truncate">
                    {file}
                  </li>
                ))}
              </ul>
            </div>
          </Collapse>
        </li>
      ))}
    </ol>
  )
}
