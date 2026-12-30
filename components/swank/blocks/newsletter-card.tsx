"use client"

import * as React from "react"
import { Check, MailCheck } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export function NewsletterCard({
  title,
  text,
  topics,
  issue,
  note,
  onSubmit,
  className,
}: {
  title: string
  text: string
  topics?: string[]
  /** Preview of a recent issue. */ issue: { number: string; title: string; lines: string[]; art: React.ReactNode }
  note?: string
  onSubmit?: (email: string, topics: string[]) => void
  className?: string
}) {
  const [picked, setPicked] = React.useState<string[]>(topics?.slice(0, 1) ?? [])
  const [email, setEmail] = React.useState<string>()
  return (
    <section className={cn("mx-auto w-full max-w-5xl px-5 py-14", className)}>
      <div className="grid overflow-hidden rounded-4xl bg-card shadow-xs ring-1 ring-border/70 md:grid-cols-[1.25fr_1fr]">
        <div className="p-7 sm:p-10">
          <h2 className="text-3xl leading-[1.12] font-semibold tracking-[-0.035em] text-balance">{title}</h2>
          <p className="mt-3 leading-7 text-pretty text-muted-foreground">{text}</p>
          {email ? (
            <div role="status" className="mt-8 rounded-2xl bg-emerald-500/10 p-5 text-sm transition-opacity duration-500 starting:opacity-0">
              <p className="flex items-center gap-2 font-medium">
                <MailCheck aria-hidden className="size-4.5 text-emerald-700 dark:text-emerald-400" />
                One more click
              </p>
              <p className="mt-1 leading-6 text-muted-foreground">We sent a link to {email}. Open it to confirm.</p>
              <button
                type="button"
                onClick={() => setEmail(undefined)}
                className="mt-2 rounded-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Use another address
              </button>
            </div>
          ) : (
            <form
              className="mt-7"
              onSubmit={(event) => {
                event.preventDefault()
                const value = String(new FormData(event.currentTarget).get("email"))
                setEmail(value)
                onSubmit?.(value, picked)
              }}
            >
              {topics && (
                <fieldset>
                  <legend className="mb-2.5 text-sm font-medium">What do you like?</legend>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topic) => {
                      const on = picked.includes(topic)
                      return (
                        <button
                          key={topic}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setPicked(on ? picked.filter((item) => item !== topic) : [...picked, topic])}
                          className="flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[13px] ring-1 ring-border transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background aria-pressed:ring-foreground"
                        >
                          {on && <Check aria-hidden className="size-3.5" />}
                          {topic}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              )}
              <div className="mt-5 flex gap-2 max-sm:flex-col">
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  aria-label="Your email"
                  placeholder="you@example.com"
                  className="h-10 min-w-0 sm:flex-1 rounded-xl bg-background px-3.5 text-sm ring-1 ring-border outline-none focus:ring-2 focus:ring-ring dark:bg-input/30"
                />
                <SwankButton type="submit" size="lg" variant="primary">
                  Subscribe
                </SwankButton>
              </div>
            </form>
          )}
          {note && <p className="mt-4 text-[13px] text-muted-foreground">{note}</p>}
        </div>
        <div className="relative flex items-end justify-center overflow-hidden bg-muted/60 px-8 pt-10">
          <div className="w-full max-w-64 translate-y-3 rotate-2 overflow-hidden rounded-t-2xl bg-background shadow-2xl ring-1 shadow-black/15 ring-border transition-[translate,rotate] duration-500 hover:translate-y-0 hover:rotate-0">
            <div className="h-32">{issue.art}</div>
            <div className="p-5">
              <p className="text-xs text-muted-foreground">{issue.number}</p>
              <p className="mt-1 leading-snug font-semibold tracking-[-0.02em]">{issue.title}</p>
              <ul className="mt-3 space-y-2 pb-6 text-[13px] text-muted-foreground">
                {issue.lines.map((line) => (
                  <li key={line} className="border-t border-border/70 pt-2">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
