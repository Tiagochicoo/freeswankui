"use client"

import * as React from "react"
import { Folder } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { FlowCanvas } from "@/components/swank/flow-canvas"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type BoardLink = { agent: string; project: string }
export type BoardProject = { id: string; name: string; results: { id: string; label: string; asks?: boolean }[] }

export function DeliveryMap({
  agents,
  projects,
  links,
  onSignOff,
  className,
}: {
  agents: { name: string; working?: boolean }[]
  projects: BoardProject[]
  links: BoardLink[]
  onSignOff?: (id: string) => void
  className?: string
}) {
  const [over, setOver] = React.useState<string>()
  const [signed, setSigned] = React.useState<string[]>([])
  const [box, room] = useWidth<HTMLDivElement>()
  const sign = (id: string) => {
    setSigned([...signed, id])
    onSignOff?.(id)
  }
  const results = projects.flatMap((project) => project.results.map((result) => ({ ...result, project: project.id })))
  const height = Math.max(agents.length, projects.length, results.length) * 60
  const y = (i: number, count: number) => (i + 0.5) * (height / count) - 22
  const lit = (id: string) =>
    !over ||
    id === over ||
    links.some((link) => (link.agent === over && link.project === id) || (link.project === over && link.agent === id)) ||
    results.some((result) => (result.id === over && result.project === id) || (result.project === over && result.id === id))
  const nodes = [
    ...agents.map((agent, i) => ({
      id: agent.name,
      x: 0,
      y: y(i, agents.length),
      width: 150,
      height: 44,
      body: (
        <>
          <AgentMark name={agent.name} working={agent.working} />
          <span className="font-medium">{agent.name}</span>
        </>
      ),
    })),
    ...projects.map((project, i) => ({
      id: project.id,
      x: 270,
      y: y(i, projects.length),
      width: 170,
      height: 44,
      body: (
        <>
          <Folder aria-hidden className="size-4 text-muted-foreground" />
          <span className="truncate font-medium">{project.name}</span>
        </>
      ),
    })),
    ...results.map((result, i) => {
      const waits = result.asks && !signed.includes(result.id)
      return {
        id: result.id,
        x: 560,
        y: y(i, results.length),
        width: 240,
        height: 44,
        body: (
          <>
            <span aria-hidden className={cn("size-2 shrink-0 rounded-full", tones[waits ? "red" : "green"].solid)} />
            <span className="min-w-0 flex-1 truncate">{result.label}</span>
            {waits && (
              <SwankButton size="sm" onClick={() => sign(result.id)}>
                Sign off
              </SwankButton>
            )}
          </>
        ),
      }
    }),
  ]
  // Three columns don't fit a phone, so there each project is a card with its agents and results.
  if (room > 0 && room < 576)
    return (
      <div ref={box} role="group" aria-label="Agents, projects and results" className={cn("w-full space-y-2.5 text-[13px]", className)}>
        {projects.map((project) => (
          <section key={project.id} aria-label={project.name} className="rounded-2xl bg-card shadow-xs ring-1 ring-border/70">
            <div className="flex h-11 items-center gap-2 border-b border-border/70 px-3.5">
              <Folder aria-hidden className="size-4 shrink-0 text-muted-foreground" />
              <h3 className="min-w-0 flex-1 truncate font-medium">{project.name}</h3>
              {agents
                .filter((agent) => links.some((link) => link.agent === agent.name && link.project === project.id))
                .map((agent) => (
                  <AgentMark key={agent.name} name={agent.name} working={agent.working} />
                ))}
            </div>
            <ul className="px-3.5 py-1">
              {project.results.map((result) => {
                const waits = result.asks && !signed.includes(result.id)
                return (
                  <li key={result.id} className="flex min-h-10 items-center gap-2.5">
                    <span aria-hidden className={cn("mx-1 size-2 shrink-0 rounded-full", tones[waits ? "red" : "green"].solid)} />
                    <span className="min-w-0 flex-1">{result.label}</span>
                    {waits && (
                      <SwankButton size="sm" onClick={() => sign(result.id)}>
                        Sign off
                      </SwankButton>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    )
  return (
    <div ref={box} className={cn("w-full text-[13px]", className)}>
    <FlowCanvas
      label="Agents, projects and results"
      width={800}
      height={height}
      nodes={nodes}
      edges={[
        ...links.map((link) => ({
          from: link.agent,
          to: link.project,
          tone: lit(link.agent) && lit(link.project) && over ? ("blue" as const) : ("gray" as const),
        })),
        ...results.map((result) => ({
          from: result.project,
          to: result.id,
          tone: result.asks && !signed.includes(result.id) ? ("red" as const) : ("gray" as const),
        })),
      ]}
      renderNode={(node) => (
        <div
          onMouseEnter={() => setOver(node.id)}
          onMouseLeave={() => setOver(undefined)}
          className={cn(
            "flex h-11 items-center gap-2 rounded-xl bg-card px-3 shadow-xs ring-1 ring-border/70 transition-opacity",
            !lit(node.id) && "opacity-35"
          )}
        >
          {node.body}
        </div>
      )}
    />
    </div>
  )
}
