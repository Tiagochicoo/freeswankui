"use client"

import * as React from "react"
import { Check, Copy, Eye, EyeOff, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { fieldClass, FormField } from "@/components/swank/form-field"

export type TextFieldProps = Omit<React.ComponentProps<"input">, "value" | "onChange" | "prefix" | "size"> & {
  label: string
  value: string
  onValueChange: (value: string) => void
  hint?: string
  error?: string
  optional?: boolean
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  clearable?: boolean
  copyable?: boolean
}

export function TextField({
  label,
  value,
  onValueChange,
  hint,
  error,
  optional,
  prefix,
  suffix,
  clearable,
  copyable,
  type = "text",
  maxLength,
  required,
  className,
  ...props
}: TextFieldProps) {
  const [shown, setShown] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const secret = type === "password"
  return (
    <FormField
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      required={required}
      count={maxLength ? { value: value.length, max: maxLength } : undefined}
      className={className}
    >
      {(control) => (
        <div className={fieldClass}>
          {prefix && <span className="shrink-0 text-muted-foreground [&_svg]:size-3.5">{prefix}</span>}
          <input
            {...control}
            {...props}
            type={secret && shown ? "text" : type}
            maxLength={maxLength}
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            className="h-9 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
          />
          {suffix && <span className="shrink-0 text-muted-foreground">{suffix}</span>}
          {clearable && value && (
            <SwankButton variant="ghost" size="icon-sm" aria-label={`Clear ${label}`} className="-mr-1.5" onClick={() => onValueChange("")}>
              <X />
            </SwankButton>
          )}
          {secret && (
            <SwankButton
              variant="ghost"
              size="icon-sm"
              aria-label={shown ? "Hide password" : "Show password"}
              className="-mr-1.5"
              onClick={() => setShown(!shown)}
            >
              {shown ? <EyeOff /> : <Eye />}
            </SwankButton>
          )}
          {copyable && (
            <SwankButton
              variant="ghost"
              size="icon-sm"
              aria-label={copied ? "Copied" : `Copy ${label}`}
              className="-mr-1.5"
              onClick={async () => {
                await navigator.clipboard.writeText(value)
                setCopied(true)
                setTimeout(() => setCopied(false), 1500)
              }}
            >
              {copied ? <Check /> : <Copy />}
            </SwankButton>
          )}
        </div>
      )}
    </FormField>
  )
}
