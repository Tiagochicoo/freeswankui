import * as React from "react"
import { createRoot } from "react-dom/client"

import { demos, find, pages } from "./catalog"
import { useRoute } from "./router"
import { refreshSiteTheme } from "./site-theme"
import { Stage, stages } from "./stage"
import { Boundary, LinkButton, ThemeProvider } from "./ui"
import "./index.css"

const Landing = React.lazy(() => import("./landing").then((m) => ({ default: m.Landing })))
const Browse = React.lazy(() => import("./browse").then((m) => ({ default: m.Browse })))
const DocsShell = React.lazy(() => import("./shell").then((m) => ({ default: m.DocsShell })))
const Guide = React.lazy(async () => {
  const { guides } = await import("./guides")
  return { default: ({ name }: { name: string }) => React.createElement(guides[name].Guide) }
})
const LiveStarter = React.lazy(() => import("./live").then((m) => ({ default: m.LiveStarter })))
const Starter = React.lazy(() => import("./starter").then((m) => ({ default: m.Starter })))
const Detail = React.lazy(() => import("./detail").then((m) => ({ default: m.Detail })))

const Studio = React.lazy(() => import("./studio/studio").then((m) => ({ default: m.Studio })))
const Kit = React.lazy(() => import("./studio/kit").then((m) => ({ default: m.Kit })))

const guideTitles: Record<string, string | undefined> = { installation: "Installation", theming: "Theming" }

function Screen() {
  const { path, params } = useRoute()
  const [section, name] = path
  const guide = section === "docs" ? guideTitles[name] : undefined
  const item = find(name ?? "")
  const starter = section === "starters" && name === "saas-starter"

  React.useEffect(() => {
    // The starter app names its own pages.
    if (section === "live") return
    const page = item?.title ?? guide ?? (starter ? "SaaS starter" : undefined) ?? (section === "components" ? "Components" : section === "studio" ? "Theme studio" : undefined)
    document.title = page ? `${page} · FreeSwankUI` : "FreeSwankUI: free shadcn pages and components"
  }, [item, guide, section, starter])

  if (section === "preview" && name === "studio-kit") return <Kit />
  if (section === "studio") return <Studio params={params} />
  if (section === "live" && name === "saas-starter") return <LiveStarter path={path.slice(2)} params={params} />
  if (section === "preview" && item) {
    const Page = pages[item.name]
    if (Page) return <Page />
    const Demo = demos[item.name]
    if (params.has("open") && stages[item.name]) return <Stage name={item.name}><React.Suspense><Demo /></React.Suspense></Stage>
    return <div className="flex min-h-dvh items-center justify-center p-4 sm:p-8"><Demo /></div>
  }
  const content =
    guide ? <Guide key={name} name={name} />
    : starter ? <Starter />
    : section === "components" && !name ? <Browse params={params} />
    : section === "components" && item ? <Detail key={item.name} item={item} />
    : null
  if (content) {
    return (
      <DocsShell current={`#/${path.join("/")}`} params={params}>
        <Boundary key={name}><React.Suspense>{content}</React.Suspense></Boundary>
      </DocsShell>
    )
  }
  if (section) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 text-center">
        <h1 className="text-2xl font-semibold tracking-[-0.03em]">This page doesn't exist</h1>
        <LinkButton look="primary" href="#/components">Browse the library</LinkButton>
      </div>
    )
  }
  return <Landing />
}

// A tab left open for days can ask for files that a newer version has replaced. Reloading gets the new version.
// Three a minute at most, so it never goes round in circles.
addEventListener("vite:preloadError", async (event) => {
  try {
    const recent = (JSON.parse(sessionStorage.getItem("reloads") ?? "[]") as number[]).filter((time) => Date.now() - time < 60_000)
    if (recent.length >= 3) return
    sessionStorage.setItem("reloads", JSON.stringify([...recent, Date.now()]))
  } catch {
    return
  }
  event.preventDefault()
  // Safari remembers a file that failed, even after a reload, until something else fetches it. Files that arrived have a timing entry.
  const arrived = new Set(performance.getEntriesByType("resource").map((entry) => entry.name))
  const links = document.querySelectorAll<HTMLLinkElement>("link[rel=modulepreload]")
  const missing = [...links].map((link) => link.href).filter((href) => !arrived.has(href))
  await Promise.race([Promise.allSettled(missing.map((href) => fetch(href))), new Promise((done) => setTimeout(done, 3000))])
  location.reload()
})

refreshSiteTheme()

createRoot(document.getElementById("root")!).render(
  <Boundary>
    <ThemeProvider>
      <React.Suspense>
        <Screen />
      </React.Suspense>
    </ThemeProvider>
  </Boundary>
)
