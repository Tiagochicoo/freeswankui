"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"

import { Toaster } from "@/components/swank/toaster"
import { NavProvider, type Nav } from "@/components/saas/nav"

/** Connects the screens to the Next.js router. */
export function NextNav({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const path = usePathname()
  const nav = React.useMemo<Nav>(
    () => ({
      path,
      go: (to, { replace = false } = {}) => router[replace ? "replace" : "push"](to),
      href: (to) => to,
      param: (name) => new URLSearchParams(window.location.search).get(name),
      prefetch: (to) => router.prefetch(to),
    }),
    [path, router]
  )
  return (
    <NavProvider nav={nav}>
      {children}
      <Toaster />
    </NavProvider>
  )
}
