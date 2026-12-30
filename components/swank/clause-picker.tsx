"use client"

import * as React from "react"
import { Check, Copy, Minus, Plus } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type ClauseVersion = {
  /** Such as "Mild", "Middle" or "Strict". */
  name: string
  /** Who it favors, from -1 for the other side to 1 for you. */
  lean: number
  /** Words in [brackets] become fields to fill in, such as "within [30] days". */
  text: string
}
export type Clause = {
  id: string
  title: string
  versions: ClauseVersion[]
  /** Place of the version you normally use. */
  standard?: number
  /** Can be left out of the contract. */
  optional?: boolean
}
export type ClauseChoice = { version: number; off?: boolean; /** What was filled in, by field number. */ fields?: Record<number, string> }

export type ClausePickerProps = {
  title: string
  /** In the order of the contract. */
  clauses: Clause[]
  /** What was chosen, by clause id. Clauses that are not listed use their standard version. */
  value: Record<string, ClauseChoice>
  onValueChange: (value: Record<string, ClauseChoice>) => void
  /** The names of both sides, such as ["Client", "Studio"]. The second one is you. */
  sides?: [string, string]
  className?: string
}

const cutUp = (text: string) => text.split(/(\[[^\]]*\])/).filter(Boolean)
/** Marks the words that are not in the other text, by finding the longest run of words they share. */
function newWords(text: string, standard: string) {
  const words = (one: string): string[] => one.match(/\S+\s*|\s+/g) ?? []
  const bare = (one: string) => one.replace(/[\s.,;]/g, "").toLowerCase()
  const [a, b] = [words(text), words(standard)]
  const same = (i: number, j: number) => bare(a[i]) !== "" && bare(a[i]) === bare(b[j])
  const table = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      table[i][j] = same(i, j) ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
  const parts: { text: string; fresh: boolean }[] = []
  let j = 0
  for (let i = 0; i < a.length; i++) {
    while (j < b.length && !same(i, j) && table[i][j + 1] > 0 && table[i][j + 1] >= table[i + 1][j]) j++
    const shared = j < b.length && same(i, j)
    if (shared) j++
    const fresh = !shared && bare(a[i]) !== ""
    const last = parts.at(-1)
    if (last?.fresh === fresh) last.text += a[i]
    else parts.push({ text: a[i], fresh })
  }
  return parts
}

/** The contract as plain text, with the chosen versions and what was filled in. */
export function contractText(title: string, clauses: Clause[], value: Record<string, ClauseChoice>) {
  const used = clauses.filter((clause) => !value[clause.id]?.off)
  return [
    title,
    ...used.map((clause, i) => {
      const choice = value[clause.id]
      const fields = choice?.fields ?? {}
      let field = 0
      const text = clause.versions[choice?.version ?? clause.standard ?? 0].text.replace(/\[([^\]]*)\]/g, (_, first: string) => fields[field++] ?? first)
      return `${i + 1}. ${clause.title}\n${text}`
    }),
  ].join("\n\n")
}

