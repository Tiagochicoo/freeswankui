"use client"

import * as React from "react"
import {
  CalendarDays,
  ChartNoAxesColumn,
  Check,
  Grid2x2,
  Heart,
  Images,
  MessageCircle,
  Newspaper,
  PencilLine,
  Plus,
  Send,
  Smartphone,
  Undo2,
  Waves,
} from "lucide-react"

import { AppShell, AppSidebar, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { CoverArt, type CoverScene, type coverPalettes } from "@/components/swank/cover-art"
import { EmptyState } from "@/components/swank/empty-state"
import { MenuSelect } from "@/components/swank/menu-select"
import { PhoneFrame } from "@/components/swank/phone-frame"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Channel = "square" | "tall" | "letter"
type Post = {
  id: string
  title: string
  text: string
  places: Channel[]
  day?: number
  time: string
  look: number
  state: "idea" | "draft" | "ready" | "out"
  notes: { who: string; text: string }[]
  own: Partial<Record<Channel, string>>
}

const channels: Record<Channel, { label: string; icon: React.ReactNode; max: number }> = {
  square: { label: "Feed", icon: <Grid2x2 />, max: 220 },
  tall: { label: "Story", icon: <Smartphone />, max: 90 },
  letter: { label: "Newsletter", icon: <Newspaper />, max: 600 },
}
const looks: { name: string; scene: CoverScene; palette: keyof typeof coverPalettes }[] = [
  { name: "Dusk", scene: "sea", palette: "dawn" },
  { name: "Lemon", scene: "dunes", palette: "clay" },
  { name: "Pool", scene: "tiles", palette: "tide" },
  { name: "Garden", scene: "arches", palette: "moss" },
]
const days = ["Mon 28", "Tue 29", "Wed 30", "Thu 31", "Fri 1", "Sat 2", "Sun 3"]
const firstPosts: Post[] = [
  {
    id: "a",
    title: "Doors stay open late",
    text: "On the last night of the year the pool stays open until one. Bring a hat, the steam freezes in your hair. Soup is on us.",
    places: ["square", "tall", "letter"],
    day: 3,
    time: "10:00",
    look: 0,
    state: "draft",
    notes: [{ who: "Tom Reed", text: "Can we say what kind of soup?" }],
    own: { tall: "Swim into the new year. Open until one, soup on us." },
  },
  {
    id: "b",
    title: "Lost: one red flipper",
    text: "Lane four, left foot, size 41. It misses its friend.",
    places: ["square"],
    day: 1,
    time: "12:30",
    look: 1,
    state: "out",
    notes: [],
    own: {},
  },
  {
    id: "c",
    title: "Quiet hour",
    text: "Every Friday at seven we turn the music off and the lights down.",
    places: ["square", "tall"],
    day: 4,
    time: "17:00",
    look: 2,
    state: "ready",
    notes: [],
    own: {},
  },
  {
    id: "d",
    title: "Learn to float",
    text: "Six evenings for grown-ups who never learned. The water is warm and nobody watches.",
    places: ["letter", "square"],
    day: 5,
    time: "9:00",
    look: 3,
    state: "ready",
    notes: [],
    own: {},
  },
  {
    id: "e",
    title: "Who mops at night?",
    text: "Meet Ryo, who has kept this floor dry for eleven years.",
    places: ["square"],
    time: "9:00",
    look: 2,
    state: "idea",
    notes: [],
    own: {},
  },
  {
    id: "f",
    title: "Swap your old goggles",
    text: "Bring a pair, take a pair.",
    places: ["tall"],
    time: "9:00",
    look: 1,
    state: "idea",
    notes: [],
    own: {},
  },
]
const states: Record<Post["state"], { label: string; tone: Tone }> = {
  idea: { label: "Idea", tone: "gray" },
  draft: { label: "Draft", tone: "amber" },
  ready: { label: "Ready", tone: "green" },
  out: { label: "Out", tone: "blue" },
}

function Preview({ post, channel }: { post: Post; channel: Channel }) {
  const text = post.own[channel] ?? post.text
  const look = looks[post.look]
  const art = <CoverArt scene={look.scene} palette={look.palette} className="absolute inset-0" />
  // Keeps white text readable on every picture.
  const shade = <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/75 to-transparent" />
  if (channel === "letter")
    return (
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-card text-[13px] shadow-lg ring-1 ring-border">
        <div className="border-b border-border/70 px-5 py-3">
          <p className="font-medium">{post.title}</p>
          <p className="text-xs text-muted-foreground">Northside Baths, to 2,140 swimmers</p>
        </div>
        <div className="relative h-32 overflow-hidden">{art}</div>
        <div className="space-y-3 p-5 leading-6">
          <h3 className="text-lg leading-6 font-semibold">{post.title}</h3>
          <p className="whitespace-pre-wrap">{text}</p>
          <span className="inline-block rounded-lg bg-foreground px-4 py-2 font-medium text-background">Opening hours</span>
        </div>
      </div>
    )
  if (channel === "tall")
    return (
      <PhoneFrame className="w-56">
        <div className="relative flex h-full min-h-96 w-full flex-col justify-end overflow-hidden p-4 pb-12 wrap-anywhere text-white">
          {art}
          {shade}
          <p className="relative text-xl leading-6 font-semibold text-balance">{text}</p>
          <p className="relative mt-2 text-xs opacity-75">Northside Baths</p>
        </div>
      </PhoneFrame>
    )
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-2xl bg-card text-[13px] shadow-lg ring-1 ring-border">
      <div className="flex items-center gap-2.5 p-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-sky-600 text-white">
          <Waves className="size-4" />
        </span>
        <div>
          <p className="leading-4 font-medium">Northside Baths</p>
          <p className="text-xs text-muted-foreground">Now</p>
        </div>
      </div>
      <div className="relative flex aspect-square items-end overflow-hidden p-5 text-white">
        {art}
        {shade}
        <p className="relative text-2xl leading-7 font-semibold text-balance">{post.title}</p>
      </div>
      <div className="p-3">
        <div className="mb-2 flex gap-3 [&_svg]:size-4.5">
          <Heart />
          <MessageCircle />
          <Send />
        </div>
        <p className="leading-5 whitespace-pre-wrap">{text}</p>
      </div>
    </div>
  )
}

