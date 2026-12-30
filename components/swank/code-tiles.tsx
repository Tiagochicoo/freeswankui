"use client"

import * as React from "react"
import { ChevronLeft } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Treemap } from "@/components/swank/treemap"
import { cn } from "@/lib/utils"

export type RepoFile = { path: string; lines: number; /** Changed lines. */ changed: number; agent?: string }

export function CodeTiles({ files, className }: { files: RepoFile[]; className?: string }) {
  const [folder, setFolder] = React.useState<string>()
  const top = (path: string) => (path.includes("/") ? path.split("/")[0] : "root")
  const inside = files.filter((file) => !folder || top(file.path) === folder)
  const folders = [...new Set(files.map((file) => top(file.path)))]
  const tone = (changed: number, lines: number): Tone => {
    const share = changed / lines
    return share > 0.3 ? "red" : share > 0.12 ? "amber" : share > 0 ? "blue" : "gray"
  }
  const items = folder
    ? inside.map((file) => ({
        id: file.path,
        label: file.path.slice(file.path.indexOf("/") + 1),
        value: file.lines,
        tone: tone(file.changed, file.lines),
      }))
    : folders.map((name) => {
        const own = files.filter((file) => top(file.path) === name)
        const lines = own.reduce((sum, file) => sum + file.lines, 0)
        return {
          id: name,
          label: name,
          value: lines,
          tone: tone(
            own.reduce((sum, file) => sum + file.changed, 0),
            lines
          ),
        }
      })
  const agents = [...new Set(inside.filter((file) => file.agent && file.changed).map((file) => file.agent!))]
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-3 flex h-8 items-center gap-2">
        {folder ? (
          <SwankButton size="sm" variant="ghost" onClick={() => setFolder(undefined)}>
            <ChevronLeft />
            All folders
          </SwankButton>
        ) : (
          <h3 className="font-semibold">Repository</h3>
        )}
        {folder && <span className="font-mono text-xs">{folder}/</span>}
        <span className="ml-auto flex items-center gap-1.5 text-muted-foreground">
          {agents.map((agent) => (
            <AgentMark key={agent} name={agent} />
          ))}
          <span className="tabular-nums">{inside.reduce((sum, file) => sum + file.changed, 0)} lines changed</span>
        </span>
      </div>
      <Treemap
        label={folder ? `Files in ${folder}` : "Folders"}
        items={items}
        format={(value) => `${value.toLocaleString("en-US")} lines`}
        onSelect={folder ? undefined : setFolder}
        className="h-72"
      />
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {(
          [
            ["gray", "Untouched"],
            ["blue", "A little"],
            ["amber", "Over 12%"],
            ["red", "Over 30%"],
          ] as const
        ).map(([name, label]) => (
          <span key={name} className="flex items-center gap-1.5">
            <span className={cn("size-2 rounded-sm", tones[name].solid)} />
            {label}
          </span>
        ))}
      </p>
    </div>
  )
}
