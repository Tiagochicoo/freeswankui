"use client"

import * as React from "react"
import { Check, Plus, X } from "lucide-react"

import { fieldClass, FormField } from "@/components/swank/form-field"
import { floating } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type ComboboxOption = { value: string; label: string; detail?: string; group?: string }

export type ComboboxProps = {
  label: string
  options: ComboboxOption[]
  value: string[]
  onValueChange: (value: string[]) => void
  /** Allow more than one choice, shown as chips. */
  multiple?: boolean
  /** Adds a "Create" row for text that matches nothing. */
  onCreate?: (text: string) => void
  placeholder?: string
  className?: string
}

function Match({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (at < 0) return text
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-sm bg-blue-500/20 text-inherit">{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  )
}

export function Combobox({ label, options, value, onValueChange, multiple, onCreate, placeholder = "Search...", className }: ComboboxProps) {
  const id = React.useId()
  const list = React.useRef<HTMLUListElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [cursor, setCursor] = React.useState(0)
  const picked = value.map((v) => options.find((option) => option.value === v) ?? { value: v, label: v })
  const found = options.filter((option) => `${option.label} ${option.detail ?? ""}`.toLowerCase().includes(query.toLowerCase()))
  const creatable = Boolean(onCreate && query.trim() && !options.some((option) => option.label.toLowerCase() === query.trim().toLowerCase()))
  const count = found.length + Number(creatable)

  React.useEffect(() => {
    if (open) list.current?.showPopover({ source: input.current!.parentElement! })
    else list.current?.hidePopover()
  }, [open])

  const choose = (index: number) => {
    const option = found[index]
    if (!option) {
      if (!creatable) return
      onCreate?.(query.trim())
    } else if (multiple) onValueChange(value.includes(option.value) ? value.filter((v) => v !== option.value) : [...value, option.value])
    else onValueChange([option.value])
    setQuery("")
    if (!multiple) setOpen(false)
  }

  return (
    <FormField label={label} className={className}>
      {(control) => (
        <>
          <div className={cn(fieldClass, "flex-wrap gap-1.5 px-2 py-1")} onClick={() => input.current?.focus()}>
            {multiple &&
              picked.map((option) => (
                <span key={option.value} className="inline-flex h-6 items-center gap-1 rounded-md bg-muted pr-0.5 pl-2 text-xs font-medium">
                  {option.label}
                  <button
                    type="button"
                    aria-label={`Remove ${option.label}`}
                    onClick={() => onValueChange(value.filter((v) => v !== option.value))}
                    className="rounded p-0.5 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X aria-hidden className="size-3" />
                  </button>
                </span>
              ))}
            <input
              {...control}
              ref={input}
              role="combobox"
              aria-expanded={open}
              aria-controls={`${id}-list`}
              aria-activedescendant={open ? `${id}-${cursor}` : undefined}
              autoComplete="off"
              placeholder={multiple && picked.length ? "" : placeholder}
              value={open || multiple ? query : (picked[0]?.label ?? "")}
              onClick={() => setOpen(true)}
              onBlur={() => {
                setOpen(false)
                setQuery("")
              }}
              onChange={(event) => {
                setQuery(event.target.value)
                setCursor(0)
                setOpen(true)
              }}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !query && multiple) onValueChange(value.slice(0, -1))
                else if (event.key === "Escape" || event.key === "Tab") setOpen(false)
                else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                  event.preventDefault()
                  setOpen(true)
                  if (open) setCursor((cursor + (event.key === "ArrowDown" ? 1 : -1) + count) % Math.max(1, count))
                } else if (event.key === "Enter" && open) {
                  event.preventDefault()
                  choose(cursor)
                }
              }}
              className="h-7 min-w-20 flex-1 bg-transparent px-1 outline-none placeholder:text-muted-foreground"
            />
          </div>
          <ul
            ref={list}
            id={`${id}-list`}
            popover="manual"
            role="listbox"
            aria-label={label}
            aria-multiselectable={multiple}
            onPointerDown={(event) => event.preventDefault()}
            className={cn(floating(), "max-h-72 w-72 overflow-auto p-1")}
          >
            {found.map((option, i) => (
              <React.Fragment key={option.value}>
                {option.group && option.group !== found[i - 1]?.group && (
                  <li role="presentation" className="px-2 pt-2 pb-1 text-[11px] text-muted-foreground">
                    {option.group}
                  </li>
                )}
                <li
                  id={`${id}-${i}`}
                  role="option"
                  aria-selected={value.includes(option.value)}
                  onPointerMove={() => setCursor(i)}
                  onClick={() => choose(i)}
                  className={cn("flex h-8 cursor-pointer items-center gap-2 rounded-lg px-2", i === cursor && "bg-accent text-accent-foreground")}
                >
                  <span className="font-medium">
                    <Match text={option.label} query={query} />
                  </span>
                  <span className="min-w-0 truncate text-xs text-muted-foreground">{option.detail}</span>
                  {value.includes(option.value) && <Check aria-hidden className="ml-auto size-3.5" />}
                </li>
              </React.Fragment>
            ))}
            {creatable && (
              <li
                id={`${id}-${found.length}`}
                role="option"
                aria-selected={false}
                onPointerMove={() => setCursor(found.length)}
                onClick={() => choose(found.length)}
                className={cn("flex h-8 cursor-pointer items-center gap-2 rounded-lg px-2", cursor === found.length && "bg-accent")}
              >
                <Plus aria-hidden className="size-3.5" />
                Create "{query.trim()}"
              </li>
            )}
            {count === 0 && (
              <li role="presentation" className="px-2 py-6 text-center text-muted-foreground">
                Nothing matches "{query}".
              </li>
            )}
          </ul>
        </>
      )}
    </FormField>
  )
}
