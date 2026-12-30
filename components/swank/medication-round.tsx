"use client"

import * as React from "react"
import { ArrowLeft, Check, Clock, Pause, Pill, Plus, TriangleAlert, Undo2, X } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Popover } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type DoseOutcome = "given" | "refused" | "held"
export type DoseEntry = {
  medicine: string
  /** The planned time in minutes after midnight. Leave out for a dose given when needed. */
  planned?: number
  outcome: DoseOutcome
  /** When it was recorded, in minutes after midnight. */
  at: number
  by: string
  reason?: string
}
export type Medicine = {
  id: string
  name: string
  dose: string
  /** How it is given, such as "By mouth". */
  route: string
  /** Planned times in minutes after midnight. */
  times?: number[]
  /** For a medicine given only when needed. `gap` is the fewest hours between doses. */
  asNeeded?: { gap: number; most: number; for: string }
  /** Something to check first, such as "Check pulse". */
  check?: string
}

export type MedicationRoundProps = {
  /** The accessible name of the grid. */
  label: string
  /** The rows, with their planned times. */
  medicines: Medicine[]
  /** What was recorded today. */
  entries: DoseEntry[]
  /** Called when a dose is recorded or taken back. */
  onEntriesChange: (entries: DoseEntry[]) => void
  /** The current time in minutes after midnight. */
  now: number
  /** The person who records, stored with each entry. */
  by: string
  /** Minutes before a planned dose counts as late. */
  grace?: number
  className?: string
}

export const clock = (minutes: number) =>
  `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(Math.round(minutes) % 60).padStart(2, "0")}`

