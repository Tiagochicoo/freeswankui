"use client"

import * as React from "react"

import { RollingNumber } from "@/components/swank/reaction-bar"
import { cn } from "@/lib/utils"

export type ShelfSkill = { name: string; group: string; years: number; projects: string[] }

export function SkillShelf({ title, text, skills, className }: { title: string; text?: string; skills: ShelfSkill[]; className?: string }) {
  const [picked, setPicked] = React.useState(skills[0].name)
  const skill = skills.find((item) => item.name === picked)!
  const projects = [...new Set(skills.flatMap((item) => item.projects))]
  const most = Math.max(...skills.map((item) => item.years))
  return (
    <section className={cn("mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:gap-16", className)}>
      <div>
        <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{title}</h2>
        {text && <p className="mt-3 max-w-md leading-7 text-muted-foreground">{text}</p>}
        <div className="mt-9 space-y-8">
          {[...new Set(skills.map((item) => item.group))].map((group) => (
            <div key={group} role="group" aria-label={group}>
              <p className="mb-3 text-sm text-muted-foreground">{group}</p>
              <div className="flex flex-wrap gap-2">
                {skills
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={picked === item.name}
                      onClick={() => setPicked(item.name)}
                      className="h-10 rounded-full px-4.5 text-[15px] font-medium ring-1 ring-border transition-[background-color,color,scale] outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring active:scale-97 aria-pressed:bg-foreground aria-pressed:text-background"
                    >
                      {item.name}
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="self-start rounded-4xl bg-muted/50 p-7">
        <p className="text-5xl font-semibold tracking-[-0.05em] tabular-nums">
          <RollingNumber value={skill.years} />
        </p>
        <p className="mt-1 text-sm text-muted-foreground">years of {skill.name.toLowerCase()}</p>
        <span aria-hidden className="mt-5 block h-2 overflow-hidden rounded-full bg-foreground/8">
          <span
            className="block h-full rounded-full bg-blue-600 transition-[width] duration-500 ease-out dark:bg-blue-500"
            style={{ width: `${(skill.years / most) * 100}%` }}
          />
        </span>
        <p className="mt-8 mb-3 text-sm text-muted-foreground">Used in</p>
        <ul className="space-y-1">
          {projects.map((project) => {
            const on = skill.projects.includes(project)
            return (
              <li key={project} className={cn("flex h-9 items-center gap-3 text-[15px] transition-opacity duration-300", !on && "opacity-30")}>
                <span
                  aria-hidden
                  className={cn("size-2 rounded-full transition-colors duration-300", on ? "bg-blue-600 dark:bg-blue-500" : "bg-foreground/30")}
                />
                {project}
                {!on && <span className="sr-only">, not used</span>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
