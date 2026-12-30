import * as React from "react"
import { createRoot } from "react-dom/client"

import { demos, find, pages } from "./catalog"
import { useRoute } from "./router"
import { Boundary, LinkButton, ThemeProvider } from "./ui"
import "./index.css"

const Landing = React.lazy(() => import("./landing").then((m) => ({ default: m.Landing })))
const Browse = React.lazy(() => import("./browse").then((m) => ({ default: m.Browse })))
const Detail = React.lazy(() => import("./detail").then((m) => ({ default: m.Detail })))

function Screen() {
  const { path, params } = useRoute()
  const [section, name] = path
  const item = find(name ?? "")

  React.useEffect(() => {
    const page = item?.title ?? (section === "components" ? "Components" : undefined)
    document.title = page ? `${page} · FreeSwankUI` : "FreeSwankUI: free shadcn pages and components"
  }, [item, section])

  if (section === "preview" && item) {
    const Page = pages[item.name]
    if (Page) return <Page />
    const Demo = demos[item.name]
    return <div className="flex min-h-dvh items-center justify-center p-4 sm:p-8"><Demo /></div>
  }
  if (section === "components") {
    if (!name) return <Browse params={params} />
    if (item) return <Detail key={item.name} item={item} />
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

createRoot(document.getElementById("root")!).render(
  <Boundary>
    <ThemeProvider>
      <React.Suspense>
        <Screen />
      </React.Suspense>
    </ThemeProvider>
  </Boundary>
)
