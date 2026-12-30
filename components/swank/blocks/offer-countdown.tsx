"use client"

import * as React from "react"

import { ActionLink } from "@/components/swank/action-link"
import { ProductArt, type ProductKind } from "@/components/swank/product-art"
import { cn } from "@/lib/utils"

export function OfferCountdown({
  title,
  text,
  ends,
  action,
  sold,
  kind,
  color,
  className,
}: {
  title: string
  text: string
  /** When the offer ends. */ ends: Date | number
  action: { label: string; href: string }
  /** Share already sold, 0 to 1. */ sold?: number
  kind: ProductKind
  color: string
  className?: string
}) {
  const [now, setNow] = React.useState<number>()
  React.useEffect(() => {
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  const left = now === undefined ? undefined : Math.max(0, Math.floor((+ends - now) / 1000))
  const parts =
    left === undefined
      ? []
      : ([
          ["days", Math.floor(left / 86400)],
          ["hours", Math.floor(left / 3600) % 24],
          ["min", Math.floor(left / 60) % 60],
          ["sec", left % 60],
        ] as const)
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-12", className)}>
      <div className="relative isolate grid items-center overflow-hidden rounded-4xl bg-[#f6d9b8] text-neutral-950 md:grid-cols-[1.3fr_1fr]">
        <div aria-hidden className="absolute top-1/2 -right-24 -z-10 size-110 -translate-y-1/2 rounded-full bg-[#eeb584]" />
        <div className="p-7 sm:p-11">
          <h2 className="text-3xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-5xl">{title}</h2>
          <p className="mt-3 max-w-md leading-7 text-neutral-950/70">{text}</p>
          {left === 0 ? (
            <p className="mt-7 text-lg font-semibold">This one is over. The next one is in autumn.</p>
          ) : (
            <>
              <div role="timer" className="mt-7 flex min-h-19 gap-2.5">
                {parts.map(([label, value]) => (
                  <div key={label} className="w-17 rounded-2xl bg-white/65 py-2.5 text-center">
                    <span className="block text-2xl font-semibold tracking-[-0.03em] tabular-nums">{String(value).padStart(2, "0")}</span>
                    <span className="block text-xs text-neutral-950/60">{label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <ActionLink href={action.href} arrow className="bg-neutral-950 text-white hover:bg-neutral-800">
                  {action.label}
                </ActionLink>
                {sold !== undefined && (
                  <span className="text-[13px]">
                    <span className="block h-1.5 w-36 overflow-hidden rounded-full bg-neutral-950/12">
                      <span className="block h-full rounded-full bg-neutral-950" style={{ width: `${sold * 100}%` }} />
                    </span>
                    <span className="mt-1.5 block">{Math.round(sold * 100)}% already gone</span>
                  </span>
                )}
              </div>
            </>
          )}
        </div>
        <div className="mx-auto w-full max-w-80 max-md:-mt-10 max-md:max-w-60 md:py-6">
          <ProductArt kind={kind} color={color} />
        </div>
      </div>
    </section>
  )
}
