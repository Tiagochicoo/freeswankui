"use client"

import * as React from "react"
import { Mail, Search, UserPlus, X } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { IconButton } from "@/components/swank/icon-button"
import { MenuSelect } from "@/components/swank/menu-select"
import { cn } from "@/lib/utils"

export type RosterMember = { email: string; name?: string; role: string; seen?: string; /** Invited, not joined yet. */ pending?: boolean }

export function MemberRoster({
  members,
  onMembersChange,
  roles,
  seats,
  className,
}: {
  members: RosterMember[]
  onMembersChange: (members: RosterMember[]) => void
  /** The first one is the owner and cannot be given away here. */ roles: string[]
  seats: number
  className?: string
}) {
  const [mail, setMail] = React.useState("")
  const [role, setRole] = React.useState(roles.at(-1)!)
  const [query, setQuery] = React.useState("")
  const [error, setError] = React.useState("")
  const [gone, setGone] = React.useState<RosterMember>()
  const full = members.length >= seats
  const shown = members.filter((member) => `${member.name} ${member.email}`.toLowerCase().includes(query.trim().toLowerCase()))
  const invite = (event: React.FormEvent) => {
    event.preventDefault()
    const list = [
      ...new Set(
        mail
          .toLowerCase()
          .split(/[\s,;]+/)
          .filter(Boolean)
      ),
    ]
    const bad = list.find((item) => !/^\S+@\S+\.\S+$/.test(item))
    const known = list.find((item) => members.some((member) => member.email === item))
    if (bad || known || !list.length)
      return setError(bad ? `${bad} is not an address` : known ? `${known} is already here` : "Add at least one address")
    if (members.length + list.length > seats) return setError(`Only ${seats - members.length} seats are left`)
    onMembersChange([...members, ...list.map((email) => ({ email, role, pending: true }))])
    setMail("")
    setError("")
  }
  return (
    <section className={cn("mx-auto w-full max-w-4xl px-5 py-12 text-sm", className)}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">People</h2>
          <p className="mt-1 text-muted-foreground">Who can open this workspace, and what they may do.</p>
        </div>
        <div className="w-40">
          <p className="flex justify-between text-[13px]">
            <span className="text-muted-foreground">Seats</span>
            <span className="tabular-nums">
              {members.length} of {seats}
            </span>
          </p>
          <span aria-hidden className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-foreground/8">
            <span
              className={cn("block h-full rounded-full transition-[width] duration-400", full ? "bg-amber-500" : "bg-brand-600 dark:bg-brand-500")}
              style={{ width: `${(members.length / seats) * 100}%` }}
            />
          </span>
        </div>
      </div>
      <form noValidate onSubmit={invite} className="mt-7 rounded-3xl bg-muted/50 p-4">
        <div className="flex flex-wrap gap-2">
          <input
            type="email"
            multiple
            aria-label="Email addresses"
            aria-invalid={!!error}
            placeholder="Addresses, separated by commas"
            value={mail}
            onChange={(event) => {
              setMail(event.target.value)
              setError("")
            }}
            className="h-9 min-w-0 flex-1 basis-56 rounded-xl bg-background px-3.5 ring-1 ring-border outline-none focus:ring-2 focus:ring-ring aria-invalid:ring-red-500 dark:bg-input/30"
          />
          <MenuSelect label="Role for new people" options={roles.slice(1)} value={role} onValueChange={setRole} />
          <SwankButton type="submit" variant="primary" className="h-9" disabled={full}>
            <UserPlus />
            Invite
          </SwankButton>
        </div>
        {(error || full) && (
          <p
            role={error ? "alert" : undefined}
            className={cn("mt-2 px-1 text-[13px]", error ? "text-red-700 dark:text-red-400" : "text-muted-foreground")}
          >
            {error || "Every seat is taken. Remove someone or add seats."}
          </p>
        )}
      </form>
      <label className="mt-6 flex h-9 items-center gap-2.5 border-b border-border/70 px-1 pb-2">
        <Search aria-hidden className="size-4 text-muted-foreground" />
        <input
          type="search"
          aria-label="Find a person"
          placeholder="Find a person"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-w-0 flex-1 bg-transparent outline-none"
        />
      </label>
      <ul className="divide-y divide-border/70">
        {shown.map((member) => {
          const owner = member.role === roles[0]
          return (
            <li
              key={member.email}
              className={cn("flex items-center gap-3 py-3 transition-opacity duration-400 starting:opacity-0", owner && "pr-10")}
            >
              {member.pending ? (
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-dashed border-foreground/25 text-muted-foreground">
                  <Mail aria-hidden className="size-4" />
                </span>
              ) : (
                <SwankAvatar name={member.name ?? member.email} className="size-9" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{member.name ?? member.email}</p>
                <p className="truncate text-[13px] text-muted-foreground">{member.pending ? "Invited, not here yet" : member.email}</p>
              </div>
              <span className="text-[13px] text-muted-foreground max-sm:hidden">{member.seen}</span>
              {owner ? (
                <span className="flex h-8 items-center px-3 text-[13px]">{member.role}</span>
              ) : (
                <>
                  <MenuSelect
                    label={`Role of ${member.name ?? member.email}`}
                    options={roles.slice(1)}
                    value={member.role}
                    onValueChange={(next) => onMembersChange(members.map((item) => (item === member ? { ...item, role: next } : item)))}
                  />
                  <IconButton
                    label={`Remove ${member.name ?? member.email}`}
                    className="-ml-1"
                    onClick={() => {
                      setGone(member)
                      onMembersChange(members.filter((item) => item !== member))
                    }}
                  >
                    <X />
                  </IconButton>
                </>
              )}
            </li>
          )
        })}
        {shown.length === 0 && <li className="py-12 text-center text-muted-foreground">Nobody by that name</li>}
      </ul>
      <Collapse open={!!gone}>
        <p role="status" className="mt-3 flex items-center gap-3 rounded-xl bg-foreground px-4 py-2.5 text-background">
          <span className="min-w-0 flex-1 truncate">{gone?.name ?? gone?.email} can no longer open this workspace</span>
          <button
            type="button"
            onClick={() => {
              if (gone) onMembersChange([...members, gone])
              setGone(undefined)
            }}
            className="rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Undo
          </button>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => setGone(undefined)}
            className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden className="size-4" />
          </button>
        </p>
      </Collapse>
    </section>
  )
}
