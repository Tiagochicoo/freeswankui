"use client"

import * as React from "react"
import { Check, CreditCard, FolderKanban, LayoutDashboard, Settings, Users } from "lucide-react"

import { ActionLink } from "@/components/swank/action-link"
import { AppSidebar } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { CtaPanel } from "@/components/swank/blocks/cta-panel"
import { CoverArt } from "@/components/swank/cover-art"
import { LineChart } from "@/components/swank/line-chart"
import { SectionHeading } from "@/components/swank/section-heading"
import { BrandMark } from "@/components/saas/brand"
import { DashboardView } from "@/components/saas/dashboard"
import { useNav } from "@/components/saas/nav"
import { Plans, Questions } from "@/components/saas/pricing"
import { ClientMark, HoursBar, StatusBadge } from "@/components/saas/project-parts"
import { SiteFrame } from "@/components/saas/site-frame"
import { product } from "@/lib/saas/config"
import { shortDate } from "@/lib/saas/format"
import { sampleStore } from "@/lib/saas/sample-data"
import { cn } from "@/lib/utils"

/** A fixed moment, so the server and the browser draw the same picture. */
const moment = new Date("2027-03-18T12:00:00Z")
const store = sampleStore(moment)

export function Landing() {
  const nav = useNav()
  return (
    <SiteFrame>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[56rem] bg-[radial-gradient(60%_50%_at_50%_42%,color-mix(in_oklab,var(--color-brand-400)_18%,transparent),transparent)] dark:bg-[radial-gradient(60%_50%_at_50%_42%,color-mix(in_oklab,var(--color-brand-600)_32%,transparent),transparent)]" />
        <div className="mx-auto max-w-6xl px-5 pt-16 text-center sm:pt-24">
          <h1 className="mx-auto max-w-4xl text-[clamp(2.6rem,7.5vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.055em] text-balance">Know it will be late before it is</h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg sm:leading-8">{product.name} keeps the projects, hours and deadlines of your studio in one calm place, and tells you early when a job is running over.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ActionLink size="lg" arrow href={nav.href("/sign-up")}>
              Start free
            </ActionLink>
            <ActionLink size="lg" tone="outline" href={nav.href("/sign-in")}>
              Look around first
            </ActionLink>
          </div>
          <p className="mt-5 text-[13px] text-muted-foreground">Free for three projects. No card needed.</p>
        </div>
        <ProductPicture />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <SectionHeading align="left" title="Made for the week you really have">
          Clients change their minds and people get sick. {product.name} shows what that does to the plan while there is still time to fix it.
        </SectionHeading>
        <ul className="mt-12 grid gap-4 md:grid-cols-6">
          <Feature className="md:col-span-4" title="Budgets that speak up" text="Every project has its hours. When one gets close to the end, the lead hears about it, not the accountant.">
            <Budgets />
          </Feature>
          <Feature className="md:col-span-2" title="One short list a day" text="Open the page and see your own tasks, the next one on top.">
            <TaskList />
          </Feature>
          <Feature className="md:col-span-2" title="Hours in two clicks" text="Log them where you work. The week adds itself up.">
            <LogCard />
          </Feature>
          <Feature className="md:col-span-4" title="See if the week fits" text="Client work and your own work side by side, so you can say no with a reason.">
            <div className="flex h-full items-end px-6 pt-8 pb-4">
              <LineChart
                title="Hours by week, an example"
                height={190}
                labels={store.weeks.slice(0, -1).map((week) => shortDate(week.week))}
                series={[
                  { label: "Clients", values: store.weeks.slice(0, -1).map((week) => week.client) },
                  { label: "Our own work", values: store.weeks.slice(0, -1).map((week) => week.internal), color: "color-mix(in oklab, var(--foreground) 40%, transparent)" },
                ]}
                format={(value) => `${value} h`}
                legend
              />
            </div>
          </Feature>
        </ul>
      </section>

      <section className="border-y border-border/60 bg-muted/30">
        <figure className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-28">
          <blockquote className="text-2xl leading-[1.25] font-medium tracking-[-0.03em] text-balance sm:text-4xl">“We ran over on every second project and only found out at the invoice. Last quarter it was one, and we saw it two weeks ahead.”</blockquote>
          <figcaption className="mt-8 inline-flex items-center gap-3 text-left text-sm">
            <SwankAvatar name="Ryo Tanabe" className="size-10" />
            <span className="leading-5">
              <span className="block font-medium">Ryo Tanabe</span>
              <span className="block text-muted-foreground">Partner at a design studio of twelve</span>
            </span>
          </figcaption>
        </figure>
      </section>

      <div className="py-8">
        <Plans
          heading={
            <SectionHeading title="One price for the whole team">
              No counting seats. Start free and move up when the work does.
            </SectionHeading>
          }
        />
      </div>
      <Questions />
      <CtaPanel
        title="Put this week on the board"
        text="Your first project takes a minute. The second one takes less."
        primary={{ label: "Start free", href: nav.href("/sign-up") }}
        secondary={{ label: "See the plans", href: nav.href("/pricing") }}
        art={<CoverArt scene="hills" palette="night" className="size-full" />}
        className="pb-24"
      />
    </SiteFrame>
  )
}

