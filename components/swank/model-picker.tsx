"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"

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
  icon?: React.ReactNode
  /** A small word after the name, such as "New". */ tag?: string
  disabled?: boolean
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
  const [over, setOver] = React.useState<string>()
  const shown = models.find((model) => model.name === over) ?? models.find((model) => model.name === value) ?? models[0]
  const current = models.find((model) => model.name === value)
  return (
    <div className={cn("w-72 text-[13px]", className)}>
      <div
        role="radiogroup"
        aria-label="Model"
        className="space-y-0.5"
        onMouseLeave={() => setOver(undefined)}
        onBlur={() => setOver(undefined)}
        onKeyDown={(event) => {
          const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
          if (!step) return
          event.preventDefault()
          const rows = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=radio]:not(:disabled)")]
          const next = rows[(rows.indexOf(document.activeElement as HTMLButtonElement) + step + rows.length) % rows.length]
          next?.focus()
          next?.click()
        }}
      >
        {models.map((model, i) => {
          const on = model.name === value
          return (
            <button
              key={model.name}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on || (!current && i === 0) ? 0 : -1}
              disabled={model.disabled}
              onMouseEnter={() => setOver(model.name)}
              onFocus={() => setOver(model.name)}
              onClick={() => onValueChange(model.name)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
                on && "bg-muted/70"
              )}
            >
              {model.icon && (
                <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-card text-muted-foreground shadow-xs ring-1 ring-border [&_svg]:size-4">
                  {model.icon}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 leading-4.5 font-medium">
                  {model.name}
                  {model.tag && <span className="rounded-full bg-brand-500/12 px-1.5 text-[11px] leading-4 text-brand-700 dark:text-brand-300">{model.tag}</span>}
                </span>
                <span className="block truncate text-xs leading-4.5 text-muted-foreground">{model.detail}</span>
              </span>
              <Check
                aria-hidden
                className={cn("size-4 shrink-0 text-brand-600 transition-[opacity,scale] duration-200 motion-reduce:transition-none dark:text-brand-400", !on && "scale-50 opacity-0")}
              />
            </button>
          )
        })}
      </div>
      <dl className="mx-2.5 mt-2 space-y-2 border-t border-border/70 pt-3 pb-2 text-xs">
        {(
          [
            ["Speed", shown.speed],
            ["Quality", shown.quality],
            ["Cost", shown.cost],
          ] as const
        ).map(([label, value]) => (
          <div key={label} className="flex items-center gap-3">
            <dt className="w-11 text-muted-foreground">{label}</dt>
            <dd aria-label={`${value} of 5`} className="flex flex-1 gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  style={{ transitionDelay: `${n * 20}ms` }}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors duration-200 motion-reduce:transition-none",
                    n > value ? "bg-foreground/10" : label === "Cost" ? "bg-amber-500" : "bg-foreground/75"
                  )}
                />
              ))}
            </dd>
          </div>
        ))}
        {shown.price && <div className="text-muted-foreground tabular-nums">{shown.price}</div>}
      </dl>
      {onEffortChange && (
        <Collapse open={Boolean(current?.thinks)}>
          <div className="mx-2.5 border-t border-border/70 pt-3 pb-1.5">
            <Switch row label="Think longer" checked={Boolean(effort)} onCheckedChange={(on) => onEffortChange(on ? "Medium" : undefined)} />
            <Collapse open={Boolean(effort)}>
              <SegmentedControl
                className="mt-3 mb-0.5 flex w-full [&>*]:flex-1 [&>*]:justify-center"
                label="Effort"
                options={["Low", "Medium", "High"]}
                value={effort ?? "Medium"}
                onValueChange={onEffortChange}
              />
            </Collapse>
          </div>
        </Collapse>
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
          {props.effort && <span className="font-normal text-muted-foreground">{props.effort}</span>}
          <ChevronDown className="opacity-60" />
        </>
      }
      triggerProps={{ variant: "ghost", className: cn("gap-1.5 px-2", props.className) }}
      className="w-auto rounded-2xl p-1.5"
    >
      <ModelList {...props} className={undefined} />
    </Popover>
  )
}
