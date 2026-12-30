import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { FlowCanvas } from "@/components/swank/flow-canvas"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type CrewMember = { id: string; name: string; role: string; doing: string; /** 0 to 100 */ context: number; tools: string[]; idle?: boolean }
export type TeamDiagramProps = {
  lead: CrewMember
  crew: CrewMember[]
  /** Ids of helpers the lead is passing work to. */ handing?: string[]
  className?: string
}

function CrewCard({ member }: { member: CrewMember }) {
  return (
    <div className={cn("h-full rounded-xl bg-card p-3 text-[13px] shadow-xs ring-1 ring-border/70", member.idle && "bg-muted/40 shadow-none")}>
      <div className="flex items-center gap-2">
        <AgentMark tile name={member.name} working={!member.idle} className={cn(member.idle && "opacity-60")} />
        <div className="min-w-0">
          <p className="truncate leading-4 font-medium">{member.name}</p>
          <p className="truncate text-xs text-muted-foreground">{member.role}</p>
        </div>
      </div>
      <p className="mt-2 truncate">
        {member.idle ? <span className="text-muted-foreground">{member.doing}</span> : <ShimmerText>{member.doing}</ShimmerText>}
      </p>
      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
        <span role="img" aria-label={`Memory ${member.context}% full`} className="h-1 flex-1 overflow-hidden rounded-full bg-foreground/10">
          <span
            className={cn("block h-full rounded-full", member.context > 80 ? "bg-amber-500" : "bg-brand-600 dark:bg-brand-500")}
            style={{ width: `${member.context}%` }}
          />
        </span>
        {member.context}%
      </div>
      <p className="mt-2 flex flex-wrap gap-1">
        {member.tools.map((tool) => (
          <Badge key={tool}>{tool}</Badge>
        ))}
      </p>
    </div>
  )
}

export function TeamDiagram({ lead, crew, handing = [], className }: TeamDiagramProps) {
  const width = 860
  const cell = width / crew.length
  const nodes = [
    { ...lead, x: width / 2 - 100, y: 2, width: 200, height: 136 },
    ...crew.map((member, i) => ({ ...member, x: i * cell + (cell - 200) / 2, y: 222, width: 200, height: 136 })),
  ]
  return (
    <div className={cn("w-full", className)}>
      {/* The diagram would be too small to read on a phone, so it turns into a list there. */}
      <ul aria-label={`${lead.name} and its crew`} className="space-y-2 sm:hidden">
        <li>
          <CrewCard member={lead} />
        </li>
        {crew.map((member) => (
          <li key={member.id} className="relative pl-6">
            <span aria-hidden className="absolute -top-2 left-2 h-9 w-4 rounded-bl-lg border-b border-l border-input" />
            <span aria-hidden className="absolute -top-2 bottom-0 left-2 border-l border-input [li:last-child>&]:hidden" />
            <CrewCard member={member} />
          </li>
        ))}
      </ul>
    <FlowCanvas
      label={`${lead.name} and its crew`}
      className="max-sm:hidden"
      width={width}
      height={362}
      nodes={nodes}
      edges={crew.map((member) => ({ from: lead.id, to: member.id, axis: "y" as const, live: handing.includes(member.id), dashed: member.idle, tone: handing.includes(member.id) ? ("blue" as const) : undefined }))}
      renderNode={(node) => <CrewCard member={node} />}
    />
    </div>
  )
}
