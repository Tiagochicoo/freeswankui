"use client"

import * as React from "react"
import { ChevronDown, FileText, Forward, Reply, ReplyAll, Star } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type MailFile = { name: string; size: string }
export type MailMessageProps = {
  from: string
  address: string
  cc?: string[]
  at: string
  /** Paragraphs are split by empty lines. Lines that start with "- " become a list. */
  body: string
  files?: MailFile[]
  starred?: boolean
  onStar?: () => void
  onReply?: (kind: "reply" | "all" | "forward") => void
  /** Shows one line until the person opens it. */
  folded?: boolean
  className?: string
}

export function MailMessage({ from, address, cc = [], at, body, files = [], starred, onStar, onReply, folded, className }: MailMessageProps) {
  const [open, setOpen] = React.useState(!folded)
  const [who, setWho] = React.useState(false)
  return (
    <article className={cn("w-full p-4 text-[13px] sm:p-5", className)}>
      <header className="flex items-start gap-3">
        <SwankAvatar name={from} className="size-9 text-xs" />
        <div className="min-w-0 flex-1 leading-[1.125rem]">
          <p className="truncate">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {from}
            </button>
            <span className="ml-1.5 text-muted-foreground">{address}</span>
            {cc.length > 0 && (
              <button
                type="button"
                aria-expanded={who}
                onClick={() => setWho(!who)}
                className="ml-1.5 inline-flex items-center gap-0.5 rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                and {cc.length} {cc.length === 1 ? "other" : "others"}
                <ChevronDown aria-hidden className="size-3" />
              </button>
            )}
          </p>
          {who && <p className="text-xs text-muted-foreground">Copied: {cc.join(", ")}</p>}
          <p className="truncate text-xs text-muted-foreground">{open ? at : body.replace(/\n+/g, " ")}</p>
        </div>
        <div className="flex">
          {onStar && (
            <IconButton small label={starred ? "Remove star" : "Add star"} pressed={starred} onClick={onStar}>
              <Star className={cn(starred && "fill-amber-400 text-amber-400")} />
            </IconButton>
          )}
          {onReply && (
            <>
              <IconButton small label="Reply" onClick={() => onReply("reply")}>
                <Reply />
              </IconButton>
              <IconButton small label="Reply to all" className="max-sm:hidden" onClick={() => onReply("all")}>
                <ReplyAll />
              </IconButton>
              <IconButton small label="Forward" className="max-sm:hidden" onClick={() => onReply("forward")}>
                <Forward />
              </IconButton>
            </>
          )}
        </div>
      </header>
      {open && (
        <div className="mt-4 space-y-3 leading-6 text-foreground/90">
          {body.split(/\n\n+/).map((part, i) =>
            part.startsWith("- ") ? (
              <ul key={i} className="list-disc space-y-1 pl-5 marker:text-muted-foreground">
                {part.split("\n").map((line) => (
                  <li key={line}>{line.slice(2)}</li>
                ))}
              </ul>
            ) : (
              <p key={i} className="whitespace-pre-line">
                {part}
              </p>
            )
          )}
          {files.length > 0 && (
            <ul className="flex flex-wrap gap-2 pt-1">
              {files.map((file) => (
                <li key={file.name} className="flex items-center gap-3 rounded-xl p-2 pr-4 leading-4 ring-1 ring-border">
                  <span aria-hidden className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <FileText className="size-4" />
                  </span>
                  <span>
                    <span className="block font-medium">{file.name}</span>
                    <span className="text-xs text-muted-foreground">{file.size}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  )
}
