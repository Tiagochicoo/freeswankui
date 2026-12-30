import { ArrowUpRight } from "lucide-react"

import { CursorArea } from "@/components/swank/cursor-area"
import { cn } from "@/lib/utils"

const jobs = [
  { role: "Product designer", place: "Lisbon or remote" },
  { role: "Support lead", place: "Dublin" },
  { role: "Rust engineer", place: "Remote in Europe" },
]

export default function Demo() {
  return (
    <CursorArea
      idle
      className="w-full rounded-2xl bg-card p-6 ring-1 ring-border sm:p-8"
      cursor={({ over, down }) => (
        <span
          className={cn(
            "flex -translate-1/2 items-center justify-center rounded-full bg-indigo-600 text-white shadow-[0_8px_24px_-6px_rgb(79_70_229/0.6)] transition-[width,height,scale] duration-300 ease-[cubic-bezier(0.3,1.4,0.5,1)]",
            over ? "size-14" : "size-4",
            down && "scale-85"
          )}
        >
          <ArrowUpRight className={cn("size-5 transition-[scale,opacity] duration-200", !over && "scale-0 opacity-0")} />
        </span>
      )}
    >
      <h2 className="text-3xl font-semibold tracking-[-0.04em]">Come and work with us</h2>
      <ul className="mt-6 divide-y divide-border border-y border-border">
        {jobs.map((job) => (
          <li key={job.role}>
            <a href="#/components" className="group flex items-baseline justify-between gap-4 rounded-sm py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="text-lg font-medium tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-2">{job.role}</span>
              <span className="text-right text-sm text-muted-foreground">{job.place}</span>
            </a>
          </li>
        ))}
      </ul>
      <label className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        Nothing for you today?
        <input type="email" placeholder="you@email.com" className="h-10 min-w-0 flex-1 rounded-lg bg-background px-3 text-foreground outline-none ring-1 ring-border placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring" />
      </label>
    </CursorArea>
  )
}