/** The real dashboard with sample data. It is only a picture here, so nothing in it can be pressed. */
function ProductPicture() {
  return (
    <div className="mx-auto mt-14 max-w-7xl px-3 sm:mt-20 sm:px-5">
      <div role="img" aria-label="The dashboard with open projects, hours by week, your tasks and the next deadlines">
        <div inert className="relative rounded-t-[1.75rem] bg-foreground/5 p-2 pb-0 ring-1 ring-foreground/8 [mask-image:linear-gradient(black_72%,transparent)] dark:bg-white/6">
          <div className="flex h-[34rem] overflow-hidden rounded-t-[1.25rem] bg-background text-left text-sm shadow-[0_40px_80px_-24px_rgb(0_0_0/0.35)] ring-1 ring-foreground/8 lg:h-[46rem]">
            <AppSidebar
              className="shrink-0 border-r border-border/70 max-lg:hidden"
              workspace={{ name: store.workspace.name, mark: <BrandMark className="size-6!" /> }}
              active="Dashboard"
              sections={[
                { items: [{ label: "Dashboard", icon: LayoutDashboard }, { label: "Projects", icon: FolderKanban, badge: 6 }, { label: "Team", icon: Users }] },
                { label: "Workspace", items: [{ label: "Settings", icon: Settings }, { label: "Billing", icon: CreditCard }] },
              ]}
              user={{ name: store.profile.name, detail: store.profile.title }}
            />
            <div className="min-w-0 flex-1 overflow-hidden">
              <DashboardView {...store} now={moment} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Feature({ title, text, className, children }: { title: string; text: string; className?: string; children: React.ReactNode }) {
  return (
    <li className={cn("flex flex-col overflow-hidden rounded-3xl bg-card shadow-xs ring-1 ring-border/70", className)}>
      <div className="relative h-72 overflow-hidden bg-linear-to-b from-muted/70 to-muted/20">{children}</div>
      <div className="border-t border-border/60 p-6">
        <h3 className="text-lg font-semibold tracking-[-0.025em]">{title}</h3>
        <p className="mt-1.5 text-[15px] leading-6 text-pretty text-muted-foreground">{text}</p>
      </div>
    </li>
  )
}

const card = "rounded-2xl bg-card text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.06),0_16px_32px_-12px_rgb(0_0_0/0.16)] ring-1 ring-border/80 dark:shadow-[0_16px_32px_-12px_rgb(0_0_0/0.7)]"

function Budgets() {
  const rows = ["gable-rebrand", "puddle-shop", "rowan-catalog"].map((id) => store.projects.find((project) => project.id === id)!)
  return (
    <div className="flex h-full items-center justify-center p-5">
      <ul className={cn(card, "w-full max-w-lg divide-y divide-border/70 px-4")}>
        {rows.map((project) => (
          <li key={project.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3.5 sm:grid-cols-[1fr_9rem_5rem]">
            <span className="flex min-w-0 items-center gap-3">
              <ClientMark name={project.client} />
              <span className="min-w-0 leading-5">
                <span className="block truncate font-medium">{project.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{project.client}</span>
              </span>
            </span>
            <HoursBar project={project} className="max-sm:order-last max-sm:col-span-2" />
            <span className="text-right">
              <StatusBadge status={project.status} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function TaskList() {
  const tasks = [
    ["Pick a pickup time at checkout", "Today", false],
    ["Photos from the school", "In 2 days", false],
    ["Write the order emails", "In 3 days", false],
    ["Map the order steps", "", true],
  ] as const
  return (
    <div className="flex h-full items-center px-5">
      <ul className={cn(card, "w-full px-4 py-1.5")}>
        {tasks.map(([title, due, done]) => (
          <li key={title} className="flex items-center gap-2.5 py-2.5">
            <span className={cn("flex size-4 shrink-0 items-center justify-center rounded-[min(5px,var(--radius,5px))]", done ? "bg-primary text-primary-foreground" : "ring-1 ring-foreground/28 ring-inset")}>{done && <Check aria-hidden strokeWidth={3} className="size-3" />}</span>
            <span className={cn("min-w-0 flex-1 truncate font-medium", done && "text-muted-foreground line-through")}>{title}</span>
            <span className={cn("text-xs whitespace-nowrap", due === "Today" ? "font-medium text-amber-800 dark:text-amber-400" : "text-muted-foreground")}>{due}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function LogCard() {
  return (
    <div className="flex h-full items-center px-6">
      <div className={cn(card, "w-full p-4")}>
        <div className="flex items-center gap-3">
          <ClientMark name="Tern Coffee" />
          <span className="leading-5">
            <span className="block font-medium">Loyalty app</span>
            <span className="block text-xs text-muted-foreground">Tern Coffee</span>
          </span>
        </div>
        <p className="mt-5 text-center text-5xl font-semibold tracking-[-0.05em] tabular-nums">
          2.5<span className="ml-1 text-lg font-medium tracking-normal text-muted-foreground">h</span>
        </p>
        <span className="mt-5 flex h-9 items-center justify-center rounded-lg bg-primary font-medium text-primary-foreground">Log hours</span>
      </div>
    </div>
  )
}
