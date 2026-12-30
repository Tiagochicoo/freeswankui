"use client"

import * as React from "react"
import { Eye, Mail, Paperclip, Pencil, Plus, Send, Trash2, X } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { useSteps } from "@/components/swank/elapsed-time"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type MailContact = { name: string; detail?: string }
/** Files the person adds arrive with the `file` itself. */
export type MailAttachment = { name: string; file?: File }
export type SelfWritingEmailProps = Omit<React.ComponentProps<"section">, "children" | "onSubmit"> & {
  contacts: MailContact[]
  defaultTo?: string[]
  subject: string
  /** Put fields in braces, such as "Hi {first name}". */ body?: string
  /** One body per tone, instead of `body`. Each keeps its own edits. */ versions?: Record<string, string>
  /** Values for the fields, used by the preview. */ fields?: Record<string, string>
  /** Files already attached. */ attachments?: MailAttachment[]
  /** Writes itself out word by word. Turn it off to show the text at once. */ animate?: boolean
  /** Seconds the person can undo sending. onSend runs after them. */ undoSeconds?: number
  onSend: (mail: { to: string[]; subject: string; body: string; attachments: MailAttachment[]; tone?: string }) => void
  /** Adds a button to discard the draft. */ onDiscard?: () => void
}

const split = (text: string) => text.split(/(\{[^}]+\}|\s+)/).filter(Boolean)
const list = (names: string[]) => (names.length > 2 ? `${names[0]} and ${names.length - 1} others` : names.join(" and "))

