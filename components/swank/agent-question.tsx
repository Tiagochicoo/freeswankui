"use client"

import * as React from "react"
import { ArrowUp, Check, Pencil } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type DecisionOption = {
  label: string
  /** Your own id for the option. */ value?: string
  detail?: string
  /** Shown under the options while this one is in focus. */ preview?: React.ReactNode
  /** Marks the option the agent would pick. */ suggested?: boolean
}
export type AgentQuestionProps = Omit<React.ComponentProps<"section">, "children"> & {
  /** Who asks. Shows its face and name above the question. */ agent?: string
  question: string
  options: DecisionOption[]
  /** Gets the text of the answer, and the option unless it was typed by hand. */ onAnswer?: (answer: string, option?: DecisionOption) => void
  /** Pick first, then press Continue. Without it one press answers. */ confirm?: boolean
  /** Takes an answer in the person's own words. */ allowOwn?: boolean
  ownPlaceholder?: string
  /** Adds a button to answer later. */ onSkip?: () => void
  /** Keeps a button to change the answer after it is given. */ allowChange?: boolean
}

/** A question an agent asks in the middle of a task. Number keys pick an option while the card has focus. */
export function AgentQuestion({
  agent,
  question,
  options,
  onAnswer,
  confirm = false,
  allowOwn = true,
  ownPlaceholder = "Or say it in your own words",
  onSkip,
  allowChange = true,
  className,
  ...props
}: AgentQuestionProps) {
  const [over, setOver] = React.useState(() => Math.max(0, options.findIndex((option) => option.suggested)))
  const [picked, setPicked] = React.useState<number>()
  const [own, setOwn] = React.useState("")
  const [answer, setAnswer] = React.useState<string>()
  const list = React.useRef<HTMLDivElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const back = React.useRef(false)
  const typed = own.trim()
  // Changing an answer brings focus back to the options, since the button that was pressed is gone.
  React.useEffect(() => {
    if (answer !== undefined || !back.current) return
    back.current = false
    list.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus()
  }, [answer])
  const send = (text: string, option?: DecisionOption) => {
    setAnswer(text)
    onAnswer?.(text, option)
  }
  const press = (i: number) => {
    if (!confirm) return send(options[i].label, options[i])
    setPicked(i)
    setOver(i)
    setOwn("")
  }
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.target === input.current || event.metaKey || event.ctrlKey || event.altKey) return
    const number = Number(event.key) - 1
    if (options[number]) {
      event.preventDefault()
      return press(number)
    }
    if (allowOwn && number === options.length) {
      event.preventDefault()
      return input.current?.focus()
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (!step || !list.current?.contains(event.target as Node)) return
    event.preventDefault()
    const next = (over + step + options.length) % options.length
    list.current.querySelectorAll<HTMLElement>("[data-option]")[next].focus()
    if (confirm) press(next)
  }
  if (answer !== undefined)
    return (
      <section
        aria-label={question}
        {...props}
        className={cn("flex items-center gap-3 rounded-2xl bg-card py-3 pr-3 pl-4 text-[13px] leading-5 shadow-sm ring-1 ring-border/70 motion-safe:animate-in motion-safe:fade-in", className)}
      >
        <span aria-hidden className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
          <Check className="size-3" strokeWidth={3} />
        </span>
        <div role="status" className="min-w-0 flex-1">
          <p className="text-muted-foreground">{question}</p>
          <p className="font-medium wrap-anywhere">{answer}</p>
        </div>
        {allowChange && (
          <SwankButton
            size="sm"
            variant="ghost"
            onClick={() => {
              back.current = true
              setAnswer(undefined)
            }}
          >
            Change
          </SwankButton>
        )}
      </section>
    )
  const previews = options.some((option) => option.preview)
  const stop = picked ?? over
  const ready = confirm && (typed !== "" || picked !== undefined)
  return (
    <section
      aria-label={question}
      {...props}
      onKeyDown={onKeyDown}
      className={cn("overflow-hidden rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70", className)}
    >
      <div className="px-4 pt-4 pb-1.5">
        {agent && (
          <p className="mb-1.5 flex items-center gap-2 text-muted-foreground">
            <AgentMark name={agent} />
            {agent} has a question
          </p>
        )}
        <h3 className="text-sm font-semibold tracking-[-0.01em] text-pretty">{question}</h3>
      </div>
      <div ref={list} role={confirm ? "radiogroup" : "group"} aria-label={question} className="p-1.5">
        {options.map((option, i) => {
          const on = picked === i
          return (
            <button
              key={option.value ?? option.label}
              type="button"
              data-option
              role={confirm ? "radio" : undefined}
              aria-checked={confirm ? on : undefined}
              tabIndex={!confirm || i === stop ? 0 : -1}
              onMouseEnter={() => setOver(i)}
              onFocus={() => setOver(i)}
              onClick={() => press(i)}
              className={cn(
                "flex w-full cursor-pointer items-start gap-3 rounded-[10px] px-2.5 py-2 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                on ? "bg-muted" : over === i ? "bg-muted/60" : ""
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md text-[11px] font-medium tabular-nums transition-colors",
                  on ? "bg-primary text-primary-foreground" : over === i ? "bg-background text-foreground shadow-xs ring-1 ring-border" : "bg-muted text-muted-foreground"
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 leading-5">
                <span className="flex flex-wrap items-center gap-x-2 font-medium">
                  {option.label}
                  {option.suggested && <Badge tone="blue">Suggested</Badge>}
                </span>
                {option.detail && <span className="block text-muted-foreground">{option.detail}</span>}
              </span>
            </button>
          )
        })}
      </div>
      {previews && (
        // All previews share one cell, so the card keeps its height while you move between options.
        <div className="mx-3 mb-3 grid rounded-xl bg-muted/50 p-3 leading-5 inset-ring inset-ring-foreground/4">
          {options.map((option, i) => (
            <div key={i} aria-hidden={i !== over} className={cn("col-start-1 row-start-1 transition-opacity duration-150 motion-reduce:transition-none", i !== over && "invisible opacity-0")}>
              {option.preview}
            </div>
          ))}
        </div>
      )}
      {(allowOwn || confirm || onSkip) && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (typed) send(typed)
            else if (confirm && picked !== undefined) send(options[picked].label, options[picked])
          }}
          className="flex min-h-12 items-center gap-1.5 border-t border-border/70 p-2 pl-4"
        >
          {allowOwn ? (
            <>
              <Pencil aria-hidden className="mr-1 size-3.5 shrink-0 text-muted-foreground" />
              <input
                ref={input}
                aria-label="Your own answer"
                placeholder={ownPlaceholder}
                value={own}
                onChange={(event) => {
                  setOwn(event.target.value)
                  if (event.target.value.trim()) setPicked(undefined)
                }}
                className="h-8 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground max-sm:text-base"
              />
            </>
          ) : (
            <span className="mr-auto text-xs text-muted-foreground">Press 1 to {options.length} to pick</span>
          )}
          {onSkip && (
            <SwankButton variant="ghost" onClick={onSkip}>
              Later
            </SwankButton>
          )}
          {confirm ? (
            <SwankButton type="submit" variant="primary" disabled={!ready}>
              Continue
            </SwankButton>
          ) : (
            allowOwn && (
              <SwankButton type="submit" size="icon" variant="primary" aria-label="Send" disabled={!typed}>
                <ArrowUp />
              </SwankButton>
            )
          )}
        </form>
      )}
    </section>
  )
}
