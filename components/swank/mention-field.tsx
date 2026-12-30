"use client"

import * as React from "react"

import { fieldClass, FormField } from "@/components/swank/form-field"
import { lifted } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type MentionOption = { id: string; label: string; detail?: string; icon?: React.ReactNode }
export type MentionSource = {
  /** The character that opens the list, such as "@". */
  trigger: string
  /** What the list holds, such as "People". */
  label: string
  options: MentionOption[]
}

export type MentionFieldProps = {
  label: string
  value: string
  /** Called with the text and the ids of everything mentioned in it. */
  onValueChange: (value: string, mentioned: string[]) => void
  sources: MentionSource[]
  /** Called on Cmd or Ctrl Enter. */
  onSubmit?: () => void
  placeholder?: string
  hint?: string
  error?: string
  disabled?: boolean
  className?: string
}

type Piece = { text: string; id?: string }

/** Cuts a text into plain parts and mentions. Use it to show a saved text with its mentions marked. */
export function readMentions(text: string, sources: MentionSource[]): Piece[] {
  // Longer names first, so "@Ana Beck" wins over "@Ana".
  const names = sources
    .flatMap((source) => source.options.map((option) => ({ id: option.id, text: source.trigger + option.label })))
    .sort((a, b) => b.text.length - a.text.length)
  const pieces: Piece[] = []
  let plain = ""
  for (let at = 0; at < text.length;) {
    const free = at === 0 || !/[\p{L}\p{N}]/u.test(text[at - 1])
    const hit = free ? names.find((name) => text.startsWith(name.text, at) && !/[\p{L}\p{N}]/u.test(text[at + name.text.length] ?? "")) : undefined
    if (!hit) {
      plain += text[at++]
      continue
    }
    if (plain) pieces.push({ text: plain })
    plain = ""
    pieces.push(hit)
    at += hit.text.length
  }
  if (plain) pieces.push({ text: plain })
  return pieces
}

