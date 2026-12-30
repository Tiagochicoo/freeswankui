"use client"

import * as React from "react"
import { CircleCheck, FileText } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type ExtractedField = { id: string; label: string; value: string; quote: string; page: number; /** 0 to 1 */ sure: number }

export function ExtractionReview({
  file,
  fields,
  onDone,
  className,
}: {
  file: string
  fields: ExtractedField[]
  onDone?: (fields: ExtractedField[]) => void
  className?: string
}) {
  const [picked, setPicked] = React.useState(fields.toSorted((a, b) => a.sure - b.sure)[0].id)
  const [values, setValues] = React.useState<Record<string, string>>({})
  const [checked, setChecked] = React.useState<string[]>([])
  const field = fields.find((item) => item.id === picked)!
  const value = values[picked] ?? field.value
  const next = () => {
    const done = [...checked, picked]
    setChecked(done)
    const rest = fields.find((item) => !done.includes(item.id))
    if (rest) setPicked(rest.id)
    else onDone?.(fields.map((item) => ({ ...item, value: values[item.id] ?? item.value })))
  }
  const lessons = Object.entries(values).filter(([id, text]) => checked.includes(id) && text !== fields.find((item) => item.id === id)!.value).length
  return (
    <div className={cn("grid w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70 sm:grid-cols-2", className)}>
      <div className="border-border/70 max-sm:border-b sm:border-r">
        <p className="flex items-center gap-2 border-b border-border/70 px-4 py-3 font-medium">
          <FileText aria-hidden className="size-4 text-muted-foreground" />
          {file}
          <span className="ml-auto text-xs font-normal text-muted-foreground tabular-nums">
            {checked.length} / {fields.length}
          </span>
        </p>
        <ul className="p-2">
          {fields.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={picked === item.id}
                onClick={() => setPicked(item.id)}
                className="flex h-10 w-full items-center gap-2.5 rounded-lg px-2 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted"
              >
                {checked.includes(item.id) ? (
                  <CircleCheck aria-label="Checked" className="size-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <span
                    role="img"
                    aria-label={`${Math.round(item.sure * 100)}% sure`}
                    className={cn("mx-1 size-2 rounded-full", tones[item.sure > 0.9 ? "green" : item.sure > 0.7 ? "amber" : "red"].solid)}
                  />
                )}
                <span className="w-24 text-muted-foreground">{item.label}</span>
                <span className="min-w-0 flex-1 truncate font-medium">{values[item.id] ?? item.value}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col p-4">
        <p className="text-xs text-muted-foreground">
          Page {field.page}, {Math.round(field.sure * 100)}% sure
        </p>
        <blockquote className="mt-2 flex-1 rounded-xl bg-muted/60 p-4 leading-6">
          {field.quote.split("**").map((part, i) =>
            i % 2 ? (
              <mark key={i} className="rounded-sm bg-amber-400/35 text-foreground">
                {part}
              </mark>
            ) : (
              part
            )
          )}
        </blockquote>
        <label className="mt-4 block">
          <span className="mb-1.5 block font-medium">{field.label}</span>
          <input
            value={value}
            onChange={(event) => setValues({ ...values, [picked]: event.target.value })}
            onKeyDown={(event) => event.key === "Enter" && next()}
            className="h-9 w-full rounded-lg bg-background px-3 ring-1 ring-border outline-none focus:ring-2 focus:ring-ring dark:bg-input/30"
          />
        </label>
        <div className="mt-3 flex items-center gap-2">
          <span role="status" className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
            {value !== field.value ? "Saved as a lesson for next time" : lessons ? `${lessons} lessons saved` : ""}
          </span>
          <SwankButton variant="primary" onClick={next}>
            {value !== field.value ? "Save fix" : "Looks right"}
          </SwankButton>
        </div>
      </div>
    </div>
  )
}
