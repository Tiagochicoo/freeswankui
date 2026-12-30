import * as React from "react"

import { SaasScreens } from "@/components/saas/saas-app"
import type { Nav } from "@/components/saas/nav"
import { auth, useSession } from "@/lib/saas/auth"
import { LinkButton } from "./ui"

const root = "#/live/saas-starter"

/** The whole starter app, running inside the site. Its addresses live behind the hash, because GitHub Pages has no server. */
export function LiveStarter({ path, params }: { path: string[]; params: URLSearchParams }) {
  const inside = `/${path.join("/")}`
  const latest = React.useRef(params)
  React.useLayoutEffect(() => {
    latest.current = params
  })
  const nav = React.useMemo<Nav>(
    () => ({
      path: inside,
      go: (to, { replace = false } = {}) => {
        if (replace) location.replace(root + to)
        else location.hash = root + to
      },
      href: (to) => root + to,
      param: (name) => latest.current.get(name),
    }),
    [inside]
  )
  // Links from the docs carry "demo", so visitors skip the sample sign-in.
  const session = useSession()
  const [waiting, setWaiting] = React.useState(() => params.has("demo"))
  React.useEffect(() => {
    if (!waiting) return
    if (session?.ready) setWaiting(false)
    else if (session !== undefined) void auth.signIn("ana@studiomarlow.example", "sample")
  }, [waiting, session])
  return (
    <>
      {/* Room at the end of each page, so the button never covers the last row on a phone. */}
      <div className="contents max-md:[&_main]:pb-16">{!waiting && <SaasScreens nav={nav} />}</div>
      {!params.has("bare") && <LinkButton look="primary" href="#/starters/saas-starter" className="fixed right-4 bottom-4 z-40 h-9 rounded-full px-4 shadow-lg shadow-black/20 ring-1 ring-background/20 print:hidden">
        Get this app
      </LinkButton>}
    </>
  )
}
