"use client"

import * as React from "react"
import { Bell, Building2, CreditCard, UserRound } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Dialog } from "@/components/swank/dialog"
import { Panel, PanelFooter, PanelHeader } from "@/components/swank/panel"
import { Switch } from "@/components/swank/switch"
import { TextField } from "@/components/swank/text-field"
import { toast } from "@/components/swank/toaster"
import { act } from "@/components/saas/act"
import { Billing } from "@/components/saas/billing"
import { AppLink, useNav } from "@/components/saas/nav"
import { NotFound, Page, Ready } from "@/components/saas/states"
import { api, sample } from "@/lib/saas/api"
import { auth } from "@/lib/saas/auth"
import { product } from "@/lib/saas/config"
import { isEmail, slugOf } from "@/lib/saas/format"
import type { Preferences, Profile, Workspace } from "@/lib/saas/types"
import { preview, refresh, useData } from "@/lib/saas/use-data"
import { cn } from "@/lib/utils"

const sections = [
  { id: "profile", label: "Profile", icon: UserRound, Content: ProfileSettings },
  { id: "workspace", label: "Workspace", icon: Building2, Content: WorkspaceSettings },
  { id: "notifications", label: "Notifications", icon: Bell, Content: NotificationSettings },
  { id: "billing", label: "Billing", icon: CreditCard, Content: Billing },
]

