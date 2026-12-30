"use client"

import * as React from "react"

import { SwankAvatar } from "@/components/swank/avatar"
import { cn } from "@/lib/utils"

export type JournalPost = {
  title: string
  text: string
  topic: string
  author: string
  date: string
  minutes: number
  href: string
  art: React.ReactNode
}

export function JournalGrid({ heading, posts, className }: { heading?: React.ReactNode; posts: JournalPost[]; className?: string }) {
  const [topic, setTopic] = React.useState("All")
  const shown = posts.filter((post) => topic === "All" || post.topic === topic)
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div role="group" aria-label="Topics" className="flex flex-wrap gap-1.5">
          {["All", ...new Set(posts.map((post) => post.topic))].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={topic === name}
              onClick={() => setTopic(name)}
              className="h-8 rounded-full px-3.5 text-[13px] text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul className="grid gap-x-5 gap-y-10 md:grid-cols-3">
        {shown.map((post, i) => {
          const lead = i === 0
          return (
            <li
              key={post.title}
              className={cn(
                "group relative transition-opacity duration-500 starting:opacity-0",
                lead && "md:col-span-3 md:grid md:grid-cols-[1.5fr_1fr] md:items-center md:gap-10"
              )}
            >
              <div className={cn("overflow-hidden rounded-3xl", lead ? "aspect-16/9" : "aspect-3/2")}>
                <div className="size-full transition-[scale] duration-700 ease-out group-hover:scale-104 motion-reduce:transition-none">
                  {post.art}
                </div>
              </div>
              <div className={cn(!lead && "mt-4", lead && "max-md:mt-4")}>
                <p className="text-[13px] text-muted-foreground">
                  <span className="font-medium text-brand-600 dark:text-brand-400">{post.topic}</span>, {post.minutes} min read
                </p>
                <h3
                  className={cn(
                    "mt-2 font-semibold tracking-[-0.025em] text-balance",
                    lead ? "text-2xl leading-[1.15] sm:text-3xl" : "text-lg leading-snug"
                  )}
                >
                  <a
                    href={post.href}
                    className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
                  >
                    {post.title}
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-6 text-pretty text-muted-foreground">{post.text}</p>
                <p className="mt-4 flex items-center gap-2 text-[13px]">
                  <SwankAvatar name={post.author} className="size-6 text-[9px]" />
                  {post.author}
                  <span className="text-muted-foreground">{post.date}</span>
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
