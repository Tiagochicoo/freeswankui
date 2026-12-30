"use client"

import * as React from "react"

import { Badge } from "@/components/swank/badge"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type Release = {
  version: string
  date: string
  title: string
  text?: string
  art?: React.ReactNode
  changes: { kind: "New" | "Better" | "Fixed"; text: string }[]
}

export function ReleaseNotes({ heading, releases, className }: { heading?: React.ReactNode; releases: Release[]; className?: string }) {
  const [kind, setKind] = React.useState<"All" | "New" | "Better" | "Fixed">("All")
  const tone = { New: "green", Better: "blue", Fixed: "amber" } as const
  const shown = releases
    .map((release) => ({ ...release, changes: release.changes.filter((change) => kind === "All" || change.kind === kind) }))
    .filter((release) => release.changes.length)
  return (
    <section className={cn("mx-auto w-full max-w-4xl px-5 py-16", className)}>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        {heading}
        <SegmentedControl label="Show" options={["All", "New", "Better", "Fixed"] as const} value={kind} onValueChange={setKind} />
      </div>
      <ol>
        {shown.map((release) => (
          <li key={release.version} className="relative grid gap-x-10 gap-y-3 pb-14 last:pb-0 sm:grid-cols-[130px_1fr]">
            <div className="text-sm sm:text-right">
              <p className="font-semibold tabular-nums sm:sticky sm:top-6">
                {release.version}
                <time className="block font-normal text-muted-foreground max-sm:ml-2 max-sm:inline">{release.date}</time>
              </p>
            </div>
            <span aria-hidden className="absolute top-2 bottom-0 left-[149.500px] w-px bg-border max-sm:hidden" />
            <span
              aria-hidden
              className="absolute top-1.5 left-[145px] size-2.5 rounded-full bg-brand-600 ring-4 ring-background max-sm:hidden dark:bg-brand-500"
            />
            <article>
              {release.art && <div className="mb-5 h-44 overflow-hidden rounded-3xl">{release.art}</div>}
              <h3 className="text-xl font-semibold tracking-[-0.025em]">{release.title}</h3>
              {release.text && <p className="mt-2 leading-7 text-muted-foreground">{release.text}</p>}
              <ul className="mt-4 space-y-2.5 text-sm">
                {release.changes.map((change) => (
                  <li key={change.text} className="flex items-start gap-3 leading-5.5">
                    <Badge tone={tone[change.kind]} className="w-14 shrink-0 justify-center">
                      {change.kind}
                    </Badge>
                    {change.text}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
