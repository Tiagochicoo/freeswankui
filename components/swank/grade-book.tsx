"use client"

import * as React from "react"

import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type GradeTask = {
  id: string
  name: string
  /** The highest mark. */
  max: number
  /** How much it counts, compared to the other tasks. */
  weight: number
}
export type GradeStudent = { id: string; name: string }

export type GradeBookProps = {
  /** Everyone in the class. */
  students: GradeStudent[]
  tasks: GradeTask[]
  /** Marks by student id and task id, such as { ana: { essay: 17 } }. */
  value: Record<string, Record<string, number>>
  onValueChange: (value: Record<string, Record<string, number>>) => void
  /** Averages below this share, from 0 to 1, are shown in red. */
  pass?: number
  /** Counts missing work as zero instead of leaving it out. */
  missingAsZero?: boolean
  className?: string
}

/** The weighted average, from 0 to 1, or nothing when there are no marks yet. */
export function averageGrade(tasks: GradeTask[], marks: Record<string, number> = {}, missingAsZero = false) {
  const counted = tasks.filter((task) => missingAsZero || marks[task.id] !== undefined)
  const weight = counted.reduce((sum, task) => sum + task.weight, 0)
  return weight ? counted.reduce((sum, task) => sum + ((marks[task.id] ?? 0) / task.max) * task.weight, 0) / weight : undefined
}
const percent = (part?: number) => (part === undefined ? "–" : `${Math.round(part * 100)}%`)

/** One mark. It keeps what is typed until you leave it, and refuses marks that can't be right. */
function MarkCell({
  mark,
  max,
  label,
  onSave,
  onMove,
  cell,
}: {
  mark?: number
  max: number
  label: string
  onSave: (mark?: number) => void
  onMove: (x: number, y: number) => void
  cell: string
}) {
  const [text, setText] = React.useState<string>()
  const shown = text ?? (mark === undefined ? "" : String(mark))
  const number = Number(shown.replace(",", "."))
  const wrong = shown.trim() !== "" && (Number.isNaN(number) || number < 0 || number > max)
  const save = () => {
    if (text !== undefined && !wrong) onSave(text.trim() === "" ? undefined : number)
    setText(undefined)
  }
  return (
    <input
      data-cell={cell}
      inputMode="decimal"
      aria-label={label}
      aria-invalid={wrong}
      title={wrong ? `A mark from 0 to ${max}` : undefined}
      value={shown}
      placeholder="–"
      onFocus={(event) => event.target.select()}
      onChange={(event) => setText(event.target.value)}
      onBlur={save}
      onKeyDown={(event) => {
        const by = { ArrowUp: [0, -1], ArrowDown: [0, 1], Enter: [0, 1] }[event.key]
        const { selectionStart, selectionEnd, value } = event.currentTarget
        const all = selectionStart === 0 && selectionEnd === value.length
        if (event.key === "Escape") setText(undefined)
        else if (by) {
          event.preventDefault()
          onMove(by[0], by[1])
        } else if (event.key === "ArrowLeft" && (all || selectionEnd === 0)) {
          event.preventDefault()
          onMove(-1, 0)
        } else if (event.key === "ArrowRight" && (all || selectionStart === value.length)) {
          event.preventDefault()
          onMove(1, 0)
        }
      }}
      className={cn(
        "h-10 w-full bg-transparent text-center tabular-nums outline-none transition-colors placeholder:text-amber-700 hover:bg-foreground/4 focus:bg-background focus:ring-2 focus:ring-brand-500 focus:ring-inset aria-invalid:text-red-600 aria-invalid:focus:ring-red-500 dark:placeholder:text-amber-400",
        shown === "" && "bg-amber-500/8"
      )}
    />
  )
}

