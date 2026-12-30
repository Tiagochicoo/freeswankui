"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight, AudioLines, CalendarDays, Check, Coins, MessageCircle, Music, Plus, Ticket } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { CanvasGrid } from "@/components/swank/canvas-grid"
import { MenuSelect } from "@/components/swank/menu-select"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

const looks = [
  { name: "Plum", solid: "bg-fuchsia-800", soft: "bg-fuchsia-500/15 text-fuchsia-800 dark:text-fuchsia-300" },
  { name: "Brick", solid: "bg-orange-700", soft: "bg-orange-500/15 text-orange-800 dark:text-orange-300" },
  { name: "Pine", solid: "bg-emerald-700", soft: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300" },
  { name: "Ink", solid: "bg-brand-800", soft: "bg-brand-500/15 text-brand-800 dark:text-brand-300" },
]
const sizes = [
  { value: "few", label: "Up to 15", detail: "A living room" },
  { value: "some", label: "16 to 40", detail: "A chapel" },
  { value: "many", label: "More than 40", detail: "Bring microphones" },
]
const uses = [
  { id: "sheets", label: "Sheet music", detail: "One shelf for every part", icon: Music },
  { id: "dates", label: "Rehearsals", detail: "Who comes, who is ill", icon: CalendarDays },
  { id: "takes", label: "Recordings", detail: "Listen back at home", icon: AudioLines },
  { id: "news", label: "Messages", detail: "Reach one voice or all", icon: MessageCircle },
  { id: "money", label: "Dues", detail: "Who paid this season", icon: Coins },
  { id: "show", label: "Concert page", detail: "Dates and tickets", icon: Ticket },
]
const parts = ["Soprano", "Alto", "Tenor", "Bass"]
const steps = ["Your choir", "What you need", "Who sings", "Ready"]

export function FirstSteps() {
  const [step, setStep] = React.useState(0)
  const [name, setName] = React.useState("Tuesday Voices")
  const [town, setTown] = React.useState("Aarhus")
  const [size, setSize] = React.useState("some")
  const [look, setLook] = React.useState(looks[0])
  const [picked, setPicked] = React.useState(["sheets", "dates"])
  const [people, setPeople] = React.useState([
    { mail: "tom@example.com", part: "Bass" },
    { mail: "", part: "Alto" },
  ])
  const [tried, setTried] = React.useState(false)
  const title = React.useRef<HTMLHeadingElement>(null)

  const invited = people.filter((person) => person.mail.trim())
  const wrong = (mail: string) => mail.trim() !== "" && !/^\S+@\S+\.\S+$/.test(mail)
  const problem =
    step === 0 && !name.trim()
      ? "Give your choir a name"
      : step === 1 && !picked.length
        ? "Pick at least one"
        : step === 2 && people.some((person) => wrong(person.mail))
          ? "One address is not complete"
          : undefined
  const move = (to: number) => {
    setTried(false)
    setStep(to)
    requestAnimationFrame(() => title.current?.focus())
  }
  const next = (event: React.FormEvent) => {
    event.preventDefault()
    if (problem) return setTried(true)
    move(step + 1)
  }
  const patch = (at: number, change: Partial<(typeof people)[number]>) =>
    setPeople(people.map((person, i) => (i === at ? { ...person, ...change } : person)))
  const heading = ["Tell us about your choir", "What should be in it?", "Bring in the singers", `${name} is ready`][step]
  const about = [
    "You can change all of this later.",
    "Pick what you would use this season.",
    "They get a mail with a link. You can also do this later.",
    "Here is what happens next.",
  ][step]
  return (
    <main className="grid min-h-dvh bg-background text-sm text-foreground lg:grid-cols-2">
      <form onSubmit={next} noValidate className="flex min-h-dvh flex-col px-6 py-6 sm:px-12">
        <div className="flex items-center gap-2.5 font-semibold">
          <span aria-hidden className="flex size-8 items-center justify-center rounded-xl bg-foreground text-background">
            <Music className="size-4" />
          </span>
          Humming
          <ThemeToggle className="ml-auto" />
        </div>
        <div className="mx-auto w-full max-w-md py-10 max-lg:flex-1 lg:mt-[12dvh]">
          <ol aria-label="Steps" className="mb-8 flex gap-1.5">
            {steps.map((label, i) => (
              <li key={label} aria-current={i === step ? "step" : undefined} className="flex-1">
                <button
                  type="button"
                  disabled={i >= step || step === 3}
                  onClick={() => move(i)}
                  className="w-full rounded-sm text-left text-xs text-muted-foreground outline-none enabled:hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className={cn("mb-2 block h-1 rounded-full transition-colors duration-300", i <= step ? look.solid : "bg-foreground/10")} />
                  <span className={cn("max-sm:sr-only", i === step && "font-medium text-foreground")}>{label}</span>
                </button>
              </li>
            ))}
          </ol>
          <h1 ref={title} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none">
            {heading}
          </h1>
          <p className="mt-1.5 mb-7 text-muted-foreground">{about}</p>
          {step === 0 && (
            <div className="space-y-6">
              <TextField label="Name" value={name} onValueChange={setName} error={tried ? problem : undefined} />
              <TextField label="Town" optional value={town} onValueChange={setTown} />
              <fieldset>
                <legend className="mb-2 text-[13px] font-medium">How many of you sing?</legend>
                <div className="grid gap-2 sm:grid-cols-3">
                  {sizes.map((entry) => (
                    <label
                      key={entry.value}
                      className="cursor-pointer rounded-2xl bg-card px-3.5 py-3 shadow-xs ring-1 ring-border has-checked:ring-2 has-checked:ring-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring"
                    >
                      <input type="radio" name="size" className="sr-only" checked={size === entry.value} onChange={() => setSize(entry.value)} />
                      <span className="block font-medium">{entry.label}</span>
                      <span className="block text-[13px] text-muted-foreground">{entry.detail}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-2 text-[13px] font-medium">Color</legend>
                <div className="flex gap-3">
                  {looks.map((entry) => (
                    <label
                      key={entry.name}
                      title={entry.name}
                      className={cn(
                        "flex size-9 cursor-pointer items-center justify-center rounded-full text-white ring-offset-2 ring-offset-background has-checked:ring-2 has-checked:ring-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring",
                        entry.solid
                      )}
                    >
                      <input
                        type="radio"
                        name="look"
                        aria-label={entry.name}
                        className="sr-only"
                        checked={look.name === entry.name}
                        onChange={() => setLook(entry)}
                      />
                      {look.name === entry.name && <Check aria-hidden className="size-4" />}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}
          {step === 1 && (
            <div>
              <div className="grid gap-2 sm:grid-cols-2">
                {uses.map((entry) => {
                  const on = picked.includes(entry.id)
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => setPicked(on ? picked.filter((id) => id !== entry.id) : [...picked, entry.id])}
                      className="relative flex items-start gap-3 rounded-2xl bg-card p-3.5 text-left shadow-xs ring-1 ring-border outline-none hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring aria-checked:ring-2 aria-checked:ring-foreground"
                    >
                      <span aria-hidden className={cn("flex size-8 shrink-0 items-center justify-center rounded-xl", on ? look.soft : "bg-muted")}>
                        <entry.icon className="size-4" />
                      </span>
                      <span>
                        <span className="block font-medium">{entry.label}</span>
                        <span className="block text-[13px] leading-5 text-muted-foreground">{entry.detail}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
              {tried && problem && (
                <p role="alert" className={cn("mt-3 text-[13px]", tones.red.text)}>
                  {problem}
                </p>
              )}
            </div>
          )}
          {step === 2 && (
            <div className="space-y-2.5">
              {people.map((person, i) => (
                <div key={i} className="flex items-start gap-2">
                  <TextField
                    label={`Singer ${i + 1}`}
                    type="email"
                    placeholder="name@example.com"
                    value={person.mail}
                    error={tried && wrong(person.mail) ? "This address is not complete" : undefined}
                    onValueChange={(mail) => patch(i, { mail })}
                    className="flex-1"
                  />
                  <MenuSelect
                    label={`Voice of singer ${i + 1}`}
                    align="end"
                    className="mt-6.5"
                    value={person.part}
                    onValueChange={(part) => patch(i, { part })}
                    options={parts}
                  />
                </div>
              ))}
              <SwankButton type="button" variant="ghost" size="sm" onClick={() => setPeople([...people, { mail: "", part: "Soprano" }])}>
                <Plus />
                Another singer
              </SwankButton>
            </div>
          )}
          {step === 3 && (
            <ul className="divide-y divide-border/60 rounded-2xl bg-card shadow-xs ring-1 ring-border/70">
              {[
                [
                  invited.length
                    ? `${invited.length} ${invited.length === 1 ? "invitation is" : "invitations are"} on the way`
                    : "Nobody is invited yet",
                  "Singers can join until the first rehearsal.",
                ],
                ["Add your first song", "A photo of the sheet is enough to begin."],
                ["Pick a rehearsal night", "We remind everyone the day before."],
              ].map(([head, text], i) => (
                <li key={head} className="flex gap-3 p-4">
                  <span
                    aria-hidden
                    className={cn("flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium", i ? "bg-muted" : look.soft)}
                  >
                    {i ? i + 1 : <Check className="size-3.5" />}
                  </span>
                  <span>
                    <span className="block font-medium">{head}</span>
                    <span className="text-[13px] text-muted-foreground">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mx-auto flex w-full max-w-md items-center gap-2">
          {step > 0 && step < 3 && (
            <SwankButton type="button" variant="ghost" onClick={() => move(step - 1)}>
              <ArrowLeft />
              Back
            </SwankButton>
          )}
          {step === 2 && (
            <SwankButton
              type="button"
              variant="ghost"
              className="ml-auto"
              onClick={() => {
                setPeople([{ mail: "", part: "Alto" }])
                move(3)
              }}
            >
              Later
            </SwankButton>
          )}
          {step < 3 ? (
            <SwankButton type="submit" variant="primary" size="lg" className={cn(step < 2 && "ml-auto")}>
              Next
              <ArrowRight />
            </SwankButton>
          ) : (
            <SwankButton type="button" variant="primary" size="lg" className="w-full" onClick={() => move(0)}>
              Open {name}
            </SwankButton>
          )}
        </div>
      </form>
      <aside aria-label="Preview" className="relative m-3 flex items-center justify-center overflow-hidden rounded-3xl bg-muted/50 p-8 max-lg:hidden">
        <CanvasGrid />
        <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-card shadow-xl ring-1 ring-border/70">
          <div className={cn("relative h-32 overflow-hidden p-5 text-white transition-colors duration-300", look.solid)}>
            <svg
              aria-hidden
              viewBox="0 0 400 128"
              className="absolute -top-3 right-0 h-full w-3/5"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".28"
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M0 ${34 + i * 14}C90 ${4 + i * 14} 150 ${78 + i * 12} 230 ${50 + i * 13}S360 ${20 + i * 15} 400 ${44 + i * 13}`} />
              ))}
              <g fill="currentColor" stroke="none" fillOpacity=".5">
                <ellipse cx="96" cy="58" rx="7" ry="5" transform="rotate(-20 96 58)" />
                <ellipse cx="212" cy="76" rx="7" ry="5" transform="rotate(-20 212 76)" />
                <ellipse cx="318" cy="58" rx="7" ry="5" transform="rotate(-20 318 58)" />
              </g>
            </svg>
            <p className="relative mt-9 truncate text-xl font-semibold">{name.trim() || "Your choir"}</p>
            <p className="relative truncate text-[13px] text-white/75">
              {[town.trim(), sizes.find((entry) => entry.value === size)?.label.toLowerCase() + " singers"].filter(Boolean).join(", ")}
            </p>
          </div>
          <div className="space-y-4 p-5">
            <div className="flex flex-wrap gap-1.5">
              {uses
                .filter((entry) => picked.includes(entry.id))
                .map((entry) => (
                  <span key={entry.id} className={cn("flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium", look.soft)}>
                    <entry.icon aria-hidden className="size-3.5" />
                    {entry.label}
                  </span>
                ))}
              {!picked.length && <span className="h-7 text-[13px] text-muted-foreground">Nothing picked yet</span>}
            </div>
            {picked.includes("dates") && (
              <div className="flex items-center gap-3 rounded-2xl bg-muted/50 p-3">
                <span className="flex size-11 flex-col items-center justify-center rounded-xl bg-card text-xs shadow-xs ring-1 ring-border/60">
                  <span className="text-[10px] text-muted-foreground">Jan</span>
                  <span className="font-semibold">12</span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">First rehearsal</p>
                  <p className="text-[13px] text-muted-foreground">19:30, bring water</p>
                </div>
                <span className="text-xs text-muted-foreground">{invited.length + 1} coming</span>
              </div>
            )}
            {picked.includes("sheets") && (
              <ul className="divide-y divide-border/60">
                {["River lullaby", "Snow on the roof tiles"].map((song, i) => (
                  <li key={song} className="flex h-10 items-center gap-3">
                    <Music aria-hidden className="size-4 text-muted-foreground" />
                    <span className="flex-1">{song}</span>
                    <span className="text-xs text-muted-foreground">{i + 3} parts</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="grid grid-cols-4 gap-2 border-t border-border/60 pt-4 text-center text-xs">
              {parts.map((part) => (
                <div key={part}>
                  <p className="text-base font-semibold tabular-nums">
                    {invited.filter((person) => person.part === part).length + (part === "Alto" ? 1 : 0)}
                  </p>
                  <p className="text-muted-foreground">{part}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </main>
  )
}
