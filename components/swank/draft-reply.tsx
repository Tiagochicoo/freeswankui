"use client"

import * as React from "react"
import { Mail, Paperclip, Send, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type DraftReplyProps = {
  to: string
  /** People the draft can go to. */
  recipients: string[]
  subject: string
  /** One body per tone. */
  versions: Record<string, string>
  attachment?: string
  onSend: (email: { to: string; subject: string; body: string; attachment?: string }) => void
  onDiscard?: () => void
  className?: string
}

export function DraftReply({ to, recipients, subject: first, versions, attachment, onSend, onDiscard, className }: DraftReplyProps) {
  const names = Object.keys(versions)
  const [who, setWho] = React.useState(to)
  const [tone, setTone] = React.useState(names[0])
  const [subject, setSubject] = React.useState(first)
  const [bodies, setBodies] = React.useState(versions)
  const [file, setFile] = React.useState(attachment)
  const [state, setState] = React.useState<"open" | "sending" | "sent" | "discarded">("open")
  React.useEffect(() => {
    if (state !== "sending") return
    const timer = setTimeout(() => {
      setState("sent")
      onSend({ to: who, subject, body: bodies[tone], attachment: file })
    }, 4000)
    return () => clearTimeout(timer)
  }, [state]) // eslint-disable-line react-hooks/exhaustive-deps
  if (state !== "open")
    return (
      <div
        role="status"
        className={cn("flex w-full items-center gap-2 rounded-2xl bg-card px-4 py-3 text-[13px] shadow-xs ring-1 ring-border/70", className)}
      >
        <Mail aria-hidden className="size-4 text-muted-foreground" />
        {state === "sending" ? `Sending to ${who}` : state === "sent" ? `Sent to ${who}` : "Draft discarded"}
        {state !== "sent" && (
          <SwankButton size="sm" className="ml-auto" onClick={() => setState("open")}>
            Undo
          </SwankButton>
        )}
      </div>
    )
  return (
    <section aria-label="Email draft" className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-border/70 px-4 py-2">
        <span className="flex items-center gap-1 text-muted-foreground">
          To <MenuSelect variant="ghost" label="Recipient" options={recipients} value={who} onValueChange={setWho} />
        </span>
        <SegmentedControl label="Tone" options={names} value={tone} onValueChange={setTone} />
      </div>
      <input
        aria-label="Subject"
        value={subject}
        onChange={(event) => setSubject(event.target.value)}
        className="h-10 w-full border-b border-border/70 bg-transparent px-4 font-medium outline-none focus-visible:bg-muted/40"
      />
      <textarea
        aria-label="Message"
        value={bodies[tone]}
        onChange={(event) => setBodies({ ...bodies, [tone]: event.target.value })}
        className="block field-sizing-content min-h-32 w-full resize-none bg-transparent p-4 leading-5.5 outline-none"
      />
      {file && (
        <p className="mx-4 mb-3 flex w-fit items-center gap-2 rounded-lg bg-muted py-1 pr-1 pl-2.5">
          <Paperclip aria-hidden className="size-3.5 text-muted-foreground" />
          {file}
          <SwankButton variant="ghost" size="icon-sm" className="size-6" aria-label={`Remove ${file}`} onClick={() => setFile(undefined)}>
            <X />
          </SwankButton>
        </p>
      )}
      <footer className="flex justify-between border-t border-border/70 p-3">
        <SwankButton
          variant="ghost"
          onClick={() => {
            setState("discarded")
            onDiscard?.()
          }}
        >
          Discard
        </SwankButton>
        <SwankButton variant="primary" onClick={() => setState("sending")}>
          <Send />
          Send
        </SwankButton>
      </footer>
    </section>
  )
}
