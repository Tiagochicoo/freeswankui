"use client"

import * as React from "react"
import { Check, Eye, Pencil, Plus, Send, X } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { useSteps } from "@/components/swank/elapsed-time"
import { cn } from "@/lib/utils"

export type MailContact = { name: string; detail?: string }
export type SelfWritingEmailProps = {
  contacts: MailContact[]
  defaultTo?: string[]
  subject: string
  /** Put fields in braces, such as "Hi {first name}". */ body: string
  /** Sample values for the preview. */ fields?: Record<string, string>
  onSend: (mail: { to: string[]; subject: string; body: string }) => void
  className?: string
}

export function SelfWritingEmail({ contacts, defaultTo = [], subject: first, body, fields = {}, onSend, className }: SelfWritingEmailProps) {
  const [to, setTo] = React.useState(defaultTo)
  const [subject, setSubject] = React.useState(first)
  const [preview, setPreview] = React.useState(false)
  const [editing, setEditing] = React.useState<string>()
  const [text, setText] = React.useState(body)
  const [sent, setSent] = React.useState(false)
  const parts = text.split(/(\{[^}]+\}|\s+)/).filter(Boolean)
  const [step] = useSteps(parts.length, 45)
  const writing = step < parts.length && text === body
  const rest = contacts.filter((contact) => !to.includes(contact.name))
  return (
    <section aria-label="Email" className={cn("w-full rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70", className)}>
      <div className="flex min-h-11 flex-wrap items-center gap-1.5 border-b border-border/70 px-4 py-2">
        <span className="mr-1 text-muted-foreground">To</span>
        {to.map((name) => (
          <span key={name} className="flex h-6 items-center gap-1.5 rounded-full bg-muted pr-1 pl-1">
            <SwankAvatar name={name} className="size-4.5 text-[7px]" />
            {name}
            <button
              type="button"
              aria-label={`Remove ${name}`}
              onClick={() => setTo(to.filter((item) => item !== name))}
              className="rounded-full p-0.5 outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring"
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
      </div>
      <input
        aria-label="Subject"
        value={subject}
        onChange={(event) => setSubject(event.target.value)}
        className="h-11 w-full border-b border-border/70 bg-transparent px-4 font-medium outline-none focus-visible:bg-muted/40"
      />
      <div className="min-h-44 p-4 leading-6">
        {editing !== undefined ? (
          <textarea
            autoFocus
            aria-label="Message"
            value={editing}
            onChange={(event) => setEditing(event.target.value)}
            onBlur={() => {
              setText(editing)
              setEditing(undefined)
            }}
            className="field-sizing-content min-h-36 w-full resize-none bg-transparent leading-6 outline-none"
          />
        ) : (
          <p className="whitespace-pre-wrap" aria-busy={writing}>
            {(writing ? parts.slice(0, step) : parts).map((part, i) => {
              const field = part.match(/^\{(.+)\}$/)?.[1]
              return field ? (
                <span key={i} className={cn("rounded-md px-1 py-0.5 font-medium", tones.blue.soft)}>
                  {preview ? (fields[field] ?? field) : field}
                </span>
              ) : (
                <React.Fragment key={i}>{part}</React.Fragment>
              )
            })}
            {writing && <span aria-hidden className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-foreground" />}
          </p>
        )}
      </div>
      <div className="flex items-center gap-2 border-t border-border/70 p-3">
        <SwankButton size="sm" variant="ghost" disabled={writing} onClick={() => setEditing(text)}>
          <Pencil />
          Edit
        </SwankButton>
        <SwankButton size="sm" variant="ghost" aria-pressed={preview} onClick={() => setPreview(!preview)}>
          <Eye />
          {preview ? "Show fields" : "Preview"}
        </SwankButton>
        <SwankButton
          variant="primary"
          className="ml-auto"
          disabled={writing || sent || to.length === 0}
          onClick={() => {
            setSent(true)
            onSend({ to, subject, body: text })
          }}
        >
          {sent ? (
            <>
              <Check />
              Sent
            </>
          ) : (
            <>
              <Send />
              Send
            </>
          )}
        </SwankButton>
      </div>
    </section>
  )
}
