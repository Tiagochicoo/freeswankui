import * as React from "react"
import { Plus } from "lucide-react"

import { coverPalettes } from "@/components/swank/cover-art"
import { cn } from "@/lib/utils"

export type TeamPerson = { name: string; role: string; about: string; href?: string; palette?: keyof typeof coverPalettes }

export function TeamGallery({
  heading,
  people,
  open,
  className,
}: {
  heading?: React.ReactNode
  people: TeamPerson[]
  /** An invitation at the end of the grid. */ open?: { title: string; text: string; href: string }
  className?: string
}) {
  const palettes = Object.keys(coverPalettes) as (keyof typeof coverPalettes)[]
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      {heading && <div className="mb-12">{heading}</div>}
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {people.map((person, i) => {
          const [a, b, c, d, e] = coverPalettes[person.palette ?? palettes[i % palettes.length]]
          return (
            <li
              key={person.name}
              tabIndex={0}
              className="group rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <div className="relative aspect-4/5 overflow-hidden rounded-3xl">
                <svg
                  aria-hidden
                  viewBox="0 0 160 200"
                  preserveAspectRatio="xMidYMid slice"
                  className="size-full transition-[scale] duration-500 group-hover:scale-104 motion-reduce:transition-none"
                >
                  <rect width="160" height="200" fill={b} />
                  <circle cx={i % 2 ? 116 : 44} cy="60" r="44" fill={a} opacity=".6" />
                  <path d="M14 200c0-42 28-58 66-58s66 16 66 58Z" fill={d} />
                  <rect x="67" y="112" width="26" height="40" rx="13" fill={i % 3 ? "#d99f7c" : "#8d5b41"} />
                  {i % 4 === 1 && <path d="M42 84c0-34 16-50 38-50s38 16 38 50v44c0 8-76 8-76 0Z" fill={e} />}
                  <ellipse cx="80" cy="90" rx="27" ry="33" fill={i % 3 ? "#e8b592" : "#a56e50"} />
                  {i % 4 === 0 ? (
                    <path d="M50 88c-6-34 10-50 32-50 24 0 36 18 28 48-4-18-14-24-28-24s-28 8-32 26Z" fill={e} />
                  ) : i % 4 === 1 ? (
                    <path d="M52 90c-2-30 10-44 28-44s30 14 28 44c-6-14-14-22-30-24-12 2-22 10-26 24Z" fill={e} />
                  ) : i % 4 === 2 ? (
                    <>
                      <circle cx="80" cy="38" r="15" fill={e} />
                      <path d="M51 86c-2-28 10-40 29-40s31 12 29 40c-8-16-16-20-29-20s-21 4-29 20Z" fill={e} />
                    </>
                  ) : (
                    <>
                      <path d="M50 82c0-26 12-38 30-38s30 12 30 38H50Z" fill={c} />
                      <rect x="44" y="76" width="72" height="9" rx="4.500" fill={e} />
                    </>
                  )}
                </svg>
                <p className="absolute inset-x-2 bottom-2 translate-y-2 rounded-2xl bg-black/50 p-3 text-[13px] leading-5 text-white opacity-0 backdrop-blur transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {person.about}
                </p>
              </div>
              <h3 className="mt-3 text-sm font-semibold">
                {person.href ? (
                  <a href={person.href} className="underline-offset-4 hover:underline">
                    {person.name}
                  </a>
                ) : (
                  person.name
                )}
              </h3>
              <p className="text-sm text-muted-foreground">{person.role}</p>
            </li>
          )
        })}
        {open && (
          <li>
            <a
              href={open.href}
              className="flex aspect-4/5 flex-col justify-between rounded-3xl border border-dashed border-foreground/25 p-4 transition-colors outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-foreground text-background">
                <Plus aria-hidden className="size-4" />
              </span>
              <span className="text-sm">
                <span className="block font-semibold">{open.title}</span>
                <span className="block leading-5 text-muted-foreground">{open.text}</span>
              </span>
            </a>
          </li>
        )}
      </ul>
    </section>
  )
}
