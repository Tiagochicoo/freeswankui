"use client"

import * as React from "react"
import { CornerDownRight } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Collapse } from "@/components/swank/collapse"
import { useSteps } from "@/components/swank/elapsed-time"
import { HoverCard } from "@/components/swank/hover-card"
import { MessageActions } from "@/components/swank/message-actions"
import { cn } from "@/lib/utils"

export type AnswerSource = { title: string; site: string; excerpt: string; href?: string }
export type AIAnswerProps = {
  question?: string
  /** Mark citations with [1], [2] and so on. */ text: string
  sources: AnswerSource[]
  followUps?: string[]
  onAsk?: (question: string) => void
  /** Show the full answer at once. */ instant?: boolean
  className?: string
}

function SourceCard({ source, n }: { source: AnswerSource; n: number }) {
  return (
    <span className="block p-1 text-[13px]">
      <span className="flex items-center gap-2 text-xs text-muted-foreground">
        <SwankAvatar shape="square" name={source.site} className="size-4 text-[7px]" />
        {source.site}
        <span className="ml-auto">{n}</span>
      </span>
      <span className="mt-1.5 block font-medium">{source.title}</span>
      <span className="mt-1 block leading-5 text-muted-foreground">{source.excerpt}</span>
    </span>
  )
}

export function AIAnswer({ question, text, sources, followUps = [], onAsk, instant, className }: AIAnswerProps) {
  const parts = text.split(/(\s+|\[\d+\])/).filter(Boolean)
  const [shown, restart] = useSteps(parts.length, 28, !instant)
  const done = instant || shown >= parts.length
  return (
    <article className={cn("w-full text-sm", className)}>
      {question && <h3 className="mb-3 text-base font-semibold tracking-[-0.01em]">{question}</h3>}
      <ul aria-label="Sources" className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {sources.map((source, i) => (
          <li key={source.title} className="min-w-0">
            <a
              href={source.href ?? "#"}
              onClick={source.href ? undefined : (event) => event.preventDefault()}
              className="block h-full rounded-xl bg-muted/60 p-2.5 text-xs outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="line-clamp-2 font-medium">{source.title}</span>
              <span className="mt-1.5 flex items-center gap-1.5 text-muted-foreground">
                <SwankAvatar shape="square" name={source.site} className="size-3.5 text-[6px]" />
                <span className="truncate">{source.site}</span>
                <span className="ml-auto">{i + 1}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p aria-busy={!done} className="leading-6">
        {(instant ? parts : parts.slice(0, shown)).map((part, i) => {
          const n = Number(part.match(/^\[(\d+)\]$/)?.[1])
          const source = sources[n - 1]
          return source ? (
            <HoverCard key={i} card={<SourceCard source={source} n={n} />} href={source.href}>
              <span className="mx-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded bg-blue-500/12 px-1 align-[1px] text-[10px] font-semibold text-blue-700 dark:text-blue-300">
                {n}
              </span>
            </HoverCard>
          ) : (
            <React.Fragment key={i}>{part}</React.Fragment>
          )
        })}
        {!done && <span aria-hidden className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-foreground" />}
      </p>
      <Collapse open={Boolean(done)}>
        <MessageActions className="mt-2 -ml-1.5" text={text.replace(/\s*\[\d+\]/g, "")} onRegenerate={instant ? undefined : () => restart()} />
        {followUps.length > 0 && (
          <ul aria-label="Follow-up questions" className="mt-3 divide-y divide-border/70 border-t border-border/70 text-[13px]">
            {followUps.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => onAsk?.(item)}
                  className="flex w-full items-center gap-2 rounded-lg py-2.5 text-left outline-none hover:text-blue-700 focus-visible:ring-2 focus-visible:ring-ring dark:hover:text-blue-400"
                >
                  <CornerDownRight aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
                  {item}
                </button>
              </li>
            ))}
          </ul>
        )}
      </Collapse>
    </article>
  )
}
