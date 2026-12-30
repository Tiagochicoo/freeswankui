"use client"

import * as React from "react"
import { Bell, CreditCard, Ellipsis, FolderKanban, Globe, LayoutDashboard, LogOut, Plus, Search, Settings, UserRound, Users } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { CommandMenu, type Command } from "@/components/swank/command-menu"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { EmptyState } from "@/components/swank/empty-state"
import { IconButton } from "@/components/swank/icon-button"
import { Popover } from "@/components/swank/popover"
import { Skeleton } from "@/components/swank/skeleton"
import { SwankButton } from "@/components/swank/button"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { act } from "@/components/saas/act"
import { BrandMark } from "@/components/saas/brand"
import { AppLink, useNav } from "@/components/saas/nav"
import { ProjectDialog } from "@/components/saas/project-dialog"
import { SampleMenu } from "@/components/saas/sample-menu"
import { api } from "@/lib/saas/api"
import { auth, useSession } from "@/lib/saas/auth"
import { planOf } from "@/lib/saas/config"
import { ago } from "@/lib/saas/format"
import { useData } from "@/lib/saas/use-data"
import { cn } from "@/lib/utils"

const NewProjectContext = React.createContext(() => {})
/** Opens the form for a new project from any screen. */
export const useNewProject = () => React.useContext(NewProjectContext)

/**
 * Sends people without a session to the sign-in page. This only keeps the screens tidy.
 * Your server has to protect the data itself, see lib/saas/auth.ts.
 */
export function SignedIn({ children }: { children: React.ReactNode }) {
  const session = useSession()
  const nav = useNav()
  const to = session === null ? `/sign-in?next=${encodeURIComponent(nav.path)}` : session && !session.ready ? "/onboarding" : undefined
  const { go } = nav
  const move = React.useRef(go)
  React.useEffect(() => {
    move.current = go
  })
  React.useEffect(() => {
    if (to) move.current(to, { replace: true })
  }, [to])
  if (!session?.ready)
    return (
      <div role="status" aria-label="Loading" className="flex min-h-dvh items-center justify-center bg-background">
        <BrandMark className="size-9 motion-safe:animate-pulse" />
      </div>
    )
  return children
}

const titles: Record<string, string> = { dashboard: "Dashboard", projects: "Projects", team: "Team", settings: "Settings", checkout: "Checkout" }
const settingTitles: Record<string, string> = { profile: "Profile", workspace: "Workspace", notifications: "Notifications", billing: "Billing" }

/** The sidebar, the top bar and everything that can open from any screen. */
export function AppFrame({ children }: { children: React.ReactNode }) {
  return (
    <SignedIn>
      <Frame>{children}</Frame>
    </SignedIn>
  )
}