export function MentionField({ label, value, onValueChange, sources, onSubmit, placeholder, hint, error, disabled, className }: MentionFieldProps) {
  const id = React.useId()
  const area = React.useRef<HTMLTextAreaElement>(null)
  const mirror = React.useRef<HTMLDivElement>(null)
  const caret = React.useRef<number | null>(null)
  const [open, setOpen] = React.useState<{ from: number; query: string; source: MentionSource } | null>(null)
  const [spot, setSpot] = React.useState({ x: 0, y: 0 })
  const [cursor, setCursor] = React.useState(0)
  const found = open
    ? open.source.options
        .filter(
          (option) =>
            `${option.label} ${option.detail ?? ""}`
              .toLowerCase()
              .split(/\s+/)
              .some((word) => word.startsWith(open.query.toLowerCase())) || option.label.toLowerCase().startsWith(open.query.toLowerCase())
        )
        .slice(0, 6)
    : []
  const showing = Boolean(open) && found.length > 0

  const send = (text: string) => onValueChange(text, [...new Set(readMentions(text, sources).flatMap((piece) => piece.id ?? []))])
  React.useLayoutEffect(() => {
    if (caret.current === null) return
    area.current?.setSelectionRange(caret.current, caret.current)
    caret.current = null
  })
  // The hidden copy of the text knows where the trigger is drawn.
  React.useLayoutEffect(() => {
    if (!open || !mirror.current || !area.current) return
    const range = document.createRange()
    const walker = document.createTreeWalker(mirror.current, NodeFilter.SHOW_TEXT)
    let left = open.from
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const { length } = node.textContent!
      if (left < length) {
        range.setStart(node, left)
        range.setEnd(node, left + 1)
        break
      }
      left -= length
    }
    const [mark, frame] = [range.getBoundingClientRect(), mirror.current.parentElement!.getBoundingClientRect()]
    setSpot({ x: Math.max(4, Math.min(mark.left - frame.left - 8, frame.width - 244)), y: Math.min(mark.bottom - frame.top, frame.height) + 4 })
  }, [open, value])

  const look = () => {
    const node = area.current
    if (!node || node.selectionStart !== node.selectionEnd) return setOpen(null)
    const before = node.value.slice(0, node.selectionStart)
    const near = sources
      .map((source) => ({ source, from: before.lastIndexOf(source.trigger) }))
      .filter(({ from }) => from >= 0 && (from === 0 || /[\s(]/.test(before[from - 1])))
      .sort((a, b) => b.from - a.from)[0]
    const query = near ? before.slice(near.from + near.source.trigger.length) : ""
    // A finished mention, a new line or a long tail is no longer a search.
    if (!near || /\n|\s{2}|\s$/.test(query) || query.length > 30 || readMentions(before.slice(near.from), sources)[0]?.id) return setOpen(null)
    if (open?.from !== near.from || open.query !== query) setCursor(0)
    setOpen({ from: near.from, query, source: near.source })
  }
  const choose = (option?: MentionOption) => {
    if (!open || !option) return
    const end = open.from + open.source.trigger.length + open.query.length
    const name = open.source.trigger + option.label
    const rest = value.slice(end)
    caret.current = open.from + name.length + 1
    send(value.slice(0, open.from) + name + (/^\s/.test(rest) ? "" : " ") + rest)
    setOpen(null)
    area.current?.focus()
  }
  const shape =
    "field-sizing-content col-start-1 row-start-1 max-h-56 min-h-24 w-full px-3 py-2.5 text-[13px] leading-6 break-words whitespace-pre-wrap pointer-coarse:text-base"

  return (
    <FormField label={label} hint={hint} error={error} className={className}>
      {(control) => (
        <div className="relative">
          <div className={cn(fieldClass, "relative grid gap-0 overflow-hidden p-0")}>
            <div ref={mirror} aria-hidden className={cn(shape, "pointer-events-none overflow-hidden text-transparent")}>
              {readMentions(value, sources).map((piece, i) =>
                piece.id ? (
                  <mark
                    key={i}
                    className="rounded-[min(4px,var(--radius,4px))] bg-brand-500/15 text-transparent shadow-[0_0_0_2px_--alpha(var(--brand-500)/15%)] dark:bg-brand-400/25 dark:shadow-[0_0_0_2px_--alpha(var(--brand-400)/25%)]"
                  >
                    {piece.text}
                  </mark>
                ) : (
                  <span key={i}>{piece.text}</span>
                )
              )}
              {/* A last empty line only counts when something follows it. */}
              {"\u200b"}
            </div>
            <textarea
              {...control}
              ref={area}
              role="combobox"
              aria-expanded={showing}
              aria-autocomplete="list"
              aria-controls={`${id}-list`}
              aria-activedescendant={showing ? `${id}-${cursor}` : undefined}
              value={value}
              placeholder={placeholder}
              disabled={disabled}
              onChange={(event) => {
                send(event.target.value)
                look()
              }}
              onSelect={look}
              onBlur={() => setOpen(null)}
              onScroll={(event) => mirror.current && (mirror.current.scrollTop = event.currentTarget.scrollTop)}
              onKeyDown={(event) => {
                if (event.nativeEvent.isComposing) return
                if (showing && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
                  event.preventDefault()
                  setCursor((cursor + (event.key === "ArrowDown" ? 1 : -1) + found.length) % found.length)
                } else if (showing && (event.key === "Enter" || event.key === "Tab") && !event.metaKey && !event.ctrlKey) {
                  event.preventDefault()
                  choose(found[cursor])
                } else if (showing && event.key === "Escape") {
                  event.preventDefault()
                  event.stopPropagation()
                  setOpen(null)
                } else if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) onSubmit?.()
                else if (event.key === "Backspace" && event.currentTarget.selectionStart === event.currentTarget.selectionEnd) {
                  const at = event.currentTarget.selectionStart
                  let end = 0
                  const gone = readMentions(value, sources).find((piece) => (end += piece.text.length) === at && piece.id)
                  if (!gone) return
                  event.preventDefault()
                  caret.current = at - gone.text.length
                  send(value.slice(0, caret.current) + value.slice(at))
                }
              }}
              className={cn(shape, "relative resize-none overflow-y-auto bg-transparent outline-none placeholder:text-muted-foreground")}
            />
          </div>
          {showing && open && (
            <ul
              id={`${id}-list`}
              role="listbox"
              aria-label={open.source.label}
              onPointerDown={(event) => event.preventDefault()}
              className={cn(
                "absolute z-20 w-60 rounded-xl bg-popover p-1 text-[13px] text-popover-foreground transition-[opacity,scale] duration-150 starting:scale-97 starting:opacity-0 motion-reduce:transition-none",
                lifted
              )}
              style={{ left: spot.x, top: spot.y }}
            >
              <li role="presentation" className="px-2 pt-1.5 pb-1 text-[11px] leading-4 text-muted-foreground">
                {open.source.label}
              </li>
              {found.map((option, i) => (
                <li
                  key={option.id}
                  id={`${id}-${i}`}
                  role="option"
                  aria-selected={i === cursor}
                  onPointerMove={() => setCursor(i)}
                  onClick={() => choose(option)}
                  className={cn(
                    "flex h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2 pointer-coarse:h-11",
                    i === cursor && "bg-accent text-accent-foreground"
                  )}
                >
                  {option.icon}
                  <span className="truncate font-medium">{option.label}</span>
                  <span className="ml-auto truncate text-xs text-muted-foreground">{option.detail}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </FormField>
  )
}
