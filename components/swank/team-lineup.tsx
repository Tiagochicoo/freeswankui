"use client"

import * as React from "react"

import { MenuSelect } from "@/components/swank/menu-select"
import { cn } from "@/lib/utils"

export type LineupRole = "keeper" | "back" | "middle" | "front"
export type LineupPlayer = {
  id: string
  name: string
  number: number
  /** Where they like to play. */
  role: LineupRole
  /** Why they can't play, such as "Injured". */
  out?: string
}
export type Lineup = {
  /** Players in each line from the back to the front, such as "4-3-3". */
  formation: string
  /** Player ids, the keeper first, then line by line from the left. An empty text is a free spot. */
  spots: string[]
}

export type TeamLineupProps = {
  /** The whole squad. Those without a spot are on the bench. */
  players: LineupPlayer[]
  value: Lineup
  onValueChange: (value: Lineup) => void
  /** The choices in the menu. */ formations?: string[]
  /** Any CSS color for the shirts. */
  shirt?: string
  className?: string
}

const roleNames: Record<LineupRole, string> = { keeper: "Keeper", back: "Back", middle: "Midfield", front: "Front" }

/** Where each spot is on the pitch, in percent, and the role it asks for. */
export function lineupSpots(formation: string) {
  const lines = formation.split("-").map(Number)
  return [
    { x: 50, y: 88, role: "keeper" as LineupRole },
    ...lines.flatMap((count, line) => {
      const gap = Math.min(27, 88 / count)
      return Array.from({ length: count }, (_, i) => {
        const side = i - (count - 1) / 2
        // The outer players stand a little higher up.
        return {
          x: 50 + side * gap,
          y: 70 - (line * 52) / Math.max(1, lines.length - 1) - (count > 2 ? Math.abs(side) * 2 : 0),
          role: (line === 0 ? "back" : line === lines.length - 1 ? "front" : "middle") as LineupRole,
        }
      })
    }),
  ]
}

function Shirt({ number, color }: { number?: number; color: string }) {
  return (
    <svg viewBox="0 0 48 44" aria-hidden className="h-full drop-shadow-[0_2px_2px_rgb(0_0_0/0.35)]">
      <path
        d="M16 3 L4 9 L1 20 L10 23 V41 H38 V23 L47 20 L44 9 L32 3 C30 8 18 8 16 3Z"
        strokeWidth={1.5}
        strokeLinejoin="round"
        style={{ fill: number === undefined ? "rgb(255 255 255 / 0.12)" : color, stroke: "rgb(255 255 255 / 0.75)" }}
        strokeDasharray={number === undefined ? "3 3" : undefined}
      />
      <text x={24} y={29} textAnchor="middle" className="fill-white text-[17px] font-bold tabular-nums">
        {number ?? "+"}
      </text>
    </svg>
  )
}

