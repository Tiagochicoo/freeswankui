"use client"

import * as React from "react"
import { Sparkles, SquarePen } from "lucide-react"

import { ChatMessage } from "@/components/swank/chat-message"
import { useSteps } from "@/components/swank/elapsed-time"
import { IconButton } from "@/components/swank/icon-button"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { StreamedText } from "@/components/swank/response-stream"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type WritingAssistantProps = Omit<React.ComponentProps<"section">, "children" | "title"> & {
  title: string
  /** A quiet line under the title. */ description?: string
  suggestions: string[]
  /** Returns the reply to show. */ onAsk: (text: string) => string | Promise<string>
  placeholder?: string
}
type Turn = { from: "user" | "assistant"; text: string; failed?: boolean }

export function WritingAssistant({ title, description, suggestions, onAsk, placeholder = "Tell me what to write", className, ...props }: WritingAssistantProps) {
  const [turns, setTurns] = React.useState<Turn[]>([])
  const [waiting, setWaiting] = React.useState(false)
  const box = React.useRef<HTMLDivElement>(null)
  const follow = React.useRef(true)
  const run = React.useRef(0)
  const last = turns.at(-1)
  const total = last?.from === "assistant" ? (last.text.match(/\S+\s*|^\s+/g)?.length ?? 0) : 0
  const [words, restart] = useSteps(total, 35)
  const writing = words < total
  // Follows the newest words, until someone scrolls up to read.
  React.useEffect(() => {
    if (follow.current) box.current?.scrollTo({ top: box.current.scrollHeight })
  }, [turns, words, waiting])
  const ask = async (text: string) => {
    const id = ++run.current
    follow.current = true
    setTurns((old) => [...old, { from: "user", text }])
    setWaiting(true)
    let reply: Turn
    try {
      reply = { from: "assistant", text: await onAsk(text) }
    } catch {
      reply = { from: "assistant", text: "That did not work. Please try again.", failed: true }
    }
    if (id !== run.current) return
    restart()
    setTurns((old) => [...old, reply])
    setWaiting(false)
  }
  const stop = () => {
    run.current++
    setWaiting(false)
    if (writing && last) setTurns([...turns.slice(0, -1), { ...last, text: (last.text.match(/\S+\s*|^\s+/g) ?? []).slice(0, words).join("").trimEnd() }])
  }
  return (
    <section
      aria-label={title}
      className={cn(
        "relative isolate flex h-96 w-full flex-col overflow-hidden rounded-[2rem] bg-card p-2 text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.05),0_20px_48px_-20px_rgb(0_0_0/0.18)] ring-1 ring-border",
        className
      )}
      {...props}
    >
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_20%_0%,rgb(96_165_250/0.30),transparent),radial-gradient(60%_80%_at_55%_-10%,rgb(167_139_250/0.38),transparent),radial-gradient(50%_60%_at_95%_0%,rgb(244_114_182/0.26),transparent)] transition-opacity duration-700 motion-reduce:transition-none dark:opacity-60",
          turns.length > 0 && !waiting && "opacity-35 dark:opacity-25"
        )}
      />
      {turns.length > 0 && (
        <IconButton
          label="Start over"
          className="absolute top-3 right-3 z-10 bg-card/70 backdrop-blur"
          onClick={() => {
            run.current++
            setWaiting(false)
            setTurns([])
          }}
        >
          <SquarePen />
        </IconButton>
      )}
      <div
        ref={box}
        tabIndex={turns.length ? 0 : undefined}
        role={turns.length ? "log" : undefined}
        aria-label={turns.length ? "Conversation" : undefined}
        onScroll={(event) => {
          const { scrollTop, scrollHeight, clientHeight } = event.currentTarget
          follow.current = scrollHeight - scrollTop - clientHeight < 24
        }}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-3xl px-3 outline-none [scrollbar-width:thin] focus-visible:ring-2 focus-visible:ring-ring"
      >
        {turns.length === 0 ? (
          <div className="flex min-h-full flex-col items-center justify-center py-4 text-center">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-card/80 text-violet-600 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_8px_20px_-8px_rgb(124_58_237/0.45)] ring-1 ring-foreground/6 dark:text-violet-400">
              <Sparkles aria-hidden className="size-5" />
            </span>
            <h3 className="mt-4 text-lg leading-6 font-semibold tracking-[-0.02em] text-balance">{title}</h3>
            {description && <p className="mt-1 text-muted-foreground">{description}</p>}
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => void ask(item)}
                  className="h-8 rounded-full bg-card/80 px-3.5 font-medium shadow-xs ring-1 ring-foreground/10 transition-[background-color,scale] outline-none hover:bg-card focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97]"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 pt-12 pb-4">
            {turns.map((turn, i) => {
              const live = i === turns.length - 1 && turn.from === "assistant"
              return (
                <ChatMessage key={i} from={turn.from} copyText={turn.failed || (live && writing) ? undefined : turn.from === "assistant" ? turn.text : undefined}>
                  {live ? <StreamedText text={turn.text} words={words} caret={writing} className={cn(turn.failed && "text-red-700 dark:text-red-400")} /> : turn.from === "assistant" ? <p>{turn.text}</p> : turn.text}
                </ChatMessage>
              )
            })}
            {waiting && (
              <p role="status" className="text-sm">
                <ShimmerText className="text-muted-foreground">Writing</ShimmerText>
              </p>
            )}
          </div>
        )}
      </div>
      <PromptComposer placeholder={placeholder} busy={waiting || writing} onStop={stop} onSend={(text) => void ask(text)} />
    </section>
  )
}
