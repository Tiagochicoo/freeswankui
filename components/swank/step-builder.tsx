"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, Check, EllipsisVertical, Play, Plus, Power, Trash2 } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type BuilderStep = { id: string; title: string; detail?: string; kind: string; off?: boolean }
export type BuilderKind = { id: string; label: string; icon: React.ReactNode; tone: Tone }

export function StepBuilder({
  kinds,
  steps,
  onStepsChange,
  className,
}: {
  kinds: BuilderKind[]
  steps: BuilderStep[]
  /** The first step is the trigger and stays first. */ onStepsChange: (steps: BuilderStep[]) => void
  className?: string
}) {
  const [running, setRunning] = React.useState<number>()
  const active = steps.filter((step) => !step.off)
  React.useEffect(() => {
    if (running === undefined) return
    const timer = setTimeout(() => setRunning(running >= active.length ? undefined : running + 1), running >= active.length ? 1400 : 650)
    return () => clearTimeout(timer)
  }, [running, active.length])
  const insert = (at: number, kind: BuilderKind) =>
    onStepsChange([
      ...steps.slice(0, at),
      { id: crypto.randomUUID(), title: kind.label, detail: "Not set up yet", kind: kind.id },
      ...steps.slice(at),
    ])
  const swap = (i: number, by: number) => {
    const next = [...steps]
    ;[next[i], next[i + by]] = [next[i + by], next[i]]
    onStepsChange(next)
  }
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <ol>
        {steps.map((step, i) => {
          const kind = kinds.find((item) => item.id === step.kind) ?? kinds[0]
          const order = active.indexOf(step)
          const lit = running !== undefined && order === running
          const passed = running !== undefined && order >= 0 && order < running
          return (
            <li key={step.id}>
              <div
                className={cn(
                  "group/s flex items-center gap-3 rounded-2xl bg-card p-2.5 pr-3 shadow-xs ring-1 ring-border/70 transition-[box-shadow,opacity]",
                  lit && "ring-2 ring-brand-500",
                  step.off && "opacity-50"
                )}
              >
                <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl [&_svg]:size-4.5", tones[kind.tone].soft)}>
                  {kind.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{step.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{i === 0 ? `Starts when: ${step.detail}` : step.detail}</p>
                </div>
                {lit ? (
                  <Spinner className="size-4 text-brand-600 dark:text-brand-400" />
                ) : passed ? (
                  <Check aria-label="Passed" className="size-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  i > 0 &&
                  running === undefined && (
                    <DropdownMenu
                      label={`${step.title} options`}
                      trigger={<EllipsisVertical />}
                      triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": `${step.title} options` }}
                      items={[
                        { label: "Move up", icon: <ArrowUp />, disabled: i === 1, onSelect: () => swap(i, -1) },
                        { label: "Move down", icon: <ArrowDown />, disabled: i === steps.length - 1, onSelect: () => swap(i, 1) },
                        {
                          label: step.off ? "Switch on" : "Switch off",
                          icon: <Power />,
                          onSelect: () => onStepsChange(steps.map((other) => (other === step ? { ...step, off: !step.off } : other))),
                        },
                        "separator",
                        { label: "Remove", icon: <Trash2 />, danger: true, onSelect: () => onStepsChange(steps.filter((other) => other !== step)) },
                      ]}
                    />
                  )
                )}
              </div>
              <div className="relative flex h-9 items-center justify-center">
                <span aria-hidden className={cn("absolute inset-y-0 w-px", passed ? "bg-emerald-500" : "bg-border")} />
                <DropdownMenu
                  label="Add a step"
                  trigger={<Plus />}
                  triggerProps={{
                    size: "icon-sm",
                    "aria-label": `Add a step after ${step.title}`,
                    disabled: running !== undefined,
                    className: "relative size-6 rounded-full [&_svg]:size-3.5",
                  }}
                  items={kinds.slice(1).map((item) => ({ label: item.label, icon: item.icon, onSelect: () => insert(i + 1, item) }))}
                />
              </div>
            </li>
          )
        })}
      </ol>
      <div className="flex justify-center">
        <SwankButton variant="primary" disabled={running !== undefined} onClick={() => setRunning(0)}>
          {running === undefined ? (
            <>
              <Play />
              Test run
            </>
          ) : running >= active.length ? (
            <>
              <Check />
              All steps passed
            </>
          ) : (
            "Testing"
          )}
        </SwankButton>
      </div>
    </div>
  )
}
