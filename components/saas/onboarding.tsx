"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight, FolderKanban, LayoutDashboard, Users } from "lucide-react"

import { AvatarStack } from "@/components/swank/avatar"
import { DatePicker } from "@/components/swank/date-picker"
import { SwankButton } from "@/components/swank/button"
import { TagInput } from "@/components/swank/tag-input"
import { TextField } from "@/components/swank/text-field"
import { toast } from "@/components/swank/toaster"
import { messageOf } from "@/components/saas/act"
import { Brand, BrandMark } from "@/components/saas/brand"
import { insideOnly, useNav } from "@/components/saas/nav"
import { starters } from "@/components/saas/project-dialog"
import { ClientMark, StatusBadge } from "@/components/saas/project-parts"
import { api, sample } from "@/lib/saas/api"
import { auth, useSession } from "@/lib/saas/auth"
import { isEmail, shortDate, slugOf, toDay } from "@/lib/saas/format"
import { refresh } from "@/lib/saas/use-data"
import { cn } from "@/lib/utils"

const steps = ["Workspace", "Team", "First project"]

/** Three short steps after signing up. The picture on the right fills in as people type. */
export function Onboarding() {
  const nav = useNav()
  const session = useSession()
  const [step, setStep] = React.useState(0)
  const [tried, setTried] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState<string>()
  const [workspace, setWorkspace] = React.useState("")
  const [emails, setEmails] = React.useState<string[]>([])
  const [project, setProject] = React.useState("")
  const [client, setClient] = React.useState("")
  const [due, setDue] = React.useState<Date>()
  const [starter, setStarter] = React.useState("website")
  const heading = React.useRef<HTMLHeadingElement>(null)

  const latest = React.useRef(nav)
  React.useEffect(() => {
    latest.current = nav
  })
  const away = session === null ? "/sign-up" : session?.ready && !busy ? "/dashboard" : undefined
  React.useEffect(() => {
    if (away) latest.current.go(away, { replace: true })
  }, [away])

  const move = (to: number) => {
    setTried(false)
    setProblem(undefined)
    setStep(to)
    requestAnimationFrame(() => heading.current?.focus())
  }

  const finish = async (withProject: boolean) => {
    setBusy(true)
    setProblem(undefined)
    try {
      const name = workspace.trim()
      await api.saveWorkspace({ name, slug: slugOf(name) || "workspace" })
      if (emails.length) await api.invite(emails, "Member")
      let to = insideOnly(nav.param("next")) ?? "/dashboard"
      if (withProject && due) {
        const id = await api.createProject({ name: project.trim(), client: client.trim(), lead: sample.person().id, due: toDay(due), budget: 40, tasks: starters.find((item) => item.value === starter)?.tasks ?? [] })
        if (to === "/dashboard") to = `/projects/${id}`
      }
      refresh(true)
      auth.update({ ready: true })
      nav.go(to, { replace: true })
      toast(`${name} is ready`, { tone: "success" })
    } catch (error) {
      setProblem(messageOf(error))
      setBusy(false)
    }
  }

  const wrong = [
    { workspace: workspace.trim() ? undefined : "Give it a name. You can change it later." },
    { emails: emails.length > 1 ? "The Free plan has room for one more person besides you" : undefined, email: emails.find((email) => !isEmail(email)) },
    { project: project.trim() ? undefined : "Give the project a name", client: client.trim() ? undefined : "Who is it for?", due: due ? undefined : "Pick a day" },
  ] as const

  const next = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setTried(true)
    if (Object.values(wrong[step]).some(Boolean)) return void requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus())
    if (step < 2) return move(step + 1)
    void finish(true)
  }

  if (!session) return <main className="min-h-dvh bg-background" />

  return (
    <main className="grid min-h-dvh bg-background text-sm lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-5 py-5 sm:px-8">
        <Brand className="h-7" />
        <form noValidate onSubmit={next} className="m-auto w-full max-w-96 py-12">
          <ol aria-label="Steps" className="flex gap-1.5">
            {steps.map((label, i) => (
              <li key={label} aria-current={i === step ? "step" : undefined} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i <= step ? "bg-foreground" : "bg-foreground/12")}>
                <span className="sr-only">
                  {label}
                  {i < step && ", done"}
                </span>
              </li>
            ))}
          </ol>
          <div key={step} className="transition-[opacity,translate] duration-300 motion-reduce:transition-none starting:translate-x-3 starting:opacity-0">
            <p className="mt-8 text-[13px] text-muted-foreground">
              Step {step + 1} of {steps.length}
            </p>
            <h1 ref={heading} tabIndex={-1} className="mt-1 text-[28px] leading-9 font-semibold tracking-[-0.035em] text-balance outline-none">
              {[`Hello ${session.name.split(" ")[0]}, where do you work?`, "Who works with you?", "What are you working on?"][step]}
            </h1>
            <p className="mt-2 mb-8 leading-6 text-pretty text-muted-foreground">
              {["This is the name your team sees.", "They get an email with a link to join. You can also do this later.", "One real project shows you more than any tour."][step]}
            </p>
            {step === 0 && <TextField label="Workspace name" autoFocus value={workspace} onValueChange={setWorkspace} placeholder="Studio Marlow" maxLength={40} error={tried ? wrong[0].workspace : undefined} />}
            {step === 1 && (
              <>
                <TagInput label="Email addresses" value={emails} onValueChange={setEmails} validate={(email) => (isEmail(email) ? undefined : `${email} is not an email address`)} placeholder="mina@studio.example" hint="Press Enter after each one" />
                {tried && wrong[1].emails && (
                  <p role="alert" className="mt-2 text-xs text-red-700 dark:text-red-400">
                    {wrong[1].emails}
                  </p>
                )}
              </>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <TextField label="Project" value={project} onValueChange={setProject} placeholder="Online shop" error={tried ? wrong[2].project : undefined} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField label="Client" value={client} onValueChange={setClient} placeholder="Puddle Bakery" error={tried ? wrong[2].client : undefined} />
                  <DatePicker label="Due" value={due} onValueChange={setDue} min={new Date()} error={tried ? wrong[2].due : undefined} />
                </div>
                <fieldset>
                  <legend className="mb-1.5 text-[13px] font-medium">Start with</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {starters.map((item) => (
                      <label key={item.value} className="relative cursor-pointer rounded-xl p-3 text-[13px] ring-1 ring-border transition-[box-shadow,background-color] hover:bg-muted/50 has-checked:bg-muted/60 has-checked:ring-2 has-checked:ring-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring">
                        <input type="radio" name="starter" value={item.value} checked={starter === item.value} onChange={() => setStarter(item.value)} className="sr-only" />
                        <span className="block font-medium">{item.label}</span>
                        <span className="block text-xs text-muted-foreground">{item.tasks.length ? `${item.tasks.length} tasks` : "No tasks"}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}
            {problem && (
              <p role="alert" className="mt-4 rounded-xl bg-red-500/10 px-3.5 py-2.5 text-[13px] leading-5 text-pretty text-red-800 dark:text-red-300">
                {problem}
              </p>
            )}
            <div className="mt-8 flex items-center gap-2">
              {step > 0 && (
                <SwankButton size="lg" variant="ghost" disabled={busy} onClick={() => move(step - 1)}>
                  <ArrowLeft />
                  Back
                </SwankButton>
              )}
              <span className="ml-auto flex gap-2">
                {step === 2 && (
                  <SwankButton size="lg" variant="ghost" disabled={busy} onClick={() => void finish(false)}>
                    Skip
                  </SwankButton>
                )}
                <SwankButton type="submit" size="lg" variant="primary" loading={busy}>
                  {step === 2 ? "Finish" : step === 1 && !emails.length ? "Later" : "Next"}
                  {step < 2 && <ArrowRight />}
                </SwankButton>
              </span>
            </div>
          </div>
        </form>
      </div>
      <div aria-hidden className="overflow-hidden p-3 max-lg:hidden">
        <div className="relative flex h-full items-center overflow-hidden rounded-3xl bg-linear-to-br from-brand-50 via-brand-100 to-brand-200 pl-14 dark:from-slate-800 dark:via-brand-950 dark:to-brand-950">
          <Picture workspace={workspace} emails={emails} project={project} client={client} due={due} tasks={starters.find((item) => item.value === starter)?.tasks ?? []} step={step} />
        </div>
      </div>
    </main>
  )
}

function Picture({ workspace, emails, project, client, due, tasks, step }: { workspace: string; emails: string[]; project: string; client: string; due?: Date; tasks: string[]; step: number }) {
  const session = useSession()
  const line = (width: string) => <span className={cn("block h-2.5 rounded-full bg-foreground/8", width)} />
  return (
    <div className="flex h-[70%] min-h-110 w-[130%] shrink-0 overflow-hidden rounded-2xl bg-background text-[13px] shadow-2xl ring-1 shadow-brand-950/20 ring-black/8 dark:ring-white/12">
      <div className="w-52 shrink-0 border-r border-border/70 bg-sidebar p-3">
        <p className="flex h-8 items-center gap-2 font-medium">
          <BrandMark className="size-6" />
          <span className={cn("truncate", !workspace && "text-muted-foreground")}>{workspace || "Your workspace"}</span>
        </p>
        <ul className="mt-3 space-y-0.5 text-muted-foreground *:flex *:h-8 *:items-center *:gap-2.5 *:rounded-lg *:px-2 [&_svg]:size-4">
          <li className={cn(step === 0 && "bg-foreground/7 text-foreground")}>
            <LayoutDashboard />
            Dashboard
          </li>
          <li className={cn(step === 2 && "bg-foreground/7 text-foreground")}>
            <FolderKanban />
            Projects
          </li>
          <li className={cn(step === 1 && "bg-foreground/7 text-foreground")}>
            <Users />
            Team
          </li>
        </ul>
      </div>
      <div className="w-120 shrink-0 p-6">
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold tracking-[-0.03em]">{["Dashboard", "Team", "Projects"][step]}</p>
          <AvatarStack names={[session?.name || "You", ...emails.filter(isEmail)]} />
        </div>
        {step === 0 && (
          <div className="mt-6 space-y-3">
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-3 rounded-xl p-3.5 ring-1 ring-border/70">
                  {line("w-12")}
                  {line("w-8")}
                </div>
              ))}
            </div>
            <div className="flex h-44 items-end gap-3 rounded-xl p-4 ring-1 ring-border/70">
              {[38, 56, 48, 72, 60, 84, 92].map((height, i) => (
                <span key={i} className="flex-1 rounded-md bg-brand-500/25" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        )}
        {step === 1 && (
          <ul className="mt-6 divide-y divide-border/70 rounded-xl px-4 ring-1 ring-border/70">
            {[session?.email ?? "", ...emails.filter(isEmail)].slice(0, 4).map((email, i) => (
              <li key={email} className="flex items-center gap-3 py-3.5 transition-opacity duration-300 starting:opacity-0">
                <ClientMark name={email || "Y"} className="size-8 rounded-full" />
                <span className="truncate font-medium">{email}</span>
                <span className="ml-auto text-muted-foreground">{i ? "Invited" : "Owner"}</span>
              </li>
            ))}
            {!emails.length && (
              <li className="flex items-center gap-3 py-3.5">
                <span className="size-8 rounded-full border border-dashed border-foreground/25" />
                {line("w-36")}
              </li>
            )}
          </ul>
        )}
        {step === 2 && (
          <div className="mt-6 rounded-xl p-4 ring-1 ring-border/70">
            <div className="flex items-start gap-3">
              <ClientMark name={client || "?"} />
              <div className="min-w-0 flex-1 leading-5">
                <p className={cn("truncate font-medium", !project && "text-muted-foreground")}>{project || "Your first project"}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {client || "For a client"}
                  {due && `, due ${shortDate(toDay(due))}`}
                </p>
              </div>
              <StatusBadge status="On track" />
            </div>
            <ul className="mt-4 divide-y divide-border/70 border-t border-border/70">
              {(tasks.length ? tasks : ["Your first task"]).map((task) => (
                <li key={task} className={cn("flex items-center gap-2.5 py-2.5", !tasks.length && "text-muted-foreground")}>
                  <span className="flex size-4 items-center justify-center rounded-[min(5px,var(--radius,5px))] ring-1 ring-foreground/25" />
                  {task}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
