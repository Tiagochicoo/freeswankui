"use client"

import * as React from "react"
import { ArrowRight, Briefcase, CalendarDays, CalendarPlus, Globe, Plus, Search, SearchX, Sprout, Star, Users, X } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Dialog } from "@/components/swank/dialog"
import { EmptyState } from "@/components/swank/empty-state"
import { FilterMenu, type Filters } from "@/components/swank/filter-menu"
import { IconButton } from "@/components/swank/icon-button"
import { KanbanBoard, type KanbanColumn } from "@/components/swank/kanban-board"
import { Rating } from "@/components/swank/rating"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Select } from "@/components/swank/select"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Person = {
  id: string
  column: string
  name: string
  role: string
  from: string
  rating: number
  days: number
  source: string
  skills: string[]
  notes: { who: string; text: string }[]
  interviews: { title: string; with: string; when: string; result?: "Yes" | "Maybe" | "No" }[]
}
const stages: KanbanColumn[] = [
  { id: "applied", title: "Applied" },
  { id: "screen", title: "First call", tone: "blue" },
  { id: "task", title: "Work sample", tone: "violet" },
  { id: "team", title: "Team day", tone: "amber" },
  { id: "offer", title: "Offer", tone: "green" },
]
const roles = ["Product designer", "Frontend engineer", "Support lead"]
const row = (
  id: number,
  column: string,
  name: string,
  role: number,
  from: string,
  rating: number,
  days: number,
  source: string,
  skills: string[],
  rest: Partial<Person> = {}
): Person => ({ id: String(id), column, name, role: roles[role], from, rating, days, source, skills, notes: [], interviews: [], ...rest })
const first: Person[] = [
  row(1, "applied", "Sofia Marino", 0, "Lisbon", 0, 1, "Website", ["Figma", "Research"]),
  row(2, "applied", "Noah Clarke", 1, "Leeds", 0, 2, "Job board", ["React", "Accessibility"]),
  row(3, "applied", "Aiko Sato", 2, "Remote", 0, 3, "Referral", ["Writing", "Coaching"]),
  row(10, "applied", "Hugo Lindqvist", 1, "Malmö", 0, 4, "Website", ["Node", "Databases"]),
  row(11, "applied", "Farah Aziz", 0, "Remote", 0, 6, "Job board", ["Illustration", "Figma"]),
  row(4, "screen", "Anton Berg", 1, "Oslo", 4, 4, "Referral", ["TypeScript", "Animation"], {
    interviews: [{ title: "First call", with: "Ryo Tanabe", when: "Today, 14:00" }],
  }),
  row(5, "screen", "Maya Cohen", 0, "Berlin", 3, 5, "Website", ["Prototyping"], {
    interviews: [{ title: "First call", with: "Leela Varma", when: "Tomorrow, 10:00" }],
  }),
  row(12, "screen", "Tessa Vroom", 2, "Utrecht", 0, 6, "Referral", ["Onboarding", "Dutch"], {
    interviews: [{ title: "First call", with: "Mina Okoye", when: "January 5, 09:30" }],
  }),
  row(13, "screen", "Bruno Sala", 1, "Turin", 3, 7, "Job board", ["CSS", "React"], {
    interviews: [{ title: "First call", with: "Ryo Tanabe", when: "December 28", result: "Maybe" }],
  }),
  row(6, "task", "Diego Ramos", 0, "Madrid", 5, 9, "Referral", ["Systems", "Figma", "Motion"], {
    notes: [{ who: "Leela Varma", text: "Best portfolio so far. Asked sharp questions about how we ship." }],
    interviews: [
      { title: "First call", with: "Leela Varma", when: "December 21", result: "Yes" },
      { title: "Work sample review", with: "Ana Beck", when: "January 4, 11:00" },
    ],
  }),
  row(7, "task", "Yuna Kim", 1, "Seoul", 4, 8, "Job board", ["React", "Testing"], {
    interviews: [{ title: "First call", with: "Ryo Tanabe", when: "December 20", result: "Yes" }],
  }),
  row(14, "task", "Ivana Petrov", 2, "Sofia", 4, 10, "Website", ["Writing", "Help center"], {
    interviews: [
      { title: "First call", with: "Mina Okoye", when: "December 19", result: "Yes" },
      { title: "Work sample review", with: "Tom Reed", when: "Tomorrow, 13:00" },
    ],
  }),
  row(8, "team", "Leo Dubois", 2, "Lyon", 4, 14, "Website", ["Support", "Spanish"], {
    interviews: [
      { title: "First call", with: "Mina Okoye", when: "December 14", result: "Yes" },
      { title: "Work sample review", with: "Tom Reed", when: "December 18", result: "Maybe" },
      { title: "Team day", with: "Everyone", when: "Today, 10:00" },
    ],
  }),
  row(15, "team", "Nadia Haq", 0, "Leeds", 5, 16, "Referral", ["Research", "Figma"], {
    interviews: [
      { title: "First call", with: "Leela Varma", when: "December 12", result: "Yes" },
      { title: "Team day", with: "Ana Beck", when: "January 6, 10:00" },
    ],
  }),
  row(9, "offer", "Amara Diallo", 1, "Paris", 5, 21, "Referral", ["React", "Leadership"], {
    interviews: [{ title: "Team day", with: "Everyone", when: "December 22", result: "Yes" }],
    notes: [{ who: "Ryo Tanabe", text: "Everyone said yes. Can start on February 1." }],
  }),
]
const sections: NavSection[] = [
  {
    items: [
      { label: "Candidates", icon: Users },
      { label: "Interviews", icon: CalendarDays, badge: 7 },
      { label: "Open roles", icon: Briefcase },
      { label: "Careers page", icon: Globe },
    ],
  },
  { label: "Roles", items: roles.map((label) => ({ label })) },
]

