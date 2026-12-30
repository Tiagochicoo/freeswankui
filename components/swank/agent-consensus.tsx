import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type Voter = { agent: string; /** Its answer in each round. */ votes: string[]; why?: string }

export function AgentConsensus({
  question,
  answers,
  voters,
  round,
  className,
}: {
  question: string
  answers: string[]
  voters: Voter[]
  round: number
  className?: string
}) {
  const vote = (voter: Voter) => voter.votes[Math.min(round, voter.votes.length - 1)]
  const count = (answer: string) => voters.filter((voter) => vote(voter) === answer).length
  const best = answers.toSorted((a, b) => count(b) - count(a))[0]
  const row = 48
  const height = Math.max(voters.length, answers.length) * row
  const ay = (i: number) => (i + 0.5) * (height / answers.length)
  const vy = (i: number) => (i + 0.5) * (height / voters.length)
  const against = voters.filter((voter) => vote(voter) !== best)
  return (
    <Card className={className} title={question} description={`${count(best)} of ${voters.length} say ${best}`}>
      <div className="relative" style={{ height }}>
        <svg aria-hidden viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" className="absolute inset-y-0 left-[30%] h-full w-[38%]">
          {voters.map((voter, i) => {
            const to = ay(answers.indexOf(vote(voter)))
            return (
              <path
                key={voter.agent}
                fill="none"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                style={{ d: `path("M0 ${vy(i)}C50 ${vy(i)} 50 ${to} 100 ${to}")` } as React.CSSProperties}
                className={cn(
                  "transition-[d,stroke] duration-700 ease-in-out motion-reduce:transition-none",
                  tones[vote(voter) === best ? "blue" : "amber"].stroke
                )}
              />
            )
          })}
        </svg>
        {voters.map((voter, i) => (
          <span
            key={voter.agent}
            className="absolute left-0 flex h-9 w-[30%] -translate-y-1/2 items-center gap-2 rounded-xl px-2.5 ring-1 ring-border/70 ring-inset"
            style={{ top: vy(i) }}
          >
            <AgentMark name={voter.agent} />
            {voter.agent}
          </span>
        ))}
        {answers.map((answer, i) => (
          <span
            key={answer}
            className={cn(
              "absolute right-0 flex h-9 w-[32%] -translate-y-1/2 items-center justify-between gap-2 rounded-xl px-3 transition-colors max-sm:px-2",
              answer === best ? tones.blue.soft : "bg-muted"
            )}
            style={{ top: ay(i) }}
          >
            <span className="truncate font-medium">{answer}</span>
            <span className="tabular-nums">{count(answer)}</span>
          </span>
        ))}
      </div>
      <Collapse open={against.length > 0}>
        <ul className="mt-3 space-y-1 border-t border-border/70 pt-3">
          {against.map((voter) => (
            <li key={voter.agent} className="leading-5 text-muted-foreground">
              <span className="font-medium text-foreground">{voter.agent}:</span> {voter.why}
            </li>
          ))}
        </ul>
      </Collapse>
    </Card>
  )
}
