"use client"

import * as React from "react"
import { Plus, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { cn } from "@/lib/utils"

export type FieldKind = "text" | "number" | "yes or no" | "date" | "list"
export type OutputField = { id: string; name: string; kind: FieldKind; required: boolean }
const fieldKinds: FieldKind[] = ["text", "number", "yes or no", "date", "list"]

export function OutputFields({
  title = "Returns",
  fields,
  onFieldsChange,
  className,
}: {
  title?: string
  fields: OutputField[]
  onFieldsChange: (fields: OutputField[]) => void
  className?: string
}) {
  const list = React.useRef<HTMLUListElement>(null)
  const patch = (id: string, change: Partial<OutputField>) =>
    onFieldsChange(fields.map((field) => (field.id === id ? { ...field, ...change } : field)))
  const add = () => {
    onFieldsChange([...fields, { id: crypto.randomUUID(), name: "", kind: "text", required: false }])
    requestAnimationFrame(() => list.current?.querySelector<HTMLInputElement>("li:last-child input")?.focus())
  }
  return (
    <section aria-label={title} className={cn("w-full text-[13px]", className)}>
      <div className="mb-1.5 flex h-7 items-center justify-between">
        <h3 className="font-medium">{title}</h3>
        <SwankButton variant="ghost" size="icon-sm" aria-label="Add a field" onClick={add}>
          <Plus />
        </SwankButton>
      </div>
      <ul ref={list} className="space-y-1.5">
        {fields.map((field) => (
          <li
            key={field.id}
            className="flex h-9 items-center gap-1 rounded-xl bg-card pr-1 pl-3 shadow-xs ring-1 ring-border/80 focus-within:ring-2 focus-within:ring-ring"
          >
            <input
              aria-label="Field name"
              placeholder="name"
              value={field.name}
              onChange={(event) => patch(field.id, { name: event.target.value.replace(/\s+/g, "_") })}
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
            />
            <DropdownMenu
              label={`Type of ${field.name || "this field"}`}
              items={fieldKinds.map((kind) => ({ label: kind, checked: kind === field.kind, onSelect: () => patch(field.id, { kind }) }))}
              trigger={field.kind}
              triggerProps={{ variant: "ghost", size: "sm", className: "h-6 rounded-md bg-muted px-1.5 text-xs font-normal" }}
            />
            <button
              type="button"
              aria-pressed={field.required}
              aria-label={`${field.name || "This field"} is required`}
              onClick={() => patch(field.id, { required: !field.required })}
              className="h-6 w-15 rounded-md text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {field.required ? "required" : "optional"}
            </button>
            <SwankButton
              variant="ghost"
              size="icon-sm"
              className="size-6"
              aria-label={`Remove ${field.name || "this field"}`}
              onClick={() => onFieldsChange(fields.filter((entry) => entry.id !== field.id))}
            >
              <X />
            </SwankButton>
          </li>
        ))}
      </ul>
      {!fields.length && (
        <p className="rounded-xl border border-dashed border-border px-3 py-2.5 text-xs text-muted-foreground">
          No fields. The step returns plain text.
        </p>
      )}
    </section>
  )
}
