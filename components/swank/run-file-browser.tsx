"use client"

import * as React from "react"
import { FileText } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { cn } from "@/lib/utils"

export type FinderFile = { id: string; name: string; sent: string; got: string; failed?: boolean; /** Drawn on the file, a page by default. */ icon?: React.ReactNode }

export function RunFileBrowser({ folders, className }: { folders: { agent: string; files: FinderFile[] }[]; className?: string }) {
  const [folder, setFolder] = React.useState(folders[0].agent)
  const [file, setFile] = React.useState<string | undefined>(folders[0].files[0]?.id)
  const files = folders.find((item) => item.agent === folder)!.files
  const open = files.find((item) => item.id === file)
  return (
    <section
      aria-label="Run files"
      className={cn(
        "flex min-h-64 w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70 max-sm:h-auto max-sm:flex-col",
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
            className="flex h-8 w-full items-center gap-2 transition-colors hover:bg-foreground/5 max-sm:h-10 max-sm:w-auto max-sm:shrink-0 rounded-lg px-2 outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground/8"
          >
            <AgentMark name={item.agent} />
            {item.agent}
            <span className="ml-auto text-xs text-muted-foreground tabular-nums">{item.files.length}</span>
          </button>
        ))}
      </nav>
      <ul aria-label={folder} className="grid flex-1 grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] content-start gap-1 overflow-y-auto p-3">
        {files.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={file === item.id}
              onClick={() => setFile(file === item.id ? undefined : item.id)}
              className="flex w-full flex-col items-center gap-1.5 rounded-xl p-2.5 text-center outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-blue-500/12"
            >
              <span className="relative flex h-14 w-11 items-center justify-center pt-1.5">
                {/* A sheet with a folded corner. */}
                <svg aria-hidden viewBox="0 0 44 56" className="absolute inset-0 size-full overflow-visible drop-shadow-[0_2px_3px_rgb(0_0_0/0.10)]">
                  <path d="M6 .5H29L43.500 15V50a5.500 5.500 0 0 1-5.500 5.500H6A5.500 5.500 0 0 1 .5 50V6A5.500 5.500 0 0 1 6 .5Z" className="fill-white stroke-black/12 dark:fill-neutral-700 dark:stroke-white/15" />
                  <path d="M29 .5V11a4 4 0 0 0 4 4H43.500Z" className="fill-neutral-100 stroke-black/12 dark:fill-neutral-600 dark:stroke-white/15" />
                </svg>
                <span aria-hidden className="relative text-blue-600 dark:text-blue-400 [&_svg]:size-4.5">{item.icon ?? <FileText />}</span>
                {item.failed && <span role="img" aria-label="Failed" className="absolute -right-1 -bottom-1 size-3 rounded-full bg-red-600 ring-2 ring-card" />}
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
