"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

export type OtpInputProps = {
  label: string
  length?: number
  value: string
  onValueChange: (value: string) => void
  onComplete?: (value: string) => void
  status?: "idle" | "error" | "verified"
  className?: string
}

/** One real input under the boxes, so paste and SMS autofill work everywhere. */
export function OtpInput({ label, length = 6, value, onValueChange, onComplete, status = "idle", className }: OtpInputProps) {
  const [focused, setFocused] = React.useState(false)
  if (status === "verified") {
    return (
      <div
        role="status"
        className={cn(
          "inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-500/10 px-4 text-sm font-medium text-emerald-700 dark:text-emerald-400",
          className
        )}
      >
        <Check aria-hidden className="size-4" />
        Verified
      </div>
    )
  }
  return (
    <div className={cn("relative inline-flex gap-2", status === "error" && "animate-[otp-shake_300ms] motion-reduce:animate-none", className)}>
      <style>{"@keyframes otp-shake{25%{translate:-4px}50%{translate:4px}75%{translate:-2px}}"}</style>
      <input
        aria-label={label}
        aria-invalid={status === "error" || undefined}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={length}
        value={value}
        onFocus={(event) => {
          setFocused(true)
          event.target.setSelectionRange(value.length, value.length)
        }}
        onBlur={() => setFocused(false)}
        onChange={(event) => {
          const next = event.target.value.replace(/\D/g, "").slice(0, length)
          onValueChange(next)
          if (next.length === length && next !== value) onComplete?.(next)
        }}
        onPaste={(event) => {
          event.preventDefault()
          const next = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, length)
          onValueChange(next)
          if (next.length === length) onComplete?.(next)
        }}
        className="absolute inset-0 z-10 cursor-text text-base opacity-0"
      />
      {Array.from({ length }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className={cn(
            "flex h-11 w-9 items-center justify-center rounded-lg bg-background text-base font-semibold tabular-nums shadow-xs ring-1 ring-border transition-shadow dark:bg-input/30",
            length === 6 && i === 3 && "ml-3",
            focused && i === Math.min(value.length, length - 1) && "ring-2 ring-blue-600 dark:ring-blue-500",
            status === "error" && "ring-red-500"
          )}
        >
          {value[i]}
        </span>
      ))}
    </div>
  )
}