export function TeamLineup({
  players,
  value,
  onValueChange,
  formations = ["4-3-3", "4-4-2", "3-5-2", "4-2-3-1", "5-3-2"],
  shirt = "var(--brand-600)",
  className,
}: TeamLineupProps) {
  const [held, setHeld] = React.useState<string>()
  const [drag, setDrag] = React.useState<{ id: string; x: number; y: number }>()
  const start = React.useRef<{ x: number; y: number }>(undefined)
  const moved = React.useRef(false)
  const spots = lineupSpots(value.formation)
  const filled = spots.map((_, i) => players.find((player) => player.id === value.spots[i]))
  const bench = players.filter((player) => !filled.includes(player))
  const wrong = filled.filter((player, i) => player && player.role !== spots[i].role)
  const free = filled.filter((player) => !player).length
  /** Puts a player in a spot, or on the bench. Whoever was there takes their place. */
  const put = (id: string, to: number | "bench") => {
    const next = spots.map((_, i) => value.spots[i] ?? "")
    const from = next.indexOf(id)
    if (to !== "bench") {
      if (from >= 0) next[from] = next[to]
      next[to] = id
    } else if (from >= 0) next[from] = ""
    onValueChange({ ...value, spots: next })
    setHeld(undefined)
  }
  const press = (player: LineupPlayer | undefined, spot: number | "bench") => {
    if (moved.current) return
    if (!held) return player && !player.out && setHeld(player.id)
    if (held === player?.id) return setHeld(undefined)
    if (spot !== "bench") return put(held, spot)
    // A player on the bench goes where the held one stands.
    const from = value.spots.indexOf(held)
    if (player && from >= 0 && !player.out) put(player.id, from)
    else setHeld(player?.out ? undefined : player?.id)
  }
  const dragging = (player?: LineupPlayer): React.ComponentProps<"button"> => ({
    onPointerDown: (event) => {
      moved.current = false
      if (!player || player.out || event.button) return
      event.currentTarget.setPointerCapture(event.pointerId)
      start.current = { x: event.clientX, y: event.clientY }
    },
    onPointerMove: (event) => {
      if (!start.current || !player) return
      const [x, y] = [event.clientX - start.current.x, event.clientY - start.current.y]
      if (!moved.current && Math.hypot(x, y) < 6) return
      moved.current = true
      setDrag({ id: player.id, x, y })
    },
    onPointerUp: (event) => {
      if (moved.current && player) {
        const under = document.elementsFromPoint(event.clientX, event.clientY)
        const goal = under.map((one) => one.closest<HTMLElement>("[data-spot]")).find((one) => one && !one.hasAttribute("data-dragged"))
        if (goal) {
          const spot = goal.dataset.spot!
          const other = bench.find((one) => spot === one.id)
          const from = value.spots.indexOf(player.id)
          if (other && from >= 0 && !other.out) put(other.id, from)
          else put(player.id, spot === "bench" || other ? "bench" : Number(spot))
        }
      }
      start.current = undefined
      setDrag(undefined)
    },
    onPointerCancel: () => {
      start.current = undefined
      setDrag(undefined)
    },
    onKeyDown: (event) => {
      moved.current = false
      if (event.key === "Escape") setHeld(undefined)
    },
  })
  const shift = (id?: string) =>
    drag && drag.id === id ? { translate: `${drag.x}px ${drag.y}px`, zIndex: 30, pointerEvents: "none" as const } : undefined
  const heldPlayer = players.find((player) => player.id === held)
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <MenuSelect
          label="Formation"
          value={value.formation}
          onValueChange={(formation) => onValueChange({ ...value, formation })}
          options={formations}
        />
        <p
          role="status"
          className={cn(
            "text-right text-xs",
            !heldPlayer && (free > 0 || wrong.length > 0) ? "font-medium text-amber-700 dark:text-amber-400" : "text-muted-foreground"
          )}
        >
          {heldPlayer
            ? `Press where ${heldPlayer.name} should go`
            : free
              ? `${free} free ${free === 1 ? "spot" : "spots"}`
              : wrong.length
                ? `${wrong.length} out of position`
                : "Everyone is in position"}
        </p>
      </div>
      <div className="relative aspect-[5/6] w-full rounded-2xl bg-[repeating-linear-gradient(to_bottom,#2f8f4e_0_10%,#2a8447_10%_20%)] shadow-[inset_0_0_60px_rgb(0_0_0/0.25)] dark:brightness-90">
        <svg viewBox="0 0 100 120" aria-hidden className="absolute inset-0 size-full fill-none stroke-white/45" strokeWidth={0.5}>
          <rect x={4} y={4} width={92} height={112} rx={0.5} />
          <path d="M4 60 H96 M26 4 V19 H74 V4 M38 4 V10 H62 V4 M26 116 V101 H74 V116 M38 116 V110 H62 V116 M41 19 A11 11 0 0 0 59 19 M41 101 A11 11 0 0 1 59 101" />
          <circle cx={50} cy={60} r={11} />
          <circle cx={50} cy={60} r={0.7} className="fill-white/45" />
        </svg>
        {spots.map((spot, i) => {
          const player = filled[i]
          const off = player && player.role !== spot.role
          return (
            <button
              key={i}
              type="button"
              data-spot={i}
              data-dragged={drag && drag.id === player?.id ? "" : undefined}
              aria-pressed={Boolean(player && held === player.id)}
              aria-label={
                player
                  ? `${player.name}, number ${player.number}, ${roleNames[spot.role]}${off ? `, out of position, usually ${roleNames[player.role]}` : ""}`
                  : `Free spot, ${roleNames[spot.role]}`
              }
              onClick={() => press(player, i)}
              {...dragging(player)}
              style={{ left: `${spot.x}%`, top: `${spot.y}%`, ...shift(player?.id) }}
              className={cn(
                "group absolute flex w-[21%] -translate-1/2 touch-none flex-col items-center gap-1 outline-none",
                player ? "cursor-grab active:cursor-grabbing" : "cursor-pointer",
                !drag && "transition-[left,top] duration-500 ease-[cubic-bezier(0.3,1.2,0.5,1)] motion-reduce:transition-none"
              )}
            >
              <span
                className={cn(
                  "relative h-9 rounded-xl transition-transform duration-200 group-hover:scale-108 group-focus-visible:ring-2 group-focus-visible:ring-white group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#2a8447] sm:h-10",
                  player && held === player.id && "-translate-y-1 scale-115"
                )}
              >
                <Shirt number={player?.number} color={spot.role === "keeper" ? "#a16207" : shirt} />
                {off && (
                  <span
                    aria-hidden
                    className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-amber-400 text-[11px] font-bold text-amber-950 shadow"
                  >
                    !
                  </span>
                )}
              </span>
              <span
                className={cn(
                  "max-w-full truncate rounded-md px-1.5 py-px text-[11px] font-medium text-white",
                  player && held === player.id ? "bg-white text-black" : "bg-black/45"
                )}
              >
                {player ? player.name.split(" ").at(-1) : roleNames[spot.role]}
              </span>
            </button>
          )
        })}
      </div>
      <div data-spot="bench" className="mt-3">
        <h3 className="mb-1.5 text-xs font-medium text-muted-foreground">Bench</h3>
        <ul className="grid grid-cols-2 gap-1.5">
          {bench.map((player) => (
            <li key={player.id}>
              <button
                type="button"
                data-spot={player.id}
                data-dragged={drag && drag.id === player.id ? "" : undefined}
                aria-pressed={held === player.id}
                aria-disabled={Boolean(player.out)}
                onClick={() => press(player, "bench")}
                {...dragging(player)}
                style={shift(player.id)}
                className={cn(
                  "relative flex w-full items-center gap-2 rounded-lg bg-background px-2.5 py-1.5 text-left ring-1 ring-border transition-shadow outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-foreground/6",
                  player.out ? "opacity-55" : "cursor-grab touch-none hover:ring-foreground/30 active:cursor-grabbing",
                  held === player.id && "ring-2 ring-brand-500",
                  drag?.id === player.id && "shadow-lg"
                )}
              >
                <span className="w-5 text-center font-semibold tabular-nums">{player.number}</span>
                <span className="min-w-0">
                  <span className="block truncate font-medium">{player.name}</span>
                  <span className={cn("block text-xs", player.out ? "text-red-700 dark:text-red-400" : "text-muted-foreground")}>
                    {player.out ?? roleNames[player.role]}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