const reasons: Record<Exclude<DoseOutcome, "given">, string[]> = {
  refused: ["Did not want it", "Asleep", "Feeling sick"],
  held: ["Out for a test", "No food allowed", "Waiting for the doctor"],
}
const looks = {
  given: { word: "Given", box: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300", icon: Check },
  refused: { word: "Refused", box: "bg-red-500/12 text-red-700 dark:text-red-300", icon: X },
  held: { word: "Held", box: "bg-violet-500/12 text-violet-700 dark:text-violet-300", icon: Pause },
  late: { word: "Late", box: "bg-amber-500/15 text-amber-800 ring-1 ring-amber-500/50 ring-inset dark:text-amber-300", icon: Clock },
  due: { word: "Due", box: "bg-brand-600 text-white shadow-xs dark:bg-brand-500", icon: Pill },
  later: { word: "Later", box: "text-muted-foreground ring-1 ring-border ring-inset", icon: Clock },
}

/** What to do with one dose. */
function Recorder({
  title,
  entry,
  onRecord,
  onUndo,
}: {
  title: string
  entry?: DoseEntry
  onRecord: (outcome: DoseOutcome, reason?: string) => void
  onUndo: () => void
}) {
  const [asking, setAsking] = React.useState<"refused" | "held">()
  if (entry)
    return (
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-muted-foreground">
          {looks[entry.outcome].word} at {clock(entry.at)} by {entry.by}
          {entry.reason && `. ${entry.reason}`}
        </p>
        <SwankButton size="sm" className="mt-3" onClick={onUndo}>
          <Undo2 /> Take back
        </SwankButton>
      </div>
    )
  return (
    <div>
      <p className="font-semibold">{asking ? `Why was it ${asking}?` : title}</p>
      {asking ? (
        <div className="mt-2.5 grid gap-1.5">
          {reasons[asking].map((reason) => (
            <SwankButton key={reason} size="sm" className="justify-start" onClick={() => onRecord(asking, reason)}>
              {reason}
            </SwankButton>
          ))}
          <SwankButton size="sm" variant="ghost" className="justify-start" onClick={() => setAsking(undefined)}>
            <ArrowLeft /> Back
          </SwankButton>
        </div>
      ) : (
        <div className="mt-2.5 flex gap-1.5">
          <SwankButton size="sm" variant="primary" onClick={() => onRecord("given")}>
            <Check /> Given
          </SwankButton>
          <SwankButton size="sm" onClick={() => setAsking("refused")}>
            Refused
          </SwankButton>
          <SwankButton size="sm" onClick={() => setAsking("held")}>
            Held
          </SwankButton>
        </div>
      )}
    </div>
  )
}

export function MedicationRound({ label, medicines, entries, onEntriesChange, now, by, grace = 60, className }: MedicationRoundProps) {
  const times = [...new Set(medicines.flatMap((one) => one.times ?? []))].sort((a, b) => a - b)
  const entryOf = (medicine: string, planned: number) => entries.find((one) => one.medicine === medicine && one.planned === planned)
  const stateOf = (medicine: string, planned: number): keyof typeof looks =>
    entryOf(medicine, planned)?.outcome ?? (now > planned + grace ? "late" : now >= planned - grace ? "due" : "later")
  const all = medicines.flatMap((one) => (one.times ?? []).map((time) => stateOf(one.id, time)))
  const count = (state: string) => all.filter((one) => one === state).length
  const add = (entry: Omit<DoseEntry, "at" | "by">) => onEntriesChange([...entries, { ...entry, at: now, by }])
  return (
    <section aria-label={label} className={cn("@container w-full text-[13px]", className)}>
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        {count("late") > 0 && (
          <Badge tone="amber" icon={<Clock />}>
            {count("late")} late
          </Badge>
        )}
        <Badge tone="blue">{count("due")} due now</Badge>
        <Badge>{count("later")} later</Badge>
        <span className="ml-auto text-xs text-muted-foreground tabular-nums">Now {clock(now)}</span>
      </div>
      <div className="overflow-hidden rounded-xl ring-1 ring-border/70">
        <div aria-hidden className="hidden grid-cols-[minmax(11rem,1.4fr)_minmax(0,3fr)] bg-muted/50 text-xs text-muted-foreground @2xl:grid">
          <span className="px-3 py-2">Medicine</span>
          <div className="grid" style={{ gridTemplateColumns: `repeat(${times.length}, minmax(0, 1fr))` }}>
            {times.map((time) => (
              <span key={time} className={cn("py-2 text-center tabular-nums", Math.abs(time - now) <= grace && "font-semibold text-foreground")}>
                {clock(time)}
              </span>
            ))}
          </div>
        </div>
        <ul className="divide-y divide-border/70">
          {medicines.map((medicine) => {
            const extra = entries.filter((one) => one.medicine === medicine.id && one.planned === undefined && one.outcome === "given")
            const need = medicine.asNeeded
            const next = need && extra.length ? Math.max(...extra.map((one) => one.at)) + need.gap * 60 : 0
            const full = need && extra.length >= need.most
            return (
              <li
                key={medicine.id}
                className="grid gap-x-0 gap-y-2.5 p-3 @2xl:grid-cols-[minmax(11rem,1.4fr)_minmax(0,3fr)] @2xl:items-center @2xl:p-0"
              >
                <div className="min-w-0 @2xl:px-3 @2xl:py-2.5">
                  <p className="font-medium">{medicine.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {medicine.dose}, {medicine.route.toLowerCase()}
                  </p>
                  {medicine.check && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-amber-800 dark:text-amber-400">
                      <TriangleAlert aria-hidden className="size-3 shrink-0" /> {medicine.check}
                    </p>
                  )}
                </div>
                {need ? (
                  <div className="flex flex-wrap items-center gap-1.5 @2xl:px-1.5 @2xl:py-2">
                    {extra.map((entry, i) => (
                      <Popover
                        key={i}
                        label={`Dose at ${clock(entry.at)}`}
                        triggerProps={{ size: "sm", variant: "ghost", className: cn("h-9 tabular-nums hover:brightness-95", looks.given.box) }}
                        trigger={
                          <>
                            <Check /> {clock(entry.at)}
                          </>
                        }
                      >
                        <Recorder
                          title={medicine.name}
                          entry={entry}
                          onRecord={() => {}}
                          onUndo={() => onEntriesChange(entries.filter((one) => one !== entry))}
                        />
                      </Popover>
                    ))}
                    <SwankButton
                      size="sm"
                      className="h-9"
                      disabled={full || now < next}
                      onClick={() => add({ medicine: medicine.id, outcome: "given" })}
                    >
                      <Plus /> Give now
                    </SwankButton>
                    <span className="text-xs text-muted-foreground">
                      {full
                        ? `Limit of ${need.most} a day reached`
                        : now < next
                          ? `Next from ${clock(next)}`
                          : `${need.for}, ${need.most - extra.length} of ${need.most} left today`}
                    </span>
                  </div>
                ) : (
                  <div
                    className="flex flex-wrap gap-1.5 @2xl:grid @2xl:gap-0"
                    style={{ gridTemplateColumns: `repeat(${times.length}, minmax(0, 1fr))` }}
                  >
                    {(medicine.times ?? []).map((time) => {
                      const state = stateOf(medicine.id, time)
                      const { word, box, icon: Icon } = looks[state]
                      const entry = entryOf(medicine.id, time)
                      return (
                        <div key={time} style={{ gridColumnStart: times.indexOf(time) + 1 }} className="@2xl:p-1">
                          <Popover
                            label={`${medicine.name} at ${clock(time)}`}
                            className="w-64"
                            triggerProps={{
                              variant: "ghost",
                              "aria-label": `${medicine.name}, ${clock(time)}, ${word.toLowerCase()}`,
                              className: cn(
                                "h-11 w-full min-w-17 @2xl:min-w-0 @2xl:px-1 flex-col gap-0.5 px-2 text-xs hover:brightness-95 dark:hover:brightness-110",
                                box,
                                state === "due" && "hover:bg-brand-600 hover:text-white dark:hover:bg-brand-500"
                              ),
                            }}
                            trigger={
                              <>
                                <span className="flex items-center gap-1">
                                  <Icon aria-hidden className="size-3!" /> {word}
                                </span>
                                <span className="text-[11px] font-normal tabular-nums opacity-85">
                                  <span className="@2xl:hidden">{entry ? clock(entry.at) : clock(time)}</span>
                                  <span className="hidden @2xl:inline">{entry ? clock(entry.at) : clock(time)}</span>
                                </span>
                              </>
                            }
                          >
                            {(close) => (
                              <Recorder
                                key={state}
                                title={`${medicine.name}, ${medicine.dose}`}
                                entry={entry}
                                onRecord={(outcome, reason) => {
                                  add({ medicine: medicine.id, planned: time, outcome, reason })
                                  close()
                                }}
                                onUndo={() => {
                                  onEntriesChange(entries.filter((one) => one !== entry))
                                  close()
                                }}
                              />
                            )}
                          </Popover>
                        </div>
                      )
                    })}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
