"use client"

import * as React from "react"
import { CalendarDays, Camera, Croissant, Images, LayoutDashboard, type LucideIcon, MessageCircle, Play, Plus, Users } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { KpiChart } from "@/components/swank/kpi-chart"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

const sections: NavSection[] = [
  {
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Posts", icon: Images },
      { label: "Schedule", icon: CalendarDays },
      { label: "Messages", icon: MessageCircle, badge: 9 },
      { label: "Audience", icon: Users },
    ],
  },
]
const ages = [
  ["18 to 24", 28, 21],
  ["25 to 34", 24, 19],
  ["35 to 44", 14, 11],
  ["45 to 54", 7, 6],
  ["55 and up", 4, 3],
] as const
const posts = [
  { title: "How we proof dough overnight", kind: "Video", reach: 48200, tone: "from-amber-300 to-orange-500" },
  { title: "Five knives, one board", kind: "Carousel", reach: 31900, tone: "from-sky-300 to-blue-600" },
  { title: "Meet the morning team", kind: "Photo", reach: 27400, tone: "from-rose-300 to-pink-600" },
  { title: "Winter menu is here", kind: "Photo", reach: 22100, tone: "from-emerald-300 to-teal-600" },
]

export function SocialOverview() {
  const [active, setActive] = React.useState("Overview")
  const [metric, setMetric] = React.useState<"Reach" | "Followers">("Reach")
  const values = metric === "Reach" ? [120, 134, 128, 151, 172, 168, 190, 214, 208, 236, 251, 284] : [31, 32, 33, 35, 36, 38, 41, 43, 46, 49, 52, 56]
  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Harbor Bakery", mark: <Croissant />, tint: "bg-pink-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Ines Duarte", detail: "3 accounts" }}
        />
      }
      title={<Breadcrumb items={["Social", active]} />}
      actions={
        <>
          <SwankButton size="sm" variant="primary">
            <Plus />
            New post
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["Photos", "@harborbakery", "56.2k", 8.1, Camera, "bg-pink-600"],
            ["Video", "Harbor Bakery", "18.9k", 14.6, Play, "bg-red-600"],
            ["Community", "Harbor Bakery", "7.4k", 2.2, Users, "bg-blue-600"],
          ].map(([name, handle, followers, change, Icon, tint]) => {
            const Glyph = Icon as LucideIcon
            return (
              <Panel key={name as string} className="p-4 text-[13px]">
                <div className="flex items-center gap-3">
                  <span aria-hidden className={cn("flex size-9 items-center justify-center rounded-xl text-white", tint as string)}>
                    <Glyph className="size-4.5" />
                  </span>
                  <div>
                    <p className="font-medium">{name as string}</p>
                    <p className="text-xs text-muted-foreground">{handle as string}</p>
                  </div>
                </div>
                <p className="mt-4 text-2xl font-semibold tracking-[-0.02em]">{followers as string}</p>
                <p className="text-muted-foreground">
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">+{change as number}%</span> followers this month
                </p>
              </Panel>
            )
          })}
        </div>
        <div className="grid gap-4 lg:grid-cols-5">
          <KpiChart
            className="lg:col-span-3"
            title={`${metric}, thousands`}
            value={`${values.at(-1)}k`}
            change={13.1}
            comparison="vs. November"
            action={<SegmentedControl label="Metric" options={["Reach", "Followers"]} value={metric} onValueChange={setMetric} />}
            labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
            series={[{ label: metric, values, color: "var(--color-pink-500)" }]}
          />
          <Panel className="lg:col-span-2">
            <PanelHeader title="Who follows you" description="Share by age, women and men" />
            <ul className="space-y-3 px-4 pb-5 text-xs">
              {ages.map(([age, women, men]) => (
                <li key={age} className="grid grid-cols-[1fr_4.5rem_1fr] items-center gap-2">
                  <span className="flex items-center justify-end gap-2 tabular-nums">
                    {women}%<span className="h-4 rounded-l-md bg-pink-500" style={{ width: `${women * 2.4}%` }} />
                  </span>
                  <span className="text-center text-muted-foreground">{age}</span>
                  <span className="flex items-center gap-2 tabular-nums">
                    <span className="h-4 rounded-r-md bg-blue-500" style={{ width: `${men * 2.4}%` }} />
                    {men}%
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
        <h2 className="pt-2 font-medium">Best posts this month</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <li key={post.title}>
              <Panel className="overflow-hidden text-[13px]">
                <div aria-hidden className={cn("flex aspect-[4/3] items-end bg-linear-to-br p-3", post.tone)}>
                  <span className="rounded-md bg-black/50 px-1.5 py-0.5 text-[11px] text-white">{post.kind}</span>
                </div>
                <div className="p-3">
                  <p className="truncate font-medium">{post.title}</p>
                  <p className="text-muted-foreground tabular-nums">{post.reach.toLocaleString("en-US")} people reached</p>
                </div>
              </Panel>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  )
}
