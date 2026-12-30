import { Badge, type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"
import { Card } from "@/components/swank/card"
import { shortTokens } from "@/components/swank/context-window"
import { Treemap } from "@/components/swank/treemap"

export type PromptTreemapProps = { parts: { id: string; label: string; tokens: number; tone?: Tone }[]; limit: number; className?: string }

export function PromptTreemap({ parts, limit, className }: PromptTreemapProps) {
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
        className="aspect-[7/4]"
        label="What fills the memory"
        format={shortTokens}
        items={[
          ...parts.map((part) => ({ id: part.id, label: part.label, value: part.tokens, tone: part.tone })),
          { id: "free", label: "Free", value: Math.max(0, limit - used), tone: "gray" },
        ]}
      />
      {/* Names every part, because the small tiles have no room for one. */}
      <ul className="mt-3 grid grid-cols-2 gap-x-6 text-xs">
        {parts.map((part) => (
          <li key={part.id} className="flex h-6 items-center gap-2">
            <span aria-hidden className={cn("size-2 rounded-[3px]", tones[part.tone ?? "blue"].solid)} />
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{part.label}</span>
            <span className="tabular-nums">{shortTokens(part.tokens)}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
