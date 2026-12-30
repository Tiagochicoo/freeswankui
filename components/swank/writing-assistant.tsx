"use client"

import * as React from "react"
import { Sparkles } from "lucide-react"

import { ChatMessage } from "@/components/swank/chat-message"
import { useSteps } from "@/components/swank/elapsed-time"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { StreamedText } from "@/components/swank/response-stream"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type WritingAssistantProps = {
  title: string
  suggestions: string[]
  /** Returns the reply to show. */ onAsk: (text: string) => string | Promise<string>
  className?: string
}
type Turn = { from: "user" | "assistant"; text: string }

export function WritingAssistant({ title, suggestions, onAsk, className }: WritingAssistantProps) {
  const [turns, setTurns] = React.useState<Turn[]>([])
  const [waiting, setWaiting] = React.useState(false)
  const end = React.useRef<HTMLDivElement>(null)
  const last = turns.at(-1)
  const total = last?.from === "assistant" ? last.text.split(/(?<=\s)/).length : 0
  const [words, restart] = useSteps(total, 40)
  React.useEffect(() => {
    end.current?.scrollTo({ top: end.current.scrollHeight })
  }, [turns, words])
  const ask = async (text: string) => {
    setTurns((old) => [...old, { from: "user", text }])
    setWaiting(true)
    const reply = await onAsk(text)
    restart()
    setTurns((old) => [...old, { from: "assistant", text: reply }])
    setWaiting(false)
  }
  return (
    <section
      aria-label={title}
      className={cn(
        "relative isolate flex h-96 w-full flex-col overflow-hidden rounded-3xl bg-card p-3 text-[13px] shadow-sm ring-1 ring-border/70",
        className
      )}
    >
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-0 -top-24 -z-10 mx-auto h-56 w-4/5 rounded-full bg-linear-to-r from-blue-400/40 via-violet-400/40 to-pink-400/40 blur-3xl transition-opacity duration-700 dark:from-blue-500/25 dark:via-violet-500/25 dark:to-pink-500/25",
          turns.length && !waiting && "opacity-50"
        )}
      />
      <div ref={end} className="min-h-0 flex-1 overflow-y-auto p-1">
        {turns.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <Sparkles aria-hidden className="size-6 text-violet-600 dark:text-violet-400" />
            <h3 className="mt-3 text-base font-semibold">{title}</h3>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => void ask(item)}
                  className="h-7 rounded-full bg-background/70 px-3 ring-1 ring-border outline-none hover:bg-background focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-2">
            {turns.map((turn, i) => (
              <ChatMessage key={i} from={turn.from}>
                {turn.from === "assistant" && i === turns.length - 1 ? <StreamedText text={turn.text} words={words} /> : turn.text}
              </ChatMessage>
            ))}
            {waiting && <ShimmerText className="text-muted-foreground">Writing</ShimmerText>}
          </div>
        )}
      </div>
      <PromptComposer placeholder="Tell me what to write" busy={waiting} onSend={(text) => void ask(text)} />
    </section>
  )
}
