"use client"

import * as React from "react"
import { CircleCheck, RotateCw, Upload, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type UploadFile = { id: string; name: string; size: number; /** 0 to 100 */ progress: number; error?: string }

export type DropzoneProps = {
  files: UploadFile[]
  onAdd: (files: File[]) => void
  onRemove: (id: string) => void
  onRetry?: (id: string) => void
  hint?: string
  /** The same list a file input takes, such as ".pdf, image/*". Dropped files are checked too. */
  accept?: string
  multiple?: boolean
  disabled?: boolean
  className?: string
}

const fileTones: Record<string, string> = {
  pdf: "bg-red-600",
  csv: "bg-emerald-600",
  xlsx: "bg-emerald-600",
  doc: "bg-brand-600",
  docx: "bg-brand-600",
  png: "bg-violet-600",
  jpg: "bg-violet-600",
  mp4: "bg-orange-600",
  zip: "bg-amber-700",
}
const readable = (bytes: number) => (bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`)

/** Dropped files skip the file dialog, so the accept list has to be checked by hand. */
function fits(file: File, accept?: string) {
  if (!accept) return true
  return accept.split(",").some((entry) => {
    const rule = entry.trim().toLowerCase()
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule)
    return rule.endsWith("/*") ? file.type.startsWith(rule.slice(0, -1)) : file.type === rule
  })
}

/** A small sheet of paper with a folded corner and its type on a label. */
function Sheet({ kind }: { kind: string }) {
  return (
    <span aria-hidden className="relative block h-9 w-7.5 shrink-0 drop-shadow-[0_1px_1.5px_rgb(0_0_0/0.18)]">
      <svg viewBox="0 0 30 36" className="absolute inset-0 size-full">
        <path d="M4 .5h15.5l10 10V32a3.5 3.5 0 0 1-3.5 3.5H4A3.5 3.5 0 0 1 .5 32V4A3.5 3.5 0 0 1 4 .5Z" className="fill-white stroke-black/12 dark:fill-neutral-200" />
        <path d="M19.5.5v6.8a3.2 3.2 0 0 0 3.2 3.2h6.8Z" className="fill-neutral-200 stroke-black/12 dark:fill-neutral-400" />
        <path d="M5.5 12.5h9M5.5 16h13" strokeLinecap="round" className="stroke-black/15" strokeWidth="1.5" />
      </svg>
      <span
        className={cn(
          "absolute bottom-1.5 -left-0.5 rounded-[3px] px-1 text-[8px] leading-3 font-bold tracking-wide text-white uppercase",
          fileTones[kind] ?? "bg-neutral-600"
        )}
      >
        {kind.slice(0, 4)}
      </span>
    </span>
  )
}

export function Dropzone({ files, onAdd, onRemove, onRetry, hint = "Any file up to 25 MB", accept, multiple = true, disabled, className }: DropzoneProps) {
  const [over, setOver] = React.useState(false)
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <label
        onDragOver={(event) => {
          event.preventDefault()
          if (!disabled) setOver(true)
        }}
        onDragLeave={(event) => !event.currentTarget.contains(event.relatedTarget as Node) && setOver(false)}
        onDrop={(event) => {
          event.preventDefault()
          setOver(false)
          const dropped = [...event.dataTransfer.files].filter((file) => fits(file, accept)).slice(0, multiple ? undefined : 1)
          if (!disabled && dropped.length) onAdd(dropped)
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center rounded-2xl border border-dashed border-foreground/25 bg-muted/30 px-4 py-6 text-center transition-[background-color,border-color,scale] duration-200 hover:border-foreground/40 hover:bg-muted/60 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-disabled:pointer-events-none has-disabled:opacity-50 motion-reduce:transition-none",
          over && "scale-[1.01] border-brand-600 bg-brand-500/8 dark:border-brand-400"
        )}
      >
        <input
          type="file"
          multiple={multiple}
          accept={accept}
          disabled={disabled}
          className="sr-only"
          onChange={(event) => {
            const picked = [...(event.target.files ?? [])]
            event.target.value = ""
            if (picked.length) onAdd(picked)
          }}
        />
        <span
          aria-hidden
          className={cn(
            "mb-3 flex size-10 items-center justify-center rounded-xl bg-background bg-linear-to-b from-foreground/0 to-foreground/4 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_4px_10px_-3px_rgb(0_0_0/0.12)] ring-1 ring-foreground/10 transition-transform duration-300 ease-[cubic-bezier(0.2,1.5,0.4,1)] motion-reduce:transition-none dark:bg-input/40",
            over && "-translate-y-1.5 text-brand-600 dark:text-brand-400"
          )}
        >
          <Upload className="size-4" />
        </span>
        <span className="font-medium">
          {over ? (
            "Let go to add them"
          ) : (
            <>
              Drop files here or <span className="underline decoration-foreground/30 underline-offset-3">browse</span>
            </>
          )}
        </span>
        <span className="mt-0.5 text-xs text-muted-foreground">{hint}</span>
      </label>
      {files.length > 0 && (
        <ul className="mt-3 divide-y divide-border/70 rounded-2xl bg-card shadow-xs ring-1 ring-border/70">
          {files.map((file) => {
            const kind = file.name.includes(".") ? file.name.split(".").pop()!.toLowerCase() : "file"
            const busy = !file.error && file.progress < 100
            return (
              <li key={file.id} className="flex items-center gap-3 py-2 pr-2 pl-3.5 transition-opacity duration-300 starting:opacity-0">
                <Sheet kind={kind} />
                <div className="min-w-0 flex-1 leading-[1.125rem]">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate font-medium" title={file.name}>
                      {file.name}
                    </span>
                    {!busy && !file.error && <CircleCheck aria-label="Uploaded" className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />}
                  </div>
                  {file.error ? (
                    <div role="alert" className="text-xs text-red-700 dark:text-red-400">
                      {file.error}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
                      <span className="shrink-0">{readable(file.size)}</span>
                      {busy && (
                        <>
                          <span
                            role="progressbar"
                            aria-label={`Uploading ${file.name}`}
                            aria-valuenow={Math.round(file.progress)}
                            className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-foreground/10"
                          >
                            <span
                              className="block h-full rounded-full bg-brand-600 transition-[width] duration-300 motion-reduce:transition-none dark:bg-brand-500"
                              style={{ width: `${file.progress}%` }}
                            />
                          </span>
                          <span className="w-7 shrink-0 text-right">{Math.round(file.progress)}%</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
                {file.error && onRetry && (
                  <SwankButton variant="ghost" size="icon" aria-label={`Retry ${file.name}`} className="-mr-2" onClick={() => onRetry(file.id)}>
                    <RotateCw />
                  </SwankButton>
                )}
                <SwankButton variant="ghost" size="icon" aria-label={`Remove ${file.name}`} onClick={() => onRemove(file.id)}>
                  <X />
                </SwankButton>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
