"use client"

import * as React from "react"

import { Toaster } from "@/components/swank/toaster"
import { AppFrame } from "@/components/saas/app-frame"
import { ForgotPassword, ResetPassword, SignIn, SignUp } from "@/components/saas/auth-pages"
import { Checkout } from "@/components/saas/checkout"
import { Dashboard } from "@/components/saas/dashboard"
import { InvoicePage } from "@/components/saas/invoice"
import { Landing } from "@/components/saas/landing"
import { Legal } from "@/components/saas/legal"
import { NavProvider, type Nav } from "@/components/saas/nav"
import { Onboarding } from "@/components/saas/onboarding"
import { Pricing } from "@/components/saas/pricing"
import { ProjectPage } from "@/components/saas/project"
import { Projects } from "@/components/saas/projects"
import { SettingsPage } from "@/components/saas/settings"
import { Broken, NotFound } from "@/components/saas/states"
import { Team } from "@/components/saas/team"
import { product } from "@/lib/saas/config"

type Route = { title: string; Screen: React.ComponentType<{ id: string }>; /** Shows the sidebar and needs a session. */ framed?: boolean }

/** Every address of the app. ":id" takes one part of any text. */
const routes: Record<string, Route> = {
  "/": { title: product.tagline, Screen: Landing },
  "/pricing": { title: "Pricing", Screen: Pricing },
  "/terms": { title: "Terms", Screen: () => <Legal page="terms" /> },
  "/privacy": { title: "Privacy", Screen: () => <Legal page="privacy" /> },
  "/sign-in": { title: "Sign in", Screen: SignIn },
  "/sign-up": { title: "Create an account", Screen: SignUp },
  "/forgot-password": { title: "Forgot password", Screen: ForgotPassword },
  "/reset-password": { title: "New password", Screen: ResetPassword },
  "/onboarding": { title: "Set up", Screen: Onboarding },
  "/dashboard": { title: "Dashboard", Screen: Dashboard, framed: true },
  "/projects": { title: "Projects", Screen: Projects, framed: true },
  "/projects/:id": { title: "Project", Screen: ProjectPage, framed: true },
  "/team": { title: "Team", Screen: Team, framed: true },
  "/settings": { title: "Settings", Screen: () => <SettingsPage section="profile" />, framed: true },
  "/settings/:id": { title: "Settings", Screen: ({ id }) => <SettingsPage section={id} />, framed: true },
  "/checkout": { title: "Checkout", Screen: Checkout, framed: true },
  "/invoices/:id": { title: "Invoice", Screen: InvoicePage },
}

const match = (path: string) => {
  const clean = path.replace(/\/+$/, "") || "/"
  if (routes[clean] && !clean.includes(":")) return { route: routes[clean], id: "" }
  const cut = clean.lastIndexOf("/")
  const route = routes[`${clean.slice(0, cut)}/:id`]
  return route && { route, id: clean.slice(cut + 1) }
}

const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  addEventListener("popstate", listener)
  return () => {
    listeners.delete(listener)
    removeEventListener("popstate", listener)
  }
}

/** A tiny router on the browser's own history. */
function useBrowserNav(): Nav {
  const path = React.useSyncExternalStore(subscribe, () => location.pathname, () => "/")
  return React.useMemo(
    () => ({
      path,
      go: (to, { replace = false } = {}) => {
        history[replace ? "replaceState" : "pushState"](null, "", to)
        listeners.forEach((listener) => listener())
        scrollTo(0, 0)
      },
      href: (to) => to,
      param: (name) => new URLSearchParams(location.search).get(name),
    }),
    [path]
  )
}

/** The whole product as one component, for apps without a router of their own, such as a new Vite project. */
export function SaasApp() {
  return <SaasScreens nav={useBrowserNav()} />
}

/** The same with a router you bring. */
export function SaasScreens({ nav }: { nav: Nav }) {
  const found = match(nav.path)
  const title = found?.route.title ?? "Not found"
  React.useEffect(() => {
    document.title = `${title} · ${product.name}`
  }, [title])
  const screen = found ? <found.route.Screen key={nav.path} id={found.id} /> : <NotFound />
  return (
    <NavProvider nav={nav}>
      {/* Screen readers hear where a link went, because the page itself never reloads. */}
      <p aria-live="polite" className="sr-only">
        {title}
      </p>
      <Boundary key={nav.path === "/" ? "/" : undefined}>{found?.route.framed ? <AppFrame>{screen}</AppFrame> : screen}</Boundary>
      <Toaster />
    </NavProvider>
  )
}

class Boundary extends React.Component<{ children: React.ReactNode }, { broken: boolean }> {
  state = { broken: false }
  static getDerivedStateFromError() {
    return { broken: true }
  }
  render() {
    return this.state.broken ? <Broken onRetry={() => this.setState({ broken: false })} /> : this.props.children
  }
}
