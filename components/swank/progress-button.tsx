"use client"

import * as React from "react"
import { Check, RotateCcw } from "lucide-react"

import { SwankButton, type SwankButtonProps } from "@/components/swank/button"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type ProgressButtonProps = Omit<SwankButtonProps, "onClick" | "loading" | "variant" | "children"> & {
  children: React.ReactNode
  /** Does the work. Call `report` with 0 to 1 to fill the button, and throw when it fails. */
  onRun: (report: (share: number) => void) => Promise<unknown>
  icon?: React.ReactNode
  busyLabel?: string
  doneLabel?: string
  failedLabel?: string
  /** Milliseconds until it is ready to press again. 0 keeps the result. */
  reset?: number
}

export function ProgressButton({
  children,
  onRun,
  icon,
  busyLabel = "Working",
  doneLabel = "Done",
  failedLabel = "Try again",
  reset = 2200,
  size = "lg",
  className,
  ...props
}: ProgressButtonProps) {
  const [state, setState] = React.useState<"ready" | "busy" | "done" | "failed">("ready")
  const [share, setShare] = React.useState<number>()
  const alive = React.useRef(true)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      clearTimeout(timer.current)
    }
  }, [])
  const run = async () => {
    if (state === "busy" || state === "done") return
    clearTimeout(timer.current)
    setShare(undefined)
    setState("busy")
    let worked = true
    try {
      await onRun((next) => alive.current && setShare(Math.min(1, Math.max(0, next))))
    } catch {
      worked = false
    }
    if (!alive.current) return
    setState(worked ? "done" : "failed")
    if (worked && reset) timer.current = setTimeout(() => setState("ready"), reset)
  }
  const text = { ready: children, busy: busyLabel, done: doneLabel, failed: failedLabel }[state]
  const mark = { ready: icon, busy: share === undefined ? <Spinner /> : icon, done: <Check strokeWidth={3} />, failed: <RotateCcw /> }[state]
  return (
    <SwankButton
      variant="primary"
      size={size}
      aria-busy={state === "busy"}
      onClick={run}
      className={cn(
        "isolate overflow-hidden transition-[background-color,scale,color] duration-300",
        state === "busy" && "cursor-progress bg-primary/80 hover:bg-primary/80",
        state === "done" && "bg-emerald-700 text-white hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-600",
        state === "failed" && "bg-red-700 text-white hover:bg-red-600 dark:bg-red-600",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-0 left-0 -z-10 bg-primary transition-[width,opacity] duration-250 ease-out motion-reduce:transition-none",
          (state !== "busy" || share === undefined) && "opacity-0"
        )}
        style={{ width: state === "busy" ? `${(share ?? 0) * 100}%` : 0 }}
      />
      {/* Every label sits in the same cell, so the width never jumps. */}
      <span className="grid">
        {[children, busyLabel, doneLabel, failedLabel].map((one, i) => (
          <span key={i} aria-hidden className="invisible col-start-1 row-start-1 flex items-center justify-center gap-2">
            {(icon || i > 0) && <span className="size-4" />}
            {one}
            {i === 1 && <span className="w-9" />}
          </span>
        ))}
        <span
          key={state}
          className="col-start-1 row-start-1 flex items-center justify-center gap-2 transition-[opacity,translate] duration-300 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none"
        >
          {mark}
          {text}
          {state === "busy" && share !== undefined && <span className="w-9 text-right tabular-nums">{Math.round(share * 100)}%</span>}
        </span>
      </span>
      <span role="status" className="sr-only">
        {state === "ready" ? "" : text}
      </span>
    </SwankButton>
  )
}
