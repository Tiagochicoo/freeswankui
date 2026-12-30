"use client"

import * as React from "react"
import { Maximize2, Minimize2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { fieldClass, FormField } from "@/components/swank/form-field"
import { cn } from "@/lib/utils"

export type TextAreaProps = Omit<React.ComponentProps<"textarea">, "value" | "onChange" | "onSubmit"> & {
  label: string
  value: string
  onValueChange: (value: string) => void
  hint?: string
  error?: string
  optional?: boolean
  /** Called on Cmd or Ctrl Enter. */
  onSubmit?: (value: string) => void
}

export function TextArea({ label, value, onValueChange, hint, error, optional, onSubmit, maxLength, required, className, ...props }: TextAreaProps) {
  const [tall, setTall] = React.useState(false)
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
        <div className={cn(fieldClass, "relative p-0")}>
          <textarea
            {...control}
            {...props}
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) onSubmit?.(value)
            }}
            className={cn(
              "field-sizing-content block w-full resize-none bg-transparent py-2 pr-10 pl-3 leading-5 outline-none placeholder:text-muted-foreground",
              tall ? "min-h-56" : "max-h-48 min-h-20"
            )}
          />
          <SwankButton
            variant="ghost"
            size="icon-sm"
            aria-label={tall ? "Make smaller" : "Make larger"}
            aria-pressed={tall}
            onClick={() => setTall(!tall)}
            className="absolute top-1 right-1"
          >
            {tall ? <Minimize2 /> : <Maximize2 />}
          </SwankButton>
        </div>
      )}
    </FormField>
  )
}
