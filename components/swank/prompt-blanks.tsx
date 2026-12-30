"use client"

import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type PromptTemplate = {
  id: string
  title: string
  group: string
  /** Put blanks in double braces, such as "Write to {{name}}". */ text: string
}

export function PromptBlanks({ templates, onUse, className }: { templates: PromptTemplate[]; onUse: (prompt: string) => void; className?: string }) {
  const [picked, setPicked] = React.useState(templates[0].id)
  const [values, setValues] = React.useState<Record<string, string>>({})
  const template = templates.find((item) => item.id === picked)!
  const parts = template.text.split(/(\{\{[^}]+\}\})/)
  const blanks = [...new Set(parts.filter((part) => part.startsWith("{{")).map((part) => part.slice(2, -2)))]
  const key = (name: string) => `${picked}:${name}`
  const left = blanks.filter((name) => !values[key(name)]?.trim())
  return (
    <section
      className={cn(
        "grid w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70 sm:grid-cols-[13rem_1fr]",
        className
      )}
    >
      <ul aria-label="Prompts" className="border-border/70 p-1.5 max-sm:border-b sm:border-r">
        {templates.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={item.id === picked}
              onClick={() => setPicked(item.id)}
              className="w-full rounded-lg px-2.5 py-2 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted"
            >
              <span className="block font-medium">{item.title}</span>
              <span className="block text-xs text-muted-foreground">{item.group}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="flex min-w-0 flex-col p-5">
        <p className="flex-1 text-[15px] leading-8">
          {parts.map((part, i) => {
            if (!part.startsWith("{{")) return part
            const name = part.slice(2, -2)
            return (
              <input
                key={picked + i}
                aria-label={name}
                placeholder={name}
                value={values[key(name)] ?? ""}
                onChange={(event) => setValues({ ...values, [key(name)]: event.target.value })}
                className="mx-0.5 field-sizing-content h-6.5 max-w-full min-w-12 rounded-md bg-brand-500/10 px-1.5 text-brand-700 outline-none placeholder:text-brand-700/90 focus:ring-2 focus:ring-brand-500 dark:text-brand-300 dark:placeholder:text-brand-300/80"
              />
            )
          })}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3">
          <span role="status" className="text-muted-foreground">
            {left.length ? `${left.length} left to fill` : "Ready to use"}
          </span>
          <SwankButton
            variant="primary"
            disabled={left.length > 0}
            onClick={() => onUse(parts.map((part) => (part.startsWith("{{") ? values[key(part.slice(2, -2))] : part)).join(""))}
          >
            Use prompt
          </SwankButton>
        </div>
      </div>
    </section>
  )
}
