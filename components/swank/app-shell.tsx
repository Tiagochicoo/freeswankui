"use client"

import * as React from "react"
import { ChevronRight, PanelLeft, PanelRight, Search, X, type LucideIcon } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { BreadcrumbNav, type Crumb } from "@/components/swank/breadcrumb"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type NavItem = {
  label: string
  icon?: LucideIcon
  badge?: React.ReactNode
  /** Puts the icon in a small colored tile. Pass a background class, such as "bg-violet-500". */
  tint?: string
  /** Makes the row a link, so it can open in a new tab. */
  href?: string
  items?: NavItem[]
}

export type NavSection = { label?: string; items: NavItem[] }

export type AppSidebarProps = {
  workspace: { name: string; mark: React.ReactNode; plan?: string; tint?: string }
  sections: NavSection[]
  active: string
  onSelect?: (label: string) => void
  onSearch?: () => void
  user?: { name: string; detail?: string; action?: React.ReactNode }
  footer?: React.ReactNode
  className?: string
}

export function AppSidebar({ workspace, sections, active, onSelect, onSearch, user, footer, className }: AppSidebarProps) {
  return (
    <div className={cn("flex h-full w-60 flex-col bg-sidebar text-sidebar-foreground", className)}>
      <div className="flex h-13 shrink-0 items-center gap-2 px-4">
        <span
          aria-hidden
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-md [&_svg]:size-3.5",
            workspace.tint
              ? cn("bg-linear-to-b from-white/25 to-white/0 text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)]", workspace.tint)
              : "bg-primary text-primary-foreground"
          )}
        >
          {workspace.mark}
        </span>
        <span className="truncate text-[13px] font-medium">{workspace.name}</span>
        {workspace.plan && (
          <span className="rounded-[min(5px,var(--radius,5px))] px-1 text-[10px] leading-4 font-medium tracking-wide ring-1 ring-border text-muted-foreground uppercase">
            {workspace.plan}
          </span>
        )}
        {onSearch && (
          <SwankButton variant="ghost" size="icon-sm" aria-label="Search" onClick={onSearch} className="ml-auto">
            <Search />
          </SwankButton>
        )}
      </div>
      <nav aria-label="Main" className="min-h-0 flex-1 space-y-4 overflow-y-auto px-2 pt-1 pb-4">
        {sections.map((section, i) => (
          <div key={section.label ?? i}>
            {section.label && <div className="px-2 pb-1 text-[11px] leading-5 text-muted-foreground">{section.label}</div>}
            <ul className="space-y-px">
              {section.items.map((item) => (
                <SidebarItem key={item.label} item={item} active={active} onSelect={onSelect} />
              ))}
            </ul>
          </div>
        ))}
      </nav>
      {footer && <div className="shrink-0 px-3 pb-3">{footer}</div>}
      {user && (
        <div className="flex shrink-0 items-center gap-2.5 border-t border-border/70 px-4 py-3">
          <SwankAvatar name={user.name} />
          <div className="min-w-0 leading-4">
            <div className="truncate text-[13px] font-medium">{user.name}</div>
            {user.detail && <div className="truncate text-xs text-muted-foreground">{user.detail}</div>}
          </div>
          {user.action && <div className="ml-auto">{user.action}</div>}
        </div>
      )}
    </div>
  )
}

