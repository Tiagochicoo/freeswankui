"use client"

import * as React from "react"
import { CalendarDays, Check, HeartHandshake, MessageCircle, Users } from "lucide-react"

import { AppShell, AppSidebar, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { EmptyState } from "@/components/swank/empty-state"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Skill = "Lifting" | "Wound care" | "Night" | "Sign language"
type Nurse = { id: string; name: string; from: number; to: number; skills: Skill[]; area: string; away?: boolean }
type Round = {
  id: string
  who: string
  what: string
  area: string
  start: number
  long: number
  nurse?: string
  needs?: Skill
  done?: boolean
  urgent?: boolean
  address: string
}

const nurses: Nurse[] = [
  { id: "mina", name: "Mina Okoye", from: 420, to: 900, skills: ["Lifting", "Wound care"], area: "Old town" },
  { id: "tom", name: "Tom Reed", from: 420, to: 840, skills: ["Lifting"], area: "Riverside" },
  { id: "leela", name: "Leela Varma", from: 540, to: 1080, skills: ["Wound care", "Sign language"], area: "Riverside" },
  { id: "ryo", name: "Ryo Tanabe", from: 600, to: 1140, skills: ["Night", "Lifting"], area: "Hill side" },
  { id: "ana", name: "Ana Beck", from: 480, to: 960, skills: [], area: "Hill side", away: true },
]
const round = (
  id: string,
  nurse: string | undefined,
  start: number,
  long: number,
  who: string,
  what: string,
  area: string,
  more: Partial<Round> = {}
): Round => ({
  id,
  nurse,
  start,
  long,
  who,
  what,
  area,
  address: `${(id.charCodeAt(0) * 7) % 90} ${{ "Old town": "Cooper Lane", Riverside: "Ferry Street", "Hill side": "Orchard Rise" }[area]}`,
  ...more,
})
const firstRounds: Round[] = [
  round("a", "mina", 435, 45, "Mr. Halloran", "Wash and dress", "Old town", { done: true }),
  round("b", "mina", 500, 30, "Edda F.", "New dressing", "Old town", { done: true, needs: "Wound care" }),
  round("c", "mina", 560, 60, "Mrs. Lund", "Bath", "Old town", { needs: "Lifting" }),
  round("d", "mina", 690, 45, "Gus P.", "Lunch and pills", "Old town"),
  round("e", "tom", 430, 60, "The Amsels", "Up and breakfast", "Riverside", { done: true, needs: "Lifting" }),
  round("f", "tom", 510, 45, "Mr. Dray", "Walk", "Riverside", { done: true }),
  round("g", "tom", 720, 60, "The Amsels", "Lunch", "Riverside"),
  round("h", "leela", 555, 45, "Noor K.", "New dressing", "Riverside", { needs: "Wound care" }),
  round("i", "leela", 660, 30, "Signe B.", "Check-in", "Hill side", { needs: "Sign language" }),
  round("j", "leela", 840, 60, "Mrs. Abbot", "Therapy", "Riverside"),
  round("k", "ryo", 620, 40, "Otto W.", "Blood test", "Hill side"),
  round("l", "ryo", 780, 45, "Mrs. Lund", "Afternoon check", "Old town"),
  round("m", "ryo", 960, 90, "Mr. Halloran", "Evening care", "Old town", { needs: "Lifting" }),
  round("n", undefined, 610, 45, "Ivy and Joe", "Pills and tea", "Hill side", { urgent: true }),
  round("o", undefined, 690, 60, "Mr. Sorrel", "Move to a chair", "Hill side", { needs: "Lifting" }),
  round("p", undefined, 835, 45, "Edda F.", "Check the dressing", "Old town", { needs: "Wound care" }),
]
const [first, last, now] = [420, 1140, 588]
const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`
const areaTone: Record<string, Tone> = { "Old town": "violet", Riverside: "blue", "Hill side": "green" }
const drive = (from: string, to: string) => (from === to ? 8 : 20)
const share = (minutes: number) => `${((minutes - first) / (last - first)) * 100}%`

export function CareRounds() {
  const [rounds, setRounds] = React.useState(firstRounds)
  const [active, setActive] = React.useState("Today")
  const [picked, setPicked] = React.useState("n")
  const [over, setOver] = React.useState<string>()
  const current = rounds.find((entry) => entry.id === picked)
  const lanes = React.useRef<HTMLElement>(null)
  const details = React.useRef<HTMLElement>(null)
  // Opens with the current hour in view.
  React.useEffect(() => {
    const box = lanes.current!
    box.scrollLeft = ((now - 75 - first) / (last - first)) * box.scrollWidth
  }, [])
  /** On a phone the details sit under the rounds, so go there. */
  const pick = (id: string) => {
    setPicked(id)
    if (matchMedia("(max-width: 63.99rem)").matches) requestAnimationFrame(() => details.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }))
  }
  const open = rounds.filter((entry) => !entry.nurse)
  const ofNurse = (id: string) => rounds.filter((entry) => entry.nurse === id).toSorted((a, b) => a.start - b.start)

  /** Reasons why this nurse can't take the visit, and how well it fits when they can. */
  const fit = (nurse: Nurse, visit: Round) => {
    const others = ofNurse(nurse.id).filter((entry) => entry.id !== visit.id)
    const before = others.findLast((entry) => entry.start <= visit.start)
    const after = others.find((entry) => entry.start > visit.start)
    const drives = (before ? drive(before.area, visit.area) : 0) + (after ? drive(visit.area, after.area) : 0)
    const problem = nurse.away
      ? "Away today"
      : visit.needs && !nurse.skills.includes(visit.needs)
        ? `Not trained for ${visit.needs.toLowerCase()}`
        : visit.start < nurse.from || visit.start + visit.long > nurse.to
          ? `Works ${clock(nurse.from)} to ${clock(nurse.to)}`
          : (before && before.start + before.long + drive(before.area, visit.area) > visit.start) ||
              (after && visit.start + visit.long + drive(visit.area, after.area) > after.start)
            ? "No time to get there"
            : undefined
    const knows = others.some((entry) => entry.who === visit.who)
    return { nurse, problem, drives, knows, score: (knows ? 40 : 0) + (nurse.area === visit.area ? 25 : 0) - drives }
  }
  const fits = current
    ? nurses.map((nurse) => fit(nurse, current)).sort((a, b) => Number(!!a.problem) - Number(!!b.problem) || b.score - a.score)
    : []
  const give = (visit: Round, nurse: Nurse | undefined) => {
    const result = nurse && fit(nurse, visit)
    if (result?.problem) return toast(`${nurse!.name} can’t take it`, { description: result.problem, tone: "error" })
    const before = rounds
    setRounds(rounds.map((entry) => (entry.id === visit.id ? { ...entry, nurse: nurse?.id } : entry)))
    setPicked(visit.id)
    toast(nurse ? `${visit.who} goes to ${nurse.name}` : `${visit.who} is open again`, {
      tone: "success",
      action: { label: "Undo", onClick: () => setRounds(before) },
    })
  }
  const fillAll = () => {
    let next = rounds
    let given = 0
    for (const visit of open) {
      const best = nurses
        .map((nurse) => {
          const others = next.filter((entry) => entry.nurse === nurse.id)
          const free = others.every(
            (entry) =>
              entry.start + entry.long + drive(entry.area, visit.area) <= visit.start ||
              visit.start + visit.long + drive(visit.area, entry.area) <= entry.start
          )
          return { ...fit(nurse, visit), free }
        })
        .filter((entry) => !entry.problem && entry.free)
        .sort((a, b) => b.score - a.score)[0]
      if (!best) continue
      next = next.map((entry) => (entry.id === visit.id ? { ...entry, nurse: best.nurse.id } : entry))
      given++
    }
    const before = rounds
    setRounds(next)
    toast(given === open.length ? "Every visit has a nurse" : `${given} of ${open.length} visits placed`, {
      tone: given ? "success" : "error",
      action: { label: "Undo", onClick: () => setRounds(before) },
    })
  }
  const sections: NavSection[] = [
    {
      items: [
        { label: "Today", icon: CalendarDays },
        { label: "People we visit", icon: HeartHandshake },
        { label: "Nurses", icon: Users },
        { label: "Messages", icon: MessageCircle, badge: 4 },
      ],
    },
  ]
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Doorstep Care", mark: <HeartHandshake />, tint: "bg-violet-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Julia Stone", detail: "Plans the rounds" }}
          footer={
            <div className="space-y-2 px-2 pb-2 text-xs text-muted-foreground">
              {Object.entries(areaTone).map(([area, tone]) => (
                <p key={area} className="flex items-center gap-2">
                  <span className={cn("size-2 rounded-full", tones[tone].solid)} />
                  {area}
                </p>
              ))}
            </div>
          }
        />
      }
      title={<h1 className="truncate text-sm font-medium">Wednesday, December 30</h1>}
      actions={
        <>
          <SwankButton size="sm" variant="primary" disabled={!open.length} onClick={fillAll}>
            {open.length ? `Place ${open.length} open ${open.length === 1 ? "visit" : "visits"}` : "All placed"}
          </SwankButton>
          <ThemeToggle className="max-sm:hidden" />
        </>
      }
    >
      {active !== "Today" && (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<CalendarDays />}
            title={`${active} goes here`}
            description="This screen shows the rounds. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("Today")}>Back to today</SwankButton>}
          />
        </div>
      )}
      <div className={cn("flex h-full min-h-0 max-lg:flex-col max-lg:overflow-y-auto", active !== "Today" && "hidden")}>
        <div className="min-w-0 flex-1 lg:overflow-y-auto">
          <section
            aria-label="Open visits"
            onDragOver={(event) => {
              event.preventDefault()
              setOver("open")
            }}
            onDragLeave={() => setOver(undefined)}
            onDrop={(event) => {
              event.preventDefault()
              setOver(undefined)
              const visit = rounds.find((entry) => entry.id === event.dataTransfer.getData("text/plain"))
              if (visit?.nurse) give(visit, undefined)
            }}
            className={cn("border-b border-border/70 p-4 transition-colors", over === "open" && "bg-brand-500/8")}
          >
            <h2 className="mb-3 text-[13px] font-medium">
              Open visits <span className="font-normal text-muted-foreground">{open.length || "none left"}</span>
            </h2>
            <ul className="flex min-h-19 gap-2.5 overflow-x-auto p-0.5">
              {open.map((visit) => (
                <li key={visit.id} className="w-56 shrink-0">
                  <button
                    type="button"
                    draggable
                    onDragStart={(event) => event.dataTransfer.setData("text/plain", visit.id)}
                    aria-pressed={visit.id === picked}
                    onClick={() => pick(visit.id)}
                    className="w-full cursor-grab rounded-2xl bg-card p-3 text-left text-[13px] shadow-xs ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-brand-500"
                  >
                    <span className="flex items-center gap-2">
                      <span className={cn("size-2 rounded-full", tones[areaTone[visit.area]].solid)} />
                      <span className="truncate font-medium">{visit.who}</span>
                      {visit.urgent && (
                        <Badge tone="red" className="ml-auto">
                          Soon
                        </Badge>
                      )}
                    </span>
                    <span className="mt-1 block truncate text-muted-foreground">
                      {clock(visit.start)}, {visit.what.toLowerCase()}
                    </span>
                    <span className="block truncate text-xs leading-5 text-muted-foreground">
                      {visit.needs ? `Needs ${visit.needs.toLowerCase()}` : "Anyone can go"}
                    </span>
                  </button>
                </li>
              ))}
              {!open.length && (
                <li className="flex items-center text-[13px] text-muted-foreground">Drag a visit here to take it away from a nurse.</li>
              )}
            </ul>
          </section>
          <section ref={lanes} aria-label="Rounds" className="overflow-x-auto">
            <div className="min-w-[88rem] sm:min-w-[98rem]">
              <div aria-hidden className="flex">
                <span className="sticky left-0 z-20 w-16 shrink-0 bg-background shadow-[1px_0_0_var(--border)] sm:w-44" />
                <div className="relative flex h-9 flex-1 border-l border-border/60 text-[11px] text-muted-foreground tabular-nums">
                  <span
                    className="absolute top-1/2 z-10 -translate-1/2 rounded-md bg-red-600 px-1.5 leading-4.5 font-medium text-white"
                    style={{ left: share(now) }}
                  >
                    {clock(now)}
                  </span>
                  {Array.from({ length: (last - first) / 60 }, (_, i) => (
                    <span key={i} className="flex flex-1 items-center border-r border-border/40 pl-1.5">
                      {clock(first + i * 60)}
                    </span>
                  ))}
                </div>
              </div>
              {nurses.map((nurse) => {
                const list = ofNurse(nurse.id)
                const busy = list.reduce((sum, entry) => sum + entry.long, 0)
                const trial = current && !current.nurse ? fit(nurse, current) : undefined
                return (
                  <div key={nurse.id} className="flex border-t border-border/60">
                    <div className="sticky left-0 z-20 flex w-16 shrink-0 items-center gap-2.5 bg-background text-[13px] shadow-[1px_0_0_var(--border)] max-sm:flex-col max-sm:justify-center max-sm:gap-1 max-sm:px-1 max-sm:text-center sm:w-44 sm:px-4">
                      <SwankAvatar name={nurse.name} className={cn("size-8", nurse.away && "opacity-50 grayscale")} />
                      <div className="min-w-0 max-sm:text-[11px]">
                        <p className="truncate font-medium">
                          {nurse.name.split(" ")[0]}
                          <span className="max-sm:hidden"> {nurse.name.split(" ").slice(1).join(" ")}</span>
                        </p>
                        <p className="truncate text-xs text-muted-foreground max-sm:hidden">
                          {nurse.away ? "Away" : `${Math.round((busy / (nurse.to - nurse.from)) * 100)}% booked`}
                        </p>
                      </div>
                    </div>
                    <div
                      role="group"
                      aria-label={`${nurse.name}, ${list.length} visits`}
                      onDragOver={(event) => {
                        event.preventDefault()
                        setOver(nurse.id)
                      }}
                      onDragLeave={() => setOver(undefined)}
                      onDrop={(event) => {
                        event.preventDefault()
                        setOver(undefined)
                        const visit = rounds.find((entry) => entry.id === event.dataTransfer.getData("text/plain"))
                        if (visit && visit.nurse !== nurse.id) give(visit, nurse)
                      }}
                      className={cn("relative h-24 flex-1 border-l border-border/60 transition-colors", over === nurse.id && "bg-brand-500/8")}
                      style={{
                        backgroundImage: "linear-gradient(to right, color-mix(in oklab, var(--border) 45%, transparent) 1px, transparent 1px)",
                        backgroundSize: `${100 / ((last - first) / 60)}% 100%`,
                      }}
                    >
                      <span
                        aria-hidden
                        className="absolute inset-y-0 left-0 bg-foreground/4"
                        style={{ width: nurse.away ? "100%" : share(nurse.from) }}
                      />
                      {!nurse.away && <span aria-hidden className="absolute inset-y-0 right-0 bg-foreground/4" style={{ left: share(nurse.to) }} />}
                      {list.slice(1).map((entry, i) => {
                        const from = list[i]
                        const start = from.start + from.long
                        const minutes = drive(from.area, entry.area)
                        return (
                          <span
                            key={entry.id}
                            aria-hidden
                            title={`${minutes} min drive`}
                            className="absolute top-1/2 border-t-2 border-dotted border-foreground/25"
                            style={{
                              left: share(entry.start - minutes),
                              width: `${(Math.min(minutes, entry.start - start) / (last - first)) * 100}%`,
                            }}
                          />
                        )
                      })}
                      {trial && !trial.problem && current && (
                        <span
                          aria-hidden
                          className="absolute inset-y-2.5 rounded-xl border-[1.5px] border-dashed border-brand-500 bg-brand-500/8"
                          style={{ left: share(current.start), width: `${(current.long / (last - first)) * 100}%` }}
                        />
                      )}
                      {list.map((visit) => (
                        <button
                          key={visit.id}
                          type="button"
                          draggable={!visit.done}
                          onDragStart={(event) => event.dataTransfer.setData("text/plain", visit.id)}
                          aria-pressed={visit.id === picked}
                          aria-label={`${visit.who}, ${visit.what}, ${clock(visit.start)}${visit.done ? ", done" : ""}`}
                          onClick={() => pick(visit.id)}
                          className={cn(
                            "absolute inset-y-2.5 z-[1] overflow-hidden rounded-xl bg-card text-left text-xs shadow-xs ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:z-10 aria-pressed:ring-2 aria-pressed:ring-foreground",
                            visit.done && "shadow-none"
                          )}
                          style={{ left: share(visit.start), width: `calc(${(visit.long / (last - first)) * 100}% - 2px)` }}
                        >
                          <span className={cn("flex size-full flex-col justify-center px-2", visit.done ? "bg-foreground/5 text-muted-foreground" : tones[areaTone[visit.area]].soft)}>
                            <span className="line-clamp-2 leading-4 font-medium">
                              {visit.who}
                              {visit.done && <Check aria-hidden className="ml-1 inline size-3 align-[-1px]" />}
                            </span>
                            <span className="mt-0.5 line-clamp-2 leading-4">{visit.what}</span>
                          </span>
                        </button>
                      ))}
                      <span aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-red-500" style={{ left: share(now) }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </div>
        {current && (
          <aside ref={details} aria-label="Visit" className="w-full shrink-0 overflow-y-auto border-border/70 p-5 text-[13px] max-lg:border-t lg:w-80 lg:border-l">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <h2 className="text-base font-semibold">{current.who}</h2>
                <p className="text-muted-foreground">{current.what}</p>
              </div>
              {current.done ? (
                <Badge tone="green">Done</Badge>
              ) : current.nurse ? (
                <Badge tone="blue">Planned</Badge>
              ) : (
                <Badge tone="amber">Open</Badge>
              )}
            </div>
            <dl className="mt-4 space-y-2">
              {[
                ["When", `${clock(current.start)} to ${clock(current.start + current.long)}`],
                ["Where", current.address],
                ["Area", current.area],
                ["Needs", current.needs ?? "Nothing special"],
                ["Nurse", nurses.find((nurse) => nurse.id === current.nurse)?.name ?? "Nobody yet"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="truncate">{value}</dd>
                </div>
              ))}
            </dl>
            {current.nurse ? (
              <div className="mt-5 flex gap-2">
                {!current.done && (
                  <SwankButton className="flex-1" onClick={() => give(current, undefined)}>
                    Take away
                  </SwankButton>
                )}
                <SwankButton
                  variant={current.done ? "outline" : "primary"}
                  className="flex-1"
                  onClick={() => setRounds(rounds.map((entry) => (entry === current ? { ...entry, done: !entry.done } : entry)))}
                >
                  {current.done ? "Not done after all" : "Mark done"}
                </SwankButton>
              </div>
            ) : (
              <>
                <h3 className="mt-6 mb-2 font-medium">Who can go</h3>
                <ul className="space-y-1.5">
                  {fits.map(({ nurse, problem, drives, knows }, i) => (
                    <li
                      key={nurse.id}
                      className={cn("flex items-center gap-3 rounded-2xl p-2.5 ring-1 ring-border/70", problem ? "bg-muted/40 text-muted-foreground" : "bg-card shadow-xs")}
                    >
                      <SwankAvatar name={nurse.name} className="size-8" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{nurse.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{problem ?? `${drives} min driving${knows ? ", knows them" : ""}`}</p>
                      </div>
                      {!problem && (
                        <SwankButton size="sm" variant={i ? "outline" : "primary"} onClick={() => give(current, nurse)}>
                          Give
                        </SwankButton>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        )}
      </div>
      <Toaster />
    </AppShell>
  )
}
