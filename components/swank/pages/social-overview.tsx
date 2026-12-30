"use client"

import * as React from "react"
import {
  CalendarDays,
  Camera,
  Croissant,
  Eye,
  Heart,
  Images,
  LayoutDashboard,
  type LucideIcon,
  MessageCircle,
  Play,
  Plus,
  Users,
  X,
} from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { CoverArt, type CoverScene, type coverPalettes } from "@/components/swank/cover-art"
import { Dialog } from "@/components/swank/dialog"
import { EmptyState } from "@/components/swank/empty-state"
import { KpiChart } from "@/components/swank/kpi-chart"
import { shortNumber } from "@/components/swank/line-chart"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Select } from "@/components/swank/select"
import { Sparkline } from "@/components/swank/sparkline"
import { TextArea } from "@/components/swank/text-area"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type AccountName = "Photos" | "Video" | "Community"
type Account = {
  handle: string
  icon: LucideIcon
  tint: string
  color: string
  /** Both in full numbers, by month. */
  followers: number[]
  reach: number[]
  /** Share of women and men by age. */
  ages: [string, number, number][]
  places: [string, number][]
}
const accounts: Record<AccountName, Account> = {
  Photos: {
    handle: "@littleproof",
    icon: Camera,
    tint: "bg-pink-600",
    color: "var(--color-pink-500)",
    followers: [31200, 32100, 33400, 35000, 36300, 38100, 41000, 43200, 46100, 49000, 52000, 56200],
    reach: [120400, 134100, 128300, 151200, 172000, 168400, 190300, 214600, 208100, 236400, 251200, 284300],
    ages: [
      ["18 to 24", 17, 9],
      ["25 to 34", 24, 13],
      ["35 to 44", 13, 8],
      ["45 to 54", 7, 4],
      ["55 and up", 3, 2],
    ],
    places: [
      ["Portland", 34],
      ["Seattle", 12],
      ["Vancouver", 8],
    ],
  },
  Video: {
    handle: "Little Proof Kitchen",
    icon: Play,
    tint: "bg-red-600",
    color: "var(--color-red-500)",
    followers: [4100, 4600, 5200, 6900, 7400, 8800, 10100, 11900, 13000, 14700, 16500, 18900],
    reach: [38000, 41200, 44900, 82300, 61000, 70400, 78800, 96200, 91000, 104700, 118900, 141500],
    ages: [
      ["18 to 24", 15, 16],
      ["25 to 34", 18, 19],
      ["35 to 44", 9, 10],
      ["45 to 54", 4, 5],
      ["55 and up", 2, 2],
    ],
    places: [
      ["Portland", 16],
      ["London", 9],
      ["Toronto", 7],
    ],
  },
  Community: {
    handle: "Friends of Little Proof",
    icon: Users,
    tint: "bg-blue-600",
    color: "var(--brand-500)",
    followers: [6300, 6400, 6450, 6600, 6700, 6720, 6850, 6900, 7050, 7100, 7240, 7400],
    reach: [21900, 20800, 22400, 23100, 22900, 21700, 24800, 25200, 24100, 26900, 28300, 27600],
    ages: [
      ["18 to 24", 4, 2],
      ["25 to 34", 12, 7],
      ["35 to 44", 19, 11],
      ["45 to 54", 16, 9],
      ["55 and up", 13, 7],
    ],
    places: [
      ["Portland", 71],
      ["Beaverton", 11],
      ["Gresham", 6],
    ],
  },
}
const names = Object.keys(accounts) as AccountName[]
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

