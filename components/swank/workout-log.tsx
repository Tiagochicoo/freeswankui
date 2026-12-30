"use client"

import * as React from "react"
import { Check, Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type WorkoutSet = { weight: number; reps: number; done?: boolean }
export type Exercise = {
  id: string
  name: string
  sets: WorkoutSet[]
  /** The sets from last time, to compare with. */
  before?: WorkoutSet[]
  /** Seconds to rest after each set. */
  rest?: number
}

export type WorkoutLogProps = {
  /** In the order you do them. */
  value: Exercise[]
  onValueChange: (value: Exercise[]) => void
  /** Such as "kg" or "lb". */
  unit?: string
  /** Called when the workout is over. */ onFinish?: () => void
  className?: string
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
const lifted = (sets: WorkoutSet[] = []) => sets.reduce((sum, set) => sum + set.weight * set.reps, 0)

function LogField({
  label,
  value,
  done,
  step,
  onSave,
}: {
  label: string
  value: number
  done?: boolean
  step: number
  onSave: (value: number) => void
}) {
  const [text, setText] = React.useState<string>()
  return (
    <input
      aria-label={label}
      inputMode="decimal"
      value={text ?? String(value)}
      onFocus={(event) => event.target.select()}
      onChange={(event) => setText(event.target.value)}
      onBlur={() => {
        const number = Number(text?.replace(",", "."))
        if (text?.trim() && number >= 0) onSave(number)
        setText(undefined)
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.currentTarget.blur()
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
        event.preventDefault()
        setText(undefined)
        onSave(Math.max(0, value + (event.key === "ArrowUp" ? step : -step)))
      }}
      className={cn(
        "h-9 w-full rounded-lg text-center text-sm font-semibold tabular-nums transition-colors outline-none focus:bg-background focus:ring-2 focus:ring-ring",
        done ? "bg-transparent" : "bg-foreground/6 hover:bg-foreground/10"
      )}
    />
  )
}

export function WorkoutLog({ value, onValueChange, unit = "kg", onFinish, className }: WorkoutLogProps) {
  const [rest, setRest] = React.useState<{ until: number; length: number; name: string }>()
  const [now, setNow] = React.useState(0)
  const left = rest ? Math.max(0, Math.ceil((rest.until - now) / 1000)) : 0
  React.useEffect(() => {
    if (!rest) return
    const timer = setInterval(() => {
      setNow(Date.now())
      if (Date.now() < rest.until) return
      navigator.vibrate?.(200)
      setRest(undefined)
    }, 250)
    return () => clearInterval(timer)
  }, [rest])
  const all = value.flatMap((exercise) => exercise.sets)
  const done = all.filter((set) => set.done)
  const setSets = (id: string, change: (sets: WorkoutSet[]) => WorkoutSet[]) =>
    onValueChange(value.map((exercise) => (exercise.id === id ? { ...exercise, sets: change(exercise.sets) } : exercise)))
  const tick = (exercise: Exercise, i: number) => {
    const next = !exercise.sets[i].done
    setSets(exercise.id, (sets) => sets.map((set, at) => (at === i ? { ...set, done: next } : set)))
    const length = exercise.rest ?? 90
    const more = done.length + 1 < all.length
    if (next && more) {
      setNow(Date.now())
      setRest({ until: Date.now() + length * 1000, length, name: exercise.name })
    } else setRest(undefined)
  }
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <div className="mb-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="tabular-nums">
            <span className="text-2xl font-semibold tracking-[-0.03em]">{lifted(done).toLocaleString("en-GB")}</span>{" "}
            <span className="text-muted-foreground">{unit} lifted</span>
          </p>
          <p className="text-muted-foreground tabular-nums">
            {done.length} of {all.length} sets
          </p>
        </div>
        <div aria-hidden className="mt-2 h-1.5 overflow-hidden rounded-full bg-foreground/8">
          <div
            className="h-full rounded-full bg-emerald-500 transition-[width] duration-400"
            style={{ width: `${(done.length / Math.max(1, all.length)) * 100}%` }}
          />
        </div>
      </div>
      <div className="space-y-5">
        {value.map((exercise) => {
          const more = lifted(exercise.sets) - lifted(exercise.before)
          return (
            <section key={exercise.id} aria-label={exercise.name}>
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <h3 className="truncate text-sm font-semibold">{exercise.name}</h3>
                {exercise.before && (
                  <span
                    className={cn(
                      "shrink-0 text-xs tabular-nums",
                      more > 0 ? "font-medium text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"
                    )}
                  >
                    {more > 0 ? `+${more} ${unit} on last time` : more < 0 ? `${-more} ${unit} less than last time` : "Same as last time"}
                  </span>
                )}
              </div>
              <div role="table" aria-label={`Sets of ${exercise.name}`}>
                <div
                  role="row"
                  className="grid grid-cols-[1.75rem_1fr_4rem_4rem_2.5rem] items-center gap-1.5 px-1 pb-1 text-xs text-muted-foreground"
                >
                  {["Set", "Last time", unit, "Reps"].map((name, i) => (
                    <span key={name} role="columnheader" className={cn(i !== 1 && "text-center")}>
                      {name}
                    </span>
                  ))}
                  <span role="columnheader" className="sr-only">
                    Done
                  </span>
                </div>
                {exercise.sets.map((set, i) => {
                  const old = exercise.before?.[i]
                  const change = (part: Partial<WorkoutSet>) =>
                    setSets(exercise.id, (sets) => sets.map((one, at) => (at === i ? { ...one, ...part } : one)))
                  return (
                    <div
                      key={i}
                      role="row"
                      className={cn(
                        "grid grid-cols-[1.75rem_1fr_4rem_4rem_2.5rem] items-center gap-1.5 rounded-xl px-1 py-1 transition-colors duration-300",
                        set.done && "bg-emerald-500/12"
                      )}
                    >
                      <span role="cell" className="text-center font-medium text-muted-foreground tabular-nums">
                        {i + 1}
                      </span>
                      <span role="cell" className="truncate text-muted-foreground tabular-nums">
                        {old ? `${old.weight} × ${old.reps}` : "–"}
                      </span>
                      <span role="cell">
                        <LogField
                          label={`${exercise.name}, set ${i + 1}, ${unit}`}
                          value={set.weight}
                          step={2.5}
                          done={set.done}
                          onSave={(weight) => change({ weight })}
                        />
                      </span>
                      <span role="cell">
                        <LogField
                          label={`${exercise.name}, set ${i + 1}, reps`}
                          value={set.reps}
                          step={1}
                          done={set.done}
                          onSave={(reps) => change({ reps })}
                        />
                      </span>
                      <span role="cell" className="flex justify-center">
                        <button
                          type="button"
                          aria-pressed={Boolean(set.done)}
                          aria-label={`Set ${i + 1} of ${exercise.name} done`}
                          onClick={() => tick(exercise, i)}
                          className={cn(
                            "flex size-9 cursor-pointer items-center justify-center rounded-lg transition-[background-color,color,scale] outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-90",
                            set.done ? "bg-emerald-600 text-white" : "bg-foreground/6 text-muted-foreground hover:bg-foreground/12"
                          )}
                        >
                          <Check className="size-4.5" strokeWidth={2.5} />
                        </button>
                      </span>
                    </div>
                  )
                })}
              </div>
              <SwankButton
                size="sm"
                variant="ghost"
                className="mt-1 w-full"
                aria-label={`Add a set of ${exercise.name}`}
                onClick={() => setSets(exercise.id, (sets) => [...sets, { weight: sets.at(-1)?.weight ?? 20, reps: sets.at(-1)?.reps ?? 10 }])}
              >
                <Plus /> Add a set
              </SwankButton>
            </section>
          )
        })}
      </div>
      <div className={cn("mt-4", rest && "sticky bottom-3 z-10")}>
        {rest ? (
          <div
            role="timer"
            aria-label="Rest"
            className="relative flex items-center gap-3 overflow-hidden rounded-xl bg-neutral-900 p-2 pl-4 text-white shadow-lg transition-[opacity,translate] duration-300 starting:translate-y-3 starting:opacity-0 dark:bg-neutral-800"
          >
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 bg-brand-500/45 transition-[width] duration-300 ease-linear"
              style={{ width: `${Math.min(100, ((rest.until - now) / 1000 / rest.length) * 100)}%` }}
            />
            <span className="relative min-w-0 flex-1">
              <span className="block text-lg leading-5 font-semibold tabular-nums">{clock(left)}</span>
              <span className="block truncate text-xs text-white/80">Rest</span>
            </span>
            <button
              type="button"
              onClick={() => setRest({ ...rest, until: rest.until + 15000, length: rest.length + 15 })}
              className="relative h-9 cursor-pointer rounded-lg bg-white/15 px-3 font-medium outline-none hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-white"
            >
              +15 s
            </button>
            <button
              type="button"
              onClick={() => setRest(undefined)}
              className="relative h-9 cursor-pointer rounded-lg bg-white px-3 font-medium text-neutral-900 outline-none hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900"
            >
              Skip
            </button>
          </div>
        ) : (
          <SwankButton variant="primary" size="lg" className="w-full" disabled={!done.length} onClick={onFinish}>
            {done.length === all.length ? "Finish the workout" : "Finish early"}
          </SwankButton>
        )}
      </div>
    </div>
  )
}
