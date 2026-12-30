"use client"

import * as React from "react"
import { ArrowLeft, Bell, Check, CreditCard, Download, Hammer, House, type LucideIcon, Palette, Users, X } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { ColorPicker } from "@/components/swank/color-picker"
import { ConfirmDialog } from "@/components/swank/dialog"
import { IconButton } from "@/components/swank/icon-button"
import { MenuSelect } from "@/components/swank/menu-select"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Slider } from "@/components/swank/slider"
import { Switch } from "@/components/swank/switch"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Place = "Details" | "Look" | "People" | "Alerts" | "Plan"
type Accent = { name: string; hex: string }
type Person = { name: string; mail: string; role: string; seen: string }

const accents: Accent[] = [
  { name: "Marine", hex: "#1d4ed8" },
  { name: "Fern", hex: "#15803d" },
  { name: "Rust", hex: "#c2410c" },
  { name: "Grape", hex: "#7e22ce" },
  { name: "Rose", hex: "#be123c" },
]
const places: { name: Place; icon: LucideIcon; about: string }[] = [
  { name: "Details", icon: House, about: "What people see when they join." },
  { name: "Look", icon: Palette, about: "Colors and size, for everyone in the space." },
  { name: "People", icon: Users, about: "Who is in, and what they may do." },
  { name: "Alerts", icon: Bell, about: "What reaches you, and where." },
  { name: "Plan", icon: CreditCard, about: "What you pay for and when." },
]
const start = {
  name: "Boat Shed 9",
  link: "shed-nine",
  about: "Eleven people sharing one workshop, two saws and a kettle.",
  open: false,
  zone: "Lisbon",
  units: "Metric",
  theme: "auto",
  accent: accents[1],
  size: "Cozy",
  round: 12,
  alerts: {
    "Someone books the big saw": [true, true, false],
    "A tool is reported broken": [true, true, true],
    "New member asks to join": [false, true, false],
    "The month’s bill": [false, true, false],
  } as Record<string, boolean[]>,
}
const firstPeople: Person[] = [
  { name: "Carla Pinto", mail: "carla@example.com", role: "Owner", seen: "Now" },
  { name: "Ryo Tanabe", mail: "ryo@example.com", role: "Keeper", seen: "2 hours ago" },
  { name: "Britt Nyholm", mail: "britt@example.com", role: "Member", seen: "Yesterday" },
  { name: "Tom Reed", mail: "tom@example.com", role: "Member", seen: "5 days ago" },
  { name: "Ana Beck", mail: "ana@example.com", role: "Guest", seen: "Invited" },
]
const channels = ["Phone", "Mail", "Chat"]
const roles = [
  { value: "Keeper", description: "Can change tools and people" },
  { value: "Member", description: "Can book and invite guests" },
  { value: "Guest", description: "Can look around" },
]

