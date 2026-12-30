"use client"

import * as React from "react"
import { Plus, Search } from "lucide-react"

import { ActionLink } from "@/components/swank/action-link"
import { Collapse } from "@/components/swank/collapse"
import { SectionHeading } from "@/components/swank/section-heading"
import { cn } from "@/lib/utils"

export type FaqItem = { question: string; answer: React.ReactNode; /** Extra words for the search. */ words?: string }

export function FaqColumns({
  title,
  text,
  contact,
  items,
  search,
  className,
}: {
  title: string
  text?: string
  contact?: { title: string; text: string; link: { label: string; href: string } }
  items: FaqItem[]
  search?: boolean
  className?: string
}) {
  const id = React.useId()
  const [open, setOpen] = React.useState<string | undefined>(items[0]?.question)
  const [query, setQuery] = React.useState("")
  const shown = items.filter((item) =>
    `${item.question} ${item.words ?? ""} ${typeof item.answer === "string" ? item.answer : ""}`.toLowerCase().includes(query.trim().toLowerCase())
  )
  return (
    <section className={cn("mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.5fr] md:gap-16", className)}>
      <div>
        <SectionHeading align="left" title={title}>
          {text}
        </SectionHeading>
        {contact && (
          <div className="mt-8 rounded-3xl bg-muted/60 p-5">
            <p className="font-semibold">{contact.title}</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{contact.text}</p>
            <ActionLink href={contact.link.href} tone="outline" className="mt-4 h-9 px-4 text-[13px]">
              {contact.link.label}
            </ActionLink>
          </div>
        )}
      </div>
      <div>
        {search && (
          <label className="mb-3 flex h-11 items-center gap-3 rounded-2xl bg-background px-4 text-sm ring-1 ring-border focus-within:ring-2 focus-within:ring-ring dark:bg-input/30">
            <Search aria-hidden className="size-4 text-muted-foreground" />
            <input
              type="search"
              aria-label="Search the questions"
              placeholder="Search the questions"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
          </label>
        )}
        <div className="divide-y divide-border/70">
          {shown.map((item, i) => {
            const on = open === item.question
            return (
              <div key={item.question}>
                <h3>
                  <button
                    type="button"
                    id={`${id}q${i}`}
                    aria-expanded={on}
                    aria-controls={`${id}a${i}`}
                    onClick={() => setOpen(on ? undefined : item.question)}
                    className="flex w-full items-center gap-4 rounded-lg py-5 text-left font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.question}
                    <span
                      aria-hidden
                      className={cn(
                        "relative ml-auto flex size-7 shrink-0 items-center justify-center rounded-full transition-[background-color,rotate] duration-300",
                        on ? "rotate-45 bg-foreground text-background" : "bg-muted"
                      )}
                    >
                      <Plus className="size-3.5" />
                    </span>
                  </button>
                </h3>
                <div id={`${id}a${i}`} role="region" aria-labelledby={`${id}q${i}`}>
                  <Collapse open={on}>
                    <div className="pr-12 pb-5 text-sm leading-6.5 text-pretty text-muted-foreground">{item.answer}</div>
                  </Collapse>
                </div>
              </div>
            )
          })}
        </div>
        {shown.length === 0 && <p className="py-12 text-center text-sm text-muted-foreground">Nothing about that yet</p>}
      </div>
    </section>
  )
}
