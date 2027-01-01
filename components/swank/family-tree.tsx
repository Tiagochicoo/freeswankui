"use client"

import * as React from "react"

import { SwankAvatar } from "@/components/swank/avatar"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type FamilyPerson = { id: string; name: string; born?: number; died?: number; /** A photo. Initials are shown without one. */ photo?: string }
export type FamilyBranch = { person: FamilyPerson; partner?: FamilyPerson; children?: FamilyBranch[] }

export type FamilyTreeProps = {
  /** The oldest person, with their partner and children inside. */
  root: FamilyBranch
  /** The id of the chosen person. */
  value?: string
  onValueChange: (value?: string) => void
  /** The accessible name. */
  label?: string
  className?: string
}

const [cardWidth, cardHeight, join, siblings, drop] = [124, 92, 20, 20, 54]
type Spot = { branch: FamilyBranch; x: number; y: number; /** The middle of the couple. */ middle: number; up?: Spot }

const ownWidth = (branch: FamilyBranch) => (branch.partner ? cardWidth * 2 + join : cardWidth)
const childrenWidth = (branch: FamilyBranch): number =>
  (branch.children ?? []).reduce((sum, child) => sum + fullWidth(child), 0) + Math.max(0, (branch.children?.length ?? 0) - 1) * siblings
const fullWidth = (branch: FamilyBranch): number => Math.max(ownWidth(branch), childrenWidth(branch))

/** Gives every couple a place: parents sit above the middle of their children. */
function place(branch: FamilyBranch, left = 0, level = 0, up?: Spot): Spot[] {
  const width = fullWidth(branch)
  const middle = left + width / 2
  const spot: Spot = { branch, x: middle - ownWidth(branch) / 2, y: level * (cardHeight + drop), middle, up }
  let at = left + (width - childrenWidth(branch)) / 2
  const below = (branch.children ?? []).flatMap((child) => {
    const spots = place(child, at, level + 1, spot)
    at += fullWidth(child) + siblings
    return spots
  })
  return [spot, ...below]
}

const years = (person: FamilyPerson) => (person.born ? (person.died ? `${person.born} to ${person.died}` : `Born ${person.born}`) : undefined)