export function ClausePicker({ title, clauses, value, onValueChange, sides = ["Them", "You"], className }: ClausePickerProps) {
  const [open, setOpen] = React.useState<string | undefined>(clauses[0]?.id)
  const [copied, setCopied] = React.useState(false)
  const choiceOf = (clause: Clause): ClauseChoice => value[clause.id] ?? { version: clause.standard ?? 0 }
  const used = clauses.filter((clause) => !choiceOf(clause).off)
  const lean = used.length ? used.reduce((sum, clause) => sum + clause.versions[choiceOf(clause).version].lean, 0) / used.length : 0
  const set = (clause: Clause, change: Partial<ClauseChoice>) => onValueChange({ ...value, [clause.id]: { ...choiceOf(clause), ...change } })
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="w-full max-w-64">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Favors {sides[0].toLowerCase()}</span>
            <span>Favors {sides[1].toLowerCase()}</span>
          </div>
          <div
            role="img"
            aria-label={Math.abs(lean) < 0.15 ? "The contract is balanced" : `The contract favors ${lean > 0 ? sides[1] : sides[0]}`}
            className="relative mt-1.5 h-2 rounded-full bg-linear-to-r from-violet-500/60 via-foreground/10 to-brand-500/60"
          >
            <span
              className="absolute top-1/2 size-4 -translate-1/2 rounded-full bg-white shadow-md ring-1 ring-black/15 transition-[left] duration-500 ease-[cubic-bezier(0.3,1.3,0.5,1)] motion-reduce:transition-none"
              style={{ left: `${50 + lean * 46}%` }}
            />
          </div>
        </div>
        <SwankButton
          size="sm"
          onClick={async () => {
            await navigator.clipboard?.writeText(contractText(title, clauses, value)).catch(() => {})
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
          }}
        >
          {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy the contract"}
        </SwankButton>
      </div>
      <article className="rounded-xl bg-background shadow-sm ring-1 ring-border dark:bg-foreground/[0.03]">
        <h3 className="px-5 pt-6 pb-3 text-center text-lg font-semibold tracking-[-0.02em] @xl:px-8">{title}</h3>
        {clauses.map((clause) => {
          const choice = choiceOf(clause)
          const version = clause.versions[choice.version]
          const standard = clause.versions[clause.standard ?? 0]
          const changed = version !== standard
          const chosen = open === clause.id
          let field = -1
          return (
            <section
              key={clause.id}
              aria-label={clause.title}
              className={cn(
                "relative border-t border-transparent px-5 py-4 transition-colors @xl:px-8",
                chosen ? "border-border/70 bg-muted/50 [&+section]:border-border/70" : "hover:bg-muted/30"
              )}
            >
              <div className="flex items-center gap-2">
                <h4 className="min-w-0 flex-1">
                  <button
                    type="button"
                    aria-expanded={chosen}
                    onClick={() => setOpen(chosen ? undefined : clause.id)}
                    className={cn(
                      "flex w-full items-center gap-2 text-left text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      choice.off && "text-muted-foreground line-through"
                    )}
                  >
                    <span className="w-5 text-muted-foreground tabular-nums">{choice.off ? "" : `${used.indexOf(clause) + 1}.`}</span>
                    {clause.title}
                  </button>
                </h4>
                {!choice.off && changed && <Badge tone={version.lean > standard.lean ? "blue" : "violet"}>{version.name}</Badge>}
                {clause.optional && (
                  <SwankButton
                    size="sm"
                    variant="ghost" className="-mr-2.5" aria-label={choice.off ? `Add ${clause.title}` : `Leave out ${clause.title}`}
                    onClick={() => set(clause, { off: !choice.off })}
                  >
                    {choice.off ? <Plus /> : <Minus />} {choice.off ? "Add" : "Leave out"}
                  </SwankButton>
                )}
              </div>
              {!choice.off && (
                <>
                  <p className="mt-1.5 pl-7 text-sm leading-7 text-pretty">
                    {cutUp(version.text).map((part, i) => {
                      if (part.startsWith("[")) {
                        const at = ++field
                        const text = choice.fields?.[at] ?? part.slice(1, -1)
                        return (
                          <input
                            key={i}
                            aria-label={`${clause.title}, field ${at + 1}`}
                            value={text}
                            onChange={(event) => set(clause, { fields: { ...choice.fields, [at]: event.target.value } })}
                            style={{ width: `${Math.max(2, text.length) + 1.6}ch` }}
                            className="mx-0.5 h-6 rounded-md bg-amber-500/15 px-1 text-center font-medium outline-none hover:bg-amber-500/25 focus:bg-background focus:ring-2 focus:ring-ring"
                          />
                        )
                      }
                      if (!changed) return part
                      // Compares with the standard text, without the fields.
                      return newWords(part, standard.text.replace(/\[[^\]]*\]/g, "")).map((one, w) =>
                        one.fresh ? (
                          <React.Fragment key={`${i}.${w}`}>
                            <mark className="rounded-[3px] bg-brand-500/14 box-decoration-clone text-inherit">{one.text.trimEnd()}</mark>
                            {/\s$/.test(one.text) && " "}
                          </React.Fragment>
                        ) : (
                          one.text
                        )
                      )
                    })}
                  </p>
                  {chosen && (
                    <div role="radiogroup" aria-label={`Wording of ${clause.title}`} className="mt-3 ml-7 grid gap-1.5 @xl:grid-cols-3">
                      {clause.versions.map((one, i) => (
                        <label
                          key={one.name}
                          className="flex cursor-pointer items-center gap-2 rounded-lg bg-background px-3 py-2 ring-1 ring-border transition-shadow hover:ring-foreground/25 has-checked:ring-2 has-checked:ring-brand-500 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring dark:bg-foreground/6"
                        >
                          <input
                            type="radio"
                            className="sr-only"
                            checked={choice.version === i}
                            onChange={() => set(clause, { version: i, fields: undefined })}
                          />
                          <span aria-hidden className="flex gap-0.5">
                            {[-1, 0, 1].map((side) => (
                              <span
                                key={side}
                                className={cn(
                                  "h-3 w-1 rounded-full",
                                  Math.round(one.lean) === side
                                    ? side < 0
                                      ? "bg-violet-500"
                                      : side > 0
                                        ? "bg-brand-500"
                                        : "bg-foreground/60"
                                    : "bg-foreground/12"
                                )}
                              />
                            ))}
                          </span>
                          <span className="font-medium">{one.name}</span>
                          {i === (clause.standard ?? 0) && <span className="ml-auto text-xs text-muted-foreground">Standard</span>}
                        </label>
                      ))}
                    </div>
                  )}
                </>
              )}
            </section>
          )
        })}
        <div className="h-3" />
      </article>
    </div>
  )
}
