"use client"

import * as React from "react"
import { Ellipsis, Mail, UserPlus } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { ConfirmDialog, Dialog } from "@/components/swank/dialog"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { MenuSelect } from "@/components/swank/menu-select"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { Select } from "@/components/swank/select"
import { TagInput } from "@/components/swank/tag-input"
import { toast } from "@/components/swank/toaster"
import { act, messageOf } from "@/components/saas/act"
import { useNav } from "@/components/saas/nav"
import { Page, Ready } from "@/components/saas/states"
import { api, LimitError } from "@/lib/saas/api"
import { planOf } from "@/lib/saas/config"
import { count, isEmail } from "@/lib/saas/format"
import type { Member, Role } from "@/lib/saas/types"
import { refresh, useData } from "@/lib/saas/use-data"

const roles = [
  { value: "Admin", label: "Admin", description: "Can change projects, people and billing" },
  { value: "Member", label: "Member", description: "Can work on projects" },
]

export function Team() {
  const nav = useNav()
  const { data, error } = useData("members", api.members)
  const { data: workspace } = useData("workspace", api.workspace)
  const { data: profile } = useData("profile", api.profile)
  const { data: projects = [] } = useData("projects", api.projects)
  const [inviting, setInviting] = React.useState(false)
  const [leaving, setLeaving] = React.useState<Member>()
  const [asking, setAsking] = React.useState(false)
  const { param, go } = nav

  // Links such as the one on the dashboard open the form right away.
  const asked = React.useRef(false)
  React.useEffect(() => {
    if (asked.current || !param("invite")) return
    asked.current = true
    setInviting(true)
    go("/team", { replace: true })
  }, [param, go])

  const plan = workspace && planOf(workspace.plan)
  const work = (member: Member) => {
    const open = projects.filter((project) => project.status !== "Done" && project.team.includes(member.id))
    const tasks = open.flatMap((project) => project.tasks).filter((task) => task.who === member.id && !task.done)
    return `${count(open.length, "open project")}, ${count(tasks.length, "task")} left`
  }

  return (
    <Page
      title="Team"
      text="People who can see your projects."
      action={
        <SwankButton variant="primary" onClick={() => setInviting(true)}>
          <UserPlus />
          Invite people
        </SwankButton>
      }
    >
      <Ready data={data} error={error}>
        {(members) => (
          <Panel>
            <PanelHeader title={count(members.length, "person", "people")} description={plan && `The ${plan.name} plan has room for ${plan.people}`} />
            <ul className="px-4 pb-2 text-[13px]">
              {members.map((member) => {
                const me = member.id === profile?.id
                return (
                  <li key={member.id} className="flex min-h-16 items-center gap-3 border-t border-border/70 py-3">
                    {member.invited ? (
                      <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full border border-dashed border-foreground/25 text-muted-foreground">
                        <Mail className="size-3.5" />
                      </span>
                    ) : (
                      <SwankAvatar name={member.name} className="size-9" />
                    )}
                    <div className="min-w-0 flex-1 leading-5">
                      <p className="flex items-center gap-2 font-medium">
                        <span className="truncate">{member.name}</span>
                        {me && <Badge>You</Badge>}
                        {member.invited && <Badge tone="amber">Invited</Badge>}
                      </p>
                      <p className="truncate text-muted-foreground">{member.email}</p>
                    </div>
                    <p className="w-48 text-muted-foreground max-lg:hidden">{member.invited ? "Has not joined yet" : work(member)}</p>
                    <div className="flex w-24 shrink-0 justify-end">
                    {member.role === "Owner" ? (
                      <span className="px-3 text-muted-foreground">Owner</span>
                    ) : (
                      <MenuSelect label={`Role of ${member.name}`} variant="ghost" align="end" options={roles as { value: Role; label: string; description: string }[]} value={member.role} onValueChange={(role) => void act(api.setRole(member.id, role), `${member.name} is now ${role === "Admin" ? "an admin" : "a member"}`)} />
                    )}
                    </div>
                    {member.role === "Owner" ? (
                      <span className="w-7 max-sm:hidden" />
                    ) : (
                      <DropdownMenu
                        label={`More for ${member.name}`}
                        placement="bottom-end"
                        trigger={<Ellipsis />}
                        triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": `More for ${member.name}` }}
                        items={[
                          ...(member.invited ? [{ label: "Send the invite again", onSelect: () => void toast(`Sent to ${member.email} again`, { tone: "success" }) }] : []),
                          {
                            label: member.invited ? "Take the invite back" : "Remove from the team",
                            danger: true,
                            onSelect: () => {
                              setLeaving(member)
                              setAsking(true)
                            },
                          },
                        ]}
                      />
                    )}
                  </li>
                )
              })}
            </ul>
          </Panel>
        )}
      </Ready>
      <InviteDialog open={inviting} onOpenChange={setInviting} />
      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title={leaving?.invited ? "Take the invite back?" : `Remove ${leaving?.name ?? ""}?`}
        description={leaving?.invited ? `The link we sent to ${leaving.email} stops working.` : "Their projects move to you, and their tasks lose their name. The hours stay."}
        confirmLabel={leaving?.invited ? "Take it back" : "Remove"}
        onConfirm={() => leaving && act(api.removeMember(leaving.id), leaving.invited ? "Invite taken back" : `${leaving.name} is removed`)}
      />
    </Page>
  )
}

function InviteDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title="Invite people" description="They get an email with a link to join.">
      {open && <InviteForm onClose={() => onOpenChange(false)} />}
    </Dialog>
  )
}

function InviteForm({ onClose }: { onClose: () => void }) {
  const nav = useNav()
  const [emails, setEmails] = React.useState<string[]>([])
  const [role, setRole] = React.useState("Member")
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState<{ text: string; limit: boolean }>()
  const wrong = emails.find((email) => !isEmail(email))
  const send = async () => {
    if (!emails.length) return setProblem({ text: "Type an address and press Enter to add it.", limit: false })
    if (wrong) return
    setBusy(true)
    try {
      await api.invite(emails, role as Role)
      toast(emails.length === 1 ? `Invited ${emails[0]}` : `Invited ${emails.length} people`, { tone: "success" })
      refresh()
      onClose()
    } catch (error) {
      setProblem({ text: messageOf(error), limit: error instanceof LimitError })
      setBusy(false)
    }
  }
  return (
    <div className="space-y-4">
      <TagInput
        label="Email addresses"
        value={emails}
        onValueChange={(value) => {
          setEmails(value)
          setProblem(undefined)
        }}
        validate={(email) => (isEmail(email) ? undefined : `${email} is not an email address`)}
        placeholder="mina@studio.example"
        hint="Press Enter after each one, or paste a list"
      />
      <Select label="They join as" value={role} onValueChange={setRole} options={roles} />
      {problem && (
        <div role="alert" className="rounded-xl bg-amber-500/12 p-3 text-pretty text-amber-900 dark:text-amber-200">
          {problem.text}
          {problem.limit && (
            <SwankButton size="sm" className="mt-2 flex" onClick={() => nav.go("/settings/billing")}>
              Compare plans
            </SwankButton>
          )}
        </div>
      )}
      <div className="flex justify-end gap-2 pt-1 max-sm:*:h-10 max-sm:*:flex-1">
        <SwankButton onClick={onClose}>Cancel</SwankButton>
        <SwankButton variant="primary" loading={busy} onClick={() => void send()}>
          Send {emails.length > 1 ? "invites" : "invite"}
        </SwankButton>
      </div>
    </div>
  )
}
