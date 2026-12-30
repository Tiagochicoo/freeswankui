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

/** Seconds since it started running. It keeps the count when it stops. */
export function useSeconds(running: boolean, from = 0) {
  const [seconds, setSeconds] = React.useState(from)
  React.useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setSeconds((old) => old + 1), 1000)
    return () => clearInterval(timer)
  }, [running])
  return seconds
}

/** Counts from 0 up to `count`, one step every `ms`. Returns the step and a way to start again. */
export function useSteps(count: number, ms: number, playing = true): [number, (step?: number) => void] {
  const [step, setStep] = React.useState(0)
  React.useEffect(() => {
    if (!playing || step >= count) return
    const timer = setTimeout(() => setStep(step + 1), ms)
    return () => clearTimeout(timer)
  }, [step, count, ms, playing])
  return [step, (next = 0) => setStep(next)]
}

export type ElapsedTimeProps = {
  running?: boolean
  /** Seconds already on the clock. */ from?: number
  className?: string
}

export function ElapsedTime({ running = true, from = 0, className }: ElapsedTimeProps) {
  const seconds = useSeconds(running, from)
  return (
    <span role="timer" className={cn("tabular-nums", className)}>
      {clock(seconds)}
    </span>
  )
}
