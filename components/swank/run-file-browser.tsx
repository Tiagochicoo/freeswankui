"use client"

import * as React from "react"
import { Wrench } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { cn } from "@/lib/utils"

export type FinderFile = { id: string; name: string; sent: string; got: string; failed?: boolean }

export function RunFileBrowser({ folders, className }: { folders: { agent: string; files: FinderFile[] }[]; className?: string }) {
  const [folder, setFolder] = React.useState(folders[0].agent)
  const [file, setFile] = React.useState<string | undefined>(folders[0].files[0]?.id)
  const files = folders.find((item) => item.agent === folder)!.files
  const open = files.find((item) => item.id === file)
  return (
    <section
      aria-label="Run files"
      className={cn(
        "flex h-80 w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70 max-sm:h-auto max-sm:flex-col",
        className
      )}
    >
      <nav aria-label="Agents" className="w-40 shrink-0 bg-muted/50 p-2 max-sm:flex max-sm:w-full max-sm:overflow-x-auto">
        <span aria-hidden className="mb-3 flex gap-1.5 px-2 pt-1.5 max-sm:hidden">
          {["bg-red-400", "bg-amber-400", "bg-emerald-500"].map((color) => (
            <span key={color} className={cn("size-2.5 rounded-full", color)} />
          ))}
        </span>
        {folders.map((item) => (
          <button
            key={item.agent}
            type="button"
            aria-pressed={folder === item.agent}
            onClick={() => {
              setFolder(item.agent)
              setFile(item.files[0]?.id)
            }}
            className="flex h-8 w-full items-center gap-2 rounded-lg px-2 outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground/8"
          >
            <AgentMark name={item.agent} />
            {item.agent}
            <span className="ml-auto text-xs text-muted-foreground tabular-nums">{item.files.length}</span>
          </button>
        ))}
      </nav>
      <ul aria-label={folder} className="grid flex-1 grid-cols-3 content-start gap-1 overflow-y-auto p-3">
        {files.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={file === item.id}
              onClick={() => setFile(file === item.id ? undefined : item.id)}
              className="flex w-full flex-col items-center gap-1.5 rounded-xl p-2.5 text-center outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-blue-500/12"
            >
              <span className="relative flex h-11 w-9 items-center justify-center rounded-md bg-background shadow-sm ring-1 ring-border">
                <Wrench aria-hidden className="size-3.5 text-muted-foreground" />
                {item.failed && <span role="img" aria-label="Failed" className="absolute -top-1 -right-1 size-2.5 rounded-full bg-red-600" />}
              </span>
              <span className="line-clamp-2 text-xs break-all">{item.name}</span>
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <div
          key={open.id}
          className="w-60 shrink-0 space-y-3 overflow-y-auto border-border/70 p-4 transition-opacity duration-200 max-sm:w-full max-sm:border-t sm:border-l starting:opacity-0"
        >
          <p className="font-semibold break-all">{open.name}</p>
          {[
            ["Sent", open.sent],
            [open.failed ? "Error" : "Came back", open.got],
          ].map(([label, text]) => (
            <div key={label}>
              <p className="mb-1 text-xs text-muted-foreground">{label}</p>
              <pre className="rounded-lg bg-muted/60 p-2.5 font-mono text-xs leading-5 whitespace-pre-wrap">{text}</pre>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
