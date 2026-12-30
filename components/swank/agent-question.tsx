"use client"

import * as React from "react"
import { ArrowUp, CornerDownRight, Pencil } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Kbd } from "@/components/swank/kbd"
import { cn } from "@/lib/utils"

export type DecisionOption = { label: string; detail?: string; preview?: React.ReactNode; suggested?: boolean }
export type AgentQuestionProps = {
  agent?: string
  question: string
  options: DecisionOption[]
  onAnswer?: (answer: string) => void
  className?: string
}

export function AgentQuestion({ agent, question, options, onAnswer, className }: AgentQuestionProps) {
  const [over, setOver] = React.useState(0)
  const [own, setOwn] = React.useState("")
  const [answer, setAnswer] = React.useState<string>()
  const list = React.useRef<HTMLDivElement>(null)
  const send = (text: string) => {
    setAnswer(text)
    onAnswer?.(text)
  }
  const onKeyDown = (event: React.KeyboardEvent) => {
    if ((event.target as HTMLElement).tagName === "INPUT") return
    const option = options[Number(event.key) - 1]
    if (option) return send(option.label)
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    list.current!.querySelectorAll("button")[(over + step + options.length) % options.length].focus()
  }
  if (answer)
    return (
      <div role="status" className={cn("flex items-start gap-2.5 rounded-2xl bg-muted/50 px-4 py-3 text-[13px]", className)}>
        <CornerDownRight aria-hidden className="mt-0.5 size-3.5 text-muted-foreground" />
        <div className="min-w-0 flex-1">
          <p className="text-muted-foreground">{question}</p>
          <p className="font-medium">{answer}</p>
        </div>
        <SwankButton size="sm" variant="ghost" onClick={() => setAnswer(undefined)}>
          Change
        </SwankButton>
      </div>
    )
  const preview = options[over]?.preview
  return (
    <section
      aria-label={question}
      onKeyDown={onKeyDown}
      className={cn("overflow-hidden rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70", className)}
    >
      <div className="px-4 pt-4 pb-2">
        {agent && (
          <p className="mb-1.5 flex items-center gap-2 text-muted-foreground">
            <AgentMark name={agent} />
            {agent} has a question
          </p>
        )}
        <h3 className="text-sm font-semibold">{question}</h3>
      </div>
      <div ref={list} className="p-1.5">
        {options.map((option, i) => (
          <button
            key={option.label}
            type="button"
            onMouseEnter={() => setOver(i)}
            onFocus={() => setOver(i)}
            onClick={() => send(option.label)}
            className={cn(
              "flex w-full items-start gap-3 rounded-xl px-2.5 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring",
              over === i && "bg-muted/70"
            )}
          >
            <Kbd keys={String(i + 1)} className="mt-px" />
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 font-medium">
                {option.label}
                {option.suggested && <Badge tone="blue">Suggested</Badge>}
              </span>
              {option.detail && <span className="block leading-5 text-muted-foreground">{option.detail}</span>}
            </span>
          </button>
        ))}
      </div>
      {preview && <div className="mx-3 mb-3 rounded-xl bg-muted/50 p-3">{preview}</div>}
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (own.trim()) send(own.trim())
        }}
        className="flex items-center gap-2 border-t border-border/70 p-2 pl-4"
      >
        <Pencil aria-hidden className="size-3.5 text-muted-foreground" />
        <input
          aria-label="Your own answer"
          placeholder="Or say it in your own words"
          value={own}
          onChange={(event) => setOwn(event.target.value)}
          className="h-7 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
        />
        <SwankButton type="submit" size="icon-sm" variant="primary" aria-label="Send" disabled={!own.trim()}>
          <ArrowUp />
        </SwankButton>
      </form>
    </section>
  )
}
