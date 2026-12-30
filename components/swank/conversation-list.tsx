"use client"

import * as React from "react"
import { Mail, Pin } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, type Tone } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type Conversation = {
  id: string
  name: string
  subject: string
  when: string
  status: string
  tone?: Tone
  /** The app it came from. */ source?: { label: string; icon: React.ReactNode }
  pinned?: boolean
  unread?: boolean
}

export type ConversationListProps = {
  items: Conversation[]
  selected?: string
  onSelect: (id: string) => void
  empty?: React.ReactNode
  className?: string
}

export function ConversationList({ items, selected, onSelect, empty = "No conversations", className }: ConversationListProps) {
  const groups = [
    { title: "Kept on top", icon: <Pin />, list: items.filter((item) => item.pinned) },
    { title: "Everything else", icon: <Mail />, list: items.filter((item) => !item.pinned) },
  ].filter((group) => group.list.length > 0)
  return (
    <div className={cn("w-full text-[13px]", className)}>
      {groups.map((group) => (
        <section key={group.title} aria-label={group.title}>
          <h3 className="flex h-8 items-center gap-1.5 px-4 text-xs text-muted-foreground [&_svg]:size-3.5">
            {group.icon}
            {group.title}
            <span className="tabular-nums">{group.list.length}</span>
          </h3>
          <ul>
            {group.list.map((item) => (
              <li key={item.id} className="border-b border-border/60 last:border-b-0 in-[section:not(:last-child)]:last:border-b">
                <button
                  type="button"
                  aria-current={item.id === selected || undefined}
                  onClick={() => onSelect(item.id)}
                  className="relative flex w-full gap-3 px-4 py-3 cursor-pointer text-left transition-colors outline-none hover:bg-foreground/3 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-[current]:bg-foreground/5 aria-[current]:before:absolute aria-[current]:before:inset-y-0 aria-[current]:before:left-0 aria-[current]:before:my-2.5 aria-[current]:before:w-[3px] aria-[current]:before:rounded-r-full aria-[current]:before:bg-brand-600 dark:aria-[current]:before:bg-brand-500"
                >
                  <SwankAvatar name={item.name} className="size-9 text-xs" />
                  <span className="min-w-0 flex-1 leading-[1.125rem]">
                    <span className="flex items-center gap-2">
                      <span className={cn("truncate", item.unread ? "font-semibold" : "font-medium")}>{item.name}</span>
                      {item.unread && <span role="img" aria-label="Unread" className="size-1.5 rounded-full bg-brand-500" />}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">{item.subject}</span>
                    <span className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="mr-auto tabular-nums">{item.when}</span>
                      <Badge tone={item.tone}>{item.status}</Badge>
                      {item.source && (
                        <span role="img" aria-label={item.source.label} title={item.source.label} className="[&_svg]:size-3.5">
                          {item.source.icon}
                        </span>
                      )}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {items.length === 0 && <div className="px-4 py-14 text-center text-muted-foreground">{empty}</div>}
    </div>
  )
}
