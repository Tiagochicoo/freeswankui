"use client"

import * as React from "react"
import { AtSign } from "lucide-react"

import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { cn } from "@/lib/utils"

export type PromptEditorProps = {
  label: string
  value: string
  onValueChange: (value: string) => void
  /** Names without the @, such as "order.item". */
  variables: string[]
  max?: number
  /** More buttons for the bottom row. */
  tools?: React.ReactNode
  className?: string
}

export function PromptEditor({ label, value, onValueChange, variables, max = 2000, tools, className }: PromptEditorProps) {
  const area = React.useRef<HTMLTextAreaElement>(null)
  const parts = value.split(/(@[\w.]*\w)/g)
  const wrong = [...new Set(parts.filter((part, i) => i % 2 && !variables.includes(part.slice(1))))]
  const insert = (name: string) => {
    const box = area.current!
    const [from, to] = [box.selectionStart, box.selectionEnd]
    const before = value.slice(0, from)
    const text = `${before && !/\s$/.test(before) ? " " : ""}@${name}${/^\s|^$/.test(value.slice(to)) ? "" : " "}`
    onValueChange(before + text + value.slice(to))
    // The menu gives focus back to its button first.
    setTimeout(() => {
      box.focus()
      box.setSelectionRange(from + text.length, from + text.length)
    }, 30)
  }
  const type = "px-3 pt-2.5 pb-2 text-[13px] leading-6 break-words whitespace-pre-wrap"
  return (
    <div className={cn("w-full rounded-xl bg-card text-[13px] shadow-xs ring-1 ring-border focus-within:ring-2 focus-within:ring-ring", className)}>
      <div className="grid">
        <div aria-hidden className={cn(type, "[grid-area:1/1]")}>
          {parts.map((part, i) =>
            i % 2 ? (
              <span
                key={i}
                className={cn(
                  "rounded-md py-0.5 shadow-[0_0_0_2px_transparent]",
                  variables.includes(part.slice(1))
                    ? "bg-brand-500/12 text-brand-700 dark:text-brand-300"
                    : "bg-red-500/12 text-red-700 dark:text-red-300"
                )}
              >
                {part}
              </span>
            ) : (
              part
            )
          )}{" "}
        </div>
        <textarea
          ref={area}
          aria-label={label}
          aria-invalid={wrong.length > 0 || undefined}
          spellCheck={false}
          value={value}
          maxLength={max}
          onChange={(event) => onValueChange(event.target.value)}
          className={cn(
            type,
            "min-h-24 resize-none overflow-hidden bg-transparent text-transparent caret-foreground outline-none [grid-area:1/1] selection:bg-brand-500/25"
          )}
        />
      </div>
      {wrong.length > 0 && (
        <p role="status" className="px-3 pb-1.5 text-xs text-red-700 dark:text-red-400">
          {wrong.join(", ")} {wrong.length > 1 ? "do" : "does"} not exist
        </p>
      )}
      <div className="flex items-center gap-1 p-1.5">
        <DropdownMenu
          label="Add a variable"
          items={variables.map((name) => ({ label: name, onSelect: () => insert(name) }))}
          trigger={
            <>
              <AtSign />
              Variable
            </>
          }
          triggerProps={{ variant: "ghost", size: "sm" }}
        />
        {tools}
        <span className="ml-auto pr-1.5 text-xs text-muted-foreground tabular-nums">
          {value.length}/{max}
        </span>
      </div>
    </div>
  )
}
