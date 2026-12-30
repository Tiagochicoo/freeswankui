import * as React from "react"

import { cn } from "@/lib/utils"

const palette = [
  "from-amber-300 to-orange-500",
  "from-sky-300 to-blue-600",
  "from-emerald-300 to-teal-600",
  "from-fuchsia-300 to-purple-600",
  "from-rose-300 to-red-500",
  "from-indigo-300 to-indigo-600",
]

function colorFor(name: string) {
  let sum = 0
  for (const char of name) sum += char.charCodeAt(0)
  return palette[sum % palette.length]
}

export type SwankAvatarProps = React.ComponentProps<"span"> & {
  name: string
  src?: string
}

/** A photo when `src` is set, otherwise initials on a gradient picked from the name. */
export function SwankAvatar({ name, src, className, ...props }: SwankAvatarProps) {
  const initials = name.split(" ").map((part) => part[0]).slice(0, 2).join("")
  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "inline-flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-linear-to-br text-[9px] font-semibold text-black/75 select-none",
        colorFor(name),
        className
      )}
      {...props}
    >
      {src ? <img src={src} alt="" className="size-full object-cover" /> : initials}
    </span>
  )
}

export function AvatarStack({ names, max = 3, className }: { names: string[]; max?: number; className?: string }) {
  const extra = names.length - max
  return (
    <div className={cn("flex items-center -space-x-1.5", className)}>
      {names.slice(0, max).map((name) => (
        <SwankAvatar key={name} name={name} className="ring-2 ring-background" />
      ))}
      {extra > 0 && <span className="pl-3 text-xs font-medium text-muted-foreground tabular-nums">+{extra}</span>}
    </div>
  )
}
