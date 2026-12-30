import { Badge, type Tone } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { shortTokens } from "@/components/swank/context-window"
import { Treemap } from "@/components/swank/treemap"

export type ContextMapProps = { parts: { id: string; label: string; tokens: number; tone?: Tone }[]; limit: number; className?: string }

export function ContextMap({ parts, limit, className }: ContextMapProps) {
  const used = parts.reduce((sum, part) => sum + part.tokens, 0)
  const share = Math.round((used / limit) * 100)
  return (
    <Card
      className={className}
      title={<span className="tabular-nums">{share}% full</span>}
      description={
        <span className="tabular-nums">
          {shortTokens(used)} of {shortTokens(limit)} tokens
        </span>
      }
      action={
        <Badge tone={share > 85 ? "red" : share > 65 ? "amber" : "green"}>
          {share > 85 ? "Almost full" : share > 65 ? "Filling up" : "Plenty left"}
        </Badge>
      }
    >
      <Treemap
        label="What fills the memory"
        format={shortTokens}
        items={[
          ...parts.map((part) => ({ id: part.id, label: part.label, value: part.tokens, tone: part.tone })),
          { id: "free", label: "Free", value: Math.max(0, limit - used), tone: "gray" },
        ]}
      />
    </Card>
  )
}