export function SettingsPage({ section }: { section: string }) {
  const current = sections.find((item) => item.id === section)
  const row = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    const list = row.current
    const link = list?.querySelector<HTMLElement>("[aria-current=page]")
    if (list && link) list.scrollLeft = link.offsetLeft - 24
  }, [section])
  if (!current) return <NotFound inside />
  return (
    <Page title="Settings">
      <div className="grid gap-6 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-10">
        <nav ref={row} aria-label="Settings" className="relative -mx-4 flex gap-1 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col">
          {sections.map(({ id, label, icon: Icon }) => (
            <AppLink
              key={id}
              to={`/settings/${id}`}
              aria-current={id === section ? "page" : undefined}
              className={cn(
                "flex h-9 shrink-0 items-center gap-2.5 rounded-lg px-3 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring pointer-coarse:h-11",
                id === section ? "bg-foreground/7 text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon aria-hidden className="size-4" />
              {label}
            </AppLink>
          ))}
        </nav>
        <div className="min-w-0 max-w-3xl space-y-4">
          <current.Content />
        </div>
      </div>
    </Page>
  )
}

function ProfileSettings() {
  const { data, error } = useData("profile", api.profile)
  return <Ready data={data} error={error}>{(profile) => <ProfileForm profile={profile} />}</Ready>
}

function ProfileForm({ profile }: { profile: Profile }) {
  const [name, setName] = React.useState(profile.name)
  const [email, setEmail] = React.useState(profile.email)
  const [title, setTitle] = React.useState(profile.title)
  const wrong = { name: name.trim() ? undefined : "Your name can't be empty", email: isEmail(email) ? undefined : "This is not an email address" }
  return (
    <SaveForm
      title="Profile"
      description="How you show up for your team."
      changed={name !== profile.name || email !== profile.email || title !== profile.title}
      blocked={Boolean(wrong.name || wrong.email)}
      onReset={() => {
        setName(profile.name)
        setEmail(profile.email)
        setTitle(profile.title)
      }}
      onSave={async () => {
        const change = { name: name.trim(), email: email.trim(), title: title.trim() }
        if (await act(api.saveProfile(change), "Profile saved")) auth.update({ name: change.name, email: change.email })
      }}
    >
      <div className="flex items-center gap-4">
        <SwankAvatar name={name || "?"} className="size-14" />
        <p className="text-muted-foreground">Your picture is made from your initials.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Name" autoComplete="name" value={name} onValueChange={setName} error={wrong.name} />
        <TextField label="What you do" optional value={title} onValueChange={setTitle} placeholder="Studio lead" />
      </div>
      <TextField label="Email" type="email" autoComplete="email" value={email} onValueChange={setEmail} error={wrong.email} hint="You sign in with this address" />
    </SaveForm>
  )
}

function WorkspaceSettings() {
  const { data, error } = useData("workspace", api.workspace)
  return <Ready data={data} error={error}>{(workspace) => <WorkspaceForm workspace={workspace} />}</Ready>
}

function WorkspaceForm({ workspace }: { workspace: Workspace }) {
  const nav = useNav()
  const [name, setName] = React.useState(workspace.name)
  const [slug, setSlug] = React.useState(workspace.slug)
  const [asking, setAsking] = React.useState(false)
  const [typed, setTyped] = React.useState("")
  const wrong = { name: name.trim() ? undefined : "The workspace needs a name", slug: slug && slug === slugOf(slug) ? undefined : "Use small letters, numbers and single dashes" }
  return (
    <>
      <SaveForm
        title="Workspace"
        description="Everyone in your team sees this."
        changed={name !== workspace.name || slug !== workspace.slug}
        blocked={Boolean(wrong.name || wrong.slug)}
        onReset={() => {
          setName(workspace.name)
          setSlug(workspace.slug)
        }}
        onSave={async () => void (await act(api.saveWorkspace({ name: name.trim(), slug }), "Workspace saved"))}
      >
        <TextField label="Name" value={name} onValueChange={setName} error={wrong.name} />
        <TextField label="Address" value={slug} onValueChange={setSlug} prefix={`${slugOf(product.name)}.example/`} error={wrong.slug} spellCheck={false} autoCapitalize="none" />
      </SaveForm>
      <Panel className="ring-red-500/25">
        <PanelHeader
          title="Delete the workspace"
          description="Projects, hours and invoices go for good. This can't be undone."
          action={
            <SwankButton variant="danger" onClick={() => setAsking(true)}>
              Delete workspace
            </SwankButton>
          }
        />
      </Panel>
      <Dialog
        open={asking}
        onOpenChange={(open) => {
          setAsking(open)
          setTyped("")
        }}
        title={`Delete ${workspace.name}?`}
        description="Everyone in the team loses it at once."
        footer={
          <>
            <SwankButton onClick={() => setAsking(false)}>Keep it</SwankButton>
            <SwankButton
              variant="danger"
              disabled={typed !== workspace.name}
              onClick={async () => {
                // Connect the real deletion here. The sample only starts over.
                sample.fill()
                await auth.signOut()
                refresh(true)
                toast("The workspace is deleted")
                nav.go("/")
              }}
            >
              Delete for good
            </SwankButton>
          </>
        }
      >
        <TextField label={`Type ${workspace.name} to go on`} value={typed} onValueChange={setTyped} autoComplete="off" />
      </Dialog>
    </>
  )
}

/** A card of fields that only offers to save once something is different. */
function SaveForm({ title, description, changed, blocked, onSave, onReset, children }: { title: string; description: string; changed: boolean; blocked: boolean; onSave: () => Promise<void>; onReset: () => void; children: React.ReactNode }) {
  const [busy, setBusy] = React.useState(false)
  return (
    <Panel>
      <form
        noValidate
        onSubmit={async (event) => {
          event.preventDefault()
          if (!changed || blocked) return
          setBusy(true)
          await onSave()
          setBusy(false)
        }}
      >
        <PanelHeader title={title} description={description} />
        <div className="space-y-4 px-4 pb-5 text-[13px]">{children}</div>
        <PanelFooter>
          <span role="status">{changed ? "Not saved yet" : "Everything is saved"}</span>
          <span className="flex gap-2">
            {changed && (
              <SwankButton variant="ghost" onClick={onReset}>
                Undo
              </SwankButton>
            )}
            <SwankButton type="submit" variant="primary" loading={busy} disabled={!changed || blocked}>
              Save
            </SwankButton>
          </span>
        </PanelFooter>
      </form>
    </Panel>
  )
}

const choices: { title: string; items: { id: keyof Preferences; label: string; description: string }[] }[] = [
  {
    title: "Your work",
    items: [
      { id: "assigned", label: "New tasks", description: "When someone puts your name on a task" },
      { id: "late", label: "Late tasks", description: "On the morning after the day has passed" },
      { id: "budget", label: "Hour budgets", description: "When a project you lead has used 90 percent" },
    ],
  },
  {
    title: "Summaries",
    items: [
      { id: "weekly", label: "Monday summary", description: "Last week's hours and the deadlines ahead" },
      { id: "news", label: `News about ${product.name}`, description: "New features, at most once a month" },
    ],
  },
]

function NotificationSettings() {
  const { data, error } = useData("preferences", api.preferences)
  return (
    <Ready data={data} error={error}>
      {(preferences) =>
        choices.map((group) => (
          <Panel key={group.title}>
            <PanelHeader title={group.title} description="Sent by email" />
            <div className="divide-y divide-border/70 border-t border-border/70 px-4">
              {group.items.map((item) => (
                <Switch
                  key={item.id}
                  row
                  label={item.label}
                  description={item.description}
                  checked={preferences[item.id]}
                  onCheckedChange={(on) => {
                    const next = { ...preferences, [item.id]: on }
                    preview<Preferences>("preferences", () => next)
                    void act(api.savePreferences(next))
                  }}
                  className="py-3"
                />
              ))}
            </div>
          </Panel>
        ))
      }
    </Ready>
  )
}