function Row({ title, about, children }: { title: string; about?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-3 py-5 sm:grid-cols-[13rem_1fr]">
      <div>
        <h3 className="font-medium">{title}</h3>
        {about && <p className="mt-0.5 text-[13px] leading-5 text-muted-foreground">{about}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

/** A small drawing of the app in light or dark. */
function Miniature({ dark, accent }: { dark: boolean; accent: string }) {
  return (
    <span aria-hidden className={cn("flex h-full w-full gap-1.5 p-2", dark ? "bg-neutral-900" : "bg-neutral-100")}>
      <span className="w-1/4 space-y-1.5 pt-1">
        {[80, 60, 70].map((width, i) => (
          <span
            key={i}
            className={cn("block h-1 rounded-full", dark ? "bg-white/25" : "bg-black/20")}
            style={{ width: `${width}%`, background: i ? undefined : accent }}
          />
        ))}
      </span>
      <span className={cn("flex-1 space-y-1.5 rounded-md p-2", dark ? "bg-neutral-800" : "bg-white")}>
        <span className={cn("block h-1.5 w-1/2 rounded-full", dark ? "bg-white/60" : "bg-black/60")} />
        <span className={cn("block h-1 w-4/5 rounded-full", dark ? "bg-white/20" : "bg-black/12")} />
        <span className="mt-2 block h-2.5 w-8 rounded-sm" style={{ background: accent }} />
      </span>
    </span>
  )
}

export function SpaceSettings() {
  const [place, setPlace] = React.useState<Place>("Look")
  const [saved, setSaved] = React.useState(start)
  const [form, setForm] = React.useState(start)
  const [people, setPeople] = React.useState(firstPeople)
  const [invite, setInvite] = React.useState("")
  const [yearly, setYearly] = React.useState(false)
  const [closing, setClosing] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const set = (change: Partial<typeof start>) => setForm({ ...form, ...change })
  const changes = (Object.keys(form) as (keyof typeof start)[]).filter((key) => JSON.stringify(form[key]) !== JSON.stringify(saved[key])).length
  const here = places.find((entry) => entry.name === place)!
  const save = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setSaved(form)
      toast("Saved", { description: "Everyone sees it the next time they open the space.", tone: "success" })
    }, 600)
  }
  const pad = form.size === "Snug" ? 6 : form.size === "Cozy" ? 10 : 14
  return (
    <div className="flex h-dvh flex-col bg-background text-sm text-foreground md:flex-row">
      <nav aria-label="Settings" className="shrink-0 border-border/70 bg-sidebar p-3 max-md:border-b md:w-60 md:border-r">
        <div className="flex items-center gap-2 px-2 py-1.5 md:mb-4">
          <IconButton small label="Back to the space" onClick={() => toast("This goes back to your app")}>
            <ArrowLeft />
          </IconButton>
          <span className="font-medium">{saved.name}</span>
          <ThemeToggle className="ml-auto" />
        </div>
        <ul className="flex gap-1 max-md:overflow-x-auto md:flex-col">
          {places.map((entry) => (
            <li key={entry.name}>
              <button
                type="button"
                aria-current={entry.name === place ? "page" : undefined}
                onClick={() => setPlace(entry.name)}
                className="flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13px] text-foreground/75 outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-foreground/8 aria-[current]:font-medium aria-[current]:text-foreground"
              >
                <entry.icon aria-hidden className="size-4" />
                {entry.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <main className="relative min-h-0 min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-5 pt-8 pb-28 sm:px-8 md:pt-12">
          <h1 className="text-xl font-semibold tracking-tight">{place}</h1>
          <p className="mt-1 text-muted-foreground">{here.about}</p>
          <div className="mt-6 divide-y divide-border/70 border-t border-border/70">
            {place === "Details" && (
              <>
                <Row title="Name">
                  <TextField
                    label="Space name"
                    value={form.name}
                    onValueChange={(name) => set({ name })}
                    error={form.name.trim() ? undefined : "It needs a name"}
                  />
                </Row>
                <Row title="Address" about="Old links stop working when you change it.">
                  <TextField
                    label="Web address"
                    prefix="example.com/"
                    value={form.link}
                    onValueChange={(link) => set({ link: link.toLowerCase().replace(/[^a-z0-9-]/g, "-") })}
                  />
                </Row>
                <Row title="About" about="One or two sentences.">
                  <TextArea
                    label="What is this place?"
                    rows={3}
                    maxLength={160}
                    value={form.about}
                    onValueChange={(about) => set({ about })}
                    hint={`${160 - form.about.length} characters left`}
                  />
                </Row>
                <Row title="Where you are">
                  <div className="flex flex-wrap gap-2">
                    <MenuSelect
                      label="Time zone"
                      value={form.zone}
                      onValueChange={(zone) => set({ zone })}
                      options={["Lisbon", "Oslo", "Montreal", "Osaka"]}
                    />
                    <MenuSelect label="Units" value={form.units} onValueChange={(units) => set({ units })} options={["Metric", "Feet and inches"]} />
                  </div>
                </Row>
                <Row title="Visitors" about="Anyone with the link can see the calendar.">
                  <Switch label="Show the calendar to everyone" checked={form.open} onCheckedChange={(open) => set({ open })} />
                </Row>
                <Row title="Close the space" about="Bookings and photos are deleted after 30 days.">
                  <SwankButton onClick={() => setClosing(true)} className={tones.red.text}>
                    Close {saved.name}
                  </SwankButton>
                </Row>
              </>
            )}
            {place === "Look" && (
              <>
                <Row title="Light or dark">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "light", label: "Light" },
                      { id: "dark", label: "Dark" },
                      { id: "auto", label: "Same as device" },
                    ].map((entry) => (
                      <label key={entry.id} className="group cursor-pointer text-[13px]">
                        <input
                          type="radio"
                          name="theme"
                          className="sr-only"
                          checked={form.theme === entry.id}
                          onChange={() => set({ theme: entry.id })}
                        />
                        <span className="relative block aspect-4/3 overflow-hidden rounded-xl ring-1 ring-border group-has-checked:ring-2 group-has-checked:ring-foreground group-has-focus-visible:ring-2 group-has-focus-visible:ring-ring">
                          <Miniature dark={entry.id === "dark"} accent={form.accent.hex} />
                          {entry.id === "auto" && (
                            <span className="absolute inset-0 [clip-path:polygon(100%_0,100%_100%,0_100%)]">
                              <Miniature dark accent={form.accent.hex} />
                            </span>
                          )}
                        </span>
                        <span className="mt-2 block group-has-checked:font-medium">{entry.label}</span>
                      </label>
                    ))}
                  </div>
                </Row>
                <Row title="Main color" about="For buttons, links and the calendar.">
                  <div className="flex flex-wrap items-center gap-3">
                    {accents.map((entry) => (
                      <label
                        key={entry.name}
                        title={entry.name}
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full text-white ring-offset-2 ring-offset-background has-checked:ring-2 has-checked:ring-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring"
                        style={{ background: entry.hex }}
                      >
                        <input
                          type="radio"
                          name="accent"
                          aria-label={entry.name}
                          className="sr-only"
                          checked={form.accent.hex === entry.hex}
                          onChange={() => set({ accent: entry })}
                        />
                        {form.accent.hex === entry.hex && <Check aria-hidden className="size-4" />}
                      </label>
                    ))}
                    <ColorPicker label="Your own color" value={form.accent.hex} onValueChange={(hex) => set({ accent: { name: "Your own", hex } })} />
                  </div>
                </Row>
                <Row title="Size and corners">
                  <div className="max-w-sm space-y-4">
                    <SegmentedControl label="Size" options={["Snug", "Cozy", "Roomy"]} value={form.size} onValueChange={(size) => set({ size })} />
                    <Slider
                      label="Corners"
                      min={0}
                      max={20}
                      value={form.round}
                      onValueChange={(round) => set({ round })}
                      format={(value) => `${value} px`}
                    />
                  </div>
                </Row>
                <Row title="Sample" about="This is how a booking will look.">
                  <div className="max-w-sm bg-card shadow-md ring-1 ring-border" style={{ borderRadius: form.round + 6, padding: pad + 6 }}>
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className="flex size-9 items-center justify-center text-white"
                        style={{ background: form.accent.hex, borderRadius: form.round * 0.7 }}
                      >
                        <Hammer className="size-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">The big saw</p>
                        <p className="text-[13px] text-muted-foreground">Saturday, 10:00 to 12:00</p>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <span
                        className="flex-1 text-center text-[13px] font-medium text-white"
                        style={{ background: form.accent.hex, borderRadius: form.round * 0.7, paddingBlock: pad * 0.8 }}
                      >
                        Book it
                      </span>
                      <span
                        className="px-4 text-center text-[13px] font-medium ring-1 ring-border ring-inset"
                        style={{ borderRadius: form.round * 0.7, paddingBlock: pad * 0.8 }}
                      >
                        Ask first
                      </span>
                    </div>
                  </div>
                </Row>
              </>
            )}
            {place === "People" && (
              <>
                <form
                  className="flex items-end gap-2 py-5"
                  onSubmit={(event) => {
                    event.preventDefault()
                    if (!/^\S+@\S+\.\S+$/.test(invite)) return toast("Enter a full email address", { tone: "error" })
                    setPeople([...people, { name: invite.split("@")[0], mail: invite, role: "Guest", seen: "Invited" }])
                    setInvite("")
                    toast("Invitation sent", { tone: "success" })
                  }}
                >
                  <TextField
                    className="flex-1"
                    label="Invite someone"
                    type="email"
                    placeholder="name@example.com"
                    value={invite}
                    onValueChange={setInvite}
                  />
                  <SwankButton type="submit" variant="primary" className="h-9">
                    Invite
                  </SwankButton>
                </form>
                <ul className="divide-y divide-border/60">
                  {people.map((person) => (
                    <li key={person.mail} className="flex items-center gap-3 py-3">
                      <SwankAvatar name={person.name} className="size-9" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{person.name}</p>
                        <p className="truncate text-[13px] text-muted-foreground">{person.mail}</p>
                      </div>
                      <span className="text-[13px] text-muted-foreground max-sm:hidden">{person.seen}</span>
                      {person.role === "Owner" ? (
                        <span className="w-28 pr-3 text-right text-[13px] text-muted-foreground">Owner</span>
                      ) : (
                        <MenuSelect
                          label={`Role of ${person.name}`}
                          align="end"
                          variant="ghost"
                          className="flex w-28 justify-end"
                          value={person.role}
                          onValueChange={(role) => setPeople(people.map((entry) => (entry === person ? { ...entry, role } : entry)))}
                          options={roles}
                        />
                      )}
                      <IconButton
                        small
                        label={`Remove ${person.name}`}
                        disabled={person.role === "Owner"}
                        onClick={() => {
                          setPeople(people.filter((entry) => entry !== person))
                          toast(`${person.name} is out`, { action: { label: "Undo", onClick: () => setPeople(people) } })
                        }}
                      >
                        <X />
                      </IconButton>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {place === "Alerts" && (
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="h-11 text-muted-foreground">
                    <th className="font-normal">Tell me when</th>
                    {channels.map((name) => (
                      <th key={name} className="w-16 text-center font-normal sm:w-20">
                        {name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(form.alerts).map(([what, on]) => (
                    <tr key={what} className="h-14 border-t border-border/60">
                      <th scope="row" className="pr-3 font-medium">
                        {what}
                      </th>
                      {channels.map((name, i) => (
                        <td key={name}>
                          <span className="flex justify-center">
                            <Switch
                              aria-label={`${what}, ${name}`}
                              checked={on[i]}
                              onCheckedChange={(next) => set({ alerts: { ...form.alerts, [what]: on.map((value, j) => (i === j ? next : value)) } })}
                            />
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {place === "Plan" && (
              <>
                <Row title="Your plan" about="Changes start next month.">
                  <div className="rounded-2xl bg-card p-5 shadow-xs ring-1 ring-border/70">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium">Workshop</p>
                        <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                          ${yearly ? 19 : 24}
                          <span className="text-sm font-normal text-muted-foreground"> a month</span>
                        </p>
                      </div>
                      <SegmentedControl
                        label="How you pay"
                        options={["Monthly", "Yearly"]}
                        value={yearly ? "Yearly" : "Monthly"}
                        onValueChange={(value) => setYearly(value === "Yearly")}
                      />
                    </div>
                    <div className="mt-5 space-y-3 text-[13px]">
                      {[
                        ["People", people.length, 15],
                        ["Photos", 6.2, 20],
                      ].map(([label, used, max]) => (
                        <div key={label}>
                          <p className="mb-1.5 flex justify-between">
                            <span>{label}</span>
                            <span className="text-muted-foreground tabular-nums">
                              {label === "Photos" ? `${used} of ${max} GB` : `${used} of ${max}`}
                            </span>
                          </p>
                          <div className="h-1.5 rounded-full bg-foreground/8">
                            <div className="h-full rounded-full bg-foreground" style={{ width: `${(Number(used) / Number(max)) * 100}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Row>
                <Row title="Bills">
                  <ul className="divide-y divide-border/60">
                    {["December", "November", "October"].map((month) => (
                      <li key={month} className="flex h-11 items-center">
                        <span className="flex-1">{month} 2026</span>
                        <span className="mr-4 text-muted-foreground tabular-nums">$24.00</span>
                        <IconButton small label={`Download ${month}`} onClick={() => toast(`${month} bill is downloading`)}>
                          <Download />
                        </IconButton>
                      </li>
                    ))}
                  </ul>
                </Row>
              </>
            )}
          </div>
        </div>
        <div
          aria-hidden={!changes}
          inert={!changes}
          className={cn(
            "sticky bottom-5 mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center gap-2 rounded-2xl bg-popover p-2 pl-4 shadow-lg ring-1 ring-border transition-[opacity,translate] duration-200 motion-reduce:transition-none",
            !changes && "translate-y-4 opacity-0"
          )}
        >
          <span role="status" className="mr-3 text-[13px]">
            {changes} {changes === 1 ? "change" : "changes"} not saved
          </span>
          <SwankButton size="sm" variant="ghost" onClick={() => setForm(saved)}>
            Undo
          </SwankButton>
          <SwankButton size="sm" variant="primary" loading={saving} disabled={!form.name.trim()} onClick={save}>
            Save
          </SwankButton>
        </div>
      </main>
      <ConfirmDialog
        open={closing}
        onOpenChange={setClosing}
        title={`Close ${saved.name}?`}
        description="All members lose access today. You have 30 days to open it again."
        confirmLabel="Close it"
        onConfirm={() => toast("The space is closed", { action: { label: "Open again", onClick: () => {} } })}
      />
      <Toaster />
    </div>
  )
}
