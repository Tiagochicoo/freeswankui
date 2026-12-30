import * as React from "react"
import { createRoot } from "react-dom/client"

import { demos, find, pages } from "./catalog"
import { useRoute } from "./router"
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
const Detail = React.lazy(() => import("./detail").then((m) => ({ default: m.Detail })))

const guideTitles: Record<string, string | undefined> = { installation: "Installation", theming: "Theming" }

function Screen() {
  const { path, params } = useRoute()
  const [section, name] = path
  const guide = section === "docs" ? guideTitles[name] : undefined
  const item = find(name ?? "")

  React.useEffect(() => {
    const page = item?.title ?? guide ?? (section === "components" ? "Components" : undefined)
    document.title = page ? `${page} · FreeSwankUI` : "FreeSwankUI: free shadcn pages and components"
  }, [item, guide, section])

  if (section === "preview" && item) {
    const Page = pages[item.name]
    if (Page) return <Page />
    const Demo = demos[item.name]
    if (params.has("open") && stages[item.name]) return <Stage name={item.name}><React.Suspense><Demo /></React.Suspense></Stage>
    return <div className="flex min-h-dvh items-center justify-center p-4 sm:p-8"><Demo /></div>
  }
  const content =
    guide ? <Guide key={name} name={name} />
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
addEventListener("vite:preloadError", (event) => {
  try {
    if (Date.now() - Number(sessionStorage.getItem("reloaded")) < 30_000) return
    sessionStorage.setItem("reloaded", String(Date.now()))
  } catch {
    return
  }
  event.preventDefault()
  location.reload()
})

createRoot(document.getElementById("root")!).render(
  <Boundary>
    <ThemeProvider>
      <React.Suspense>
        <Screen />
      </React.Suspense>
    </ThemeProvider>
  </Boundary>
)
