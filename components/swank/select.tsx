"use client"

import * as React from "react"
import { ChevronsUpDown } from "lucide-react"

import { fieldClass, FormField } from "@/components/swank/form-field"
import { OptionList } from "@/components/swank/menu-select"
import { openWithArrows } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type SelectOption = { value: string; label: string; description?: string; icon?: React.ReactNode; disabled?: boolean }

export type SelectProps = {
  label: string
  options: SelectOption[]
  value?: string
  onValueChange: (value: string) => void
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  /** Adds a hidden input, so a plain form sends the value. */
  name?: string
  className?: string
}

export function Select({
  label,
  options,
  value,
  onValueChange,
  placeholder = "Choose one",
  hint,
  error,
  required,
  disabled,
  name,
  className,
}: SelectProps) {
  const id = React.useId()
  const current = options.find((option) => option.value === value)
  return (
    <FormField label={label} hint={hint} error={error} required={required} className={className}>
      {(control) => (
        <div>
          {name && <input type="hidden" name={name} value={value ?? ""} />}
          <button
            type="button"
            id={control.id}
            disabled={disabled}
            aria-describedby={control["aria-describedby"]}
            aria-invalid={control["aria-invalid"]}
            aria-haspopup="listbox"
            popoverTarget={`${id}-list`}
            onKeyDown={openWithArrows}
            className={cn(fieldClass, "cursor-pointer pr-2.5 text-left disabled:cursor-default [&_svg]:size-3.5 [&_svg]:shrink-0")}
          >
            {current?.icon}
            <span className={cn("min-w-0 flex-1 truncate", !current && "text-muted-foreground")}>{current?.label ?? placeholder}</span>
            <ChevronsUpDown aria-hidden className="text-muted-foreground" />
          </button>
          <OptionList
            id={`${id}-list`}
            label={label}
            options={options}
            value={value}
            onValueChange={onValueChange}
            className="w-[anchor-size(width)] min-w-44"
          />
        </div>
      )}
    </FormField>
  )
}
