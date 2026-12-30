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
export type AIAnswerProps = Omit<React.ComponentProps<"article">, "children"> & {
  question?: string
  /** Mark citations with [1], [2] and so on. */ text: string
  sources: AnswerSource[]
  followUps?: string[]
  onAsk?: (question: string) => void
  onRegenerate?: () => void
  /** The answer is still arriving. Pass the text so far. */ loading?: boolean
  /** Show the full answer at once. */ instant?: boolean
}

const keyframes = "@keyframes swank-answer-word { from { opacity: 0 } }"

function SourceCard({ source, n }: { source: AnswerSource; n: number }) {
  return (
    <span className="block p-1 text-[13px]">
      <span className="flex items-center gap-2 text-xs text-muted-foreground">
        <SwankAvatar shape="square" name={source.site} className="size-4" />
        {source.site}
        <span className="ml-auto">{n}</span>
      </span>
      <span className="mt-1.5 block font-medium">{source.title}</span>
      <span className="mt-1 block leading-5 text-muted-foreground">{source.excerpt}</span>
    </span>
  )
}

export function AIAnswer({ question, text, sources, followUps = [], onAsk, onRegenerate, loading, instant, className, ...props }: AIAnswerProps) {
  // A citation sits close to the word before it.
  const parts = text.replace(/\s+(?=\[\d+\])/g, "").split(/(\s+|\[\d+\])/).filter(Boolean)
  const [shown, restart] = useSteps(parts.length, 28, !instant)
  const done = !loading && (instant || shown >= parts.length)
  return (
    <article className={cn("w-full text-sm", className)} {...props}>
      {question && <h3 className="mb-3 text-lg leading-6 font-semibold tracking-[-0.02em] text-balance">{question}</h3>}
      <ul aria-label="Sources" className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 max-sm:[&>:last-child:nth-child(odd)]:col-span-2">
        {sources.map((source, i) => (
          <li key={source.title} className="min-w-0">
            <a
              href={source.href ?? "#"}
              onClick={source.href ? undefined : (event) => event.preventDefault()}
              className="flex h-full flex-col justify-between gap-2 rounded-xl bg-card p-3 text-xs shadow-xs ring-1 ring-border transition-colors outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="line-clamp-2 leading-4 font-medium">{source.title}</span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <SwankAvatar shape="square" name={source.site} className="size-4" />
                <span className="truncate">{source.site}</span>
                <span className="ml-auto tabular-nums">{i + 1}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p aria-busy={!done} className="leading-6.5">
        <style href="swank-answer-word" precedence="default">
          {keyframes}
        </style>
        {(instant ? parts : parts.slice(0, shown)).map((part, i) => {
          const n = Number(part.match(/^\[(\d+)\]$/)?.[1])
          const source = sources[n - 1]
          return source ? (
            <HoverCard key={i} card={<SourceCard source={source} n={n} />} href={source.href}>
              <span className="relative ml-1 inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-md bg-blue-500/12 px-1 align-[1px] text-[11px] font-semibold text-blue-700 tabular-nums transition-colors before:absolute before:-inset-1.5 hover:bg-blue-600 hover:text-white dark:text-blue-300 dark:hover:bg-blue-500 dark:hover:text-white">
                {n}
              </span>
            </HoverCard>
          ) : (
            <span key={i} className={cn(!instant && "motion-safe:animate-[swank-answer-word_.4s_ease-out]")}>
              {part}
            </span>
          )
        })}
        {!done && <span aria-hidden className="ml-0.5 inline-block size-2 animate-pulse rounded-full bg-foreground motion-reduce:animate-none" />}
      </p>
      <Collapse open={Boolean(done)}>
        <MessageActions className="mt-2 -ml-2" text={text.replace(/\s*\[\d+\]/g, "")} onRegenerate={onRegenerate ?? (instant ? undefined : () => restart())} />
        {followUps.length > 0 && (
          <ul aria-label="Follow-up questions" className="mt-3 divide-y divide-border/70 border-t border-border/70 text-[13px]">
            {followUps.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => onAsk?.(item)}
                  className="group flex min-h-10 w-full items-center gap-2.5 text-left transition-colors outline-none hover:text-blue-700 focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-ring dark:hover:text-blue-400"
                >
                  <CornerDownRight aria-hidden className="size-3.5 shrink-0 text-muted-foreground transition-[translate,color] group-hover:translate-x-0.5 group-hover:text-current motion-reduce:transition-none" />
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
