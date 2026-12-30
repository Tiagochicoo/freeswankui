import * as React from "react"

export type Route = { path: string[]; params: URLSearchParams }

const read = (): Route => {
  const [path, query] = location.hash.replace(/^#\/?/, "").split("?")
  return { path: path.split("/").filter(Boolean), params: new URLSearchParams(query) }
}

const listeners = new Set<() => void>()

/** Swaps the query in the address without adding a history entry. */
export function setParams(changes: Record<string, string | undefined>) {
  const { path, params } = read()
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value)
    else params.delete(key)
  }
  const query = params.toString()
  history.replaceState(null, "", `#/${path.join("/")}${query ? `?${query}` : ""}`)
  listeners.forEach((listener) => listener())
}

/** Hash routes work on GitHub Pages without a server. Links start at the top, Back returns to where you were. */
export function useRoute() {
  const [route, setRoute] = React.useState(read)
  React.useEffect(() => {
    const positions = new Map<string, number>()
    let current = location.hash
    let clicked = false
    const update = () => setRoute(read())
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest?.('a[href^="#/"]')) clicked = true
    }
    const onScroll = () => positions.set(current, scrollY)
    const onHash = () => {
      const top = clicked ? 0 : (positions.get(location.hash) ?? 0)
      clicked = false
      current = location.hash
      update()
      requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(0, top)))
    }
    listeners.add(update)
    addEventListener("click", onClick)
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("hashchange", onHash)
    return () => {
      listeners.delete(update)
      removeEventListener("click", onClick)
      removeEventListener("scroll", onScroll)
      removeEventListener("hashchange", onHash)
    }
  }, [])
  return route
}
