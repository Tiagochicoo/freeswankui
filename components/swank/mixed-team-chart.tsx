"use client"

import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { FlowCanvas } from "@/components/swank/flow-canvas"
import { cn } from "@/lib/utils"

export type OrgMember = { id: string; name: string; role: string; boss?: string; agent?: boolean; /** Has a question for its owner. */ asks?: string }

export function MixedTeamChart({ members, onAnswer, className }: { members: OrgMember[]; onAnswer?: (id: string) => void; className?: string }) {
  const [answered, setAnswered] = React.useState<string[]>([])
  const kids = (id?: string) => members.filter((member) => member.boss === id)
  const [cell, row] = [178, 116]
  const place = new Map<string, { x: number; y: number }>()
  let next = 0
  const lay = (member: OrgMember, depth: number): number => {
    const below = kids(member.id)
    const at = below.length ? below.map((kid) => lay(kid, depth + 1)).reduce((a, b) => a + b, 0) / below.length : next++
    place.set(member.id, { x: at * cell, y: depth * row })
    return at
  }
  kids(undefined).forEach((member) => lay(member, 0))
  // On a phone the chart becomes an indented list.
  const rows: { id: string; depth: number }[] = []
  const list = (member: OrgMember, depth: number) => {
    rows.push({ id: member.id, depth })
    kids(member.id).forEach((kid) => list(kid, depth + 1))
  }
  kids(undefined).forEach((member) => list(member, 0))
  const asking = members.find((member) => member.asks && !answered.includes(member.id))
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <FlowCanvas
        label="People and agents"
        className="w-full"
        width={next * cell - 14}
        height={Math.max(...[...place.values()].map((p) => p.y)) + 72}
        nodes={members.map((member) => ({ id: member.id, ...place.get(member.id)!, width: 164, height: 64 }))}
        compact={{
          width: 330,
          height: rows.length * 74 - 10,
          axis: "rail",
          at: Object.fromEntries(rows.map(({ id, depth }, i) => [id, { x: depth * 44, y: i * 74, width: 330 - depth * 44 }])),
        }}
        edges={members
          .filter((member) => member.boss)
          .map((member) => ({
            from: member.boss!,
            to: member.id,
            axis: "y" as const,
            tone: member.id === asking?.id ? ("amber" as const) : ("gray" as const),
            live: member.id === asking?.id,
          }))}
        renderNode={(node) => {
          const member = members.find((item) => item.id === node.id)!
          return (
            <div
              className={cn(
                "flex h-16 items-center gap-2.5 rounded-xl bg-card px-3 shadow-xs ring-1 ring-border/70",
                (member.id === asking?.id || member.id === asking?.boss) && "ring-2 ring-amber-500"
              )}
            >
              {member.agent ? <AgentMark tile name={member.name} /> : <SwankAvatar name={member.name} className="size-7" />}
              <div className="min-w-0">
                <p className="truncate font-medium">{member.name}</p>
                <p className="truncate text-xs text-muted-foreground">{member.role}</p>
              </div>
            </div>
          )
        }}
      />
      <div role="status" className="mt-4 flex min-h-9 items-center justify-center gap-2.5">
        {asking ? (
          <>
            <span>
              <span className="font-medium">{asking.name}</span> asks {members.find((member) => member.id === asking.boss)?.name}: {asking.asks}
            </span>
            <SwankButton
              size="sm"
              onClick={() => {
                setAnswered([...answered, asking.id])
                onAnswer?.(asking.id)
              }}
            >
              Yes
            </SwankButton>
          </>
        ) : (
          <span className="text-muted-foreground">No open questions</span>
        )}
      </div>
    </div>
  )
}
