"use client"

import * as React from "react"
import { FileCode } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { cn } from "@/lib/utils"

export type FileVersion = { id: string; agent: string; time: string; summary: string; /** The whole file. */ lines: string[] }

export function VersionScrubber({ file, versions, className }: { file: string; versions: FileVersion[]; className?: string }) {
  const [at, setAt] = React.useState(versions.length - 1)
  const version = versions[at]
  const rows = compareLines(versions[at - 1]?.lines ?? version.lines, version.lines)
  const count = (i: number, kind: "add" | "cut") =>
    i ? compareLines(versions[i - 1].lines, versions[i].lines).filter((row) => row.kind === kind).length : 0
  const most = Math.max(1, ...versions.map((_, i) => Math.max(count(i, "add"), count(i, "cut"))))
  return (
    <div className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-center gap-2.5 border-b border-border/70 px-4 py-3">
        <FileCode aria-hidden className="size-4 text-muted-foreground" />
        <span className="font-mono text-xs font-medium">{file}</span>
        <span className="ml-auto flex min-w-0 items-center gap-2">
          <AgentMark name={version.agent} />
          <span className="truncate">{version.summary}</span>
          <time className="shrink-0 text-muted-foreground tabular-nums">{version.time}</time>
        </span>
      </div>
      <pre className="h-56 overflow-auto py-2 font-mono text-xs leading-6">
        {rows.map((row, i) => (
          <div
            key={`${at}-${i}`}
            className={cn(
              "flex px-4 transition-colors duration-300",
              row.kind === "add" && "bg-emerald-500/12 starting:bg-emerald-500/30",
              row.kind === "cut" && "bg-red-500/10 text-muted-foreground line-through decoration-foreground/30"
            )}
          >
            <span
              aria-hidden
              className={cn(
                "w-5 shrink-0 select-none",
                row.kind === "add" ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"
              )}
            >
              {{ add: "+", cut: "-", same: "" }[row.kind]}
            </span>
            {row.text || "\u00a0"}
          </div>
        ))}
      </pre>
      <div className="relative border-t border-border/70 px-4 pt-3 pb-3">
        <div aria-hidden className="flex h-10 items-center">
          {versions.map((item, i) => (
            <span key={item.id} className="flex h-full flex-1 flex-col items-center justify-center gap-px">
              <span className="flex h-1/2 items-end">
                <span
                  className={cn("w-2 rounded-t-sm bg-emerald-600 transition-opacity dark:bg-emerald-500", i !== at && "opacity-40")}
                  style={{ height: `${(count(i, "add") / most) * 18}px` }}
                />
              </span>
              <span className="flex h-1/2 items-start">
                <span
                  className={cn("w-2 rounded-b-sm bg-red-500 transition-opacity", i !== at && "opacity-40")}
                  style={{ height: `${(count(i, "cut") / most) * 18}px` }}
                />
              </span>
            </span>
          ))}
        </div>
        <span
          aria-hidden
          className="absolute top-2 bottom-2 rounded-lg bg-foreground/6 ring-1 ring-foreground/20 transition-[left] duration-200 ring-inset"
          style={{ left: `calc(16px + ${at} * (100% - 32px) / ${versions.length})`, width: `calc((100% - 32px) / ${versions.length})` }}
        />
        <input
          type="range"
          aria-label="Version"
          aria-valuetext={`${version.time}, ${version.summary}`}
          min={0}
          max={versions.length - 1}
          value={at}
          onChange={(event) => setAt(Number(event.target.value))}
          className="peer absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
        <span aria-hidden className="pointer-events-none absolute inset-1 rounded-xl peer-focus-visible:ring-2 peer-focus-visible:ring-ring" />
      </div>
    </div>
  )
}

/** Longest common lines, so moved text stays readable. */
function compareLines(a: string[], b: string[]) {
  const table = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
  const rows: { kind: "same" | "add" | "cut"; text: string }[] = []
  let [i, j] = [0, 0]
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      rows.push({ kind: "same", text: a[i] })
      i++
      j++
    } else if (i < a.length && (j >= b.length || table[i + 1][j] >= table[i][j + 1])) rows.push({ kind: "cut", text: a[i++] })
    else rows.push({ kind: "add", text: b[j++] })
  }
  return rows
}
