"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Plane } from "lucide-react"

import { IconButton } from "@/components/swank/icon-button"
import { QrCode } from "@/components/swank/qr-code"
import { cn } from "@/lib/utils"

export type BoardingPassData = {
  id: string
  traveler: string
  flight: string
  from: { code: string; city: string; time: string }
  to: { code: string; city: string; time: string }
  date: string
  /** How long the trip takes, such as "2h 40m". */
  duration?: string
  /** When boarding starts. */
  boarding: string
  gate: string
  seat: string
  group?: string
  terminal?: string
  /** What the code says when it is scanned. */
  code: string
}

export type BoardingPassProps = {
  /** One for each traveler. */
  passes: BoardingPassData[]
  /** The name on top. */
  airline: string
  /** A short state, such as "On time". */
  status?: string
  /** A mark before the airline name. */
  logo?: React.ReactNode
  className?: string
}

const cut = (side: "top" | "bottom") =>
  `radial-gradient(circle 9px at 0 ${side === "bottom" ? "100%" : "0"}, transparent 98%, #000) 0 0 / 51% 100% no-repeat, radial-gradient(circle 9px at 100% ${side === "bottom" ? "100%" : "0"}, transparent 98%, #000) 100% 0 / 51% 100% no-repeat`

export function BoardingPass({ passes, airline, status, logo, className }: BoardingPassProps) {
  const strip = React.useRef<HTMLDivElement>(null)
  const dialog = React.useRef<HTMLDialogElement>(null)
  const [at, setAt] = React.useState(0)
  const pass = passes[Math.min(at, passes.length - 1)]
  const go = (next: number) => strip.current?.scrollTo({ left: next * strip.current.clientWidth, behavior: "smooth" })
  return (
    <div className={cn("w-full max-w-sm text-[13px]", className)}>
      <div
        ref={strip}
        tabIndex={passes.length > 1 ? 0 : undefined}
        role="group"
        aria-label="Boarding passes"
        onScroll={(event) => setAt(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
        className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {passes.map((one, i) => (
          <article
            key={one.id}
            aria-label={`Boarding pass for ${one.traveler}`}
            inert={i !== at}
            className="w-full shrink-0 snap-center px-1 pt-1 pb-3 drop-shadow-[0_0.5px_1.5px_rgb(0_0_0/0.28)] dark:drop-shadow-none"
          >
            <div className="overflow-hidden rounded-t-3xl bg-card" style={{ mask: cut("bottom") }}>
              <div className="flex items-center justify-between gap-3 bg-brand-600 px-5 py-3.5 text-white">
                <p className="flex min-w-0 items-center gap-2 font-semibold">
                  {logo ?? <Plane aria-hidden className="size-4 shrink-0" />}
                  <span className="truncate">{airline}</span>
                </p>
                {status && <span className="shrink-0 rounded-full bg-white/18 px-2.5 py-1 text-xs font-medium">{status}</span>}
              </div>
              <div className="px-5 pt-5 pb-5">
                <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                  <div>
                    <p className="text-4xl leading-none font-semibold tracking-[-0.04em]">{one.from.code}</p>
                    <p className="mt-1.5 max-w-24 truncate text-xs text-muted-foreground">{one.from.city}</p>
                  </div>
                  <div className="text-center text-xs text-muted-foreground">
                    <p>{one.duration ?? "Direct"}</p>
                    <div aria-hidden className="relative my-1 flex items-center">
                      <span className="size-1.5 rounded-full bg-foreground/35" />
                      <span className="h-px flex-1 border-t border-dashed border-foreground/35" />
                      <Plane className="absolute left-1/2 size-4 -translate-x-1/2 rotate-45 fill-current text-brand-600 dark:text-brand-400" />
                      <span className="size-1.5 rounded-full bg-foreground/35" />
                    </div>
                    <p>{one.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl leading-none font-semibold tracking-[-0.04em]">{one.to.code}</p>
                    <p className="mt-1.5 max-w-24 truncate text-xs text-muted-foreground">{one.to.city}</p>
                  </div>
                </div>
                <div className="mt-2 flex justify-between font-medium tabular-nums">
                  <span>{one.from.time}</span>
                  <span>{one.to.time}</span>
                </div>
                <dl className="mt-5 grid grid-cols-3 gap-2">
                  {[
                    ["Boards", one.boarding],
                    ["Gate", one.gate],
                    ["Seat", one.seat],
                  ].map(([name, text]) => (
                    <div key={name} className="rounded-xl bg-muted/70 px-3 py-2">
                      <dt className="text-xs text-muted-foreground">{name}</dt>
                      <dd className="text-xl font-semibold tracking-[-0.02em] tabular-nums">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="relative rounded-b-3xl bg-card px-5 pt-5 pb-5" style={{ mask: cut("top") }}>
              <span aria-hidden className="absolute inset-x-4 top-0 border-t-2 border-dashed border-border" />
              <div className="flex items-center gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground">Traveler</p>
                  <p className="truncate text-base font-semibold tracking-[-0.01em]">{one.traveler}</p>
                  <dl className="mt-3 flex gap-5">
                    {[
                      ["Flight", one.flight],
                      ["Terminal", one.terminal],
                      ["Group", one.group],
                    ].map(
                      ([name, text]) =>
                        text && (
                          <div key={name}>
                            <dt className="text-xs text-muted-foreground">{name}</dt>
                            <dd className="font-semibold whitespace-nowrap">{text}</dd>
                          </div>
                        )
                    )}
                  </dl>
                </div>
                <button
                  type="button"
                  aria-label="Show the code on the full screen"
                  onClick={() => dialog.current?.showModal()}
                  className="shrink-0 cursor-zoom-in rounded-xl outline-none transition-[scale] hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-ring active:scale-97"
                >
                  <QrCode value={one.code} label={`Boarding code of ${one.traveler}`} size={88} look="square" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {passes.length > 1 && (
        <div className="mt-1 flex items-center justify-center gap-3">
          <IconButton small label="Previous traveler" disabled={at === 0} onClick={() => go(at - 1)}>
            <ChevronLeft />
          </IconButton>
          <span role="status" className="text-xs text-muted-foreground tabular-nums">
            {at + 1} of {passes.length}
          </span>
          <IconButton small label="Next traveler" disabled={at === passes.length - 1} onClick={() => go(at + 1)}>
            <ChevronRight />
          </IconButton>
        </div>
      )}
      <dialog
        ref={dialog}
        aria-label={`Boarding code of ${pass.traveler}`}
        onClick={() => dialog.current?.close()}
        className="fixed inset-0 m-0 size-full max-h-none max-w-none bg-white text-black open:flex open:flex-col open:items-center open:justify-center"
      >
        <p className="text-lg font-semibold">{pass.traveler}</p>
        <p className="mt-0.5 mb-6 text-neutral-600">
          Flight {pass.flight}, seat {pass.seat}
        </p>
        <QrCode value={pass.code} label={`Boarding code of ${pass.traveler}`} size={300} look="square" />
        <button
          type="button"
          autoFocus
          className="mt-8 h-10 rounded-full bg-black px-5 text-sm font-medium text-white outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          Close
        </button>
      </dialog>
    </div>
  )
}
