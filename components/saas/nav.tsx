"use client"

import * as React from "react"

export type Nav = {
  /** The address inside the app, such as "/projects/puddle-shop". */
  path: string
  go: (to: string, options?: { replace?: boolean }) => void
  /** Turns an address inside the app into one for an `href`. */
  href: (to: string) => string
  /** Reads the query of the address. Call it in effects and handlers, or use `useParam` while rendering. */
  param: (name: string) => string | null
  /** Loads a page ahead of time, when someone points at its link. */
  prefetch?: (to: string) => void
}

const NavContext = React.createContext<Nav | null>(null)

/** The screens only know this small router, so they work in Next.js, in Vite and anywhere else. */
export function NavProvider({ nav, children }: { nav: Nav; children: React.ReactNode }) {
  const root = nav.href("/")
  /** The address of a plain link inside the app, or undefined for all other links. */
  const inside = (event: React.SyntheticEvent) => {
    const link = (event.target as Element).closest?.("a[href]")
    const address = link?.getAttribute("href")
    if (!link || !address?.startsWith(root) || address.startsWith("//") || link.hasAttribute("target") || link.hasAttribute("download")) return
    return `/${address.slice(root.length)}`
  }
  // Links move without a page load. New tabs still work.
  const onClick = (event: React.MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const to = inside(event)
    if (to === undefined) return
    event.preventDefault()
    nav.go(to)
  }
  const ahead = (event: React.SyntheticEvent) => {
    const to = nav.prefetch && inside(event)
    if (to) nav.prefetch?.(to)
  }
  return (
    <NavContext value={nav}>
      <div className="contents" onClick={onClick} onPointerOver={ahead} onFocus={ahead}>
        {children}
      </div>
    </NavContext>
  )
}

/** Only lets addresses inside the app through, so a link can't send people somewhere else after they sign in. */
export const insideOnly = (to: string | null) => (to && /^\/[^/\\]/.test(to) ? to : undefined)

export function useNav() {
  const nav = React.useContext(NavContext)
  if (!nav) throw new Error("Put this screen inside a NavProvider.")
  return nav
}

const never = () => () => {}
/** One value from the query of the address. Null until the page runs in the browser. */
export function useParam(name: string) {
  const { param } = useNav()
  return React.useSyncExternalStore(never, () => param(name), () => null)
}

export function AppLink({ to, ...props }: Omit<React.ComponentProps<"a">, "href"> & { to: string }) {
  return <a href={useNav().href(to)} {...props} />
}

/** A link that reads as part of a sentence. */
export function TextLink(props: React.ComponentProps<typeof AppLink>) {
  return (
    <AppLink
      {...props}
      className="relative rounded-sm font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors after:absolute after:-inset-x-1 after:-inset-y-2 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    />
  )
}
