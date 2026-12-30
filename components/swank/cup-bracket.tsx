"use client"

import * as React from "react"
import { Check, RotateCcw, Trophy } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type CupTeam = {
  id: string
  name: string
  /** One or two letters for the badge. */
  short?: string
  /** Place before the cup began, where 1 is the best. */
  seed?: number
}

export type CupBracketProps = {
  /** In the order of the draw: the first plays the second, the third plays the fourth. 4, 8, 16 or 32 teams. */
  teams: CupTeam[]
  /** The picked winner of each match, by round and place, such as { "0-1": "elm" }. */
  value: Record<string, string>
  onValueChange: (value: Record<string, string>) => void
  /** Final scores by match. These matches are over, and their winner is fixed. */
  scores?: Record<string, [number, number]>
  className?: string
}

const roundName = (round: number, rounds: number) => ["Final", "Semis", "Quarters"][rounds - 1 - round] ?? `Last ${2 ** (rounds - round)}`

/** Who plays and who wins each match. Matches later in the cup follow from the earlier ones. */
export function readBracket(teams: CupTeam[], value: Record<string, string>, scores: Record<string, [number, number]> = {}) {
  const rounds: { id: string; sides: [CupTeam?, CupTeam?]; winner?: CupTeam; score?: [number, number] }[][] = []
  for (let round = 0; 2 ** (round + 1) <= teams.length; round++) {
    rounds.push(
      Array.from({ length: teams.length / 2 ** (round + 1) }, (_, i) => {
        const id = `${round}-${i}`
        const sides: [CupTeam?, CupTeam?] = round
          ? [rounds[round - 1][i * 2].winner, rounds[round - 1][i * 2 + 1].winner]
          : [teams[i * 2], teams[i * 2 + 1]]
        const score = sides[0] && sides[1] ? scores[id] : undefined
        const winner = score ? sides[score[0] > score[1] ? 0 : 1] : sides.find((team) => team && team.id === value[id])
        return { id, sides, winner, score }
      })
    )
  }
  return rounds
}

