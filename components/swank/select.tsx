"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"

import { fieldClass, FormField } from "@/components/swank/form-field"
import { floating } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type SelectOption = { value: string; label: string; description?: string; icon?: React.ReactNode }

export type SelectProps = {
  label: string
  options: SelectOption[]
  value?: string
  onValueChange: (value: string) => void
  placeholder?: string
  hint?: string
  error?: string
  className?: string
}

export function Select({ label, options, value, onValueChange, placeholder = "Choose one", hint, error, className }: SelectProps) {
  const id = React.useId()
  const list = React.useRef<HTMLUListElement>(null)
  const typed = React.useRef({ text: "", at: 0 })
  const [cursor, setCursor] = React.useState(0)
  const current = options.find((option) => option.value === value)
  const choose = (option: SelectOption) => {
    onValueChange(option.value)
    list.current?.hidePopover()
  }
  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = options.length - 1
    const moves: Record<string, number> = { ArrowDown: Math.min(last, cursor + 1), ArrowUp: Math.max(0, cursor - 1), Home: 0, End: last }
    if (event.key in moves) setCursor(moves[event.key])
    else if (event.key === "Enter" || event.key === " ") choose(options[cursor])
    else if (event.key.length === 1) {
      const text = (event.timeStamp - typed.current.at > 700 ? "" : typed.current.text) + event.key.toLowerCase()
      typed.current = { text, at: event.timeStamp }
      const match = options.findIndex((option) => option.label.toLowerCase().startsWith(text))
      if (match >= 0) setCursor(match)
    } else return
    event.preventDefault()
  }
  return (
    <FormField label={label} hint={hint} error={error} className={className}>
      {(control) => (
        <>
          <button
            type="button"
            id={control.id}
            aria-describedby={control["aria-describedby"]}
            aria-invalid={control["aria-invalid"]}
            aria-haspopup="listbox"
            popoverTarget={`${id}-list`}
            className={cn(
              fieldClass,
              "cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-ring aria-invalid:ring-red-500 [&_svg]:size-3.5"
            )}
          >
            {current?.icon}
            <span className={cn("min-w-0 flex-1 truncate", !current && "text-muted-foreground")}>{current?.label ?? placeholder}</span>
            <ChevronDown aria-hidden className="shrink-0 text-muted-foreground" />
          </button>
          <ul
            ref={list}
            id={`${id}-list`}
            popover="auto"
            role="listbox"
            aria-label={label}
            tabIndex={-1}
            aria-activedescendant={`${id}-${cursor}`}
            onKeyDown={onKeyDown}
            onToggle={(event) => {
              if (event.newState !== "open") return
              setCursor(
                Math.max(
                  0,
                  options.findIndex((option) => option.value === value)
                )
              )
              event.currentTarget.focus()
            }}
            className={cn(floating(), "max-h-72 w-[anchor-size(width)] min-w-44 overflow-auto p-1")}
          >
            {options.map((option, i) => (
              <li
                key={option.value}
                id={`${id}-${i}`}
                role="option"
                aria-selected={option.value === value}
                onPointerMove={() => setCursor(i)}
                onClick={() => choose(option)}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 [&_svg]:size-3.5 [&_svg]:shrink-0",
                  i === cursor && "bg-accent text-accent-foreground"
                )}
              >
                {option.icon}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{option.label}</span>
                  {option.description && <span className="block truncate text-xs text-muted-foreground">{option.description}</span>}
                </span>
                {option.value === value && <Check aria-hidden />}
              </li>
            ))}
          </ul>
        </>
      )}
    </FormField>
  )
}
