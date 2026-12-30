"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const palette = [
  "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
  "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300",
  "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
  "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300",
  "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300",
  "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300",
]

const statuses = { online: "bg-emerald-500", away: "bg-amber-500", busy: "bg-red-500", offline: "bg-neutral-400 dark:bg-neutral-500" }

function colorFor(name: string) {
  let sum = 0
  for (const char of name) sum = (sum * 65599 + char.charCodeAt(0)) >>> 0
  return palette[(sum >>> 8) % palette.length]
}

export type SwankAvatarProps = React.ComponentProps<"span"> & {
  name: string
  src?: string
  /** "square" suits workspaces and teams. */
  shape?: "circle" | "square"
  status?: keyof typeof statuses
}

/** A photo when `src` is set and loads, otherwise initials on a soft color picked from the name. Set the size with a class, such as `size-10`. */
export function SwankAvatar({ name, src, shape = "circle", status, className, ...props }: SwankAvatarProps) {
  const [broken, setBroken] = React.useState<string>()
  const initials = name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, shape === "square" ? 1 : 2)
    .join("")
  return (
    <span
      role="img"
      aria-label={status ? `${name}, ${status}` : name}
      className={cn(
        "relative inline-flex size-6 shrink-0 items-center justify-center font-semibold select-none [container-type:size]",
        shape === "circle" ? "rounded-full" : "rounded-[28%]",
        colorFor(name),
        className
      )}
      {...props}
    >
      {src && src !== broken ? (
        <img src={src} alt="" onError={() => setBroken(src)} className="size-full rounded-[inherit] object-cover" />
      ) : (
        <span className="text-[36cqw] leading-none">{initials}</span>
      )}
      {status && (
        <span className={cn("absolute -right-px -bottom-px size-[30cqw] min-h-2 min-w-2 rounded-full ring-2 ring-card", statuses[status])} />
      )}
    </span>
  )
}

export type AvatarStackProps = {
  names: string[]
  max?: number
  /** Size of each avatar, as a class. */
  size?: string
  className?: string
}

/** Overlapping avatars that end in a count of the rest. */
export function AvatarStack({ names, max = 3, size = "size-6", className }: AvatarStackProps) {
  const extra = names.length - max
  return (
    <div className={cn("flex items-center -space-x-0.5", className)}>
      {names.slice(0, max).map((name) => (
        <SwankAvatar key={name} name={name} className={cn("ring-2 ring-card", size)} />
      ))}
      {extra > 0 && (
        <span
          role="img"
          aria-label={`${extra} more`}
          className={cn(
            "relative inline-flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-muted-foreground tabular-nums ring-2 ring-card [container-type:size]",
            size
          )}
        >
          <span className="text-[38cqw] leading-none">+{extra}</span>
        </span>
      )}
    </div>
  )
}
