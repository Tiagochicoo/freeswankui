"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** 75 becomes "1:15" and 8.4 becomes "8s". */
export function clock(seconds: number) {
  const whole = Math.floor(seconds)
  if (whole < 60) return `${whole}s`
  const parts = [Math.floor(whole / 3600), Math.floor(whole / 60) % 60, whole % 60]
  return (parts[0] ? parts : parts.slice(1)).map((part, i) => (i ? String(part).padStart(2, "0") : part)).join(":")
}

/** Seconds since it started running. It keeps the count when it stops, and stays right when the tab sleeps. */
export function useSeconds(running: boolean, from = 0) {
  const [seconds, setSeconds] = React.useState(from)
  const spent = React.useRef(from * 1000)
  React.useEffect(() => {
    if (!running) return
    const start = Date.now() - spent.current
    const tick = () => {
      spent.current = Date.now() - start
      setSeconds(Math.floor(spent.current / 1000))
    }
    const timer = setInterval(tick, 250)
    return () => {
      clearInterval(timer)
      spent.current = Date.now() - start
    }
  }, [running])
  return seconds
}

/** Counts from 0 up to `count`, one step every `ms`. Returns the step and a way to start again. */
export function useSteps(count: number, ms: number, playing = true, from = 0): [number, (step?: number) => void] {
  const [step, setStep] = React.useState(from)
  React.useEffect(() => {
    if (!playing || step >= count) return
    const timer = setTimeout(() => setStep(step + 1), ms)
    return () => clearTimeout(timer)
  }, [step, count, ms, playing])
  return [step, (next = 0) => setStep(next)]
}

export type ElapsedTimeProps = React.ComponentProps<"span"> & {
  running?: boolean
  /** Seconds already on the clock. */
  from?: number
  /** Turns the seconds into text. */
  format?: (seconds: number) => string
}

export function ElapsedTime({ running = true, from = 0, format = clock, className, ...props }: ElapsedTimeProps) {
  const seconds = useSeconds(running, from)
  return (
    <span role="timer" className={cn("tabular-nums", className)} {...props}>
      {format(seconds)}
    </span>
  )
}
