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
  placeholder?: string
  className?: string
}

/** Enter, comma or paste adds. Backspace removes the last one. */
export function TagInput({ label, value, onValueChange, validate, hint, placeholder, className }: TagInputProps) {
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
        <div className={cn(fieldClass, "flex-wrap gap-1.5 px-2 py-1.5")}>
          {value.map((tag) => (
            <span
              key={tag}
              className={cn(
                "inline-flex h-6 items-center gap-1 rounded-md bg-muted pr-0.5 pl-2 text-xs font-medium transition-colors",
                validate?.(tag) && "bg-red-500/10 text-red-700 dark:text-red-400",
                repeat === tag && "bg-blue-500/25"
              )}
            >
              {tag}
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                onClick={() => onValueChange(value.filter((item) => item !== tag))}
                className="rounded p-0.5 opacity-60 outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X aria-hidden className="size-3" />
              </button>
            </span>
          ))}
          <input
            {...control}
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
            className="h-6 min-w-24 flex-1 bg-transparent px-1 outline-none placeholder:text-muted-foreground"
          />
        </div>
      )}
    </FormField>
  )
}