export function FamilyTree({ root, value, onValueChange, label = "Family tree", className }: FamilyTreeProps) {
  const [box, room] = useWidth<HTMLDivElement>()
  const spots = place(root)
  const width = fullWidth(root)
  const height = Math.max(...spots.map((spot) => spot.y)) + cardHeight
  const chosen = spots.find((spot) => spot.branch.person.id === value || spot.branch.partner?.id === value)
  const married = chosen?.branch.partner?.id === value
  const line = new Set<string>()
  const lines = new Set<Spot>()
  if (chosen && value) {
    line.add(value)
    // Someone who married in has no parents in this tree, only children.
    for (let spot = married ? undefined : chosen; spot; spot = spot.up) {
      if (!spot.up) break
      lines.add(spot)
      line.add(spot.up.branch.person.id)
      if (spot.up.branch.partner) line.add(spot.up.branch.partner.id)
    }
    const down = (spot: Spot) =>
      spots
        .filter((one) => one.up === spot)
        .forEach((one) => {
          lines.add(one)
          line.add(one.branch.person.id)
          down(one)
        })
    down(chosen)
  }
  const count = line.size - 1
  const person = (one: FamilyPerson, style?: React.CSSProperties, row?: boolean) => {
    const on = line.has(one.id)
    return (
      <button
        key={one.id}
        type="button"
        aria-pressed={one.id === value}
        onClick={() => onValueChange(one.id === value ? undefined : one.id)}
        style={style}
        className={cn(
          "flex cursor-pointer items-center rounded-xl bg-card text-left shadow-xs ring-1 ring-border outline-none transition-[opacity,box-shadow,background-color] duration-300 hover:ring-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
          row ? "min-h-12 min-w-0 gap-2.5 px-2.5 py-1.5" : "absolute flex-col justify-center gap-0.5 px-1.5 text-center",
          value && !on && "opacity-40",
          on && "ring-brand-500/50",
          one.id === value && "bg-brand-50 ring-2 ring-brand-500 dark:bg-brand-950/60"
        )}
      >
        <SwankAvatar aria-hidden name={one.name} src={one.photo} className={cn(row ? "size-8" : "mb-1 size-9", one.died && "saturate-40")} />
        <span className={cn("min-w-0", !row && "w-full")}>
          <span className="block truncate leading-4.5 font-semibold">{one.name}</span>
          <span className="block truncate text-xs leading-4 text-muted-foreground tabular-nums">{years(one)}</span>
        </span>
      </button>
    )
  }
  // A wide drawing does not fit a phone, so there it becomes a list with steps.
  const list = (branch: FamilyBranch): React.ReactNode => (
    <li key={branch.person.id}>
      <div className="flex flex-wrap gap-1.5">
        {person(branch.person, undefined, true)}
        {branch.partner && person(branch.partner, undefined, true)}
      </div>
      {branch.children && <ul className="mt-2 ml-5 space-y-2 border-l border-border pl-3.5">{branch.children.map(list)}</ul>}
    </li>
  )
  const people = spots.flatMap(({ branch }) => [branch.person, ...(branch.partner ? [branch.partner] : [])])
  const picked = people.find((one) => one.id === value)
  return (
    <div ref={box} role="group" aria-label={label} className={cn("w-full min-w-0 text-[13px]", className)}>
      {room > 0 && room < 560 ? (
        <ul>{list(root)}</ul>
      ) : (
        <div className="overflow-x-auto p-1">
          <div className="relative mx-auto" style={{ width, height }}>
            <svg aria-hidden width={width} height={height} className="absolute inset-0 fill-none" strokeLinecap="round">
              {spots
                .filter((spot) => spot.branch.partner)
                .map((spot) => (
                  <path
                    key={spot.branch.person.id}
                    d={`M${spot.middle - join / 2} ${spot.y + cardHeight / 2} h${join}`}
                    strokeWidth={2}
                    className="stroke-foreground/25"
                  />
                ))}
              {spots
                .filter((spot) => spot.up)
                // Lit lines go last, so they lie on top.
                .sort((a, b) => Number(lines.has(a)) - Number(lines.has(b)))
                .map((spot) => {
                  const up = spot.up!
                  const from = up.y + (up.branch.partner ? cardHeight / 2 : cardHeight)
                  const turn = up.y + cardHeight + drop / 2
                  const to = spot.x + cardWidth / 2
                  const side = Math.sign(to - up.middle)
                  const bend = Math.min(10, Math.abs(to - up.middle) / 2)
                  return (
                    <path
                      key={spot.branch.person.id}
                      d={`M${up.middle} ${from} V${turn - bend} q0 ${bend} ${side * bend} ${bend} H${to - side * bend} q${side * bend} 0 ${side * bend} ${bend} V${spot.y}`}
                      strokeWidth={lines.has(spot) ? 2.5 : 2}
                      className={cn(
                        "transition-[stroke] duration-300",
                        lines.has(spot) ? "stroke-brand-500" : value ? "stroke-foreground/10" : "stroke-foreground/25"
                      )}
                    />
                  )
                })}
            </svg>
            {spots.map((spot) => (
              <React.Fragment key={spot.branch.person.id}>
                {person(spot.branch.person, { left: spot.x, top: spot.y, width: cardWidth, height: cardHeight })}
                {spot.branch.partner &&
                  person(spot.branch.partner, { left: spot.x + cardWidth + join, top: spot.y, width: cardWidth, height: cardHeight })}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
      <p role="status" className="mt-4 text-center text-muted-foreground">
        {picked ? (
          <>
            <span className="font-medium text-foreground">{picked.name}</span> has {count} {count === 1 ? "relative" : "relatives"} in this line.
          </>
        ) : (
          "Pick someone to see their line."
        )}
      </p>
    </div>
  )
}
