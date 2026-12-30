"use client"

import * as React from "react"
import { Check, RotateCw, Upload, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type UploadFile = { id: string; name: string; size: number; /** 0 to 100 */ progress: number; error?: string }

export type DropzoneProps = {
  files: UploadFile[]
  onAdd: (files: File[]) => void
  onRemove: (id: string) => void
  onRetry?: (id: string) => void
  hint?: string
  accept?: string
  className?: string
}

const fileTones: Record<string, string> = {
  pdf: "text-red-600 dark:text-red-400",
  csv: "text-emerald-600 dark:text-emerald-400",
  xlsx: "text-emerald-600 dark:text-emerald-400",
  png: "text-violet-600 dark:text-violet-400",
  jpg: "text-violet-600 dark:text-violet-400",
}
const readable = (bytes: number) => (bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`)

export function Dropzone({ files, onAdd, onRemove, onRetry, hint = "Any file up to 25 MB", accept, className }: DropzoneProps) {
  const [over, setOver] = React.useState(false)
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <label
        onDragOver={(event) => {
          event.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault()
          setOver(false)
          onAdd([...event.dataTransfer.files])
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center rounded-xl border border-dashed border-foreground/20 px-4 py-7 text-center transition-colors hover:bg-muted/40 has-focus-visible:ring-2 has-focus-visible:ring-ring",
          over && "border-blue-600 bg-blue-500/5 dark:border-blue-400"
        )}
      >
        <input
          type="file"
          multiple
          accept={accept}
          className="sr-only"
          onChange={(event) => {
            onAdd([...(event.target.files ?? [])])
            event.target.value = ""
          }}
        />
        <span
          aria-hidden
          className={cn(
            "mb-3 flex size-9 items-center justify-center rounded-lg bg-background shadow-xs ring-1 ring-border transition-transform dark:bg-input/30",
            over && "-translate-y-1"
          )}
        >
          <Upload className="size-4" />
        </span>
        <span className="font-medium">{over ? "Release to upload" : "Drop files here or browse"}</span>
        <span className="text-muted-foreground">{hint}</span>
      </label>
      <ul className="mt-2 space-y-2">
        {files.map((file) => {
          const kind = file.name.split(".").pop()?.toLowerCase() ?? ""
          return (
            <li key={file.id} className="flex items-center gap-3 rounded-2xl bg-card px-3 py-2.5 shadow-xs ring-1 ring-border/70">
              <span
                aria-hidden
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-[9px] font-bold uppercase",
                  fileTones[kind] ?? "text-muted-foreground"
                )}
              >
                {kind.slice(0, 4)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate font-medium">{file.name}</div>
                {file.error ? (
                  <div role="alert" className="text-xs text-red-700 dark:text-red-400">
                    {file.error}
                  </div>
                ) : (
                  <div className="text-xs text-muted-foreground tabular-nums">
                    {readable(file.size)}
                    {file.progress < 100 && `, ${Math.round(file.progress)}%`}
                  </div>
                )}
                {!file.error && file.progress < 100 && (
                  <div
                    role="progressbar"
                    aria-label={`Uploading ${file.name}`}
                    aria-valuenow={Math.round(file.progress)}
                    className="mt-1.5 h-1 overflow-hidden rounded-full bg-foreground/10"
                  >
                    <div className="h-full rounded-full bg-blue-600 transition-[width] dark:bg-blue-500" style={{ width: `${file.progress}%` }} />
                  </div>
                )}
              </div>
              {file.error && onRetry && (
                <SwankButton variant="ghost" size="icon-sm" aria-label={`Retry ${file.name}`} onClick={() => onRetry(file.id)}>
                  <RotateCw />
                </SwankButton>
              )}
              {!file.error && file.progress >= 100 && <Check aria-label="Uploaded" className="size-3.5 text-emerald-600 dark:text-emerald-400" />}
              <SwankButton variant="ghost" size="icon-sm" aria-label={`Remove ${file.name}`} onClick={() => onRemove(file.id)}>
                <X />
              </SwankButton>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
