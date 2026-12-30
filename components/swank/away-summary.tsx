"use client"

import * as React from "react"
import { Check, X } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type AwayItem = { id: string; text: string; detail?: string; kind: "needs" | "failed" | "done"; action?: string }

export function AwaySummary({
  away,
  items,
  onAction,
  onDismiss,
  className,
}: {
  /** How long you were gone, such as "3 hours". */ away: string
  items: AwayItem[]
  onAction?: (id: string) => void
  onDismiss?: () => void
  className?: string
}) {
  const [handled, setHandled] = React.useState<string[]>([])
  const groups = [
    ["needs", "Needs you", "amber"],
    ["failed", "Did not work", "red"],
    ["done", "Done", "green"],
  ] as const
  return (
    <Card
      className={className}
      title="While you were away"
      description={`You were gone for ${away}.`}
      action={
        onDismiss && (
          <IconButton small label="Dismiss" onClick={onDismiss}>
            <X />
          </IconButton>
        )
      }
    >
      <div className="space-y-3">
        {groups.map(([kind, title, tone]) => {
          const list = items.filter((item) => item.kind === kind)
          return (
            list.length > 0 && (
              <div key={kind}>
                <h4 className={cn("mb-1 text-xs font-medium", tones[tone].text)}>{title}</h4>
                <ul>
                  {list.map((item) => (
                    <li key={item.id} className="flex min-h-9 items-center gap-2.5">
                      <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", tones[tone].solid)} />
                      <span className="min-w-0 flex-1">
                        <span className={cn("block truncate", handled.includes(item.id) && "text-muted-foreground line-through")}>{item.text}</span>
                        {item.detail && <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>}
                      </span>
                      {item.action &&
                        (handled.includes(item.id) ? (
                          <Check aria-label="Handled" className="size-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <SwankButton
                            size="sm"
                            onClick={() => {
                              setHandled([...handled, item.id])
                              onAction?.(item.id)
                            }}
                          >
                            {item.action}
                          </SwankButton>
                        ))}
                    </li>
                  ))}
                </ul>
              </div>
            )
          )
        })}
      </div>
    </Card>
  )
}