export function GradeBook({ students, tasks, value, onValueChange, pass = 0.5, missingAsZero = false, className }: GradeBookProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const [sort, setSort] = React.useState<"name" | "low" | "high">("name")
  const average = (id: string) => averageGrade(tasks, value[id], missingAsZero)
  const list = sort === "name" ? students : students.toSorted((a, b) => ((average(a.id) ?? -1) - (average(b.id) ?? -1)) * (sort === "low" ? 1 : -1))
  const averages = students.map((student) => average(student.id)).filter((one) => one !== undefined)
  const whole = averages.length ? averages.reduce((sum, one) => sum + one, 0) / averages.length : undefined
  const total = tasks.reduce((sum, task) => sum + task.weight, 0)
  const missing = students.reduce((sum, student) => sum + tasks.filter((task) => value[student.id]?.[task.id] === undefined).length, 0)
  const spread = Array.from({ length: 10 }, (_, i) => averages.filter((one) => Math.min(9, Math.floor(one * 10)) === i).length)
  const focus = (x: number, y: number) => root.current?.querySelector<HTMLElement>(`[data-cell="${x}:${y}"]`)?.focus()
  const save = (student: string, task: string, mark?: number) => {
    const { [task]: _, ...rest } = value[student] ?? {}
    onValueChange({ ...value, [student]: mark === undefined ? rest : { ...rest, [task]: mark } })
  }
  return (
    <div ref={root} className={cn("w-full text-[13px]", className)}>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex gap-5 whitespace-nowrap sm:gap-6">
          <div>
            <p className="text-xs text-muted-foreground">Class average</p>
            <p className="text-2xl font-semibold tracking-[-0.03em] tabular-nums">{percent(whole)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Missing work</p>
            <p className={cn("text-2xl font-semibold tracking-[-0.03em] tabular-nums", missing > 0 && "text-amber-700 dark:text-amber-400")}>
              {missing}
            </p>
          </div>
          <div
            role="img"
            aria-label={`How the averages spread: ${spread
              .map((count, i) => `${count} from ${i * 10} to ${i * 10 + 10} percent`)
              .filter((_, i) => spread[i])
              .join(", ")}`}
          >
            <p aria-hidden className="text-xs text-muted-foreground">
              0 to 100%
            </p>
            <div aria-hidden className="mt-1 flex h-7 items-end gap-0.5">
              {spread.map((count, i) => (
                <span
                  key={i}
                  className={cn(
                    "w-2.5 rounded-t-[2px] transition-[height] duration-400",
                    count === 0 ? "bg-foreground/10" : (i + 1) / 10 <= pass ? "bg-red-500" : "bg-brand-500"
                  )}
                  style={{ height: `${Math.max(7, (count / Math.max(1, ...spread)) * 100)}%` }}
                />
              ))}
            </div>
          </div>
        </div>
        <SegmentedControl
          label="Sort students"
          value={sort}
          onValueChange={setSort}
          options={[
            { value: "name", label: "Name" },
            { value: "low", label: "Lowest" },
            { value: "high", label: "Highest" },
          ]}
        />
      </div>
      <div className="overflow-x-auto overscroll-x-contain rounded-xl ring-1 ring-border/70">
        <table className="w-full min-w-120 border-collapse">
          <thead>
            <tr className="bg-muted/50 text-xs">
              <th
                scope="col"
                className="sticky left-0 z-10 w-28 sm:w-40  bg-card bg-linear-to-b from-muted/50 to-muted/50 px-3 py-2 text-left font-medium text-muted-foreground shadow-[1px_0_0_var(--border)]"
              >
                Student
              </th>
              {tasks.map((task) => (
                <th key={task.id} scope="col" className="min-w-18 px-1.5 sm:min-w-20 py-2 font-medium">
                  <span className="block truncate">{task.name}</span>
                  <span className="block font-normal text-muted-foreground tabular-nums">
                    of {task.max}, {Math.round((task.weight / total) * 100)}%
                  </span>
                </th>
              ))}
              <th scope="col" className="sticky right-0 z-10 w-18 sm:w-20  bg-card bg-linear-to-b from-muted/50 to-muted/50 px-3 py-2 text-right font-medium shadow-[-1px_0_0_var(--border)]">
                Average
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {list.map((student, y) => {
              const score = average(student.id)
              return (
                <tr key={student.id}>
                  <th scope="row" className="sticky left-0 z-10 max-w-28 truncate sm:max-w-40 bg-card px-3 text-left font-medium shadow-[1px_0_0_var(--border)]">
                    {student.name}
                  </th>
                  {tasks.map((task, x) => (
                    <td key={task.id} className="border-l border-border/40 p-0 first-of-type:border-0">
                      <MarkCell
                        cell={`${x}:${y}`}
                        mark={value[student.id]?.[task.id]}
                        max={task.max}
                        label={`${student.name}, ${task.name}, of ${task.max}`}
                        onSave={(mark) => save(student.id, task.id, mark)}
                        onMove={(dx, dy) => focus(x + dx, y + dy)}
                      />
                    </td>
                  ))}
                  <td
                    className={cn(
                      "sticky right-0 bg-card bg-linear-to-b from-muted/30 to-muted/30 px-3 text-right shadow-[-1px_0_0_var(--border)] font-semibold tabular-nums",
                      score !== undefined && score < pass && "text-red-700 dark:text-red-400"
                    )}
                  >
                    {percent(score)}
                  </td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-border bg-muted/50 text-xs text-muted-foreground">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-card bg-linear-to-b from-muted/50 to-muted/50 px-3 py-2.5 text-left font-medium shadow-[1px_0_0_var(--border)]"
              >
                Class
              </th>
              {tasks.map((task) => (
                <td key={task.id} className="py-2.5 text-center tabular-nums">
                  {percent(
                    (() => {
                      const marks = students.map((student) => value[student.id]?.[task.id]).filter((mark) => mark !== undefined)
                      return marks.length ? marks.reduce((sum, mark) => sum + mark, 0) / marks.length / task.max : undefined
                    })()
                  )}
                </td>
              ))}
              <td className="sticky right-0 bg-card bg-linear-to-b from-muted/50 to-muted/50 px-3 text-right font-medium text-foreground tabular-nums shadow-[-1px_0_0_var(--border)]">{percent(whole)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}
