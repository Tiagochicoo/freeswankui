"use client"

import * as React from "react"
import { Menu, X } from "lucide-react"

import { ActionLink } from "@/components/swank/action-link"
import { SiteFooter } from "@/components/swank/blocks/site-footer"
import { Collapse } from "@/components/swank/collapse"
import { SwankButton } from "@/components/swank/button"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { Brand } from "@/components/saas/brand"
import { AppLink, useNav } from "@/components/saas/nav"
import { useSession } from "@/lib/saas/auth"
import { product } from "@/lib/saas/config"
import { cn } from "@/lib/utils"

const links = [
  { label: "Product", to: "/" },
  { label: "Pricing", to: "/pricing" },
]

/** The header and footer of the public pages. */
export function SiteFrame({ children }: { children: React.ReactNode }) {
  const nav = useNav()
  const session = useSession()
  const [open, setOpen] = React.useState(false)
  const button = React.useRef<HTMLButtonElement>(null)
  const linkClass = "flex h-9 items-center rounded-lg px-3 font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:text-foreground"
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !open) return
          setOpen(false)
          button.current?.focus()
        }}
        className="sticky top-0 z-30 border-b border-border/60 bg-background/80 text-[13px] backdrop-blur-xl"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-5">
          <AppLink to="/" className="mr-5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            <Brand />
          </AppLink>
          <nav aria-label="Main" className="flex max-md:hidden">
            {links.map((link) => (
              <AppLink key={link.to} to={link.to} aria-current={nav.path === link.to ? "page" : undefined} className={linkClass}>
                {link.label}
              </AppLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1.5">
            <ThemeToggle className="max-sm:hidden" />
            {session ? (
              <ActionLink href={nav.href("/dashboard")} className="h-9 px-4 text-[13px]">
                Open dashboard
              </ActionLink>
            ) : (
              <>
                <AppLink to="/sign-in" className={cn(linkClass, "max-sm:hidden")}>
                  Sign in
                </AppLink>
                <ActionLink href={nav.href("/sign-up")} className="h-9 px-4 text-[13px]">
                  Start free
                </ActionLink>
              </>
            )}
            <SwankButton ref={button} variant="ghost" size="icon" aria-label={open ? "Close the menu" : "Open the menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden">
              {open ? <X /> : <Menu />}
            </SwankButton>
          </div>
        </div>
        <Collapse open={open} className="md:hidden">
          <nav aria-label="Menu" onClick={(event) => (event.target as Element).closest("a") && setOpen(false)} className="border-t border-border/60 p-3 text-base">
            {[...links, session ? { label: "Dashboard", to: "/dashboard" } : { label: "Sign in", to: "/sign-in" }].map((link) => (
              <AppLink key={link.to} to={link.to} className={cn(linkClass, "h-12 text-foreground")}>
                {link.label}
              </AppLink>
            ))}
          </nav>
        </Collapse>
      </header>
      <main>{children}</main>
      <SiteFooter
        brand={<Brand />}
        text={product.description}
        wordmark={product.name}
        legal={`© ${product.name}. A sample company, made with FreeSwankUI.`}
        columns={[
          { title: "Product", links: [{ label: "Overview", href: nav.href("/") }, { label: "Pricing", href: nav.href("/pricing") }] },
          { title: "Account", links: [{ label: "Sign in", href: nav.href("/sign-in") }, { label: "Create an account", href: nav.href("/sign-up") }] },
          { title: "Company", links: [{ label: "Terms", href: nav.href("/terms") }, { label: "Privacy", href: nav.href("/privacy") }, { label: "Write to us", href: `mailto:${product.email}` }] },
        ]}
      />
    </div>
  )
}
