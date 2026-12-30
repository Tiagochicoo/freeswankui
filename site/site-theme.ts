import * as React from "react"

/** The theme someone switched on for the whole site. It is kept as ready CSS, so no page has to load the studio to show it. */
export type SiteTheme = { name: string; /** The part of the studio link after the question mark. */ query: string; css: string }

const key = "site-theme"
const listeners = new Set<() => void>()
let current = read()

function read(): SiteTheme | undefined {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "") ?? undefined
  } catch {
    return undefined
  }
}

/** index.html adds the same element before the first paint. The studio's own preview frames keep the theme they were given. */
function apply() {
  if (document.documentElement.dataset.studio !== undefined) return
  let style = document.getElementById(key)
  if (!style) {
    if (!current) return
    style = document.createElement("style")
    style.id = key
    document.head.append(style)
  }
  style.textContent = current?.css ?? ""
}

export function setSiteTheme(theme: SiteTheme | undefined) {
  current = theme
  try {
    if (theme) localStorage.setItem(key, JSON.stringify(theme))
    else localStorage.removeItem(key)
  } catch {
    // Storage can be blocked. The theme still shows on this page.
  }
  apply()
  listeners.forEach((listener) => listener())
}

// Fires in other tabs, and in the preview frames on this page.
addEventListener("storage", (event) => {
  if (event.key !== key && event.key !== null) return
  current = read()
  apply()
  listeners.forEach((listener) => listener())
})

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const useSiteTheme = () => React.useSyncExternalStore(subscribe, () => current)

/** Works the CSS out again, because a new version of the site can have new font files or better colors. */
export async function refreshSiteTheme() {
  if (!current || window !== top) return
  const { query, name } = current
  const [{ fromParams }, { siteCss }] = await Promise.all([import("./studio/theme.ts"), import("./studio/fonts.ts")])
  const css = siteCss(fromParams(new URLSearchParams(query)))
  if (current?.query === query && css !== current.css) setSiteTheme({ name, query, css })
}
