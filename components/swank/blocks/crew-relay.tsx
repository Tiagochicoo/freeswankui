"use client"

import * as React from "react"
import { ArrowUp, Check, Pause, Play } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { cn } from "@/lib/utils"

export type RelayScene = { ask: string; steps: { name: string; does: string; found: string }[]; answer: string }

export function CrewRelay({ heading, scenes, className }: { heading: React.ReactNode; scenes: RelayScene[]; className?: string }) {
  const [scene, setScene] = React.useState(0)
  const [time, setTime] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const now = scenes[scene]
  const typing = 14
  const total = typing + now.steps.length * 5 + 26
  React.useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTime(total - 1)
      return
    }
    if (paused) return
    const timer = setTimeout(() => {
      if (time + 1 < total) setTime(time + 1)
      else {
        setTime(0)
        setScene((scene + 1) % scenes.length)
      }
    }, 130)
    return () => clearTimeout(timer)
  }, [time, total, paused, scene, scenes.length])
  const typed = now.ask.slice(0, Math.ceil((Math.min(time, typing) / typing) * now.ask.length))
  const ready = typing + now.steps.length * 5 + 4
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      {heading}
      <div className="relative mt-10 overflow-hidden rounded-4xl bg-neutral-950 p-5 text-white sm:p-10 dark:bg-neutral-900">
        <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-160 -translate-x-1/2 rounded-full bg-brand-600/35 blur-3xl" />
        <div role="group" aria-label="Examples" className="relative flex flex-wrap justify-center gap-1.5 text-[13px]">
          {scenes.map((item, i) => (
            <button
              key={item.ask}
              type="button"
              aria-pressed={scene === i}
              aria-label={item.ask}
              onClick={() => {
                setScene(i)
                setTime(0)
                setPaused(false)
              }}
              className="h-2 w-8 rounded-full bg-white/20 transition-[width,background-color] duration-300 outline-none hover:bg-white/40 focus-visible:ring-2 focus-visible:ring-white aria-pressed:w-14 aria-pressed:bg-white"
            />
          ))}
          <button
            type="button"
            aria-label={paused ? "Play" : "Pause"}
            onClick={() => setPaused(!paused)}
            className="absolute top-1/2 right-0 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 outline-none hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white"
          >
            {paused ? <Play aria-hidden className="size-3.5" /> : <Pause aria-hidden className="size-3.5" />}
          </button>
        </div>
        <p className="sr-only">
          {now.ask} {now.answer}
        </p>
        <div
          aria-hidden
          className="relative mx-auto mt-8 flex h-14 max-w-xl items-center gap-3 rounded-2xl bg-white/10 pr-2.5 pl-5 ring-1 ring-white/15 backdrop-blur"
        >
          <span className="min-w-0 flex-1 truncate">
            {typed}
            {time < typing && <span className="ml-0.5 inline-block h-4.5 w-0.5 animate-pulse bg-white align-middle" />}
          </span>
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300",
              time >= typing ? "bg-white text-neutral-950" : "bg-white/15"
            )}
          >
            <ArrowUp className="size-4.5" />
          </span>
        </div>
        <svg aria-hidden viewBox="0 0 900 64" preserveAspectRatio="none" className="relative h-16 w-full max-md:hidden">
          {now.steps.map((step, i) => {
            const x = ((i + 0.5) / now.steps.length) * 900
            const on = time > typing + i * 5
            return (
              <path
                key={step.name}
                d={`M450 0C450 40 ${x} 24 ${x} 64`}
                fill="none"
                vectorEffect="non-scaling-stroke"
                strokeWidth="2"
                strokeDasharray="700"
                strokeDashoffset={on ? 0 : 700}
                className="stroke-brand-400 transition-[stroke-dashoffset] duration-500"
              />
            )
          })}
        </svg>
        <ul aria-hidden className="relative grid gap-3 max-md:mt-5 md:auto-cols-fr md:grid-flow-col">
          {now.steps.map((step, i) => {
            const start = typing + i * 5 + 2
            const on = time > start
            const done = time > start + 7
            return (
              <li
                key={step.name}
                className={cn(
                  "rounded-3xl p-4 text-sm ring-1 transition-[opacity,background-color,box-shadow] duration-500",
                  on ? "bg-white/10 ring-white/20" : "bg-white/3 opacity-45 ring-white/10"
                )}
              >
                <div className="flex items-center gap-3">
                  <AgentMark name={step.name} working={on && !done} tile className="size-9" />
                  <span className="flex-1 font-medium">{step.name}</span>
                  {done && <Check className="size-4 text-emerald-400" />}
                </div>
                <p className="mt-3 h-11 leading-5.5 text-white/70">
                  {done ? <span className="text-white transition-opacity duration-400 starting:opacity-0">{step.found}</span> : step.does}
                </p>
              </li>
            )
          })}
        </ul>
        <div
          aria-hidden
          className={cn(
            "relative mx-auto mt-5 max-w-xl rounded-3xl bg-white p-5 text-[15px] leading-6.5 text-neutral-950 transition-[opacity,translate,scale] duration-500 ease-out motion-reduce:transition-none",
            time < ready && "translate-y-4 scale-97 opacity-0"
          )}
        >
          {now.answer}
        </div>
      </div>
    </section>
  )
}