export function HiringPipeline() {
  const [people, setPeople] = React.useState(first)
  const [active, setActive] = React.useState("Candidates")
  const [open, setOpen] = React.useState<string>()
  const [adding, setAdding] = React.useState<{ name: string; role: string }>()
  const [tab, setTab] = React.useState<"Interviews" | "Notes">("Interviews")
  const [query, setQuery] = React.useState("")
  const [filters, setFilters] = React.useState<Filters>({})
  const role = roles.includes(active) ? active : undefined
  const words = query.trim().toLowerCase()
  const shown = people.filter(
    (person) =>
      (!role || person.role === role) &&
      `${person.name} ${person.skills.join(" ")} ${person.from}`.toLowerCase().includes(words) &&
      (!filters.Role?.length || filters.Role.includes(person.role)) &&
      (!filters.Source?.length || filters.Source.includes(person.source)) &&
      (!filters.Score?.length || filters.Score.includes(person.rating ? `${person.rating} stars` : "Not scored"))
  )
  const board = active === "Candidates" || Boolean(role)
  const next = (person: Person) => person.interviews.find((entry) => !entry.result)
  const current = people.find((person) => person.id === open)
  const patch = (id: string, change: Partial<Person>) =>
    setPeople((old) => old.map((person) => (person.id === id ? { ...person, ...change } : person)))
  const at = stages.findIndex((stage) => stage.id === current?.column)
  const add = () => {
    if (!adding?.name.trim()) return
    setPeople([row(Date.now(), "applied", adding.name.trim(), roles.indexOf(adding.role), "Unknown", 0, 0, "Added by hand", []), ...people])
    setAdding(undefined)
    setQuery("")
    setFilters({})
    toast("Candidate added", { tone: "success" })
  }
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Cedar Works", mark: <Sprout />, tint: "bg-emerald-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Leela Varma", detail: "Hiring lead" }}
        />
      }
      title={<Breadcrumb items={["Hiring", active]} />}
      actions={
        <>
          <SwankButton size="sm" variant="primary" onClick={() => setAdding({ name: "", role: role ?? roles[0] })}>
            <Plus />
            Add candidate
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      {!board && (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<Users />}
            title={`${active} goes here`}
            description="This screen shows the candidates. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("Candidates")}>Back to candidates</SwankButton>}
          />
        </div>
      )}
      <div className={cn("flex h-full", !board && "hidden")}>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-end justify-between gap-4 p-4 sm:px-6 sm:pt-6">
            <div>
              <h1 className="text-xl font-semibold tracking-[-0.02em]">{role ?? "All candidates"}</h1>
              <p className="text-[13px] text-muted-foreground">
                {shown.length} people in {stages.length} stages. Drag a card to move someone on.
              </p>
            </div>
            <dl className="flex gap-6 text-[13px]">
              {[
                ["In process", shown.filter((person) => person.column !== "applied").length],
                ["Average days", Math.round(shown.reduce((sum, person) => sum + person.days, 0) / Math.max(1, shown.length))],
                ["Offers out", shown.filter((person) => person.column === "offer").length],
              ].map(([term, value]) => (
                <div key={term}>
                  <dt className="text-xs text-muted-foreground">{term}</dt>
                  <dd className="text-lg font-semibold tracking-[-0.02em] tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-wrap items-center gap-2 px-4 pb-3 sm:px-6">
            <label className="flex h-8 items-center gap-2 rounded-lg bg-background px-2.5 text-[13px] shadow-xs ring-1 ring-border ring-inset focus-within:ring-2 focus-within:ring-ring max-sm:h-10 max-sm:min-w-0 max-sm:flex-1 sm:w-60 dark:bg-input/30">
              <Search aria-hidden className="size-3.5 text-muted-foreground" />
              <input
                type="search"
                aria-label="Find a candidate"
                placeholder="Name, skill or city"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground max-sm:text-base"
              />
            </label>
            <FilterMenu
              className="max-sm:contents max-sm:[&>button]:h-10"
              groups={[
                ...(role ? [] : [{ name: "Role", options: roles }]),
                { name: "Source", options: ["Website", "Job board", "Referral", "Added by hand"] },
                { name: "Score", options: ["5 stars", "4 stars", "3 stars", "Not scored"] },
              ]}
              value={filters}
              onValueChange={setFilters}
            />
          </div>
          {shown.length === 0 && (
            <EmptyState
              className="flex-1 justify-center"
              icon={<SearchX />}
              title="Nobody matches"
              description="Try fewer filters, or a different word."
              action={
                <SwankButton
                  onClick={() => {
                    setQuery("")
                    setFilters({})
                  }}
                >
                  Show everyone
                </SwankButton>
              }
            />
          )}
          <KanbanBoard
            className={cn(
              "grid min-h-0 flex-1 auto-cols-[minmax(13rem,1fr)] grid-flow-col px-4 pb-4 max-sm:snap-x max-sm:snap-mandatory max-sm:auto-cols-[82%] max-sm:scroll-px-4 sm:px-6 [&>section]:max-sm:snap-start",
              // The stage names stay in view while the cards scroll under them.
              "[&>section>header]:sticky [&>section>header]:top-0 [&>section>header]:z-10 [&>section>header]:rounded-lg [&>section>header]:bg-[color-mix(in_oklab,var(--foreground)_3%,var(--background))]",
              shown.length === 0 && "hidden"
            )}
            label="Candidates"
            columns={stages}
            cards={shown}
            onCardsChange={(cards) => setPeople([...cards, ...people.filter((person) => !shown.includes(person))])}
            onAdd={(column) =>
              column === "applied"
                ? setAdding({ name: "", role: role ?? roles[0] })
                : toast("New people start in Applied", { description: "Add them there, then drag them here." })
            }
            cardLabel={(person) => person.name}
            renderCard={(person) => (
              <button
                type="button"
                onClick={() => setOpen(person.id)}
                className="block w-full cursor-[inherit] rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex items-center gap-2.5">
                  <SwankAvatar name={person.name} className="size-8" />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{person.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">{person.role}</span>
                  </span>
                </span>
                <span className="mt-3 flex flex-wrap gap-1">
                  {person.skills.slice(0, 2).map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </span>
                {next(person) && (
                  <span
                    className={cn(
                      "mt-2.5 flex items-center gap-1.5 text-xs",
                      next(person)!.when.startsWith("Today") ? "font-medium text-brand-700 dark:text-brand-300" : "text-muted-foreground"
                    )}
                  >
                    <CalendarDays aria-hidden className="size-3.5 shrink-0" />
                    <span className="truncate">{next(person)!.when}</span>
                  </span>
                )}
                <span className="mt-2.5 flex items-center justify-between border-t border-border/60 pt-2.5 text-xs text-muted-foreground">
                  {person.rating ? (
                    <span className="flex items-center gap-1 text-foreground">
                      <Star aria-hidden className="size-3 fill-amber-400 text-amber-400" />
                      <span className="sr-only">Rated</span>
                      {person.rating}.0
                    </span>
                  ) : (
                    <span>New</span>
                  )}
                  <span className="tabular-nums">{person.days === 0 ? "Today" : person.days === 1 ? "1 day" : `${person.days} days`}</span>
                </span>
              </button>
            )}
          />
        </div>
        {current && (
          <aside
            aria-label={current.name}
            className="flex w-80 shrink-0 flex-col border-l border-border/70 bg-background text-[13px] max-lg:absolute max-lg:inset-y-0 max-lg:right-0 max-lg:z-30 max-lg:shadow-xl max-sm:w-full"
          >
            <header className="p-5">
              <div className="flex items-start justify-between">
                <SwankAvatar name={current.name} className="size-12 text-base" />
                <IconButton small label="Close" onClick={() => setOpen(undefined)}>
                  <X />
                </IconButton>
              </div>
              <h2 className="mt-3 text-base font-semibold tracking-[-0.02em]">{current.name}</h2>
              <p className="text-muted-foreground">
                {current.role}, {current.from}
              </p>
              <ol aria-label="Stage" className="mt-4 flex gap-1">
                {stages.map((stage, i) => (
                  <li key={stage.id} className="flex-1">
                    <button
                      type="button"
                      aria-label={`Move to ${stage.title}`}
                      aria-current={i === at ? "step" : undefined}
                      onClick={() => patch(current.id, { column: stage.id })}
                      className="block w-full rounded-sm py-2 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className={cn("block h-1.5 rounded-full", i <= at ? "bg-emerald-600 dark:bg-emerald-500" : "bg-foreground/10")} />
                    </button>
                  </li>
                ))}
              </ol>
              <p className="font-medium">{stages[at]?.title}</p>
            </header>
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto border-t border-border/70 p-5">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Your score</span>
                <Rating label={`Score for ${current.name}`} value={current.rating} onValueChange={(rating) => patch(current.id, { rating })} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Found us through</span>
                <span className="font-medium">{current.source}</span>
              </div>
              <SegmentedControl label="Show" options={["Interviews", "Notes"]} value={tab} onValueChange={setTab} className="flex w-full *:flex-1" />
              {tab === "Interviews" ? (
                <ul className="space-y-2">
                  {current.interviews.map((entry) => (
                    <li key={entry.title} className="rounded-xl p-3 ring-1 ring-border">
                      <p className="flex justify-between font-medium">
                        {entry.title}
                        {entry.result && (
                          <Badge tone={entry.result === "Yes" ? "green" : entry.result === "No" ? "red" : "amber"}>{entry.result}</Badge>
                        )}
                      </p>
                      <p className="mt-0.5 text-muted-foreground">
                        {entry.when}, with {entry.with}
                      </p>
                      {!entry.result && (
                        <div className="mt-3 flex gap-1.5">
                          {(["Yes", "Maybe", "No"] as const).map((result) => (
                            <SwankButton
                              key={result}
                              size="sm"
                              onClick={() =>
                                patch(current.id, { interviews: current.interviews.map((item) => (item === entry ? { ...item, result } : item)) })
                              }
                            >
                              {result}
                            </SwankButton>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                  {current.interviews.length === 0 && <li className="text-muted-foreground">No interviews planned.</li>}
                  <li>
                    <SwankButton
                      className="w-full"
                      onClick={() =>
                        patch(current.id, {
                          interviews: [...current.interviews, { title: stages[at].title, with: "Leela Varma", when: "Tomorrow, 15:00" }],
                        })
                      }
                    >
                      <CalendarPlus />
                      Plan an interview
                    </SwankButton>
                  </li>
                </ul>
              ) : (
                <div className="space-y-3">
                  {current.notes.map((note, i) => (
                    <div key={i} className="flex gap-2.5">
                      <SwankAvatar name={note.who} className="size-6 text-[9px]" />
                      <div>
                        <p className="font-medium">{note.who}</p>
                        <p className="leading-5 text-foreground/85">{note.text}</p>
                      </div>
                    </div>
                  ))}
                  <NoteBox key={current.id} onAdd={(text) => patch(current.id, { notes: [...current.notes, { who: "Leela Varma", text }] })} />
                </div>
              )}
            </div>
            <footer className="flex gap-2 border-t border-border/70 p-3">
              <SwankButton
                variant="danger"
                className="flex-1"
                onClick={() => {
                  setPeople(people.filter((person) => person.id !== current.id))
                  setOpen(undefined)
                  toast(`${current.name} was turned down`, { action: { label: "Undo", onClick: () => setPeople(people) } })
                }}
              >
                Turn down
              </SwankButton>
              <SwankButton
                variant="primary"
                className="flex-1"
                disabled={at === stages.length - 1}
                onClick={() => patch(current.id, { column: stages[at + 1].id })}
              >
                Move on
                <ArrowRight />
              </SwankButton>
            </footer>
          </aside>
        )}
      </div>
      <Dialog
        open={Boolean(adding)}
        onOpenChange={(value) => !value && setAdding(undefined)}
        title="Add candidate"
        footer={
          <>
            <SwankButton onClick={() => setAdding(undefined)}>Cancel</SwankButton>
            <SwankButton variant="primary" disabled={!adding?.name.trim()} onClick={add}>
              Add
            </SwankButton>
          </>
        }
      >
        {adding && (
          <div className="space-y-4">
            <TextField label="Name" value={adding.name} onValueChange={(name) => setAdding({ ...adding, name })} />
            <Select
              label="Role"
              options={roles.map((value) => ({ value, label: value }))}
              value={adding.role}
              onValueChange={(value) => setAdding({ ...adding, role: value })}
            />
          </div>
        )}
      </Dialog>
      <Toaster />
    </AppShell>
  )
}

function NoteBox({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = React.useState("")
  const save = () => {
    if (text.trim()) onAdd(text.trim())
    setText("")
  }
  return (
    <div className="space-y-2">
      <TextArea label="Add a note" value={text} onValueChange={setText} onSubmit={save} />
      <SwankButton size="sm" disabled={!text.trim()} onClick={save}>
        Save note
      </SwankButton>
    </div>
  )
}