function SidebarItem({ item, active, onSelect }: { item: NavItem; active: string; onSelect?: (label: string) => void }) {
  const [open, setOpen] = React.useState(() => Boolean(item.items?.some((child) => child.label === active)))
  const current = item.label === active
  const Icon = item.icon
  const link = item.href !== undefined && !item.items
  const Row = link ? "a" : "button"
  return (
    <li>
      <Row
        {...(link ? { href: item.href } : { type: "button" as const, "aria-expanded": item.items ? open : undefined })}
        aria-current={current ? "page" : undefined}
        onClick={() => (item.items ? setOpen(!open) : onSelect?.(item.label))}
        className={cn(
          "flex h-8 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 text-left text-[13px] text-foreground/75 pointer-coarse:h-10 outline-none transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
          current &&
            "bg-foreground/7 font-medium text-foreground group-data-[variant=inset]/shell:bg-background group-data-[variant=inset]/shell:shadow-xs group-data-[variant=inset]/shell:ring-1 group-data-[variant=inset]/shell:ring-border/70 dark:group-data-[variant=inset]/shell:bg-input/50"
        )}
      >
        {Icon &&
          (item.tint ? (
            <span aria-hidden className={cn("flex size-4 shrink-0 items-center justify-center rounded-[min(5px,var(--radius,5px))] text-white", item.tint)}>
              <Icon className="size-2.5" strokeWidth={2.5} />
            </span>
          ) : (
            <Icon aria-hidden className={cn("size-4 shrink-0", current ? "text-foreground" : "text-muted-foreground")} />
          ))}
        <span className="truncate">{item.label}</span>
        {item.badge !== undefined && <span className="ml-auto text-xs font-normal text-muted-foreground tabular-nums">{item.badge}</span>}
        {item.items && <ChevronRight aria-hidden className={cn("ml-auto size-3.5 text-muted-foreground transition-[rotate]", open && "rotate-90")} />}
      </Row>
      {item.items && open && (
        <ul className="my-px ml-4 space-y-px border-l border-border pl-2">
          {item.items.map((child) => (
            <SidebarItem key={child.label} item={child} active={active} onSelect={onSelect} />
          ))}
        </ul>
      )}
    </li>
  )
}

export type AppShellProps = {
  sidebar: React.ReactNode
  /** Left side of the top bar, usually a breadcrumb. */
  title: React.ReactNode
  actions?: React.ReactNode
  /** A right-hand panel. Below the xl breakpoint a button in the top bar opens it as a sheet. */
  aside?: React.ReactNode
  /** Names the panel and its button. */
  asideLabel?: string
  /** Set both to open the sheet yourself, for example when someone picks a row. They do nothing from the xl breakpoint. */
  asideOpen?: boolean
  onAsideOpenChange?: (open: boolean) => void
  /** "inset" lifts the content onto a rounded card over the sidebar color. */
  variant?: "flush" | "inset"
  /** Sits above the card in the inset variant, such as a row of tabs. */
  top?: React.ReactNode
  children: React.ReactNode
  className?: string
}

