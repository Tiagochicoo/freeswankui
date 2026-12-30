"use client"

import * as React from "react"
import { CircleCheck } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type ApprovalGate = {
  id: string
  agent: string
  title: string
  detail?: string
  /** Lines starting with + or - are tinted. */ change?: string
}
export type GateAnswer = "approved" | "changed" | "rejected"
export type ApprovalGatesProps = { gates: ApprovalGate[]; onAnswer?: (id: string, answer: GateAnswer, note?: string) => void; className?: string }

export function ApprovalGates({ gates, onAnswer, className }: ApprovalGatesProps) {
  const [answers, setAnswers] = React.useState<{ id: string; answer: GateAnswer }[]>([])
  const [note, setNote] = React.useState<string>()
  const waiting = gates.filter((gate) => !answers.some((item) => item.id === gate.id))
  const gate = waiting[0]
  const answer = (value: GateAnswer) => {
    onAnswer?.(gate.id, value, note)
    setAnswers([...answers, { id: gate.id, answer: value }])
    setNote(undefined)
  }
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <div className="mb-3 flex items-center justify-between">
        <span className="font-medium">{waiting.length ? `${waiting.length} waiting for you` : "All decided"}</span>
        <span role="img" aria-label={`${answers.length} of ${gates.length} decided`} className="flex gap-1">
          {gates.map((item) => {
            const given = answers.find((a) => a.id === item.id)?.answer
            return (
              <span
                key={item.id}
                className={cn(
                  "h-1.5 w-5 rounded-full transition-colors",
                  given === "approved" ? tones.green.solid : given === "changed" ? tones.blue.solid : given ? tones.red.solid : "bg-foreground/12"
                )}
              />
            )
          })}
        </span>
      </div>
      {gate ? (
        <div className="relative pb-4">
          {waiting.slice(1, 3).map((item, i) => (
            <div
              key={item.id}
              aria-hidden
              className="absolute inset-x-0 bottom-4 h-20 rounded-2xl bg-card shadow-xs ring-1 ring-border/70 transition-[translate,scale] duration-300"
              style={{ translate: `0 ${(i + 1) * 8}px`, scale: `${1 - (i + 1) * 0.04}`, zIndex: 2 - i }}
            />
          ))}
          <section
            key={gate.id}
            aria-label={gate.title}
            className="relative z-10 rounded-2xl bg-card shadow-sm ring-1 ring-border/70 transition-[translate,scale,opacity] duration-300 starting:translate-y-2 starting:scale-[0.97] starting:opacity-50"
          >
            <div className="p-4">
              <p className="flex items-center gap-2 text-muted-foreground">
                <AgentMark name={gate.agent} />
                {gate.agent}
              </p>
              <h3 className="mt-1.5 text-sm font-semibold">{gate.title}</h3>
              {gate.detail && <p className="mt-1 leading-5 text-muted-foreground">{gate.detail}</p>}
              {gate.change && (
                <pre className="mt-3 overflow-x-auto rounded-xl bg-muted/50 py-2 font-mono text-xs leading-5">
                  {gate.change.split("\n").map((line, i) => (
                    <div key={i} className={cn("px-3", line.startsWith("+") && tones.green.soft, line.startsWith("-") && tones.red.soft)}>
                      {line}
                    </div>
                  ))}
                </pre>
              )}
              {note !== undefined && (
                <input
                  autoFocus
                  aria-label="What should change?"
                  placeholder="What should change?"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  onKeyDown={(event) => event.key === "Enter" && note.trim() && answer("changed")}
                  className="mt-3 h-9 w-full rounded-lg bg-background px-3 ring-1 ring-border outline-none focus:ring-2 focus:ring-ring dark:bg-input/30"
                />
              )}
            </div>
            <div className="flex gap-2 border-t border-border/70 p-3">
              <SwankButton onClick={() => answer("rejected")}>Reject</SwankButton>
              {note === undefined ? (
                <SwankButton onClick={() => setNote("")}>Ask for a change</SwankButton>
              ) : (
                <SwankButton disabled={!note.trim()} onClick={() => answer("changed")}>
                  Send note
                </SwankButton>
              )}
              <SwankButton variant="primary" className="ml-auto" onClick={() => answer("approved")}>
                Approve
              </SwankButton>
            </div>
          </section>
        </div>
      ) : (
        <div className="flex h-32 flex-col items-center justify-center gap-3 rounded-2xl bg-muted/50">
          <CircleCheck className="size-5 text-emerald-600 dark:text-emerald-400" />
          <SwankButton size="sm" variant="ghost" onClick={() => setAnswers([])}>
            Start over
          </SwankButton>
        </div>
      )}
    </div>
  )
}