export function CupBracket({ teams, value, onValueChange, scores, className }: CupBracketProps) {
  const [shown, setShown] = React.useState(0)
  const [hover, setHover] = React.useState<string>()
  const rounds = readBracket(teams, value, scores)
  const champion = rounds.at(-1)?.[0].winner
  const left = rounds.flat().filter((match) => !match.winner).length
  const pick = (round: number, i: number, team: CupTeam) => {
    const next = { ...value }
    const old = rounds[round][i].winner
    if (old?.id === team.id) delete next[`${round}-${i}`]
    else next[`${round}-${i}`] = team.id
    // The team that no longer wins can't be in the later rounds.
    for (let later = round + 1; old && later < rounds.length; later++) {
      const key = `${later}-${i >> (later - round)}`
      if (next[key] === old.id) delete next[key]
    }
    onValueChange(next)
    if (rounds[round].every((match, at) => at === i || match.winner) && old?.id !== team.id && round < rounds.length - 1) setShown(round + 1)
  }
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <div aria-live="polite" className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
              champion ? "bg-linear-to-b from-amber-300 to-amber-500 text-amber-950 shadow-sm" : "bg-muted text-muted-foreground"
            )}
          >
            <Trophy className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold tracking-[-0.01em]">{champion ? champion.name : "No winner yet"}</p>
            <p className="text-xs text-muted-foreground tabular-nums">
              {champion ? "Wins the cup" : `${left} ${left === 1 ? "match" : "matches"} to pick`}
            </p>
          </div>
        </div>
        <SwankButton size="sm" variant="ghost" disabled={!Object.keys(value).length} onClick={() => (onValueChange({}), setShown(0))}>
          <RotateCcw /> Clear
        </SwankButton>
      </div>
      <SegmentedControl
        label="Round"
        className="mb-3 @2xl:hidden"
        value={String(shown)}
        onValueChange={(next) => setShown(Number(next))}
        options={rounds.map((_, round) => ({ value: String(round), label: roundName(round, rounds.length) }))}
      />
      <div className="flex items-stretch">
        {rounds.map((matches, round) => (
          <React.Fragment key={round}>
            <section
              aria-label={roundName(round, rounds.length)}
              className={cn("min-w-0 flex-1 flex-col @2xl:flex", shown === round ? "flex" : "hidden")}
            >
              <h3 className="mb-2 hidden text-xs font-medium text-muted-foreground @2xl:block">{roundName(round, rounds.length)}</h3>
              <div className="flex flex-1 flex-col">
                {matches.map((match, i) => (
                  <div key={match.id} className="flex flex-1 items-center py-1.5">
                    <div
                      role="group"
                      aria-label={`${roundName(round, rounds.length)}, match ${i + 1}`}
                      className="w-full overflow-hidden rounded-xl bg-background shadow-xs ring-1 ring-border dark:bg-foreground/[0.04]"
                    >
                      {match.sides.map((team, side) => {
                        const won = Boolean(team && match.winner?.id === team.id)
                        const lost = Boolean(match.winner && !won)
                        return (
                          <button
                            key={side}
                            type="button"
                            disabled={!team || !match.sides.every(Boolean) || Boolean(match.score)}
                            aria-pressed={won}
                            onClick={() => team && pick(round, i, team)}
                            onPointerEnter={(event) => event.pointerType === "mouse" && setHover(team?.id)}
                            onPointerLeave={() => setHover(undefined)}
                            className={cn(
                              "flex h-10 w-full items-center gap-2 px-2.5 text-left transition-colors outline-none not-first:border-t not-first:border-border/70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset enabled:cursor-pointer enabled:hover:bg-muted/60 @2xl:h-9",
                              won && "font-semibold",
                              lost && "text-muted-foreground",
                              hover && hover === team?.id && "bg-brand-500/10 enabled:hover:bg-brand-500/10"
                            )}
                          >
                            {team ? (
                              <>
                                <span
                                  aria-hidden
                                  className={cn(
                                    "flex size-5.5 shrink-0 items-center justify-center rounded-md text-[10px] font-semibold transition-colors",
                                    won ? "bg-brand-600 text-white dark:bg-brand-500" : "bg-foreground/8 text-muted-foreground"
                                  )}
                                >
                                  {team.short ?? team.name[0]}
                                </span>
                                <span className="flex min-w-0 flex-1 items-baseline gap-1.5">
                                  <span className={cn("truncate", lost && "line-through decoration-foreground/30")}>{team.name}</span>
                                  {team.seed && (
                                    <span aria-label={`seed ${team.seed}`} className="text-[11px] font-normal text-muted-foreground tabular-nums">
                                      {team.seed}
                                    </span>
                                  )}
                                </span>
                                {match.score ? (
                                  <span className="tabular-nums">{match.score[side]}</span>
                                ) : (
                                  won && <Check aria-hidden className="size-3.5 text-brand-600 dark:text-brand-400" />
                                )}
                              </>
                            ) : (
                              <span className="text-xs text-muted-foreground">Winner of match {i * 2 + side + 1}</span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
            {round < rounds.length - 1 && (
              <div aria-hidden className="hidden w-7 shrink-0 flex-col @2xl:flex">
                <div className="mb-2 h-4" />
                <svg viewBox={`0 0 2 ${matches.length}`} preserveAspectRatio="none" className="min-h-0 w-full flex-1 fill-none">
                  {matches.map((match, i) => (
                    <path
                      key={match.id}
                      d={`M0 ${i + 0.5} H1 V${(i >> 1) * 2 + 1} H2`}
                      vectorEffect="non-scaling-stroke"
                      strokeWidth={match.winner ? 2 : 1}
                      className={cn("transition-[stroke] duration-300", match.winner ? "stroke-brand-500" : "stroke-foreground/18")}
                    />
                  ))}
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