function Frame({ children }: { children: React.ReactNode }) {
  const nav = useNav()
  const session = useSession()
  const { data: workspace } = useData("workspace", api.workspace)
  const { data: projects } = useData("projects", api.projects)
  const [menu, setMenu] = React.useState(false)
  const [creating, setCreating] = React.useState(false)
  const newProject = React.useCallback(() => setCreating(true), [])
  const top = React.useRef<HTMLDivElement>(null)

  const [area = "", part = ""] = nav.path.split("/").filter(Boolean)
  const billing = area === "checkout" || part === "billing"
  const active = billing ? "Billing" : (titles[area] ?? "")

  React.useEffect(() => {
    top.current?.closest("main")?.scrollTo(0, 0)
  }, [nav.path])

  const open = projects?.filter((project) => project.status !== "Done") ?? []
  const sections: NavSection[] = [
    {
      items: [
        { label: "Dashboard", icon: LayoutDashboard, href: nav.href("/dashboard") },
        { label: "Projects", icon: FolderKanban, href: nav.href("/projects"), badge: open.length || undefined },
        { label: "Team", icon: Users, href: nav.href("/team") },
      ],
    },
    {
      label: "Workspace",
      items: [
        { label: "Settings", icon: Settings, href: nav.href("/settings/profile") },
        { label: "Billing", icon: CreditCard, href: nav.href("/settings/billing") },
      ],
    },
  ]

  const signOut = async () => {
    await auth.signOut()
    nav.go("/")
  }

  const crumbs =
    area === "projects" && part
      ? [{ label: "Projects", href: nav.href("/projects") }, { label: projects?.find((project) => project.id === part)?.name ?? "Project" }]
      : area === "checkout"
        ? [{ label: "Billing", href: nav.href("/settings/billing") }, { label: "Checkout" }]
        : area === "settings"
          ? [{ label: "Settings", href: nav.href("/settings/profile") }, { label: settingTitles[part || "profile"] ?? "Not found" }]
          : [{ label: titles[area] ?? "Not found" }]

  const commands: Command[] = [
    ...sections.flatMap((section) => section.items).map((item) => ({ group: "Go to", label: item.label, icon: item.icon && <item.icon />, onSelect: () => nav.go(paths[item.label]) })),
    { group: "Do", label: "New project", icon: <Plus />, onSelect: newProject },
    { group: "Do", label: "Invite people", icon: <Users />, onSelect: () => nav.go("/team?invite=1") },
    { group: "Do", label: "Sign out", icon: <LogOut />, onSelect: signOut },
    ...(projects ?? []).map((project) => ({ group: "Projects", label: project.name, detail: project.client, icon: <FolderKanban />, onSelect: () => nav.go(`/projects/${project.id}`) })),
  ]

  const plan = workspace && planOf(workspace.plan)
  const full = plan && open.length >= plan.projects

  return (
    <NewProjectContext value={newProject}>
      <AppShell
        title={<Breadcrumb items={crumbs} />}
        sidebar={
          <AppSidebar
            workspace={{ name: workspace?.name ?? "Loading", mark: <BrandMark className="size-6!" /> }}
            sections={sections}
            active={active}
            onSearch={() => setMenu(true)}
            footer={
              plan ? (
                <div className="rounded-xl bg-background p-3 text-xs shadow-xs ring-1 ring-border/70 dark:bg-foreground/5">
                  <div className="flex justify-between gap-2">
                    <span className="font-medium">{plan.name} plan</span>
                    <span className="text-muted-foreground tabular-nums">
                      {open.length} of {plan.projects}
                    </span>
                  </div>
                  <span role="meter" aria-label="Open projects" aria-valuemin={0} aria-valuemax={plan.projects} aria-valuenow={open.length} className="mt-2 block h-1.5 overflow-hidden rounded-full bg-foreground/10">
                    <span className={cn("block h-full rounded-full transition-[width] duration-500", full ? "bg-amber-500" : "bg-brand-600 dark:bg-brand-500")} style={{ width: `${Math.min(100, (open.length / plan.projects) * 100)}%` }} />
                  </span>
                  <p className="mt-2 text-muted-foreground">
                    {full ? "No room for another project." : "Open projects."}{" "}
                    {plan.id !== "agency" && (
                      <AppLink to="/settings/billing" className="relative font-medium text-foreground underline underline-offset-3 after:absolute after:-inset-2 focus-visible:outline-2 focus-visible:outline-ring">
                        Get more
                      </AppLink>
                    )}
                  </p>
                </div>
              ) : (
                <Skeleton className="h-20 rounded-xl" />
              )
            }
            user={{
              name: session?.name || "You",
              detail: session?.email,
              action: (
                <DropdownMenu
                  label="Your account"
                  placement="top-end"
                  trigger={<Ellipsis />}
                  triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": "Your account" }}
                  items={[
                    { label: "Profile", icon: <UserRound />, onSelect: () => nav.go("/settings/profile") },
                    { label: "Notifications", icon: <Bell />, onSelect: () => nav.go("/settings/notifications") },
                    { label: "Website", icon: <Globe />, onSelect: () => nav.go("/") },
                    "separator",
                    { label: "Sign out", icon: <LogOut />, onSelect: signOut },
                  ]}
                />
              ),
            }}
          />
        }
        actions={
          <>
            <SampleMenu />
            <IconButton small label="Search" keys="mod+k" onClick={() => setMenu(true)} className="lg:hidden">
              <Search />
            </IconButton>
            <Notices />
            <ThemeToggle />
          </>
        }
      >
        <div ref={top}>{children}</div>
      </AppShell>
      <CommandMenu commands={commands} open={menu} onOpenChange={setMenu} />
      <ProjectDialog open={creating} onOpenChange={setCreating} />
    </NewProjectContext>
  )
}

const paths: Record<string, string> = { Dashboard: "/dashboard", Projects: "/projects", Team: "/team", Settings: "/settings/profile", Billing: "/settings/billing" }

function Notices() {
  const nav = useNav()
  const { data: notices, error } = useData("notices", api.notices)
  const fresh = notices?.filter((notice) => !notice.read).length ?? 0
  return (
    <Popover
      label="Notifications"
      placement="bottom-end"
      trigger={
        <>
          <Bell />
          {fresh > 0 && <span aria-hidden className="absolute top-1 right-1 size-2 rounded-full bg-brand-600 ring-2 ring-background dark:bg-brand-500" />}
        </>
      }
      triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": fresh ? `Notifications, ${fresh} new` : "Notifications" }}
      className="w-84 p-0"
    >
      {(close) => (
        <>
          <div className="flex h-11 items-center justify-between border-b border-foreground/8 pr-2 pl-4">
            <h2 className="font-semibold">Notifications</h2>
            {fresh > 0 && (
              <SwankButton variant="ghost" size="sm" onClick={() => void act(api.readNotices())}>
                Mark all as read
              </SwankButton>
            )}
          </div>
          {notices?.length ? (
            <ul className="max-h-80 overflow-y-auto p-1.5">
              {notices.map((notice) => (
                <li key={notice.id}>
                  <AppLink
                    to={notice.to}
                    onClick={() => close()}
                    className="flex gap-3 rounded-lg px-2.5 py-2 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                  >
                    <span aria-hidden className={cn("mt-1.5 size-2 shrink-0 rounded-full", notice.read ? "bg-transparent" : "bg-brand-600 dark:bg-brand-500")} />
                    <span className="min-w-0">
                      <span className="block font-medium">
                        {notice.title}
                        {!notice.read && <span className="sr-only">, new</span>}
                      </span>
                      <span className="block text-pretty text-muted-foreground">{notice.text}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{ago(notice.at, new Date())}</span>
                    </span>
                  </AppLink>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={<Bell />} title={error ? "This did not load" : notices ? "All quiet" : "Loading"} description={error ?? "Late tasks and hour warnings show up here."} className="py-8" />
          )}
          {nav.path !== "/settings/notifications" && (
            <div className="border-t border-foreground/8 p-1.5">
              <SwankButton
                variant="ghost"
                className="w-full"
                onClick={() => {
                  close()
                  nav.go("/settings/notifications")
                }}
              >
                Choose what you hear about
              </SwankButton>
            </div>
          )}
        </>
      )}
    </Popover>
  )
}
