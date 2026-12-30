"use client"

import * as React from "react"
import { Check, Clock } from "lucide-react"

import { fieldClass, FormField } from "@/components/swank/form-field"
import { floating } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

/** Reads loose text such as "930", "9:30 pm" or "21.30" as minutes from midnight. */
export function parseTime(text: string) {
  const match = text
    .trim()
    .toLowerCase()
    .match(/^(\d{1,2})[:.h ]?(\d{2})?\s*(am|pm|a|p)?$/)
  if (!match) return undefined
  let hours = Number(match[1])
  const minutes = Number(match[2] ?? 0)
  if (match[3]?.startsWith("p") && hours < 12) hours += 12
  if (match[3]?.startsWith("a") && hours === 12) hours = 0
  return hours < 24 && minutes < 60 ? hours * 60 + minutes : undefined
}

export function formatTime(minutes: number, clock: 12 | 24 = 12) {
  const hours = Math.floor(minutes / 60)
  const rest = String(minutes % 60).padStart(2, "0")
  return clock === 24 ? `${String(hours).padStart(2, "0")}:${rest}` : `${hours % 12 || 12}:${rest} ${hours < 12 ? "AM" : "PM"}`
}

export type TimePickerProps = {
  label: string
  /** Minutes from midnight. */
  value: number
  onValueChange: (value: number) => void
  step?: number
  min?: number
  max?: number
  clock?: 12 | 24
  hint?: string
  error?: string
  disabled?: boolean
  className?: string
}

export function TimePicker({ label, value, onValueChange, step = 30, min = 0, max = 1439, clock = 12, hint, error, disabled, className }: TimePickerProps) {
  const id = React.useId()
  const input = React.useRef<HTMLInputElement>(null)
  const list = React.useRef<HTMLUListElement>(null)
  const [draft, setDraft] = React.useState<string>()
  const [open, setOpen] = React.useState(false)
  const times = Array.from({ length: Math.floor((max - min) / step) + 1 }, (_, i) => min + i * step)
  // Follows what is being typed, so the list shows what Enter would pick.
  const aimed = (draft === undefined ? undefined : parseTime(draft)) ?? value
  const near = times.reduce((best, time, i) => (Math.abs(time - aimed) < Math.abs(times[best] - aimed) ? i : best), 0)

  React.useEffect(() => {
    if (!open) return list.current?.hidePopover()
    list.current?.showPopover({ source: input.current!.parentElement! })
    const row = list.current?.children[near] as HTMLElement | undefined
    if (row && list.current) list.current.scrollTop = row.offsetTop - 96
  }, [open, near])

  const commit = () => {
    const parsed = draft === undefined ? undefined : parseTime(draft)
    if (parsed !== undefined) onValueChange(Math.min(max, Math.max(min, parsed)))
    setDraft(undefined)
    setOpen(false)
  }
  return (
    <FormField label={label} hint={hint} error={error} className={className}>
      {(control) => (
        <>
          <div className={fieldClass}>
            <Clock aria-hidden className="size-3.5 text-muted-foreground" />
            <input
              {...control}
              ref={input}
              role="combobox"
              aria-expanded={open}
              aria-controls={`${id}-list`}
              aria-activedescendant={open ? `${id}-${near}` : undefined}
              autoComplete="off"
              value={draft ?? formatTime(value, clock)}
              disabled={disabled}
              onClick={() => setOpen(true)}
              onFocus={(event) => event.target.select()}
              onChange={(event) => setDraft(event.target.value)}
              onBlur={commit}
              onKeyDown={(event) => {
                if (event.key === "Enter") commit()
                else if (event.key === "Escape") setOpen(false)
                else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                  event.preventDefault()
                  setOpen(true)
                  setDraft(undefined)
                  // Keeps the text selected, so typing starts a new time.
                  requestAnimationFrame(() => input.current?.select())
                  onValueChange(times[Math.min(times.length - 1, Math.max(0, near + (event.key === "ArrowDown" ? 1 : -1)))])
                }
              }}
              className="h-9 min-w-0 flex-1 bg-transparent tabular-nums outline-none"
            />
          </div>
          <ul
            ref={list}
            id={`${id}-list`}
            popover="manual"
            role="listbox"
            aria-label={label}
            onPointerDown={(event) => event.preventDefault()}
            className={cn(floating(), "max-h-57 w-[anchor-size(width)] min-w-32 overflow-y-auto overscroll-contain p-1")}
          >
            {times.map((time, i) => (
              <li
                key={time}
                id={`${id}-${i}`}
                role="option"
                aria-selected={time === value}
                onClick={() => {
                  onValueChange(time)
                  setDraft(undefined)
                  setOpen(false)
                }}
                className={cn(
                  "flex h-8 cursor-pointer items-center justify-between rounded-lg px-2 tabular-nums hover:bg-foreground/4 pointer-coarse:h-10",
                  i === near && "bg-accent font-medium"
                )}
              >
                {formatTime(time, clock)}
                {time === value && <Check aria-hidden strokeWidth={2.5} className="size-3.5" />}
              </li>
            ))}
          </ul>
        </>
      )}
    </FormField>
  )
}
