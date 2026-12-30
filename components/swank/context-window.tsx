"use client"

import * as React from "react"
import { Minimize2, X } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type ContextPart = { id: string; label: string; tokens: number; tone?: Tone; /** Lets the person remove it. */ removable?: boolean }
export type ContextWindowProps = {
  parts: ContextPart[]
  limit: number
  onRemove?: (id: string) => void
  onCompact?: () => void
  cells?: number
  className?: string
}
const partTones: Tone[] = ["gray", "violet", "amber", "blue", "green", "red"]
/** 128400 becomes "128k". */
export const shortTokens = (value: number) =>
  value >= 1e6
    ? `${Number((value / 1e6).toFixed(1))}M`
    : value >= 1000
      ? `${Number((value / 1000).toFixed(value < 10000 ? 1 : 0))}k`
      : String(Math.round(value))

export function ContextWindow({ parts, limit, onRemove, onCompact, cells = 120, className }: ContextWindowProps) {
  const [over, setOver] = React.useState<string>()
  const used = parts.reduce((sum, part) => sum + part.tokens, 0)
  const owners = Array.from({ length: cells }, (_, i) => {
    let left = ((i + 0.5) / cells) * limit
    return parts.findIndex((part) => (left -= part.tokens) <= 0)
  })
  const tone = (i: number) => parts[i].tone ?? partTones[i % 6]
  return (
    <Card
      className={className}
      title={
        <span className="tabular-nums">
          {shortTokens(used)} <span className="font-normal text-muted-foreground">of {shortTokens(limit)} tokens</span>
        </span>
      }
      action={
        onCompact && (
          <SwankButton size="sm" onClick={onCompact}>
            <Minimize2 />
            Compact
          </SwankButton>
        )
      }
    >
      <div
        role="img"
        aria-label={`${Math.round((used / limit) * 100)}% full`}
        className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-[3px]"
        onMouseLeave={() => setOver(undefined)}
      >
        {owners.map((part, i) => (
          <span
            key={i}
            onMouseEnter={() => setOver(parts[part]?.id)}
            style={{ transitionDelay: `${(i % 24) * 8}ms` }}
            className={cn(
              "aspect-square rounded-[3px] transition-[background-color,opacity] duration-300",
              part < 0 ? "bg-foreground/7" : tones[tone(part)].solid,
              over && parts[part]?.id !== over && "opacity-25"
            )}
          />
        ))}
      </div>
      <ul className="mt-4 space-y-0.5">
        {parts.map((part, i) => (
          <li
            key={part.id}
            onMouseEnter={() => setOver(part.id)}
            onMouseLeave={() => setOver(undefined)}
            className="group flex h-7 items-center gap-2"
          >
            <span aria-hidden className={cn("size-2 rounded-[2px]", tones[tone(i)].solid)} />
            <span className="min-w-0 flex-1 truncate">{part.label}</span>
            {part.removable && onRemove && (
              <IconButton
                small
                label={`Remove ${part.label}`}
                className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                onClick={() => onRemove(part.id)}
              >
                <X />
              </IconButton>
            )}
            <span className="w-10 text-right text-muted-foreground tabular-nums">{shortTokens(part.tokens)}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
