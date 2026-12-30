"use client"

import * as React from "react"
import { Check, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { lifted } from "@/components/swank/popover"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type Toast = {
  id: number
  title: string
  description?: string
  tone?: "plain" | "success" | "error" | "loading"
  action?: { label: string; onClick: () => void }
  duration?: number
}

type Live = Toast & { leaving?: boolean }

let toasts: Live[] = []
let next = 1
const listeners = new Set<() => void>()
const none: Live[] = []
const publish = (list: Live[]) => {
  toasts = list
  listeners.forEach((listener) => listener())
}
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/** Call it from anywhere. Render one Toaster near the root of your app. */
export function toast(title: string, options: Partial<Omit<Toast, "title">> = {}) {
  const id = options.id ?? next++
  const item = { ...options, id, title }
  publish(toasts.some((t) => t.id === id) ? toasts.map((t) => (t.id === id ? item : t)) : [...toasts, item].slice(-4))
  return id
}
toast.dismiss = (id: number) => {
  publish(toasts.map((t) => (t.id === id ? { ...t, leaving: true } : t)))
  setTimeout(() => publish(toasts.filter((t) => t.id !== id || !t.leaving)), 200)
}
toast.promise = async <T,>(promise: Promise<T>, text: { loading: string; success: string; error: string }) => {
  const id = toast(text.loading, { tone: "loading" })
  try {
    const result = await promise
    toast(text.success, { id, tone: "success" })
    return result
  } catch (error) {
    toast(text.error, { id, tone: "error" })
    throw error
  }
}

const gap = 8

function ToastCard({
  item,
  lift,
  depth,
  height,
  paused,
  onMeasure,
}: {
  item: Live
  /** How far it sits above the newest one when the stack is open. */
  lift: number
  depth: number
  /** Set while the stack is closed, so every card is as tall as the front one. */
  height?: number
  paused: boolean
  onMeasure: (id: number, height: number) => void
}) {
  const card = React.useRef<HTMLDivElement>(null)
  const start = React.useRef<number>(undefined)
  const [slide, setSlide] = React.useState(0)
  React.useLayoutEffect(() => {
    const observer = new ResizeObserver(() => card.current && onMeasure(item.id, card.current.offsetHeight))
    onMeasure(item.id, card.current!.offsetHeight)
    observer.observe(card.current!)
    return () => observer.disconnect()
  }, [item.id, onMeasure])
  React.useEffect(() => {
    if (paused || item.leaving || item.tone === "loading") return
    const timer = setTimeout(() => toast.dismiss(item.id), item.duration ?? 4000)
    return () => clearTimeout(timer)
  }, [item, paused])
  const closed = height !== undefined
  return (
    <li
      role={item.tone === "error" ? "alert" : undefined}
      onPointerDown={(event) => {
        if (!(event.target as HTMLElement).closest("button")) start.current = event.clientX
      }}
      onPointerMove={(event) => {
        if (start.current === undefined) return
        event.currentTarget.setPointerCapture(event.pointerId)
        setSlide(event.clientX - start.current)
      }}
      onPointerUp={() => {
        start.current = undefined
        if (Math.abs(slide) > 80) toast.dismiss(item.id)
        else setSlide(0)
      }}
      onPointerCancel={() => {
        start.current = undefined
        setSlide(0)
      }}
      className={cn(
        "absolute inset-x-0 bottom-0 touch-pan-y overflow-hidden rounded-xl bg-popover text-[13px] text-popover-foreground select-none starting:translate-y-6 starting:opacity-0 motion-reduce:transition-none",
        lifted,
        slide ? "transition-none" : "transition-all duration-350 ease-[cubic-bezier(0.2,1.1,0.4,1)]"
      )}
      inert={item.leaving}
      style={{
        height,
        opacity: item.leaving ? 0 : depth > 2 && closed ? 0 : slide ? 1 - Math.min(0.7, Math.abs(slide) / 240) : undefined,
        transform: closed ? `translate(${slide}px, ${depth * -9}px) scale(${1 - depth * 0.05})` : `translate(${slide}px, ${-lift}px)${item.leaving ? " scale(0.95)" : ""}`,
        transformOrigin: "top",
        zIndex: 10 - depth,
      }}
    >
      <div
        ref={card}
        className={cn("flex min-h-13 items-center gap-3 px-3.5 py-2.5 transition-opacity duration-200", closed && depth > 0 && "opacity-0")}
        inert={closed && depth > 0}
      >
        {item.tone === "success" && (
          <span aria-hidden className={cn(badge, "bg-emerald-600")}>
            <Check strokeWidth={3} />
          </span>
        )}
        {item.tone === "error" && (
          <span aria-hidden className={cn(badge, "bg-red-600")}>
            <X strokeWidth={3} />
          </span>
        )}
        {item.tone === "loading" && <Spinner className="size-4.5 shrink-0 text-muted-foreground" />}
        <div className="min-w-0 flex-1 leading-[1.125rem]">
          <div className="font-medium text-pretty">{item.title}</div>
          {item.description && <div className="text-pretty text-muted-foreground">{item.description}</div>}
        </div>
        {item.action && (
          <SwankButton
            size="sm"
            onClick={() => {
              toast.dismiss(item.id)
              item.action?.onClick()
            }}
          >
            {item.action.label}
          </SwankButton>
        )}
        <SwankButton variant="ghost" size="icon-sm" aria-label="Dismiss" onClick={() => toast.dismiss(item.id)} className="-mr-1.5">
          <X />
        </SwankButton>
      </div>
    </li>
  )
}

const badge = "flex size-4.5 shrink-0 items-center justify-center rounded-full text-white [&_svg]:size-2.5"

/** Pointing at the stack opens it and stops the clock. Swipe a message sideways to clear it. */
export function Toaster({ className }: { className?: string }) {
  const list = React.useSyncExternalStore(
    subscribe,
    () => toasts,
    () => none
  )
  const [fanned, setFanned] = React.useState(false)
  const [heights, setHeights] = React.useState<Record<number, number>>({})
  const measure = React.useCallback((id: number, height: number) => setHeights((old) => (old[id] === height ? old : { ...old, [id]: height })), [])
  const tall = (item?: Toast) => (item && heights[item.id]) || 52
  const staying = list.filter((item) => !item.leaving)
  const front = tall(staying.at(-1) ?? list.at(-1))
  const open = fanned && list.length > 0
  const total = staying.reduce((sum, item) => sum + tall(item) + gap, -gap)
  return (
    <ol
      aria-live="polite"
      aria-label="Notifications"
      onPointerEnter={() => setFanned(true)}
      onPointerLeave={() => setFanned(false)}
      onFocus={() => setFanned(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setFanned(false)}
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 w-88 max-w-[calc(100vw-2rem)]",
        list.length === 0 && "pointer-events-none",
        className
      )}
      style={{ height: open ? total : front }}
    >
      {list.map((item, i) => {
        const newer = list.slice(i + 1).filter((other) => !other.leaving)
        return (
          <ToastCard
            key={item.id}
            item={item}
            depth={newer.length}
            lift={newer.reduce((sum, other) => sum + tall(other) + gap, 0)}
            height={open ? undefined : front}
            paused={open}
            onMeasure={measure}
          />
        )
      })}
    </ol>
  )
}
