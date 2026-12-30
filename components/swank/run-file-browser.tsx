"use client"

import * as React from "react"
import { FileText, LayoutGrid, List } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type FinderFile = { id: string; name: string; sent: string; got: string; failed?: boolean; /** Drawn on the file, a page by default. */ icon?: React.ReactNode }
export type RunFileBrowserProps = {
  folders: { agent: string; files: FinderFile[] }[]
  /** How the files show at first. A button switches between both. */ defaultView?: "list" | "icons"
  className?: string
}

/** A sheet with a folded corner. */
function Sheet({ file, small }: { file: FinderFile; small?: boolean }) {
  return (
    <span className={cn("relative flex shrink-0 items-center justify-center", small ? "h-8 w-6.5 pt-1 [&_svg]:size-3" : "h-14 w-11 pt-1.5 [&_svg]:size-4.5")}>
      <svg aria-hidden viewBox="0 0 44 56" className="absolute inset-0 size-full! overflow-visible drop-shadow-[0_2px_3px_rgb(0_0_0/0.10)]">
        <path d="M6 .5H29L43.500 15V50a5.500 5.500 0 0 1-5.500 5.500H6A5.500 5.500 0 0 1 .5 50V6A5.500 5.500 0 0 1 6 .5Z" className="fill-white stroke-black/12 dark:fill-neutral-700 dark:stroke-white/15" />
        <path d="M29 .5V11a4 4 0 0 0 4 4H43.500Z" className="fill-neutral-100 stroke-black/12 dark:fill-neutral-600 dark:stroke-white/15" />
      </svg>
      <span aria-hidden className="relative text-blue-600 dark:text-blue-400">{file.icon ?? <FileText />}</span>
      {file.failed && !small && <span role="img" aria-label="Failed" className="absolute -right-1 -bottom-1 size-3 rounded-full bg-red-600 ring-2 ring-card" />}
    </span>
  )
}

export function RunFileBrowser({ folders, defaultView = "list", className }: RunFileBrowserProps) {
  const [folder, setFolder] = React.useState(folders[0]?.agent)
  const [file, setFile] = React.useState<string | undefined>(folders[0]?.files[0]?.id)
  const [view, setView] = React.useState(defaultView)
  const files = folders.find((item) => item.agent === folder)?.files ?? []
  const open = files.find((item) => item.id === file)
  const failed = files.filter((item) => item.failed).length
  const press = (id: string) => setFile(file === id ? undefined : id)
  return (
    <section aria-label="Run files" className={cn("@container w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70", className)}>
      <div className="flex flex-col @2xl:min-h-76 @2xl:flex-row">
        <nav aria-label="Agents" className="flex shrink-0 gap-0.5 overflow-x-auto border-b border-border/70 bg-muted/50 p-2 @2xl:block @2xl:w-38 @2xl:border-r @2xl:border-b-0">
          <span aria-hidden className="mb-4 hidden gap-1.5 px-2 pt-1.5 @2xl:flex">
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
              className="flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-2.5 transition-colors outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground/8 aria-pressed:font-medium @2xl:h-8 @2xl:w-full @2xl:px-2"
            >
              <AgentMark name={item.agent} />
              {item.agent}
              <span className="ml-auto text-xs font-normal text-muted-foreground tabular-nums">{item.files.length}</span>
            </button>
          ))}
        </nav>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border/70 pr-2 pl-4">
            <span className="font-semibold">{folder}</span>
            <span className="mr-auto text-xs text-muted-foreground tabular-nums">
              {files.length} {files.length === 1 ? "file" : "files"}
              {failed > 0 && `, ${failed} failed`}
            </span>
            <SegmentedControl
              label="View"
              value={view}
              onValueChange={setView}
              options={[
                { value: "list", label: <><List aria-hidden /><span className="sr-only">List</span></> },
                { value: "icons", label: <><LayoutGrid aria-hidden /><span className="sr-only">Icons</span></> },
              ]}
            />
          </div>
          {files.length === 0 ? (
            <p className="flex flex-1 items-center justify-center p-8 text-muted-foreground">No files yet</p>
          ) : view === "list" ? (
            <ul aria-label={`Files of ${folder}`} className="flex-1 space-y-0.5 overflow-y-auto p-2">
              {files.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={file === item.id}
                    onClick={() => press(item.id)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-[10px] py-2 pr-2.5 pl-2.5 text-left transition-colors outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-blue-500/12"
                  >
                    <Sheet file={item} small />
                    <span className="min-w-0 flex-1 leading-4.5">
                      <span className="block truncate font-medium">{item.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{item.got.split("\n")[0]}</span>
                    </span>
                    {item.failed && <Badge tone="red">Failed</Badge>}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul aria-label={`Files of ${folder}`} className="grid flex-1 grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] content-start gap-1 overflow-y-auto p-3">
              {files.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={file === item.id}
                    onClick={() => press(item.id)}
                    className="flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-xl p-2.5 text-center transition-colors outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-blue-500/12"
                  >
                    <Sheet file={item} />
                    <span className="line-clamp-2 text-xs break-all">{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {open && (
          <div
            key={open.id}
            className="w-full shrink-0 space-y-3.5 overflow-y-auto border-t border-border/70 p-4 transition-opacity duration-200 @2xl:w-62 @2xl:border-t-0 @2xl:border-l starting:opacity-0"
          >
            <p className="flex items-center gap-2 font-semibold">
              <span className="min-w-0 break-all">{open.name}</span>
              <Badge tone={open.failed ? "red" : "green"} className="ml-auto">
                {open.failed ? "Failed" : "Done"}
              </Badge>
            </p>
            {[
              ["Sent", open.sent],
              [open.failed ? "Error" : "Came back", open.got],
            ].map(([label, text]) => (
              <div key={label}>
                <p className="mb-1.5 text-xs text-muted-foreground">{label}</p>
                <pre className="rounded-lg bg-muted/60 p-2.5 font-mono text-xs leading-5 wrap-anywhere whitespace-pre-wrap">{text}</pre>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
