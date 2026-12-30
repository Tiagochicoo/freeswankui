"use client"

import * as React from "react"
import { CloudOff, Compass } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { EmptyState } from "@/components/swank/empty-state"
import { Loading, Skeleton } from "@/components/swank/skeleton"
import { ActionLink } from "@/components/swank/action-link"
import { Brand } from "@/components/saas/brand"
import { AppLink, useNav } from "@/components/saas/nav"
import { refresh } from "@/lib/saas/use-data"
import { cn } from "@/lib/utils"

/** The page column inside the app, with its title. */
export function Page({ title, text, action, children, className }: { title: React.ReactNode; text?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8", className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <h1 className="text-[22px] leading-7 font-semibold tracking-[-0.03em] text-balance">{title}</h1>
          {text && <div className="mt-1 text-sm text-pretty text-muted-foreground">{text}</div>}
        </div>
        {action && <div className="flex shrink-0 flex-wrap items-center gap-2">{action}</div>}
      </div>
      <div className="mt-6">{children}</div>
    </div>
  )
}

export function LoadError({ message, className }: { message: string; className?: string }) {
  return (
    <div role="alert" className={className}>
      <EmptyState framed icon={<CloudOff />} title="This did not load" description={message} action={<SwankButton onClick={() => refresh()}>Try again</SwankButton>} />
    </div>
  )
}

/** Shows placeholders while the data loads, and a way to try again when it fails. */
export function Ready<T>({ data, error, fallback, children }: { data: T | undefined; error?: string; fallback?: React.ReactNode; children: (data: T) => React.ReactNode }) {
  if (error) return <LoadError message={error} />
  return (
    <Loading loading={data === undefined} fallback={fallback ?? <Placeholder />}>
      {data !== undefined && children(data)}
    </Loading>
  )
}

export function Placeholder({ rows = 5 }: { rows?: number }) {
  return (
    <div className="rounded-2xl bg-card p-5 shadow-xs ring-1 ring-border/70">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-4 py-3">
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3" style={{ width: `${[46, 62, 38, 54, 42][i % 5]}%` }} />
            <Skeleton className="h-3 w-1/4" />
          </div>
        </div>
      ))}
    </div>
  )
}

/** For an address that leads nowhere. */
export function NotFound({ inside }: { inside?: boolean }) {
  const nav = useNav()
  if (inside)
    return (
      <div className="px-4 py-20">
        <EmptyState
          icon={<Compass />}
          title="There is nothing here"
          description="It may have been deleted, or the link is not complete."
          action={<SwankButton onClick={() => nav.go("/projects")}>See all projects</SwankButton>}
        />
      </div>
    )
  return (
    <main className="flex min-h-dvh flex-col items-center bg-background px-5 py-8 text-center">
      <AppLink to="/" className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
        <Brand />
      </AppLink>
      <div className="my-auto py-16">
        <p className="text-sm font-medium text-muted-foreground tabular-nums">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-5xl">This page is not here</h1>
        <p className="mx-auto mt-4 max-w-sm leading-7 text-pretty text-muted-foreground">The link may be old or missing a piece. The start page is a good place to pick up again.</p>
        <ActionLink href={nav.href("/")} className="mt-8">
          Go to the start page
        </ActionLink>
      </div>
    </main>
  )
}

/** For an error nobody expected. Next.js shows it through error.tsx. */
export function Broken({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="flex min-h-[60dvh] items-center justify-center p-6">
      <EmptyState icon={<CloudOff />} title="Something broke on this page" description="Your work is safe. Try again, or come back in a minute." action={<SwankButton onClick={onRetry}>Try again</SwankButton>} />
    </div>
  )
}