export function SelfWritingEmail({
  contacts,
  defaultTo = [],
  subject: first,
  body = "",
  versions,
  fields = {},
  attachments = [],
  animate = true,
  undoSeconds = 0,
  onSend,
  onDiscard,
  className,
  ...props
}: SelfWritingEmailProps) {
  const names = Object.keys(versions ?? {})
  const [to, setTo] = React.useState(defaultTo)
  const [subject, setSubject] = React.useState(first)
  const [preview, setPreview] = React.useState(false)
  const [editing, setEditing] = React.useState(false)
  const [tone, setTone] = React.useState(names[0] ?? "")
  const [edits, setEdits] = React.useState<Record<string, string>>({})
  const [files, setFiles] = React.useState(attachments)
  const [state, setState] = React.useState<"open" | "sending" | "sent" | "discarded">("open")
  const picker = React.useRef<HTMLInputElement>(null)
  // A tone writes itself out the first time it is shown, and is just there after that.
  const [seen, setSeen] = React.useState<string[]>([])
  const text = edits[tone] ?? versions?.[tone] ?? body
  const parts = split(text)
  const fresh = animate && edits[tone] === undefined && !seen.includes(tone)
  const [step, restart] = useSteps(parts.length, 45, fresh && state === "open")
  const writing = fresh && step < parts.length
  const rest = contacts.filter((contact) => !to.includes(contact.name))
  const send = React.useEffectEvent(() => {
    setState("sent")
    onSend({ to, subject, body: text, attachments: files, tone: tone || undefined })
  })
  React.useEffect(() => {
    if (state !== "sending") return
    const timer = setTimeout(send, undoSeconds * 1000)
    return () => clearTimeout(timer)
  }, [state, undoSeconds])

  const word = (part: string, i: number) => {
    const field = part.match(/^\{(.+)\}$/)?.[1]
    return field ? (
      <span key={i} className={cn("rounded-md px-1 py-0.5 font-medium", tones.blue.soft)}>
        {preview ? (fields[field] ?? field) : field}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  }

  if (state !== "open")
    return (
      <section
        aria-label="Email"
        {...props}
        className={cn("relative flex w-full items-center gap-2.5 overflow-hidden rounded-2xl bg-card py-3 pr-3 pl-4 text-[13px] shadow-sm ring-1 ring-border/70", className)}
      >
        <Mail aria-hidden className="size-4 shrink-0 text-muted-foreground" />
        <span role="status" className="min-w-0 flex-1 truncate">
          {state === "sending" ? `Sending to ${list(to)}` : state === "sent" ? `Sent to ${list(to)}` : "Draft discarded"}
        </span>
        {state !== "sent" && (
          <SwankButton size="sm" autoFocus onClick={() => setState("open")}>
            Undo
          </SwankButton>
        )}
        {state === "sending" && (
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand-600 transition-[scale] scale-x-0 ease-linear starting:scale-x-100 motion-reduce:hidden dark:bg-brand-500" style={{ transitionDuration: `${undoSeconds}s` }} />
        )}
      </section>
    )
  return (
    <section aria-label="Email" {...props} className={cn("w-full rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70", className)}>
      <div className="flex min-h-12 flex-wrap items-center gap-1.5 border-b border-border/70 py-2 pr-2.5 pl-4">
        <span className="mr-1 text-muted-foreground">To</span>
        {to.map((name) => (
          <span key={name} className="flex h-7 items-center gap-1.5 rounded-full bg-muted px-1">
            <SwankAvatar name={name} className="size-5 text-[8px]" />
            {name}
            <button
              type="button"
              aria-label={`Remove ${name}`}
              onClick={() => setTo(to.filter((item) => item !== name))}
              className="relative flex size-5 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors outline-none after:absolute after:-inset-1.5 hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-3" />
            </button>
          </span>
        ))}
        {rest.length > 0 && (
          <DropdownMenu
            label="Add a contact"
            trigger={<Plus />}
            triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": "Add a contact" }}
            items={rest.map((contact) => ({
              label: contact.name,
              icon: <SwankAvatar name={contact.name} className="size-4.5 text-[7px]" />,
              onSelect: () => setTo([...to, contact.name]),
            }))}
          />
        )}
        {names.length > 1 && (
          <SegmentedControl
            label="Tone"
            className="ml-auto"
            options={names}
            value={tone}
            onValueChange={(next) => {
              if (!writing) setSeen([...seen, tone])
              setEditing(false)
              setTone(next)
              restart()
            }}
          />
        )}
      </div>
      <input
        aria-label="Subject"
        placeholder="Subject"
        value={subject}
        onChange={(event) => setSubject(event.target.value)}
        className="h-11 w-full border-b border-border/70 bg-transparent px-4 font-medium outline-none focus-visible:bg-muted/40 max-sm:text-base"
      />
      <div className="min-h-44 p-4 leading-6">
        {editing ? (
          <textarea
            autoFocus
            aria-label="Message"
            value={text}
            onChange={(event) => setEdits({ ...edits, [tone]: event.target.value })}
            onBlur={() => setEditing(false)}
            onKeyDown={(event) => event.key === "Escape" && setEditing(false)}
            className="block field-sizing-content min-h-36 w-full resize-none bg-transparent leading-6 outline-none max-sm:text-base"
          />
        ) : (
          <p className="cursor-text whitespace-pre-wrap" aria-busy={writing} onClick={() => !writing && !getSelection()?.toString() && setEditing(true)}>
            {(writing ? parts.slice(0, step) : parts).map(word)}
            {writing && (
              <>
                <span aria-hidden className="relative">
                  <span className="absolute top-0.5 left-0.5 h-4 w-0.5 animate-pulse bg-foreground motion-reduce:animate-none" />
                </span>
                {/* Holds the place of the words to come, so the card doesn't grow while it writes. */}
                <span className="invisible">{parts.slice(step).map(word)}</span>
              </>
            )}
          </p>
        )}
      </div>
      {files.length > 0 && (
        <ul aria-label="Attachments" className="flex flex-wrap gap-1.5 px-4 pb-3.5">
          {files.map((file, i) => (
            <li key={i} className="flex h-8 max-w-full items-center gap-2 rounded-lg bg-muted pr-1 pl-2.5">
              <Paperclip aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
              <span className="min-w-0 truncate">{file.name}</span>
              <SwankButton variant="ghost" size="icon-sm" className="size-6" aria-label={`Remove ${file.name}`} onClick={() => setFiles(files.filter((_, n) => n !== i))}>
                <X />
              </SwankButton>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-center gap-1 border-t border-border/70 p-2.5">
        <SwankButton variant="ghost" disabled={writing} onClick={() => setEditing(true)} className="max-sm:px-2.5">
          <Pencil />
          Edit
        </SwankButton>
        {text.includes("{") && (
          <SwankButton variant="ghost" aria-pressed={preview} onClick={() => setPreview(!preview)} className="max-sm:px-2.5">
            <Eye />
            {preview ? "Show fields" : "Preview"}
          </SwankButton>
        )}
        <SwankButton variant="ghost" size="icon" aria-label="Attach a file" onClick={() => picker.current?.click()}>
          <Paperclip />
        </SwankButton>
        <input
          ref={picker}
          type="file"
          multiple
          hidden
          onChange={(event) => {
            setFiles([...files, ...[...event.target.files!].map((file) => ({ name: file.name, file }))])
            event.target.value = ""
          }}
        />
        {onDiscard && (
          <SwankButton
            variant="ghost"
            size="icon"
            aria-label="Discard draft"
            onClick={() => {
              setState("discarded")
              onDiscard()
            }}
          >
            <Trash2 />
          </SwankButton>
        )}
        <SwankButton
          variant="primary"
          className="ml-auto"
          disabled={writing || to.length === 0}
          onClick={() => {
            if (undoSeconds > 0) return setState("sending")
            setState("sent")
            onSend({ to, subject, body: text, attachments: files, tone: tone || undefined })
          }}
        >
          <Send />
          Send
        </SwankButton>
      </div>
    </section>
  )
}
