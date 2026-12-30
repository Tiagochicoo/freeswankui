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
  disabled?: boolean
  autoFocus?: boolean
  className?: string
}

/** One real input under the boxes, so paste and SMS autofill work everywhere. */
export function OtpInput({ label, length = 6, value, onValueChange, onComplete, status = "idle", disabled, autoFocus, className }: OtpInputProps) {
  const [focused, setFocused] = React.useState(false)
  if (status === "verified") {
    return (
      <div
        role="status"
        className={cn(
          "inline-flex h-12 items-center gap-2.5 rounded-xl bg-emerald-500/10 pr-5 pl-3.5 text-sm font-medium text-emerald-700 inset-ring inset-ring-emerald-600/15 transition-[scale,opacity] duration-300 ease-[cubic-bezier(0.2,1.4,0.4,1)] starting:scale-90 starting:opacity-0 motion-reduce:transition-none dark:text-emerald-400",
          className
        )}
      >
        <span aria-hidden className="flex size-5 items-center justify-center rounded-full bg-emerald-600 text-white">
          <Check className="size-3" strokeWidth={3} />
        </span>
        Verified
      </div>
    )
  }
  return (
    <div className={cn("relative inline-flex max-w-full gap-1.5", disabled && "opacity-50", status === "error" && "animate-[otp-shake_300ms] motion-reduce:animate-none", className)}>
      <style>{"@keyframes otp-shake{25%{translate:-4px}50%{translate:4px}75%{translate:-2px}}@keyframes otp-caret{50%{opacity:0}}"}</style>
      <input
        aria-label={label}
        aria-invalid={status === "error" || undefined}
        disabled={disabled}
        autoFocus={autoFocus}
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
        className="absolute inset-0 z-10 w-full cursor-text text-base opacity-0 disabled:cursor-not-allowed"
      />
      {Array.from({ length }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className={cn(
            "flex h-12 w-10 shrink items-center justify-center rounded-[10px] bg-background text-xl font-semibold tabular-nums shadow-[0_1px_2px_rgb(0_0_0/0.05)] ring-1 ring-border transition-[box-shadow,outline-color] duration-150 outline-3 outline-transparent motion-reduce:transition-none dark:bg-input/30",
            length === 6 && i === 3 && "ml-3.5",
            value[i] && "ring-foreground/25",
            status === "error" && "text-red-700 ring-red-500 dark:text-red-400",
            focused && i === Math.min(value.length, length - 1) && (status === "error" ? "outline-red-500/20" : "outline-ring/30 ring-foreground/60")
          )}
        >
          {value[i] ? (
            <span className="transition-[scale,opacity,translate] duration-150 starting:translate-y-1 starting:scale-75 starting:opacity-0 motion-reduce:transition-none">{value[i]}</span>
          ) : (
            focused && i === value.length && <span className="h-5 w-px bg-foreground motion-safe:animate-[otp-caret_1.1s_steps(1)_infinite]" />
          )}
        </span>
      ))}
    </div>
  )
}