/** Sidebar, top bar and content. The sidebar becomes a drawer below the lg breakpoint. */
export function AppShell({
  sidebar,
  title,
  actions,
  aside,
  asideLabel = "Details",
  asideOpen,
  onAsideOpenChange,
  variant = "flush",
  top,
  children,
  className,
}: AppShellProps) {
  const drawer = React.useRef<HTMLDialogElement>(null)
  const side = React.useRef<HTMLElement>(null)
  const sheet = React.useRef<HTMLDialogElement>(null)
  const [ownOpen, setOwnOpen] = React.useState(false)
  const showAside = Boolean(aside) && (asideOpen ?? ownOpen)
  const setAside = (open: boolean) => {
    setOwnOpen(open)
    onAsideOpenChange?.(open)
  }
  React.useEffect(() => {
    const wide = window.matchMedia("(min-width: 80rem)")
    const sync = () => {
      if (!showAside || wide.matches) sheet.current?.close()
      else if (!sheet.current?.open) sheet.current?.showModal()
    }
    sync()
    wide.addEventListener("change", sync)
    return () => wide.removeEventListener("change", sync)
  }, [showAside])
  const [collapsed, setCollapsed] = React.useState(false)
  const [width, setWidth] = React.useState(0)
  const toggle = () => {
    if (window.matchMedia("(min-width: 64rem)").matches) {
      setWidth(side.current?.offsetWidth ?? 0)
      setCollapsed(!collapsed)
    } else drawer.current?.showModal()
  }
  const inset = variant === "inset"
  return (
    <div
      data-variant={variant}
      className={cn("group/shell flex h-dvh overflow-hidden text-sm text-foreground", inset ? "bg-sidebar" : "bg-background", className)}
    >
      <aside
        ref={side}
        inert={collapsed}
        className={cn(
          "hidden shrink-0 overflow-hidden transition-[margin] duration-300 ease-[cubic-bezier(0.25,1,0.4,1)] motion-reduce:transition-none lg:block",
          !inset && "border-r border-border/70"
        )}
        style={{ marginLeft: collapsed ? -width : 0 }}
      >
        {sidebar}
      </aside>
      <dialog
        ref={drawer}
        aria-label="Navigation"
        onClick={(event) => {
          const target = event.target as HTMLElement
          const leaf = target.closest("a, button")
          // Rows that open a list, and buttons that open a menu, leave the drawer as it is.
          if (target === drawer.current || (leaf && !leaf.matches("[aria-expanded], [aria-haspopup]"))) drawer.current?.close()
        }}
        className="m-0 h-dvh max-h-none w-fit max-w-[85vw] -translate-x-full overflow-hidden bg-sidebar shadow-[0_0_40px_rgb(0_0_0/0.25)] transition-[translate,overlay,display] transition-discrete duration-250 ease-[cubic-bezier(0.25,1,0.4,1)] backdrop:bg-black/0 backdrop:transition-[background-color,overlay,display] backdrop:duration-250 backdrop:transition-discrete open:translate-x-0 open:backdrop:bg-black/40 motion-reduce:transition-none lg:hidden starting:open:-translate-x-full starting:open:backdrop:bg-black/0"
      >
        {sidebar}
      </dialog>
      <div className={cn("flex min-w-0 flex-1 flex-col", inset && "lg:p-2", inset && !collapsed && "lg:pl-0")}>
        {inset && top && <div className="flex shrink-0 max-lg:px-3 max-lg:pt-2 lg:pb-2">{top}</div>}
        <div className={cn("flex min-h-0 flex-1 bg-background", inset && "overflow-hidden lg:rounded-2xl lg:shadow-xs lg:ring-1 lg:ring-border/70")}>
          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex h-13 shrink-0 items-center gap-2 border-b border-border/70 px-3 sm:px-4">
              <SwankButton variant="ghost" size="icon-sm" aria-label="Toggle sidebar" onClick={toggle}>
                <PanelLeft />
              </SwankButton>
              <div className="-mx-1 min-w-0 flex-1 truncate px-1 py-2.5 text-[13px]">{title}</div>
              <div className="flex shrink-0 items-center gap-1.5">
                {actions}
                {aside && (
                  <SwankButton variant="ghost" size="icon-sm" aria-label={asideLabel} onClick={() => setAside(true)} className="xl:hidden">
                    <PanelRight />
                  </SwankButton>
                )}
              </div>
            </header>
            {/* Positioned, so hidden text inside scrolls with it and never stretches the page. */}
            <main className="relative min-h-0 flex-1 overflow-y-auto">{children}</main>
          </div>
          {aside && <aside className="hidden w-80 shrink-0 border-l border-border/70 xl:block">{aside}</aside>}
        </div>
      </div>
      <dialog
        ref={sheet}
        aria-label={asideLabel}
        onClose={(event) => event.target === event.currentTarget && setAside(false)}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-none translate-x-full overflow-hidden bg-transparent text-foreground transition-[translate,overlay,display] transition-discrete duration-250 ease-[cubic-bezier(0.25,1,0.4,1)] backdrop:bg-black/0 backdrop:transition-[background-color,overlay,display] backdrop:duration-250 backdrop:transition-discrete open:flex open:translate-x-0 open:backdrop:bg-black/40 motion-reduce:transition-none xl:hidden starting:open:translate-x-full starting:open:backdrop:bg-black/0"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => setAside(false)}
          className="group flex min-w-12 flex-1 cursor-pointer justify-end px-2 py-3 text-white outline-none"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-black/40 group-focus-visible:ring-2 group-focus-visible:ring-white">
            <X aria-hidden className="size-4" />
          </span>
        </button>
        <div className="relative h-full w-96 max-w-[calc(100vw-3rem)] shrink-0 bg-background shadow-[0_0_40px_rgb(0_0_0/0.25)]">
          {showAside && aside}
        </div>
      </dialog>
    </div>
  )
}

export type BreadcrumbProps = { items: (string | Crumb)[]; onNavigate?: (item: Crumb) => void; className?: string }

/** The trail for the top bar. On a phone only the current page is left. */
export function Breadcrumb({ items, onNavigate, className }: BreadcrumbProps) {
  return (
    <BreadcrumbNav
      items={items.map((item) => (typeof item === "string" ? { label: item } : item))}
      onNavigate={onNavigate}
      className={cn("max-sm:[&_li:not(:last-child)]:hidden", className)}
    />
  )
}