type Post = {
  title: string
  account: AccountName
  kind: string
  when: string
  reach: number
  likes: number
  comments: number
  scene: CoverScene
  palette: keyof typeof coverPalettes
}
const posts: Post[] = [
  {
    title: "How we proof dough overnight",
    account: "Video",
    kind: "2:14",
    when: "Dec 11",
    reach: 48200,
    likes: 3910,
    comments: 284,
    scene: "dunes",
    palette: "clay",
  },
  {
    title: "Five knives, one board",
    account: "Photos",
    kind: "5 photos",
    when: "Dec 4",
    reach: 31900,
    likes: 2740,
    comments: 96,
    scene: "tiles",
    palette: "tide",
  },
  {
    title: "Meet the morning team",
    account: "Photos",
    kind: "Photo",
    when: "Dec 18",
    reach: 27400,
    likes: 4120,
    comments: 213,
    scene: "hills",
    palette: "dawn",
  },
  {
    title: "Winter menu is here",
    account: "Photos",
    kind: "Photo",
    when: "Dec 1",
    reach: 22100,
    likes: 1880,
    comments: 154,
    scene: "arches",
    palette: "moss",
  },
  {
    title: "Scoring a loaf in one cut",
    account: "Video",
    kind: "0:48",
    when: "Dec 20",
    reach: 19700,
    likes: 1630,
    comments: 88,
    scene: "orbits",
    palette: "night",
  },
  {
    title: "Which bun should come back?",
    account: "Community",
    kind: "Poll",
    when: "Dec 9",
    reach: 8400,
    likes: 512,
    comments: 377,
    scene: "sea",
    palette: "dawn",
  },
  {
    title: "Open late on the 23rd",
    account: "Community",
    kind: "Photo",
    when: "Dec 21",
    reach: 6900,
    likes: 430,
    comments: 41,
    scene: "hills",
    palette: "night",
  },
  {
    title: "Rye, three ways",
    account: "Photos",
    kind: "3 photos",
    when: "Dec 14",
    reach: 17300,
    likes: 1490,
    comments: 67,
    scene: "arches",
    palette: "clay",
  },
]
type Planned = { id: string; text: string; account: AccountName; when: string }
const times = ["Tomorrow, 7:30", "Tomorrow, 18:00", "Friday, 7:30", "Saturday, 9:00"]

const full = (value: number) => value.toLocaleString("en-US")
const growth = (values: number[]) => Number(((values.at(-1)! / values.at(-2)! - 1) * 100).toFixed(1))

