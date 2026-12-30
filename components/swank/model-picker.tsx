"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { Collapse } from "@/components/swank/collapse"
import { Popover } from "@/components/swank/popover"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Switch } from "@/components/swank/switch"
import { cn } from "@/lib/utils"

export type ChatModel = {
  name: string
  detail: string
  /** 1 to 5 */ speed: number
  /** 1 to 5 */ quality: number
  /** 1 to 5 */ cost: number
  price?: string
  thinks?: boolean
}
export type Effort = "Low" | "Medium" | "High"
export type ModelPickerProps = {
  models: ChatModel[]
  value: string
  onValueChange: (name: string) => void
  /** Undefined when extended thinking is off. */ effort?: Effort
  onEffortChange?: (effort: Effort | undefined) => void
  className?: string
}

export function ModelList({ models, value, onValueChange, effort, onEffortChange, className }: ModelPickerProps) {
  const [over, setOver] = React.useState(value)
  const shown = models.find((model) => model.name === over) ?? models[0]
  const current = models.find((model) => model.name === value)
  return (
    <div className={cn("w-72 text-[13px]", className)}>
      <div role="radiogroup" aria-label="Model" onMouseLeave={() => setOver(value)}>
        {models.map((model) => (
          <button
            key={model.name}
            type="button"
            role="radio"
            aria-checked={model.name === value}
            onMouseEnter={() => setOver(model.name)}
            onFocus={() => setOver(model.name)}
            onClick={() => onValueChange(model.name)}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{model.name}</span>
              <span className="block truncate text-xs text-muted-foreground">{model.detail}</span>
            </span>
            {model.name === value && <Check aria-hidden className="size-3.5" />}
          </button>
        ))}
      </div>
      <dl className="mt-1.5 space-y-1.5 border-t border-border/70 px-2.5 pt-2.5 pb-1.5 text-xs">
        {(
          [
            ["Speed", shown.speed, "green"],
            ["Quality", shown.quality, "blue"],
            ["Cost", shown.cost, "amber"],
          ] as const
        ).map(([label, value, tone]) => (
          <div key={label} className="flex items-center gap-2">
            <dt className="w-12 text-muted-foreground">{label}</dt>
            <dd aria-label={`${value} of 5`} className="flex flex-1 gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  style={{ transitionDelay: `${n * 25}ms` }}
                  className={cn("h-1.5 flex-1 rounded-full transition-colors duration-200", n <= value ? tones[tone].solid : "bg-foreground/10")}
                />
              ))}
            </dd>
          </div>
        ))}
        {shown.price && <div className="pt-0.5 text-muted-foreground">{shown.price}</div>}
      </dl>
      {onEffortChange && current?.thinks && (
        <div className="mt-1.5 border-t border-border/70 px-2.5 pt-2.5">
          <Switch row label="Think longer" checked={Boolean(effort)} onCheckedChange={(on) => onEffortChange(on ? "Medium" : undefined)} />
          <Collapse open={Boolean(effort)}>
            <SegmentedControl
              className="mt-2.5 mb-1"
              label="Effort"
              options={["Low", "Medium", "High"]}
              value={effort ?? "Medium"}
              onValueChange={onEffortChange}
            />
          </Collapse>
        </div>
      )}
    </div>
  )
}

export function ModelPicker(props: ModelPickerProps) {
  return (
    <Popover
      label="Model"
      placement="top-end"
      trigger={
        <>
          {props.value}
          {props.effort && <span className="text-muted-foreground">{props.effort}</span>}
          <ChevronDown />
        </>
      }
      triggerProps={{ variant: "ghost", size: "sm" }}
      className="p-1.5"
    >
      <ModelList {...props} className={undefined} />
    </Popover>
  )
}
