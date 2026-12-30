"use client"

import * as React from "react"
import { LogOut } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { lifted } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type ProfileMenuProps = {
  user: { name: string; email: string; plan?: string }
  /** Percent of the profile that is filled in. */
  complete?: number
  onComplete?: () => void
  items: { label: string; icon: React.ReactNode; detail?: string; onSelect?: () => void }[]
  onSignOut?: () => void
  className?: string
}

export function ProfileMenu({ user, complete, onComplete, items, onSignOut, className }: ProfileMenuProps) {
  const row =
    "flex h-9 w-full items-center gap-3 rounded-lg px-2.5 text-left cursor-pointer transition-colors outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:h-11 [&_svg]:size-4 [&_svg]:text-muted-foreground"
  return (
    <div className={cn("w-72 rounded-2xl bg-popover text-[13px] text-popover-foreground ",
        lifted, className)}>
      <div className="flex items-center gap-3 p-4">
        <SwankAvatar name={user.name} className="size-10 text-sm" />
        <div className="min-w-0 flex-1">
          <div className="truncate font-semibold">{user.name}</div>
          <div className="truncate text-muted-foreground">{user.email}</div>
        </div>
        {user.plan && <Badge tone="blue">{user.plan}</Badge>}
      </div>
      {complete !== undefined && complete < 100 && (
        <button
          type="button"
          onClick={onComplete}
          className="mx-2 mb-2 block w-[calc(100%-1rem)] rounded-xl cursor-pointer bg-foreground/4 p-3 text-left transition-colors outline-none hover:bg-foreground/7 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex justify-between font-medium">
            Finish your profile<span className="text-muted-foreground tabular-nums">{complete}%</span>
          </span>
          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-foreground/10">
            <span className="block h-full rounded-full bg-brand-600 dark:bg-brand-500" style={{ width: `${complete}%` }} />
          </span>
        </button>
      )}
      <ul className="border-t border-foreground/8 p-1.5">
        {items.map((item) => (
          <li key={item.label}>
            <button type="button" onClick={item.onSelect} className={row}>
              {item.icon}
              {item.label}
              <span className="ml-auto text-muted-foreground">{item.detail}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="border-t border-foreground/8 p-1.5">
        <button type="button" onClick={onSignOut} className={row}>
          <LogOut />
          Sign out
        </button>
      </div>
    </div>
  )
}
