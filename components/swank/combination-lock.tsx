"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type CombinationLockProps = {
  /** The digits that open it. Anyone can find them in the page, so use this for fun and not for real secrets. */
  code: string
  /** The digits it starts on. */
  defaultValue?: string
  /** Called once it opens. */
  onOpen?: () => void
  label?: string
  className?: string
}

const row = 38
const digit = (place: number) => ((Math.round(place) % 10) + 10) % 10

function Dial({ name, place, locked, onTurn }: { name: string; place: number; locked: boolean; onTurn: (place: number) => void }) {
  const drag = React.useRef<{ y: number; from: number } | undefined>(undefined)
  const [loose, setLoose] = React.useState<number>()
  const now = loose ?? place
  const middle = Math.round(now)
  const end = () => {
    if (!drag.current) return
    drag.current = undefined
    onTurn(Math.round(now))
    setLoose(undefined)
  }
  return (
    <div
      role="spinbutton"
      tabIndex={locked ? -1 : 0}
      aria-label={name}
      aria-valuenow={digit(now)}
      aria-valuemin={0}
      aria-valuemax={9}
      aria-disabled={locked}
      onPointerDown={(event) => {
        if (locked) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { y: event.clientY, from: place }
      }}
      onPointerMove={(event) => drag.current && setLoose(drag.current.from - (event.clientY - drag.current.y) / row)}
      onPointerUp={(event) => {
        const start = drag.current
        // A press without a drag turns it by one, towards where you pressed.
        if (start && Math.abs(event.clientY - start.y) < 4) {
          const area = event.currentTarget.getBoundingClientRect()
          drag.current = undefined
          setLoose(undefined)
          onTurn(place + (event.clientY < area.top + area.height / 2 ? -1 : 1))
        } else end()
      }}
      onPointerCancel={end}
      onKeyDown={(event) => {
        if (locked) return
        const by = { ArrowUp: 1, ArrowDown: -1 }[event.key]
        if (by) onTurn(place + by)
        else if (/^\d$/.test(event.key)) {
          onTurn(place + ((Number(event.key) - digit(place) + 15) % 10) - 5)
          ;(event.currentTarget.nextElementSibling as HTMLElement | null)?.focus()
        } else return
        event.preventDefault()
      }}
      className={cn(
        "relative h-27 w-11 touch-none overflow-hidden rounded-md bg-linear-to-b from-zinc-950 via-zinc-700 to-zinc-950 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.6)] outline-none select-none focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring",
        locked ? "cursor-default" : "cursor-ns-resize"
      )}
    >
      {[-2, -1, 0, 1, 2].map((offset) => {
        const key = middle + offset
        const off = key - now
        return (
          <span
            key={key}
            aria-hidden
            className={cn(
              "absolute inset-x-0 top-1/2 flex items-center justify-center border-b border-black/60 font-mono text-2xl font-semibold text-white",
              loose === undefined && "transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.3,1.3,0.5,1)] motion-reduce:transition-none"
            )}
            style={{
              height: row,
              marginTop: -row / 2,
              transform: `translateY(${off * row}px) scaleY(${1 - Math.min(0.5, Math.abs(off) * 0.22)})`,
              opacity: Math.max(0.12, 1 - Math.abs(off) * 0.62),
            }}
          >
            {digit(key)}
          </span>
        )
      })}
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/45 via-white/8 to-black/45" />
    </div>
  )
}

export function CombinationLock({ code, defaultValue, onOpen, label = "Combination lock", className }: CombinationLockProps) {
  const [places, setPlaces] = React.useState(() => [...code].map((_, i) => Number(defaultValue?.[i] ?? 0)))
  const open = places.map(digit).join("") === code
  const turn = (i: number, place: number) => {
    const next = places.map((one, k) => (k === i ? place : one))
    setPlaces(next)
    if (next.map(digit).join("") === code) onOpen?.()
  }
  return (
    <div role="group" aria-label={label} className={cn("flex flex-col items-center text-[13px]", className)}>
      <svg
        aria-hidden
        viewBox="0 0 120 92"
        className={cn(
          "-mb-3 w-32 origin-[86%_100%] transition-transform duration-600 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:transition-none",
          open && "-translate-y-6 rotate-14"
        )}
      >
        <defs>
          <linearGradient id="lock-steel" x1="0" x2="1">
            <stop offset="0" stopColor="#8b8f98" />
            <stop offset="0.18" stopColor="#f4f5f7" />
            <stop offset="0.36" stopColor="#9a9ea8" />
            <stop offset="0.7" stopColor="#d9dbe0" />
            <stop offset="1" stopColor="#70747d" />
          </linearGradient>
        </defs>
        <path d="M17 92 V52 a43 43 0 0 1 86 0 V92" fill="none" stroke="#565a63" strokeWidth={16} />
        <path d="M17 92 V52 a43 43 0 0 1 86 0 V92" fill="none" stroke="url(#lock-steel)" strokeWidth={13} />
      </svg>
      <div className="relative rounded-3xl bg-linear-to-b from-amber-300 via-amber-500 to-amber-700 p-5 shadow-[inset_0_2px_1px_rgb(255_255_255/0.65),inset_0_-3px_4px_rgb(0_0_0/0.25),0_14px_30px_-10px_rgb(0_0_0/0.45)]">
        <span
          aria-hidden
          className="absolute inset-0 rounded-3xl bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.07)_0_1px,transparent_1px_3px)]"
        />
        <div className="relative flex gap-1 rounded-xl bg-black/75 p-1.5 shadow-[inset_0_2px_5px_rgb(0_0_0/0.8),0_1px_0_rgb(255_255_255/0.35)]">
          {places.map((place, i) => (
            <Dial key={i} name={`Dial ${i + 1}`} place={place} locked={open} onTurn={(next) => turn(i, next)} />
          ))}
          <span aria-hidden className="pointer-events-none absolute top-1/2 left-0 h-3 w-1.5 -translate-y-1/2 rounded-r-full bg-red-500" />
          <span aria-hidden className="pointer-events-none absolute top-1/2 right-0 h-3 w-1.5 -translate-y-1/2 rounded-l-full bg-red-500" />
        </div>
      </div>
      <p role="status" className="sr-only">
        {open ? "Open" : ""}
      </p>
    </div>
  )
}
