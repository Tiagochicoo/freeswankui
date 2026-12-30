"use client"

import * as React from "react"
import { ChevronDown, Menu, X } from "lucide-react"

import { ActionLink } from "@/components/swank/action-link"
import { Collapse } from "@/components/swank/collapse"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type NavGroup = {
  label: string
  links: { title: string; text: string; href: string; icon: React.ReactNode }[]
  feature?: { title: string; text: string; href: string; art: React.ReactNode }
}

export function MegaNavbar({
  brand,
  groups,
  links = [],
  action,
  className,
}: {
  brand: React.ReactNode
  groups: NavGroup[]
  links?: { label: string; href: string }[]
  action: { label: string; href: string }
  className?: string
}) {
  const [open, setOpen] = React.useState<string>()
  const [menu, setMenu] = React.useState(false)
  const root = React.useRef<HTMLElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const later = (next?: string) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(next), next ? 60 : 180)
  }
  React.useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(undefined)
    }
    document.addEventListener("pointerdown", close)
    return () => {
      document.removeEventListener("pointerdown", close)
      clearTimeout(timer.current)
    }
  }, [])
  const group = groups.find((item) => item.label === open)
  const row = (link: NavGroup["links"][number]) => (
    <a
      key={link.title}
      href={link.href}
      className="flex gap-3 rounded-xl p-3 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background shadow-xs ring-1 ring-border/70 [&_svg]:size-4">
        {link.icon}
      </span>
      <span>
        <span className="block font-medium">{link.title}</span>
        <span className="block leading-5 text-muted-foreground">{link.text}</span>
      </span>
    </a>
  )
  return (
    <header
      ref={root}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || (!open && !menu)) return
        // Back to the button that opened it.
        root.current?.querySelector<HTMLElement>(open ? "nav [aria-expanded=true]" : "[aria-expanded=true]")?.focus()
        setOpen(undefined)
        setMenu(false)
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(undefined)
      }}
      className={cn("relative z-20 w-full border-b border-border/70 bg-background/90 text-[13px] backdrop-blur", className)}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-5">
        <span className="mr-6 flex items-center gap-2 text-base font-semibold tracking-[-0.03em]">{brand}</span>
        <nav aria-label="Main" className="hidden flex-1 items-center md:flex" onPointerLeave={(event) => event.pointerType === "mouse" && later()}>
          {groups.map((item) => (
            <button
              key={item.label}
              type="button"
              aria-expanded={open === item.label}
              onPointerEnter={(event) => event.pointerType === "mouse" && later(item.label)}
              onClick={() => {
                clearTimeout(timer.current)
                setOpen(open === item.label ? undefined : item.label)
              }}
              className="flex h-9 items-center gap-1 rounded-lg px-3 font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-expanded:bg-muted aria-expanded:text-foreground"
            >
              {item.label}
              <ChevronDown aria-hidden className={cn("size-3.5 transition-[rotate] duration-200", open === item.label && "rotate-180")} />
            </button>
          ))}
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex h-9 items-center rounded-lg px-3 font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
          {group && (
            <div onPointerEnter={() => clearTimeout(timer.current)} className="absolute inset-x-0 top-full pt-2">
              <div
                key={group.label}
                className="mx-auto grid max-w-3xl grid-cols-[1fr_240px] gap-3 rounded-3xl bg-popover p-3 shadow-xl ring-1 shadow-black/8 ring-border transition-[opacity,translate] duration-200 starting:-translate-y-1.5 starting:opacity-0"
              >
                <div className={cn("grid content-start gap-1", group.links.length > 3 && "grid-cols-2", !group.feature && "col-span-2")}>
                  {group.links.map(row)}
                </div>
                {group.feature && (
                  <a
                    href={group.feature.href}
                    className="group/f relative flex min-h-52 flex-col justify-end overflow-hidden rounded-2xl p-4 text-white outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span aria-hidden className="absolute inset-0 transition-[scale] duration-500 group-hover/f:scale-105">
                      {group.feature.art}
                    </span>
                    <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
                    <span className="relative font-medium">{group.feature.title}</span>
                    <span className="relative leading-5 text-white/80">{group.feature.text}</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ActionLink href={action.href} className="h-9 px-4 text-[13px]">
            {action.label}
          </ActionLink>
          <IconButton label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)} className="md:hidden">
            {menu ? <X /> : <Menu />}
          </IconButton>
        </div>
      </div>
      <Collapse open={menu} className="md:hidden">
        <nav aria-label="Menu" className="max-h-[calc(100svh-4rem)] space-y-5 overflow-y-auto border-t border-border/70 p-4">
          {groups.map((item) => (
            <div key={item.label}>
              <p className="px-3 pb-1 text-xs font-medium text-muted-foreground">{item.label}</p>
              {item.links.map(row)}
            </div>
          ))}
          <div className="border-t border-border/70 pt-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block rounded-xl px-3 py-2.5 font-medium outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </Collapse>
    </header>
  )
}
