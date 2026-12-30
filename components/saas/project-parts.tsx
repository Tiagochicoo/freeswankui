import { Badge, type BadgeTone } from "@/components/swank/badge"
import { AppLink } from "@/components/saas/nav"
import type { Project, ProjectStatus } from "@/lib/saas/types"
import { cn } from "@/lib/utils"

export const statuses: ProjectStatus[] = ["On track", "At risk", "Waiting", "Done"]
const tones: Record<ProjectStatus, BadgeTone> = { "On track": "green", "At risk": "amber", Waiting: "violet", Done: "gray" }

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <Badge tone={tones[status]} dot>{status}</Badge>
}

/** A colored tile with the first letter of the client. */
export function ClientMark({ name, className }: { name: string; className?: string }) {
  let sum = 0
  for (const letter of name) sum = (sum * 31 + letter.charCodeAt(0)) >>> 0
  const colors = ["from-orange-400 to-rose-500", "from-sky-400 to-blue-600", "from-emerald-400 to-teal-600", "from-violet-400 to-indigo-600", "from-amber-400 to-orange-600", "from-fuchsia-400 to-purple-600"]
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-b text-sm font-semibold text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] inset-shadow-[0_1px_0_rgb(255_255_255/0.3)]",
        colors[(sum >>> 4) % colors.length],
        className
      )}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  )
}

export function HoursBar({ project, className }: { project: Pick<Project, "hours" | "budget">; className?: string }) {
  const share = project.budget ? project.hours / project.budget : 0
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span aria-hidden className="h-1.5 min-w-12 flex-1 overflow-hidden rounded-full bg-foreground/10">
        <span className={cn("block h-full rounded-full transition-[width] duration-500", share > 1 ? "bg-red-500" : share > 0.9 ? "bg-amber-500" : "bg-brand-600 dark:bg-brand-500")} style={{ width: `${Math.min(100, share * 100)}%` }} />
      </span>
      <span className="shrink-0 text-xs whitespace-nowrap text-muted-foreground tabular-nums">
        <span className="font-medium text-foreground">{project.hours}</span> of {project.budget} h
      </span>
    </span>
  )
}

export function ProjectLink({ project, className }: { project: Pick<Project, "id" | "name" | "client">; className?: string }) {
  return (
    <span className={cn("flex min-w-0 items-center gap-3", className)}>
      <ClientMark name={project.client} />
      <span className="min-w-0 leading-5">
        <AppLink
          to={`/projects/${project.id}`}
          className="block truncate rounded-sm font-medium underline decoration-transparent underline-offset-3 transition-colors hover:decoration-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {project.name}
        </AppLink>
        <span className="block truncate text-xs text-muted-foreground">{project.client}</span>
      </span>
    </span>
  )
}