export function PostStudio() {
  const [posts, setPosts] = React.useState(firstPosts)
  const [active, setActive] = React.useState("This week")
  const [picked, setPicked] = React.useState("a")
  const [channel, setChannel] = React.useState<Channel>("square")
  const [over, setOver] = React.useState<number>()
  const [note, setNote] = React.useState("")
  const post = posts.find((entry) => entry.id === picked) ?? posts[0]
  const shown: Channel = post.places.includes(channel) ? channel : (post.places[0] ?? "square")
  const text = post.own[shown] ?? post.text
  const long = text.length > channels[shown].max
  const tooLong = post.places.filter((place) => (post.own[place] ?? post.text).length > channels[place].max)
  const patch = (id: string, change: Partial<Post>) => setPosts((old) => old.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)))
  const ideas = posts.filter((entry) => entry.day === undefined)
  const move = (id: string, day: number | undefined) =>
    patch(id, {
      day,
      state:
        day === undefined
          ? "idea"
          : posts.find((entry) => entry.id === id)?.state === "idea"
            ? "draft"
            : posts.find((entry) => entry.id === id)!.state,
    })
  const add = () => {
    const id = crypto.randomUUID()
    setPosts([
      ...posts,
      { id, title: "New post", text: "", places: ["square"], time: "9:00", look: posts.length % looks.length, state: "idea", notes: [], own: {} },
    ])
    setPicked(id)
  }
  const card = (entry: Post) => (
    <button
      key={entry.id}
      type="button"
      draggable={entry.state !== "out"}
      aria-pressed={entry.id === picked}
      onClick={() => setPicked(entry.id)}
      onDragStart={(event) => event.dataTransfer.setData("text/plain", entry.id)}
      className="block w-full rounded-xl bg-card p-1.5 text-left shadow-xs ring-1 ring-border/70 outline-none hover:ring-foreground/25 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground"
    >
      <CoverArt scene={looks[entry.look].scene} palette={looks[entry.look].palette} className="h-9 rounded-lg" />
      <span className="mt-1.5 block truncate px-1 text-xs font-medium">{entry.title}</span>
      <span className="flex items-center gap-1 px-1 pb-0.5 text-[11px] text-muted-foreground">
        <span className={cn("size-1.5 rounded-full", tones[states[entry.state].tone].solid)} />
        {entry.day === undefined ? "No day" : entry.time}
        <span className="ml-auto flex gap-1 [&_svg]:size-3">
          {entry.places.map((place) => (
            <React.Fragment key={place}>{channels[place].icon}</React.Fragment>
          ))}
        </span>
      </span>
    </button>
  )
  const sections: NavSection[] = [
    {
      items: [
        { label: "This week", icon: CalendarDays },
        { label: "Library", icon: Images },
        { label: "Answers", icon: MessageCircle, badge: 7 },
        { label: "How it went", icon: ChartNoAxesColumn },
      ],
    },
  ]
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Northside Baths", mark: <Waves />, tint: "bg-sky-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Ana Beck", detail: "Front of the pool" }}
        />
      }
      title={<h1 className="text-sm font-medium">{active}</h1>}
      actions={
        <>
          <SwankButton size="sm" onClick={add}>
            <Plus />
            New post
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      {active !== "This week" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<CalendarDays />}
            title={`${active} goes here`}
            description="This screen shows this week. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setActive("This week")}>
                Back to this week
              </SwankButton>
            }
          />
        </div>
      ) : (
        <>
          <div className="flex h-full min-h-0 flex-col">
            <section aria-label="Week" className="shrink-0 overflow-x-auto border-b border-border/70 bg-muted/25">
              <div className="grid min-w-[62rem] grid-cols-8">
                {[undefined, ...days.keys()].map((day) => (
                  <div
                    key={day ?? "ideas"}
                    role="group"
                    aria-label={day === undefined ? "Ideas" : days[day]}
                    onDragOver={(event) => {
                      event.preventDefault()
                      setOver(day ?? -1)
                    }}
                    onDragLeave={() => setOver(undefined)}
                    onDrop={(event) => {
                      event.preventDefault()
                      setOver(undefined)
                      const id = event.dataTransfer.getData("text/plain")
                      if (posts.some((entry) => entry.id === id)) {
                        move(id, day)
                        setPicked(id)
                      }
                    }}
                    className={cn(
                      "min-h-44 space-y-2 border-r border-border/60 p-2 transition-colors last:border-r-0",
                      over === (day ?? -1) && "bg-brand-500/10",
                      day === undefined && "bg-background"
                    )}
                  >
                    <p className={cn("flex h-5 items-center px-1 text-xs text-muted-foreground", day === 2 && "font-medium text-foreground")}>
                      {day === undefined ? `Ideas ${ideas.length}` : days[day]}
                      {day === 2 && <span className="ml-1.5 size-1.5 rounded-full bg-brand-600" />}
                    </p>
                    {posts.filter((entry) => entry.day === day).map(card)}
                  </div>
                ))}
              </div>
            </section>
            <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[minmax(20rem,26rem)_1fr] lg:overflow-hidden">
              <section aria-label="Write" className="space-y-5 border-border/70 p-5 lg:overflow-y-auto lg:border-r">
                <div className="flex items-center gap-3">
                  <input
                    aria-label="Title"
                    value={post.title}
                    disabled={post.state === "out"}
                    onChange={(event) => patch(post.id, { title: event.target.value })}
                    className="min-w-0 flex-1 rounded-md bg-transparent text-lg font-semibold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <Badge tone={states[post.state].tone}>{states[post.state].label}</Badge>
                </div>
                <div role="group" aria-label="Goes to" className="flex flex-wrap gap-1.5">
                  {(Object.keys(channels) as Channel[]).map((place) => {
                    const on = post.places.includes(place)
                    return (
                      <button
                        key={place}
                        type="button"
                        aria-pressed={on}
                        disabled={post.state === "out" || (on && post.places.length === 1)}
                        onClick={() => {
                          patch(post.id, { places: on ? post.places.filter((entry) => entry !== place) : [...post.places, place] })
                          if (!on) setChannel(place)
                        }}
                        className="flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] text-muted-foreground ring-1 ring-border outline-none ring-inset hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground/8 aria-pressed:font-medium aria-pressed:text-foreground [&_svg]:size-3.5"
                      >
                        {on ? <Check /> : channels[place].icon}
                        {channels[place].label}
                      </button>
                    )
                  })}
                </div>
                <div>
                  <div className="rounded-2xl bg-card shadow-xs ring-1 ring-border focus-within:ring-2 focus-within:ring-ring">
                    <textarea
                      aria-label={`Text for ${channels[shown].label}`}
                      rows={5}
                      value={text}
                      disabled={post.state === "out"}
                      placeholder="What do you want to say?"
                      onChange={(event) =>
                        patch(
                          post.id,
                          post.own[shown] === undefined ? { text: event.target.value } : { own: { ...post.own, [shown]: event.target.value } }
                        )
                      }
                      className="block w-full resize-none rounded-2xl bg-transparent px-4 py-3 text-sm leading-6 outline-none placeholder:text-muted-foreground"
                    />
                    <div className="flex items-center gap-2 px-4 pb-3 text-xs text-muted-foreground">
                      <span>{post.own[shown] === undefined ? "Same text everywhere" : `Only in ${channels[shown].label.toLowerCase()}`}</span>
                      <span className={cn("ml-auto tabular-nums", long && `font-medium ${tones.red.text}`)}>
                        {text.length}/{channels[shown].max}
                      </span>
                    </div>
                  </div>
                  {post.places.length > 1 &&
                    post.state !== "out" &&
                    (post.own[shown] === undefined ? (
                      <SwankButton
                        size="sm"
                        variant="ghost"
                        className="mt-2"
                        onClick={() => patch(post.id, { own: { ...post.own, [shown]: post.text } })}
                      >
                        <PencilLine />
                        Write another version for {channels[shown].label.toLowerCase()}
                      </SwankButton>
                    ) : (
                      <SwankButton
                        size="sm"
                        variant="ghost"
                        className="mt-2"
                        onClick={() => {
                          const { [shown]: _, ...own } = post.own
                          patch(post.id, { own })
                        }}
                      >
                        <Undo2 />
                        Use the shared text again
                      </SwankButton>
                    ))}
                </div>
                <fieldset disabled={post.state === "out"}>
                  <legend className="mb-2 text-[13px] font-medium">Picture</legend>
                  <div className="flex gap-2">
                    {looks.map((look, i) => (
                      <button
                        key={look.name}
                        type="button"
                        aria-label={look.name}
                        aria-pressed={post.look === i}
                        onClick={() => patch(post.id, { look: i })}
                        className="h-10 flex-1 overflow-hidden rounded-xl ring-offset-2 ring-offset-background outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground"
                      >
                        <CoverArt scene={look.scene} palette={look.palette} />
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <h2 className="mb-2 text-[13px] font-medium">Notes</h2>
                  <ul className="space-y-2.5 text-[13px]">
                    {post.notes.map((entry, i) => (
                      <li key={i} className="flex gap-2.5">
                        <SwankAvatar name={entry.who} className="size-6" />
                        <p className="leading-5">
                          <span className="font-medium">{entry.who}</span> {entry.text}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <form
                    className="mt-2.5"
                    onSubmit={(event) => {
                      event.preventDefault()
                      if (!note.trim()) return
                      patch(post.id, { notes: [...post.notes, { who: "Ana Beck", text: note.trim() }] })
                      setNote("")
                    }}
                  >
                    <input
                      aria-label="Add a note"
                      placeholder="Add a note for the team"
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      className="h-9 w-full rounded-xl bg-muted/50 px-3 text-[13px] outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </form>
                </div>
                <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-4">
                  {post.state !== "out" && (
                    <>
                      <MenuSelect
                        label="Day"
                        value={post.day === undefined ? "none" : String(post.day)}
                        onValueChange={(day) => move(post.id, day === "none" ? undefined : Number(day))}
                        options={[{ value: "none", label: "No day yet" }, ...days.map((label, i) => ({ value: String(i), label }))]}
                      />
                      <MenuSelect
                        label="Time"
                        value={post.time}
                        onValueChange={(time) => patch(post.id, { time })}
                        options={["9:00", "10:00", "12:30", "17:00", "20:00"]}
                      />
                      <SwankButton
                        variant="primary"
                        className="ml-auto"
                        disabled={post.day === undefined || !text.trim() || tooLong.length > 0}
                        onClick={() => {
                          patch(post.id, { state: post.state === "ready" ? "draft" : "ready" })
                          toast(post.state === "ready" ? "Back to draft" : `Goes out ${days[post.day!]} at ${post.time}`, { tone: "success" })
                        }}
                      >
                        {post.state === "ready" ? "Back to draft" : "Schedule"}
                      </SwankButton>
                    </>
                  )}
                  {post.state === "out" && (
                    <p className="text-[13px] text-muted-foreground">
                      Went out on {days[post.day!]} at {post.time}. 412 people liked it, and the flipper is home.
                    </p>
                  )}
                  {tooLong.length > 0 && (
                    <p role="alert" className={cn("w-full text-[13px]", tones.red.text)}>
                      Too long for {tooLong.map((place) => channels[place].label.toLowerCase()).join(" and ")}. Shorten it, or write another version.
                    </p>
                  )}
                </div>
              </section>
              <section aria-label="Preview" className="relative flex min-h-[34rem] flex-col bg-muted/35 lg:overflow-y-auto">
                <div className="flex justify-center p-4">
                  <SegmentedControl
                    label="Preview"
                    options={post.places.map((place) => channels[place].label)}
                    value={channels[shown].label}
                    onValueChange={(label) => setChannel(post.places.find((place) => channels[place].label === label)!)}
                  />
                </div>
                <div className="flex flex-1 items-center justify-center px-5 pb-8">
                  <Preview post={post} channel={shown} />
                </div>
              </section>
            </div>
          </div>
        </>
      )}
      <Toaster />
    </AppShell>
  )
}
