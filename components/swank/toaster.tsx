"use client"

import * as React from "react"
import { Check, TriangleAlert, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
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

let toasts: Toast[] = []
let next = 1
const listeners = new Set<() => void>()
const none: Toast[] = []
const publish = (list: Toast[]) => {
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
toast.dismiss = (id: number) => publish(toasts.filter((t) => t.id !== id))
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

function ToastCard({ item, depth, fanned }: { item: Toast; depth: number; fanned: boolean }) {
  React.useEffect(() => {
    if (fanned || item.tone === "loading") return
    const timer = setTimeout(() => toast.dismiss(item.id), item.duration ?? 4000)
    return () => clearTimeout(timer)
  }, [item, fanned])
  return (
    <li
      className="absolute inset-x-0 bottom-0 flex min-h-13 items-center gap-3 rounded-xl bg-popover px-3.5 py-2.5 text-[13px] text-popover-foreground shadow-lg ring-1 ring-border transition-all duration-300 starting:translate-y-6 starting:opacity-0 motion-reduce:transition-none"
      style={{ transform: fanned ? `translateY(${depth * -62}px)` : `translateY(${depth * -9}px) scale(${1 - depth * 0.05})`, zIndex: 10 - depth }}
    >
      {item.tone === "success" && <Check aria-hidden className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />}
      {item.tone === "error" && <TriangleAlert aria-hidden className="size-4 shrink-0 text-red-600 dark:text-red-400" />}
      {item.tone === "loading" && <Spinner />}
      <div className="min-w-0 flex-1">
        <div className="font-medium">{item.title}</div>
        {item.description && <div className="truncate text-muted-foreground">{item.description}</div>}
      </div>
      {item.action && (
        <SwankButton
          size="sm"
          onClick={() => {
            item.action?.onClick()
            toast.dismiss(item.id)
          }}
        >
          {item.action.label}
        </SwankButton>
      )}
      <SwankButton variant="ghost" size="icon-sm" aria-label="Dismiss" onClick={() => toast.dismiss(item.id)} className="-mr-1.5">
        <X />
      </SwankButton>
    </li>
  )
}

export function Toaster({ className }: { className?: string }) {
  const list = React.useSyncExternalStore(
    subscribe,
    () => toasts,
    () => none
  )
  const [fanned, setFanned] = React.useState(false)
  return (
    <ol
      aria-live="polite"
      aria-label="Notifications"
      onPointerEnter={() => setFanned(true)}
      onPointerLeave={() => setFanned(false)}
      onFocus={() => setFanned(true)}
      onBlur={() => setFanned(false)}
      className={cn("fixed right-4 bottom-4 z-50 h-14 w-80 max-w-[calc(100vw-2rem)]", list.length === 0 && "pointer-events-none", className)}
    >
      {list.map((item, i) => (
        <ToastCard key={item.id} item={item} depth={list.length - 1 - i} fanned={fanned} />
      ))}
    </ol>
  )
}
