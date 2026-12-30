"use client"

import * as React from "react"

import { agentHue, AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { useSteps } from "@/components/swank/elapsed-time"
import { cn } from "@/lib/utils"

export type DocBlock = {
  id: string
  text: string
  /** An agent types this in place of the text. */ edit?: { agent: string; text: string }
  comment?: { agent: string; text: string }
}

export function CoauthorDocument({
  title,
  blocks,
  onAnswer,
  className,
}: {
  title: string
  blocks: DocBlock[]
  onAnswer?: (id: string, accept: boolean) => void
  className?: string
}) {
  const [answers, setAnswers] = React.useState<Record<string, boolean>>({})
  const longest = Math.max(...blocks.map((block) => block.edit?.text.length ?? 0))
  const [typed] = useSteps(longest, 34)
  const answer = (id: string, accept: boolean) => {
    setAnswers({ ...answers, [id]: accept })
    onAnswer?.(id, accept)
  }
  return (
    <article className={cn("w-full rounded-2xl bg-card p-7 max-sm:p-5 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <h3 className="mb-4 text-lg font-semibold tracking-[-0.02em]">{title}</h3>
      <div className="space-y-5">
        {blocks.map((block) => {
          const edit = block.edit
          const done = edit && typed >= edit.text.length
          const open = edit && !(block.id in answers)
          return (
            <div key={block.id} className="grid gap-x-6 gap-y-2 sm:grid-cols-[1fr_200px]">
              <p className="text-sm leading-6">
                {edit && open ? (
                  <>
                    <del className="text-muted-foreground">{block.text}</del>{" "}
                    <ins className={cn("rounded-sm box-decoration-clone py-0.5 no-underline", tones.green.soft)}>{edit.text.slice(0, typed)}</ins>
                    {!done && (
                      <span className="relative">
                        <span aria-hidden className={cn("ml-px inline-block h-4.5 w-0.5 translate-y-1 bg-current", agentHue(edit.agent).className)} />
                        <span
                          className={cn(
                            "absolute -top-5 left-0 z-10 rounded-md rounded-bl-none bg-current px-1.5 text-[11px] leading-4.5 font-medium whitespace-nowrap shadow-sm",
                            agentHue(edit.agent).className
                          )}
                        >
                          <span className="text-white dark:text-black">{edit.agent}</span>
                        </span>
                      </span>
                    )}
                  </>
                ) : edit && answers[block.id] ? (
                  edit.text
                ) : (
                  block.text
                )}
              </p>
              <div className="space-y-2">
                {open && done && (
                  <div className="flex items-center gap-1.5 transition-opacity duration-300 starting:opacity-0">
                    <AgentMark name={edit.agent} />
                    <span className="flex-1 truncate">{edit.agent}</span>
                    <SwankButton size="sm" variant="ghost" onClick={() => answer(block.id, false)}>
                      No
                    </SwankButton>
                    <SwankButton size="sm" onClick={() => answer(block.id, true)}>
                      Accept
                    </SwankButton>
                  </div>
                )}
                {block.comment && (
                  <div className="rounded-xl bg-muted/60 p-2.5">
                    <p className="flex items-center gap-1.5 text-xs font-medium">
                      <AgentMark name={block.comment.agent} className="size-3.5" />
                      {block.comment.agent}
                    </p>
                    <p className="mt-1 leading-4.5 text-muted-foreground">{block.comment.text}</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </article>
  )
}