export function SocialOverview() {
  const [active, setActive] = React.useState("Overview")
  const [name, setName] = React.useState<AccountName>("Photos")
  const [metric, setMetric] = React.useState<"Reach" | "Followers">("Reach")
  const [order, setOrder] = React.useState<"Reach" | "Likes">("Reach")
  const [shown, setShown] = React.useState<Post>()
  const [viewing, setViewing] = React.useState(false)
  const [writing, setWriting] = React.useState(false)
  const [draft, setDraft] = React.useState({ text: "", account: "Photos" as AccountName, when: times[0] })
  const [planned, setPlanned] = React.useState<Planned[]>([
    { id: "a", text: "Last loaves of the year. We close at 14:00 tomorrow.", account: "Photos", when: "Today, 17:00" },
    { id: "b", text: "Watch Mina shape forty rolls in four minutes.", account: "Video", when: "Friday, 12:00" },
    { id: "c", text: "Bread club starts again. Who is coming?", account: "Community", when: "Monday, 9:00" },
  ])

  const account = accounts[name]
  const values = metric === "Reach" ? account.reach : account.followers
  const women = account.ages.reduce((sum, [, share]) => sum + share, 0)
  const widest = Math.max(...account.ages.flatMap(([, a, b]) => [a, b]))
  const ranked = [...posts].sort((a, b) => (order === "Reach" ? b.reach - a.reach : b.likes - a.likes))
  const sections: NavSection[] = [
    {
      items: [
        { label: "Overview", icon: LayoutDashboard },
        { label: "Posts", icon: Images },
        { label: "Schedule", icon: CalendarDays, badge: planned.length || undefined },
        { label: "Messages", icon: MessageCircle, badge: 9 },
        { label: "Audience", icon: Users },
      ],
    },
  ]
  const schedule = () => {
    if (!draft.text.trim()) return
    // After what goes out today, before the rest.
    const spot = planned.filter((item) => item.when.startsWith("Today")).length
    setPlanned(planned.toSpliced(spot, 0, { id: crypto.randomUUID(), ...draft, text: draft.text.trim() }))
    setDraft({ ...draft, text: "" })
    setWriting(false)
    toast("Post scheduled", {
      description: `${draft.when}, on ${draft.account}`,
      tone: "success",
      action: { label: "View", onClick: () => setActive("Schedule") },
    })
  }
  const cancel = (item: Planned) => {
    const before = planned
    setPlanned(planned.filter((other) => other !== item))
    toast("Post cancelled", { action: { label: "Undo", onClick: () => setPlanned(before) } })
  }
  const mark = (which: AccountName, className?: string) => {
    const Glyph = accounts[which].icon
    return (
      <span
        aria-hidden
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-white/20 to-white/0 text-white [&_svg]:size-4.5",
          accounts[which].tint,
          className
        )}
      >
        <Glyph />
      </span>
    )
  }
  const grid = (list: Post[]) => (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {list.map((post) => (
        <li key={post.title}>
          <button
            type="button"
            onClick={() => {
              setShown(post)
              setViewing(true)
            }}
            className="group block w-full rounded-2xl bg-card text-left text-[13px] shadow-xs ring-1 ring-border/70 outline-none transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="relative block aspect-[4/3] overflow-hidden rounded-t-2xl">
              <CoverArt
                scene={post.scene}
                palette={post.palette}
                className="size-full transition-transform duration-300 group-hover:scale-103 motion-reduce:transition-none"
              />
              <span className="absolute bottom-2 left-2 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] text-white tabular-nums">{post.kind}</span>
            </span>
            <span className="block p-3">
              <span className="block truncate font-medium">{post.title}</span>
              <span className="mt-1 flex items-center gap-3 text-xs text-muted-foreground tabular-nums [&_svg]:size-3.5 [&>span]:flex [&>span]:items-center [&>span]:gap-1">
                <span>
                  <Eye aria-label="Reached" />
                  {shortNumber(post.reach)}
                </span>
                <span>
                  <Heart aria-label="Likes" />
                  {shortNumber(post.likes)}
                </span>
                <span className="max-sm:hidden!">
                  <MessageCircle aria-label="Comments" />
                  {post.comments}
                </span>
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
  const postHeader = (title: string) => (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-sm font-medium">{title}</h2>
      <SegmentedControl label="Order posts by" options={["Reach", "Likes"]} value={order} onValueChange={setOrder} />
    </div>
  )

  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Little Proof", mark: <Croissant />, tint: "bg-pink-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Carla Pinto", detail: "3 accounts" }}
        />
      }
      title={<Breadcrumb items={["Social", active]} />}
      actions={
        <>
          <SwankButton size="sm" variant="primary" onClick={() => setWriting(true)}>
            <Plus />
            New post
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      {active === "Overview" && (
        <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
          <div role="radiogroup" aria-label="Account" className="grid gap-2 sm:grid-cols-3 sm:gap-4">
            {names.map((item) => {
              const { followers, handle } = accounts[item]
              return (
                <label
                  key={item}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl bg-card p-3 text-[13px] shadow-xs ring-1 ring-border/70 transition-shadow hover:shadow-sm has-checked:ring-2 has-checked:ring-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring sm:flex-wrap sm:p-4"
                >
                  <input type="radio" name="account" checked={item === name} onChange={() => setName(item)} className="sr-only" />
                  {mark(item)}
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{item}</span>
                    <span className="block truncate text-xs text-muted-foreground">{handle}</span>
                  </span>
                  <span className="flex items-end justify-between gap-3 sm:w-full">
                    <span className="max-sm:text-right">
                      <span className="block text-base font-semibold tracking-[-0.02em] tabular-nums sm:text-2xl">{full(followers.at(-1)!)}</span>
                      <span className="block text-xs text-muted-foreground tabular-nums">
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">+{full(followers.at(-1)! - followers.at(-2)!)}</span>
                        <span className="max-sm:hidden"> followers</span> this month
                      </span>
                    </span>
                    <Sparkline values={followers} className="h-9 w-24 max-sm:hidden" style={{ color: accounts[item].color }} />
                  </span>
                </label>
              )
            })}
          </div>
          <div className="grid gap-4 lg:grid-cols-5">
            <KpiChart
              className="lg:col-span-3"
              title={metric === "Reach" ? `People reached, ${name}` : `Followers, ${name}`}
              value={full(values.at(-1)!)}
              change={growth(values)}
              comparison="vs. November"
              action={<SegmentedControl label="Metric" options={["Reach", "Followers"]} value={metric} onValueChange={setMetric} />}
              labels={months}
              height={262}
              format={full}
              formatTick={shortNumber}
              series={[{ label: metric, values, color: account.color }]}
            />
            <Panel className="flex flex-col lg:col-span-2">
              <PanelHeader title="Who follows you" description="Share of followers by age" />
              <div className="flex justify-between px-4 pb-3 text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-xs bg-pink-500" />
                  Women <span className="font-medium tabular-nums">{women}%</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-xs bg-brand-500" />
                  Men <span className="font-medium tabular-nums">{100 - women}%</span>
                </span>
              </div>
              <ul className="flex flex-1 flex-col justify-between gap-2 px-4 pb-4 text-xs">
                {account.ages.map(([age, a, b]) => (
                  <li key={age} className="grid grid-cols-[1fr_4.25rem_1fr] items-center gap-1.5 tabular-nums">
                    <span className="flex items-center justify-end gap-1.5">
                      {a}%
                      <span
                        className="h-5 rounded-l-[min(5px,var(--radius,5px))] rounded-r-[2px] bg-pink-500 transition-[width] duration-300 motion-reduce:transition-none"
                        style={{ width: `${(a / widest) * 74}%` }}
                      />
                    </span>
                    <span className="text-center text-muted-foreground">{age}</span>
                    <span className="flex items-center gap-1.5">
                      <span
                        className="h-5 rounded-l-[2px] rounded-r-[min(5px,var(--radius,5px))] bg-brand-500 transition-[width] duration-300 motion-reduce:transition-none"
                        style={{ width: `${(b / widest) * 74}%` }}
                      />
                      {b}%
                    </span>
                  </li>
                ))}
              </ul>
              <dl className="grid grid-cols-3 gap-3 border-t border-border/70 p-4 text-xs">
                {account.places.map(([place, share]) => (
                  <div key={place}>
                    <dt className="truncate text-muted-foreground">{place}</dt>
                    <dd className="mt-0.5 text-sm font-semibold tabular-nums">{share}%</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          </div>
          <div className="space-y-3 pt-2">
            {postHeader("Best posts this month")}
            {grid(ranked.slice(0, 4))}
          </div>
        </div>
      )}
      {active === "Posts" && (
        <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
          {postHeader(`${posts.length} posts in December`)}
          {grid(ranked)}
        </div>
      )}
      {active === "Schedule" && (
        <div className="mx-auto max-w-2xl p-4 sm:p-6">
          <h2 className="mb-3 text-sm font-medium">Coming up</h2>
          {planned.length ? (
            <Panel>
              <ul className="divide-y divide-border/70">
                {planned.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 p-3 pl-4 text-[13px]">
                    {mark(item.account, "size-8 rounded-lg [&_svg]:size-4")}
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 leading-5">{item.text}</p>
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {item.when}, {item.account}
                      </p>
                    </div>
                    <SwankButton variant="ghost" size="icon-sm" aria-label={`Cancel: ${item.text}`} onClick={() => cancel(item)}>
                      <X />
                    </SwankButton>
                  </li>
                ))}
              </ul>
            </Panel>
          ) : (
            <EmptyState
              framed
              icon={<CalendarDays />}
              title="Nothing planned"
              description="Write a post now and pick when it goes out."
              action={
                <SwankButton size="sm" onClick={() => setWriting(true)}>
                  New post
                </SwankButton>
              }
            />
          )}
        </div>
      )}
      {(active === "Messages" || active === "Audience") && (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={active === "Messages" ? <MessageCircle /> : <Users />}
            title={`${active} open here`}
            description="This example has the overview, posts and schedule."
            action={
              <SwankButton size="sm" onClick={() => setActive("Overview")}>
                Back to overview
              </SwankButton>
            }
          />
        </div>
      )}

      <Dialog open={viewing} onOpenChange={setViewing} title={shown?.title ?? ""} description={shown && `${shown.account}, ${shown.when}`}>
        {shown && (
          <>
            <CoverArt scene={shown.scene} palette={shown.palette} className="aspect-[4/3] w-full rounded-xl" />
            <dl className="mt-4 grid grid-cols-3 gap-3 text-[13px]">
              {(
                [
                  ["Reached", shown.reach],
                  ["Likes", shown.likes],
                  ["Comments", shown.comments],
                ] as const
              ).map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-base font-semibold tabular-nums">{full(value)}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </Dialog>
      <Dialog
        open={writing}
        onOpenChange={setWriting}
        title="New post"
        footer={
          <>
            <SwankButton onClick={() => setWriting(false)}>Cancel</SwankButton>
            <SwankButton variant="primary" disabled={!draft.text.trim()} onClick={schedule}>
              Schedule
            </SwankButton>
          </>
        }
      >
        <div className="space-y-4">
          <TextArea
            label="Text"
            rows={4}
            maxLength={280}
            value={draft.text}
            onValueChange={(text) => setDraft({ ...draft, text })}
            onSubmit={schedule}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Account"
              value={draft.account}
              options={names.map((value) => ({ value, label: value }))}
              onValueChange={(value) => setDraft({ ...draft, account: value as AccountName })}
            />
            <Select
              label="Goes out"
              value={draft.when}
              options={times.map((value) => ({ value, label: value }))}
              onValueChange={(when) => setDraft({ ...draft, when })}
            />
          </div>
        </div>
      </Dialog>
      <Toaster />
    </AppShell>
  )
}
