"use client"

import * as React from "react"
import { X } from "lucide-react"

import { fieldClass, FormField } from "@/components/swank/form-field"
import { cn } from "@/lib/utils"

export type TagInputProps = {
  label: string
  value: string[]
  onValueChange: (value: string[]) => void
  /** Return a message to mark a value as wrong. */
  validate?: (tag: string) => string | undefined
  hint?: string
  disabled?: boolean
  placeholder?: string
  className?: string
}

/** Enter, comma or paste adds. Backspace removes the last one. */
export function TagInput({ label, value, onValueChange, validate, hint, disabled, placeholder, className }: TagInputProps) {
  const [text, setText] = React.useState("")
  const [repeat, setRepeat] = React.useState<string>()
  const error = value.map((tag) => validate?.(tag)).find(Boolean)
  const add = (raw: string) => {
    const parts = raw
      .split(/[,;\n\t]+/)
      .map((part) => part.trim())
      .filter(Boolean)
    const fresh = [...new Set(parts)].filter((part) => !value.includes(part))
    const duplicate = parts.find((part) => value.includes(part))
    if (duplicate) {
      setRepeat(duplicate)
      setTimeout(() => setRepeat(undefined), 700)
    }
    if (fresh.length) onValueChange([...value, ...fresh])
    setText("")
  }
  return (
    <FormField label={label} hint={hint} error={error} className={className}>
      {(control) => (
        <div
          className={cn(fieldClass, "cursor-text flex-wrap gap-1.5 px-1.5 py-1.5")}
          onClick={(event) => event.target === event.currentTarget && event.currentTarget.querySelector("input")?.focus()}
        >
          {value.map((tag) => (
            <span
              key={tag}
              className={cn(
                "inline-flex h-6 max-w-full items-center gap-0.5 rounded-[min(5px,var(--radius,5px))] bg-foreground/7 pr-0.5 pl-2 text-xs font-medium transition-[background-color,scale,opacity] duration-200 dark:bg-white/12 starting:scale-90 starting:opacity-0 motion-reduce:transition-none",
                validate?.(tag) && "bg-red-500/10 text-red-700 dark:text-red-400",
                repeat === tag && "scale-105 bg-brand-500/25 dark:bg-brand-500/35"
              )}
            >
              <span className="truncate">{tag}</span>
              <button
                type="button"
                disabled={disabled}
                aria-label={`Remove ${tag}`}
                onClick={() => onValueChange(value.filter((item) => item !== tag))}
                className="relative rounded-sm p-0.5 opacity-60 outline-none after:absolute after:-inset-x-1.5 after:-inset-y-2 pointer-coarse:after:-inset-x-2 pointer-coarse:after:-inset-y-3 hover:bg-foreground/10 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X aria-hidden className="size-3" />
              </button>
            </span>
          ))}
          <input
            {...control}
            disabled={disabled}
            value={text}
            placeholder={value.length ? undefined : placeholder}
            onChange={(event) => setText(event.target.value)}
            onBlur={() => text.trim() && add(text)}
            onPaste={(event) => {
              event.preventDefault()
              add(event.clipboardData.getData("text"))
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === ",") {
                event.preventDefault()
                add(text)
              } else if (event.key === "Backspace" && !text) onValueChange(value.slice(0, -1))
            }}
            className="h-6 min-w-24 flex-1 bg-transparent px-1.5 outline-none placeholder:text-muted-foreground"
          />
        </div>
      )}
    </FormField>
  )
}
