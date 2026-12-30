"use client"

import * as React from "react"

const cache = new Map<string, unknown>()
const errors = new Map<string, string>()
const listeners = new Set<() => void>()
let paint = 0
let round = 0

const publish = () => {
  paint++
  listeners.forEach((listener) => listener())
}
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/** Loads everything on screen again. Old data stays visible until the new data is there, unless you pass true. */
export function refresh(forget = false) {
  if (forget) cache.clear()
  errors.clear()
  round++
  publish()
}

/** Changes what is on screen right away. Call `refresh` once the server has answered. */
export function preview<T>(key: string, change: (data: T) => T) {
  if (!cache.has(key)) return
  cache.set(key, change(cache.get(key) as T))
  publish()
}

/**
 * Loads data and keeps it for the next screen that asks for the same key.
 * Small on purpose. TanStack Query or SWR fit in its place.
 */
export function useData<T>(key: string, load: () => Promise<T>) {
  React.useSyncExternalStore(subscribe, () => paint, () => 0)
  const turn = React.useSyncExternalStore(subscribe, () => round, () => 0)
  const loader = React.useRef(load)
  React.useEffect(() => {
    loader.current = load
  })
  React.useEffect(() => {
    const started = turn
    loader.current().then(
      (data) => {
        // An answer to an older question must not replace a newer one.
        if (started !== round) return
        cache.set(key, data)
        errors.delete(key)
        publish()
      },
      (error: unknown) => {
        if (started !== round) return
        errors.set(key, error instanceof Error ? error.message : "Something went wrong.")
        publish()
      }
    )
  }, [key, turn])
  const data = cache.get(key) as T | undefined
  return { data, error: data === undefined ? errors.get(key) : undefined }
}
